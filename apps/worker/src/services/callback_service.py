import httpx
from core.config import WEB_INTERNAL_URL, WORKER_CALLBACK_SECRET
from core.logging import get_logger

logger = get_logger("callback_service")

_TIMEOUT = httpx.Timeout(10.0, connect=5.0)


async def _post(path: str, payload: dict) -> dict | bool:
    url = f"{WEB_INTERNAL_URL}{path}"
    headers = {"x-worker-secret": WORKER_CALLBACK_SECRET}
    try:
        async with httpx.AsyncClient(timeout=_TIMEOUT) as client:
            resp = await client.post(url, json=payload, headers=headers)
            if resp.status_code == 200:
                return resp.json()
            logger.warning(
                "[callback_service] %s returned %d: %s",
                path,
                resp.status_code,
                resp.text[:200],
            )
            return False
    except Exception:
        logger.exception("[callback_service] Failed to POST %s", path)
        return False


async def report_status(job_id: str, status: str) -> bool:
    logger.info("[callback_service] Reporting status %s for job %s", status, job_id)
    result = await _post(
        f"/api/internal/jobs/{job_id}/status",
        {"status": status},
    )
    return isinstance(result, dict) and result.get("success", False)


async def report_complete(job_id: str, video_url: str, video_id: str) -> bool:
    logger.info("[callback_service] Reporting complete for job %s", job_id)
    result = await _post(
        f"/api/internal/jobs/{job_id}/complete",
        {"videoUrl": video_url, "videoId": video_id},
    )
    return isinstance(result, dict) and result.get("success", False)


async def report_fail(job_id: str, error_message: str) -> bool:
    logger.info("[callback_service] Reporting fail for job %s", job_id)
    result = await _post(
        f"/api/internal/jobs/{job_id}/fail",
        {"error": error_message},
    )
    return isinstance(result, dict) and result.get("success", False)


async def fetch_scenes(script_id: str, job_id: str) -> dict | None:
    logger.info("[callback_service] Fetching scenes for script %s", script_id)
    result = await _post(
        "/api/internal/scenes/fetch",
        {"scriptId": script_id, "jobId": job_id},
    )
    if isinstance(result, dict) and result.get("success"):
        return result.get("data")
    logger.warning("[callback_service] Failed to fetch scenes for script %s", script_id)
    return None
