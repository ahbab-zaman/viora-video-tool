import asyncio
from services.callback_service import (
    report_status,
    report_complete,
    report_fail,  # used internally by _safe_fail
    fetch_scenes,
)
from services.piper_service import generate_scene_audio, temp_audio_dir
from services.did_service import generate_scene_avatars
from services.ffmpeg_service import render_video
from services.upload_service import upload_video
from core.logging import get_logger

logger = get_logger("jobs.generate_video")


async def _safe_fail(job_id: str, message: str) -> None:
    """Report a job failure without raising, so error-handling itself can't crash."""
    try:
        await report_fail(job_id, message)
    except Exception:
        logger.exception(
            "[job:generate_video] Could not report failure for job %s", job_id
        )


async def handle_generate_video(payload: dict) -> None:
    job_id = payload["jobId"]
    script_id = payload["scriptId"]
    voice_id = payload.get("voiceId", "default")
    speaking_style = payload.get("speakingStyle", "normal")
    presenter_photo_url = payload.get("presenterPhotoUrl", "")

    try:
        logger.info("[job:generate_video] Starting job %s", job_id)

        await report_status(job_id, "processing_script")
        logger.info("[job:generate_video] Script already prepared (from chat AI)")

        scene_data = await fetch_scenes(script_id, job_id)
        if not scene_data or not scene_data.get("scenes"):
            await _safe_fail(job_id, "No scenes found for this script. Please check your project and try again.")
            return

        scenes = scene_data["scenes"]
        logger.info(
            "[job:generate_video] Fetched %d scenes for job %s",
            len(scenes),
            job_id,
        )

        await report_status(job_id, "generating_voice")
        async with temp_audio_dir(job_id) as audio_dir:
            audio_results = await generate_scene_audio(
                scenes=scenes,
                voice_id=voice_id,
                job_id=job_id,
                output_dir=audio_dir,
            )

            failed_scenes = [r for r in audio_results if not r["success"]]
            if failed_scenes:
                failed_ids = [str(r["order"]) for r in failed_scenes]
                await _safe_fail(
                    job_id,
                    f"Voice generation failed for scenes: {', '.join(failed_ids)}",
                )
                return

            logger.info(
                "[job:generate_video] Voice generation complete for job %s",
                job_id,
            )

            await report_status(job_id, "generating_avatar")

            if not presenter_photo_url:
                await _safe_fail(job_id, "No presenter photo was provided. Please upload a photo and try again.")
                return

            avatar_results = await generate_scene_avatars(
                scenes=scenes,
                audio_results=audio_results,
                presenter_photo_url=presenter_photo_url,
                job_id=job_id,
            )

        failed_avatars = [r for r in avatar_results if not r["success"]]
        if failed_avatars:
            failed_ids = [str(r["order"]) for r in failed_avatars]
            # Use the first scene's specific error message if available
            first_error = failed_avatars[0].get("error") or "Avatar generation failed"
            await _safe_fail(
                job_id,
                f"{first_error} (scenes: {', '.join(failed_ids)})",
            )
            return

        logger.info(
            "[job:generate_video] Avatar generation complete for job %s",
            job_id,
        )

        await report_status(job_id, "rendering")
        final_video_path = await render_video(avatar_results, job_id)

        if not final_video_path:
            await _safe_fail(job_id, "Video rendering failed. Please try again.")
            return

        logger.info(
            "[job:generate_video] Rendering complete for job %s",
            job_id,
        )

        await report_status(job_id, "uploading")
        upload_result = await asyncio.to_thread(upload_video, final_video_path, job_id)

        if not upload_result:
            await _safe_fail(job_id, "Video upload failed. Please try again.")
            return


        logger.info(
            "[job:generate_video] Upload complete for job %s: %s",
            job_id,
            upload_result["url"][:80],
        )

        await report_complete(
            job_id,
            video_url=upload_result["url"],
            video_id=upload_result.get("publicId", ""),
        )
        logger.info("[job:generate_video] Job %s completed successfully", job_id)

    except Exception as exc:
        logger.exception("[job:generate_video] Job %s failed with unhandled exception", job_id)
        safe_msg = f"An unexpected error occurred ({type(exc).__name__}). Please try again."
        await _safe_fail(job_id, safe_msg)
