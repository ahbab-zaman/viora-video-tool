import asyncio
import os
import tempfile

import httpx

from core.logging import get_logger

logger = get_logger("ffmpeg_service")

try:
    import imageio_ffmpeg
    _DEFAULT_FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
except Exception:
    _DEFAULT_FFMPEG = "ffmpeg"

_FFMPEG_BINARY = os.getenv("FFMPEG_BINARY", _DEFAULT_FFMPEG)
_TIMEOUT = httpx.Timeout(60.0, connect=10.0)


async def _download_file(url: str, output_path: str) -> bool:
    try:
        async with httpx.AsyncClient(timeout=_TIMEOUT) as client:
            resp = await client.get(url)
            if resp.status_code != 200:
                logger.error(
                    "[ffmpeg_service] Download failed: %s returned %d",
                    url[:80],
                    resp.status_code,
                )
                return False
            with open(output_path, "wb") as f:
                f.write(resp.content)
            logger.info(
                "[ffmpeg_service] Downloaded %s -> %s (%d bytes)",
                url[:60],
                output_path,
                len(resp.content),
            )
            return True
    except Exception:
        logger.exception("[ffmpeg_service] Failed to download %s", url[:80])
        return False


async def _run_ffmpeg(args: list[str]) -> bool:
    logger.info("[ffmpeg_service] Running: ffmpeg %s", " ".join(args))
    try:
        proc = await asyncio.create_subprocess_exec(
            _FFMPEG_BINARY,
            *args,
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE,
        )
        stdout, stderr = await proc.communicate()

        if proc.returncode != 0:
            error_output = stderr.decode("utf-8", errors="replace").strip()
            logger.error(
                "[ffmpeg_service] FFmpeg exited with code %d: %s",
                proc.returncode,
                error_output[-500:],
            )
            return False
        return True
    except FileNotFoundError:
        logger.error("[ffmpeg_service] FFmpeg binary not found at: %s", _FFMPEG_BINARY)
        return False
    except Exception:
        logger.exception("[ffmpeg_service] Unexpected error running FFmpeg")
        return False


async def concatenate_videos(
    video_urls: list[str],
    output_path: str,
) -> bool:
    if not video_urls:
        logger.error("[ffmpeg_service] No video URLs to concatenate")
        return False

    if len(video_urls) == 1:
        return await _download_file(video_urls[0], output_path)

    temp_dir = tempfile.mkdtemp(prefix="viora_render_")
    segment_paths = [
        os.path.join(temp_dir, f"segment_{i:04d}.mp4")
        for i in range(len(video_urls))
    ]

    download_tasks = [
        _download_file(url, segment_paths[i])
        for i, url in enumerate(video_urls)
    ]

    download_results = await asyncio.gather(*download_tasks)

    if not all(download_results):
        logger.error("[ffmpeg_service] One or more video segments failed to download")
        return False

    concat_file = os.path.join(temp_dir, "concat.txt")
    with open(concat_file, "w") as f:
        for path in segment_paths:
            f.write(f"file '{path}'\n")

    args = [
        "-y",
        "-f", "concat",
        "-safe", "0",
        "-i", concat_file,
        "-c", "copy",
        output_path,
    ]

    success = await _run_ffmpeg(args)

    for path in segment_paths:
        try:
            os.remove(path)
        except OSError:
            pass
    try:
        os.remove(concat_file)
        os.rmdir(temp_dir)
    except OSError:
        pass

    return success


async def render_video(
    avatar_results: list[dict],
    job_id: str,
) -> str | None:
    sorted_avatars = sorted(
        [r for r in avatar_results if r["success"]],
        key=lambda r: r["order"],
    )

    if not sorted_avatars:
        logger.error("[ffmpeg_service] No successful avatar results to render")
        return None

    video_urls = [r["videoUrl"] for r in sorted_avatars]
    output_dir = tempfile.mkdtemp(prefix=f"viora_render_{job_id}_")
    output_path = os.path.join(output_dir, "final_video.mp4")

    logger.info(
        "[ffmpeg_service] Rendering %d segments into final video",
        len(video_urls),
    )

    success = await concatenate_videos(video_urls, output_path)

    if not success or not os.path.isfile(output_path):
        logger.error("[ffmpeg_service] Failed to render final video")
        return None

    file_size = os.path.getsize(output_path)
    logger.info(
        "[ffmpeg_service] Final video rendered: %s (%d bytes)",
        output_path,
        file_size,
    )

    return output_path


async def audio_to_video(audio_path: str) -> str | None:
    """Wrap an audio file into a silent-black-frame MP4.

    Used as a free stub when SKIP_AVATAR=true so the full pipeline
    (render → upload) can run without Replicate credits.
    """
    output_dir = tempfile.mkdtemp(prefix="viora_stub_")
    output_path = os.path.join(output_dir, "stub_video.mp4")

    # lavfi black video + the real audio, encoded to a streamable MP4
    args = [
        "-y",
        "-f", "lavfi", "-i", "color=c=black:s=256x256:r=25",
        "-i", audio_path,
        "-shortest",
        "-c:v", "libx264", "-tune", "stillimage", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "128k",
        output_path,
    ]

    logger.info("[ffmpeg_service] Creating stub video from audio: %s", audio_path)
    success = await _run_ffmpeg(args)

    if not success or not os.path.isfile(output_path):
        logger.error("[ffmpeg_service] Failed to create stub video from audio")
        return None

    logger.info(
        "[ffmpeg_service] Stub video created: %s (%d bytes)",
        output_path,
        os.path.getsize(output_path),
    )
    return output_path
