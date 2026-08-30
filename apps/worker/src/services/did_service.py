"""D-ID Talks API service — generates talking-avatar videos from a photo + audio URL.

Flow:
  1. POST /talks  → D-ID starts processing, returns a talk ID
  2. Poll GET /talks/{id} until status is "done" (or "error")
  3. Return the result_url (an mp4 URL)

Auth: D-ID API keys are already Base64-encoded Basic-auth credentials, so we
      pass them directly in the Authorization header as "Basic <key>".
"""

import asyncio
import httpx
from core.config import DID_API_KEY
from core.logging import get_logger

logger = get_logger("did_service")

_BASE_URL = "https://api.d-id.com"
_TIMEOUT = httpx.Timeout(30.0, connect=10.0)
_POLL_INTERVAL = 5          # seconds between status checks
_MAX_POLLS = 60             # give up after 5 minutes (60 × 5s)


_SUPPORTED_EXTENSIONS = (".jpg", ".jpeg", ".png")


def _normalize_image_url(url: str) -> str:
    """Ensure the image URL ends with a D-ID-supported extension (jpg/jpeg/png).

    If the URL points to a Cloudinary image with an unsupported format (e.g. .webp),
    inject the ``f_jpg`` transformation so Cloudinary serves a JPEG on the fly.
    For non-Cloudinary URLs the original value is returned unchanged.
    """
    from urllib.parse import urlparse
    parsed = urlparse(url)
    path = parsed.path.lower()

    # Already acceptable — nothing to do
    if any(path.endswith(ext) for ext in _SUPPORTED_EXTENSIONS):
        return url

    # Cloudinary: inject format transformation into the upload path
    if "cloudinary.com" in parsed.netloc and "/upload/" in url:
        return url.replace("/upload/", "/upload/f_jpg/", 1)

    # Unknown CDN — return as-is and let D-ID report the error
    logger.warning("[did_service] Presenter URL has unsupported extension: %s", url)
    return url


def _auth_headers() -> dict:
    return {
        "Authorization": f"Basic {DID_API_KEY}",
        "Content-Type": "application/json",
        "Accept": "application/json",
    }


async def generate_talk(
    presenter_photo_url: str,
    audio_url: str,
) -> tuple[str | None, str | None]:
    """Create a D-ID talk and poll until the video is ready.

    Returns (video_url, error_message). Exactly one will be non-None.
    """
    if not DID_API_KEY:
        return None, "DID_API_KEY is not configured."

    source_url = _normalize_image_url(presenter_photo_url)
    logger.debug("[did_service] Presenter source_url: %s", source_url)

    payload = {
        "source_url": source_url,
        "script": {
            "type": "audio",
            "audio_url": audio_url,
        },
        "config": {
            "result_format": "mp4",
        },
    }

    async with httpx.AsyncClient(timeout=_TIMEOUT) as client:
        # Step 1 — create the talk
        try:
            resp = await client.post(
                f"{_BASE_URL}/talks",
                headers=_auth_headers(),
                json=payload,
            )
        except Exception:
            logger.exception("[did_service] Failed to POST /talks")
            return None, "Network error creating D-ID talk."

        if resp.status_code not in (200, 201):
            logger.error(
                "[did_service] POST /talks failed: %d %s",
                resp.status_code,
                resp.text[:300],
            )
            try:
                detail = resp.json().get("description") or resp.text[:200]
            except Exception:
                detail = resp.text[:200]
            return None, f"D-ID error ({resp.status_code}): {detail}"

        talk_id = resp.json().get("id")
        if not talk_id:
            logger.error("[did_service] No talk ID in response: %s", resp.text[:200])
            return None, "D-ID returned no talk ID."

        logger.info("[did_service] Talk created: id=%s", talk_id)

        # Step 2 — poll until done
        for attempt in range(_MAX_POLLS):
            await asyncio.sleep(_POLL_INTERVAL)

            try:
                poll = await client.get(
                    f"{_BASE_URL}/talks/{talk_id}",
                    headers=_auth_headers(),
                )
            except Exception:
                logger.warning("[did_service] Poll attempt %d failed, retrying", attempt + 1)
                continue

            if poll.status_code != 200:
                logger.warning("[did_service] Poll returned %d", poll.status_code)
                continue

            data = poll.json()
            status = data.get("status")
            logger.info("[did_service] Talk %s status: %s (attempt %d)", talk_id, status, attempt + 1)

            if status == "done":
                video_url = data.get("result_url")
                if not video_url:
                    return None, "D-ID talk is done but result_url is missing."
                logger.info("[did_service] Talk ready: %s", video_url[:100])
                return video_url, None

            if status == "error":
                error_detail = data.get("error", {})
                msg = error_detail.get("description") or str(error_detail)
                logger.error("[did_service] Talk %s errored: %s", talk_id, msg)
                return None, f"D-ID processing error: {msg}"

            # status is "created" or "started" — keep polling

        return None, f"D-ID talk {talk_id} timed out after {_MAX_POLLS * _POLL_INTERVAL}s."


# ---------------------------------------------------------------------------
# Scene-level helpers — drop-in replacement for replicate_service interface
# ---------------------------------------------------------------------------

async def _generate_single_avatar(
    scene: dict,
    audio_path: str | None,
    presenter_photo_url: str,
) -> dict:
    scene_id = scene["id"]
    order = scene["order"]

    if not audio_path:
        logger.warning("[did_service] No audio for scene %d, skipping", order)
        return {
            "sceneId": scene_id,
            "order": order,
            "videoUrl": None,
            "success": False,
            "error": f"No audio available for scene {order}.",
        }

    # D-ID needs a public URL for the audio — upload to Cloudinary first
    from services.cloudinary_service import upload_file
    audio_url = await asyncio.to_thread(upload_file, audio_path, folder="viora/audio")
    if not audio_url:
        logger.error("[did_service] Failed to upload audio for scene %d", order)
        return {
            "sceneId": scene_id,
            "order": order,
            "videoUrl": None,
            "success": False,
            "error": f"Failed to upload audio for scene {order}.",
        }

    logger.info("[did_service] Generating D-ID talk for scene %d", order)
    video_url, error_msg = await generate_talk(
        presenter_photo_url=presenter_photo_url,
        audio_url=audio_url,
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
    """Drop-in replacement for replicate_service.generate_scene_avatars."""
    audio_map = {r["sceneId"]: r["audioPath"] for r in audio_results if r["success"]}

    # Run sequentially to stay within D-ID free-tier rate limits
    results = []
    for scene in scenes:
        result = await _generate_single_avatar(
            scene=scene,
            audio_path=audio_map.get(scene["id"]),
            presenter_photo_url=presenter_photo_url,
        )
        results.append(result)

    sorted_results = sorted(results, key=lambda r: r["order"])
    succeeded = sum(1 for r in sorted_results if r["success"])
    logger.info(
        "[did_service] Generated avatars for %d/%d scenes in job %s",
        succeeded,
        len(scenes),
        job_id,
    )
    return sorted_results
