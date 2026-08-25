import replicate
from core.config import REPLICATE_API_TOKEN
from core.logging import get_logger
from services.cloudinary_service import upload_file

logger = get_logger("replicate_service")

SADTALKER_MODEL = "lucataco/sadtalker:b506eb1e8c7f449a9bbaf1fccdec93523506a91acb29f5057c39d70b6b7271f8"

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
) -> str | None:
    audio_url = upload_file(audio_path, folder="viora/audio")
    if not audio_url:
        logger.error("[replicate_service] Failed to upload audio to Cloudinary")
        return None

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

    try:
        client = replicate.Client(api_token=REPLICATE_API_TOKEN)

        output = await client.async_run(SADTALKER_MODEL, input=input_data)

        if output is None:
            logger.error("[replicate_service] Replicate returned None output")
            return None

        video_url = str(output)
        logger.info("[replicate_service] Avatar video generated: %s", video_url[:100])
        return video_url

    except replicate.exceptions.ReplicateError as e:
        logger.error("[replicate_service] Replicate API error: %s", str(e)[:200])
        return None
    except Exception:
        logger.exception("[replicate_service] Unexpected error generating avatar")
        return None


async def generate_scene_avatars(
    scenes: list[dict],
    audio_results: list[dict],
    presenter_photo_url: str,
    job_id: str,
) -> list[dict]:
    audio_map = {r["sceneId"]: r["audioPath"] for r in audio_results if r["success"]}

    results = []

    for scene in scenes:
        scene_id = scene["id"]
        audio_path = audio_map.get(scene_id)

        if not audio_path:
            logger.warning(
                "[replicate_service] No audio for scene %d, skipping avatar",
                scene["order"],
            )
            results.append(
                {
                    "sceneId": scene_id,
                    "order": scene["order"],
                    "videoUrl": None,
                    "success": False,
                }
            )
            continue

        video_url = await generate_avatar_video(
            presenter_photo_url=presenter_photo_url,
            audio_path=audio_path,
            emotion=scene.get("emotion", "neutral"),
            pose=scene.get("pose", "center"),
        )

        results.append(
            {
                "sceneId": scene_id,
                "order": scene["order"],
                "videoUrl": video_url,
                "success": video_url is not None,
            }
        )

    succeeded = sum(1 for r in results if r["success"])
    logger.info(
        "[replicate_service] Generated avatars for %d/%d scenes in job %s",
        succeeded,
        len(scenes),
        job_id,
    )

    return results
