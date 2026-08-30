import asyncio
import replicate
from core.config import REPLICATE_API_TOKEN, SKIP_AVATAR
from core.logging import get_logger
from services.cloudinary_service import upload_file

logger = get_logger("replicate_service")

# Limit concurrent Replicate calls to avoid hitting per-account rate limits.
_REPLICATE_SEMAPHORE = asyncio.Semaphore(2)

# Instantiate the client once at module level — it is thread-safe.
_replicate_client = replicate.Client(api_token=REPLICATE_API_TOKEN)

SADTALKER_MODEL = "lucataco/sadtalker:7cb7314f5288876b0c6bc08eb8a38bdde3313ee0cf545934ea3a5014b8110ec3"

_DEFAULT_INPUT: dict = {
    "preprocess": "crop",
    "still_mode": True,
    "use_enhancer": False,
    "batch_size": 1,
    "size": 256,
    "pose_style": 0,
}


async def generate_avatar_video(
    presenter_photo_url: str,
    audio_path: str,
    emotion: str = "neutral",
    pose: str = "center",
) -> tuple[str | None, str | None]:
    """Return (video_url, error_message). Exactly one of the two will be non-None."""
    if SKIP_AVATAR:
        logger.warning(
            "[replicate_service] SKIP_AVATAR=true — skipping Replicate, "
            "wrapping audio into a video locally"
        )
        from services.ffmpeg_service import audio_to_video
        local_video_path = await audio_to_video(audio_path)
        if not local_video_path:
            return None, "SKIP_AVATAR: failed to convert audio to video locally."
        # Upload the local stub video to Cloudinary so ffmpeg_service can download it
        from services.cloudinary_service import upload_file as cld_upload
        video_url = await asyncio.to_thread(cld_upload, local_video_path, "viora/avatar-stub")
        if not video_url:
            return None, "SKIP_AVATAR: failed to upload stub video to Cloudinary."
        return video_url, None

    audio_url = await asyncio.to_thread(upload_file, audio_path, folder="viora/audio")
    if not audio_url:
        logger.error("[replicate_service] Failed to upload audio to Cloudinary")
        return None, "Failed to upload audio for avatar generation."

    pose_map = {"center": 0, "left": 1, "right": 2}
    pose_style = pose_map.get(pose, 0)

    input_data = {
        **_DEFAULT_INPUT,
        "source_image": presenter_photo_url,
        "driven_audio": audio_url,
        "pose_style": pose_style,
    }

    logger.info(
        "[replicate_service] Generating avatar: emotion=%s pose=%s",
        emotion,
        pose,
    )
    logger.debug(
        "[replicate_service] DEBUG input_data: source_image=%s driven_audio=%s",
        presenter_photo_url[:80],
        audio_url[:80],
    )

    try:
        async with _REPLICATE_SEMAPHORE:
            output = await _replicate_client.async_run(SADTALKER_MODEL, input=input_data)

        if output is None:
            logger.error("[replicate_service] Replicate returned None output")
            return None, "Avatar generation returned no output."

        # replicate>=1.0 returns FileOutput objects instead of raw URL strings.
        # SadTalker typically returns a list with one FileOutput item.
        if isinstance(output, list):
            if not output:
                logger.error("[replicate_service] Replicate returned empty list")
                return None, "Avatar generation returned an empty result."
            item = output[0]
        else:
            item = output

        # FileOutput exposes a .url attribute; fall back to str() for raw strings.
        if hasattr(item, "url"):
            video_url = item.url
        else:
            video_url = str(item)

        if not video_url:
            logger.error("[replicate_service] Could not extract URL from Replicate output")
            return None, "Could not extract video URL from avatar generation result."

        logger.info("[replicate_service] Avatar video generated: %s", video_url[:100])
        return video_url, None

    except replicate.exceptions.ReplicateError as e:
        logger.error(
            "[replicate_service] Replicate API error (type=%s): %s",
            type(e).__name__,
            str(e),
        )
        # Map known HTTP status codes to user-friendly messages
        status = getattr(e, "status", None)
        if status == 402:
            user_msg = (
                "Avatar generation is temporarily unavailable due to a billing issue. "
                "Please contact support."
            )
        elif status == 429:
            user_msg = "Avatar generation rate limit reached. Please try again in a few minutes."
        elif status == 503:
            user_msg = "Avatar generation service is temporarily unavailable. Please try again."
        else:
            title = getattr(e, "title", None) or type(e).__name__
            user_msg = f"Avatar generation failed: {title}."
        return None, user_msg

    except Exception:
        logger.exception("[replicate_service] Unexpected error generating avatar")
        return None, "An unexpected error occurred during avatar generation."


async def _generate_single_avatar(
    scene: dict,
    audio_path: str | None,
    presenter_photo_url: str,
) -> dict:
    scene_id = scene["id"]
    order = scene["order"]

    if not audio_path:
        logger.warning(
            "[replicate_service] No audio for scene %d, skipping avatar",
            order,
        )
        return {
            "sceneId": scene_id,
            "order": order,
            "videoUrl": None,
            "success": False,
            "error": f"No audio available for scene {order}.",
        }

    video_url, error_msg = await generate_avatar_video(
        presenter_photo_url=presenter_photo_url,
        audio_path=audio_path,
        emotion=scene.get("emotion", "neutral"),
        pose=scene.get("pose", "center"),
    )

    return {
        "sceneId": scene_id,
        "order": order,
        "videoUrl": video_url,
        "success": video_url is not None,
        "error": error_msg,
    }


async def generate_scene_avatars(
    scenes: list[dict],
    audio_results: list[dict],
    presenter_photo_url: str,
    job_id: str,
) -> list[dict]:
    audio_map = {r["sceneId"]: r["audioPath"] for r in audio_results if r["success"]}

    # Semaphore applied inside generate_avatar_video, so gather is safe.
    tasks = [
        _generate_single_avatar(
            scene=scene,
            audio_path=audio_map.get(scene["id"]),
            presenter_photo_url=presenter_photo_url,
        )
        for scene in scenes
    ]

    results = await asyncio.gather(*tasks)
    sorted_results = sorted(list(results), key=lambda r: r["order"])

    succeeded = sum(1 for r in sorted_results if r["success"])
    logger.info(
        "[replicate_service] Generated avatars for %d/%d scenes in job %s",
        succeeded,
        len(scenes),
        job_id,
    )
    logger.debug(
        "[replicate_service] DEBUG avatar_results: %s",
        [
            {
                "order": r["order"],
                "success": r["success"],
                "error": r.get("error"),
                "videoUrl": (r.get("videoUrl") or "")[:60],
            }
            for r in sorted_results
        ],
    )

    return sorted_results
