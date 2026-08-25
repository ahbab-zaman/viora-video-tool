import traceback
from services.callback_service import report_status, report_complete, report_fail
from core.logging import get_logger

logger = get_logger("jobs.generate_video")


async def handle_generate_video(payload: dict) -> None:
    job_id = payload["jobId"]

    try:
        logger.info("[job:generate_video] Starting job %s", job_id)

        await report_status(job_id, "processing_script")
        logger.info("[job:generate_video] Script processing step (placeholder)")

        await report_status(job_id, "generating_voice")
        logger.info("[job:generate_video] Voice generation step (placeholder)")

        await report_status(job_id, "generating_avatar")
        logger.info("[job:generate_video] Avatar generation step (placeholder)")

        await report_status(job_id, "rendering")
        logger.info("[job:generate_video] Video rendering step (placeholder)")

        await report_status(job_id, "uploading")
        logger.info("[job:generate_video] Upload step (placeholder)")

        await report_complete(job_id, video_url="", video_id="")
        logger.info("[job:generate_video] Job %s completed (placeholder)", job_id)

    except Exception:
        error_msg = traceback.format_exc()
        logger.exception("[job:generate_video] Job %s failed", job_id)
        await report_fail(job_id, error_msg)
