import traceback
from services.callback_service import (
    report_status,
    report_complete,
    report_fail,
    fetch_scenes,
)
from services.piper_service import generate_scene_audio
from core.logging import get_logger

logger = get_logger("jobs.generate_video")


async def handle_generate_video(payload: dict) -> None:
    job_id = payload["jobId"]
    script_id = payload["scriptId"]
    voice_id = payload.get("voiceId", "default")
    speaking_style = payload.get("speakingStyle", "normal")

    try:
        logger.info("[job:generate_video] Starting job %s", job_id)

        await report_status(job_id, "processing_script")
        logger.info("[job:generate_video] Script already prepared (from chat AI)")

        scene_data = await fetch_scenes(script_id, job_id)
        if not scene_data or not scene_data.get("scenes"):
            await report_fail(job_id, "No scenes found for script")
            return

        scenes = scene_data["scenes"]
        logger.info(
            "[job:generate_video] Fetched %d scenes for job %s",
            len(scenes),
            job_id,
        )

        await report_status(job_id, "generating_voice")
        audio_results = await generate_scene_audio(
            scenes=scenes,
            voice_id=voice_id,
            job_id=job_id,
        )

        failed_scenes = [r for r in audio_results if not r["success"]]
        if failed_scenes:
            failed_ids = [str(r["order"]) for r in failed_scenes]
            await report_fail(
                job_id,
                f"Voice generation failed for scenes: {', '.join(failed_ids)}",
            )
            return

        logger.info(
            "[job:generate_video] Voice generation complete for job %s",
            job_id,
        )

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
