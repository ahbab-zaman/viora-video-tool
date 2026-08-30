import asyncio
import contextlib
import os
import shutil
import tempfile

from core.config import PIPER_BINARY, PIPER_MODELS_DIR
from core.logging import get_logger

logger = get_logger("piper_service")

# Limit concurrent TTS processes/requests
_TTS_SEMAPHORE = asyncio.Semaphore(2)

VOICE_MAP_EDGE = {
    "en_us_amy": "en-US-JennyNeural",
    "en_us_ryan": "en-US-GuyNeural",
    "en_us_lessac": "en-US-AriaNeural",
    "en_us_danny": "en-US-ChristopherNeural",
    "default": "en-US-JennyNeural",
}

RATE_MAP = {
    "fast": "+20%",
    "slow": "-20%",
    "conversational": "+0%",
    "formal": "-5%",
    "enthusiastic": "+15%",
    "storytelling": "-10%",
    "normal": "+0%",
}


@contextlib.asynccontextmanager
async def _temp_audio_dir(job_id: str):
    """Create a temp directory for audio files and guarantee cleanup on exit."""
    output_dir = tempfile.mkdtemp(prefix=f"viora_audio_{job_id}_")
    try:
        yield output_dir
    finally:
        shutil.rmtree(output_dir, ignore_errors=True)
        logger.debug("[piper_service] Cleaned up temp dir: %s", output_dir)


def _has_local_piper(voice_id: str) -> tuple[bool, str]:
    if not shutil.which(PIPER_BINARY) and not os.path.isfile(PIPER_BINARY):
        return False, ""
    model_path = os.path.join(PIPER_MODELS_DIR, f"{voice_id}.onnx")
    if os.path.isfile(model_path):
        return True, model_path
    return False, ""


async def _generate_with_edge_tts(text: str, voice_id: str, speaking_style: str, output_path: str) -> bool:
    try:
        import edge_tts

        edge_voice = VOICE_MAP_EDGE.get(voice_id, "en-US-JennyNeural")
        rate = RATE_MAP.get(speaking_style, "+0%")

        logger.info(
            "[piper_service] Generating audio via Neural TTS: voice=%s rate=%s chars=%d",
            edge_voice,
            rate,
            len(text),
        )

        communicate = edge_tts.Communicate(text, edge_voice, rate=rate)
        await communicate.save(output_path)

        if os.path.isfile(output_path) and os.path.getsize(output_path) > 0:
            logger.info("[piper_service] Audio generated: %s (%d bytes)", output_path, os.path.getsize(output_path))
            return True
        return False
    except Exception:
        logger.exception("[piper_service] Failed to generate audio with edge_tts")
        return False


async def generate_audio(
    text: str,
    voice_id: str,
    speaking_style: str,
    output_path: str,
) -> bool:
    async with _TTS_SEMAPHORE:
        has_local, model_path = _has_local_piper(voice_id)

        if has_local:
            try:
                cmd = f'{PIPER_BINARY} --model "{model_path}" --output_file "{output_path}"'
                proc = await asyncio.create_subprocess_shell(
                    cmd,
                    stdin=asyncio.subprocess.PIPE,
                    stdout=asyncio.subprocess.PIPE,
                    stderr=asyncio.subprocess.PIPE,
                )
                stdout, stderr = await proc.communicate(input=text.encode("utf-8"))

                if proc.returncode == 0 and os.path.isfile(output_path):
                    logger.info("[piper_service] Local Piper audio generated: %s", output_path)
                    return True
            except Exception:
                logger.warning("[piper_service] Local Piper failed, falling back to Neural TTS")

        # Neural TTS fallback
        return await _generate_with_edge_tts(text, voice_id, speaking_style, output_path)


async def _generate_single_scene_audio(
    scene: dict,
    voice_id: str,
    output_dir: str,
) -> dict:
    order = scene["order"]
    scene_id = scene["id"]
    output_file = os.path.join(output_dir, f"scene_{order}.mp3")

    success = await generate_audio(
        text=scene["text"],
        voice_id=voice_id,
        speaking_style=scene.get("speakingStyle", "normal"),
        output_path=output_file,
    )

    if not success:
        logger.warning(
            "[piper_service] Failed to generate audio for scene %d",
            order,
        )

    return {
        "sceneId": scene_id,
        "order": order,
        "audioPath": output_file if success else None,
        "success": success,
    }


@contextlib.asynccontextmanager
async def temp_audio_dir(job_id: str):
    """Public context manager: create a temp dir for audio files and clean up on exit.

    Callers that need audio files to outlive generate_scene_audio (e.g. to
    upload them to Cloudinary) should open this context themselves and pass
    the resulting output_dir into generate_scene_audio.
    """
    output_dir = tempfile.mkdtemp(prefix=f"viora_audio_{job_id}_")
    try:
        yield output_dir
    finally:
        shutil.rmtree(output_dir, ignore_errors=True)
        logger.debug("[piper_service] Cleaned up temp dir: %s", output_dir)


async def generate_scene_audio(
    scenes: list[dict],
    voice_id: str,
    job_id: str,
    output_dir: str,
) -> list[dict]:
    tasks = [
        _generate_single_scene_audio(
            scene=scene,
            voice_id=voice_id,
            output_dir=output_dir,
        )
        for scene in scenes
    ]

    results = await asyncio.gather(*tasks)
    sorted_results = sorted(list(results), key=lambda r: r["order"])

    succeeded = sum(1 for r in sorted_results if r["success"])
    logger.info(
        "[piper_service] Generated audio for %d/%d scenes in job %s",
        succeeded,
        len(scenes),
        job_id,
    )

    return sorted_results
