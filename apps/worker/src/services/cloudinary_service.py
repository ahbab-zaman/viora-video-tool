import cloudinary
import cloudinary.uploader
from core.config import CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET
from core.logging import get_logger

logger = get_logger("cloudinary_service")

cloudinary.config(
    cloud_name=CLOUDINARY_CLOUD_NAME,
    api_key=CLOUDINARY_API_KEY,
    api_secret=CLOUDINARY_API_SECRET,
)


def upload_file(file_path: str, folder: str = "viora/temp") -> str | None:
    try:
        result = cloudinary.uploader.upload(
            file_path,
            folder=folder,
            resource_type="video",
        )
        url = result.get("secure_url")
        if url:
            logger.info("[cloudinary_service] Uploaded %s -> %s", file_path, url[:80])
            return url
        logger.error("[cloudinary_service] No URL in upload result for %s", file_path)
        return None
    except Exception:
        logger.exception("[cloudinary_service] Failed to upload %s", file_path)
        return None
