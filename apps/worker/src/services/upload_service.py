import os

import cloudinary.uploader
import cloudinary.config as _cloudinary_config
from core.config import CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
from core.logging import get_logger

logger = get_logger("upload_service")

_cloudinary_config(
    cloud_name=CLOUDINARY_CLOUD_NAME,
    api_key=CLOUDINARY_API_KEY,
    api_secret=CLOUDINARY_API_SECRET,
)


def upload_video(file_path: str, job_id: str) -> dict | None:
    try:
        result = cloudinary.uploader.upload(
            file_path,
            folder="viora/videos",
            resource_type="video",
            public_id=f"gen_{job_id}",
        )
        video_url = result.get("secure_url")
        public_id = result.get("public_id")

        if not video_url:
            logger.error("[upload_service] No URL in upload result for job %s", job_id)
            return None

        logger.info(
            "[upload_service] Uploaded video for job %s: %s",
            job_id,
            video_url[:80],
        )
        return {"url": video_url, "publicId": public_id}

    except Exception:
        logger.exception("[upload_service] Failed to upload video for job %s", job_id)
        return None
