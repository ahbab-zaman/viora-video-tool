import asyncio
import os
import tempfile

from core.config import PIPER_BINARY, PIPER_MODELS_DIR
from core.logging import get_logger

logger = get_logger("piper_service")

VOICE_SUFFIX_MAP = {
    "normal": "",
    "fast": " --length-scale 0.8",
    "slow": " --length-scale 1.2",
    "conversational": " --length-scale 0.9",
    "formal": " --length-scale 1.0",
    "enthusiastic": " --length-scale 0.85",
    "storytelling": " --length-scale 1.1",
}


def _resolve_model_path(voice_id: str) -> str:
    model_path = os.path.join(PIPER_MODELS_DIR, f"{voice_id}.onnx")
    if os.path.isfile(model_path):
        return model_path
    fallback = os.path.join(PIPER_MODELS_DIR, f"{voice_id}.onnx.json")
    if os.path.isfile(fallback):
        return model_path
    return voice_id


async def generate_audio(
    text: str,
    voice_id: str,
    speaking_style: str,
    output_path: str,
) -> bool:
    model_path = _resolve_model_path(voice_id)
    style_flags = VOICE_SUFFIX_MAP.get(speaking_style, "")

    cmd = f'{PIPER_BINARY} --model "{model_path}"{style_flags} --output_file "{output_path}"'

    logger.info(
        "[piper_service] Generating audio: voice=%s style=%s chars=%d",
        voice_id,
        speaking_style,
        len(text),
    )

    try:
        proc = await asyncio.create_subprocess_shell(
            cmd,
            stdin=asyncio.subprocess.PIPE,
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE,
        )

        stdout, stderr = await proc.communicate(input=text.encode("utf-8"))

        if proc.returncode != 0:
            error_output = stderr.decode("utf-8", errors="replace").strip()
            logger.error(
                "[piper_service] Piper exited with code %d: %s",
                proc.returncode,
                error_output[:500],
            )
            return False

        if not os.path.isfile(output_path):
            logger.error("[piper_service] Output file not created: %s", output_path)
            return False

        file_size = os.path.getsize(output_path)
        logger.info(
            "[piper_service] Audio generated: %s (%d bytes)",
            output_path,
            file_size,
        )
        return True

    except FileNotFoundError:
        logger.error(
            "[piper_service] Piper binary not found at: %s",
            PIPER_BINARY,
        )
        return False
    except Exception:
        logger.exception("[piper_service] Unexpected error generating audio")
        return False


async def _generate_single_scene_audio(
    scene: dict,
    voice_id: str,
    output_dir: str,
) -> dict:
    order = scene["order"]
    scene_id = scene["id"]
    output_file = os.path.join(output_dir, f"scene_{order}.wav")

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


async def generate_scene_audio(
    scenes: list[dict],
    voice_id: str,
    job_id: str,
) -> list[dict]:
    output_dir = tempfile.mkdtemp(prefix=f"viora_audio_{job_id}_")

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
        "[piper_service] Generated audio for %d/%d scenes in job %s (parallel)",
        succeeded,
        len(scenes),
        job_id,
    )

    return sorted_results

