import asyncio
import json
import signal
import sys

import redis.asyncio as aioredis

from core.config import REDIS_URL
from core.logging import configure_logging, get_logger
from jobs.generate_video import handle_generate_video

configure_logging()
logger = get_logger("worker")

QUEUE_NAME = "generate-video"
POLL_INTERVAL = 1.0

job_handlers = {
    "generate-video-v1": handle_generate_video,
}

shutdown_event = asyncio.Event()


def handle_signal(sig: int, frame: object) -> None:
    logger.info("[worker] Received signal %s, shutting down", sig)
    shutdown_event.set()


async def process_job(raw: bytes | None) -> None:
    if raw is None:
        return

    try:
        entry = json.loads(raw)
        job_name = entry.get("name", "")
        job_data = entry.get("data", {})

        handler = job_handlers.get(job_name)
        if handler is None:
            logger.warning("[worker] Unknown job name: %s", job_name)
            return

        logger.info("[worker] Processing job: %s (id=%s)", job_name, job_data.get("jobId"))
        await handler(job_data)
    except json.JSONDecodeError:
        logger.exception("[worker] Failed to decode job message")
    except Exception:
        logger.exception("[worker] Unexpected error processing job")


async def main() -> None:
    logger.info("[worker] Starting worker, connecting to Redis: %s", REDIS_URL)

    pool = aioredis.ConnectionPool.from_url(REDIS_URL, decode_responses=False)
    r = aioredis.Redis(connection_pool=pool)

    wait_key = f"bull:{QUEUE_NAME}:wait"
    active_key = f"bull:{QUEUE_NAME}:active"

    logger.info("[worker] Listening on queue: %s", wait_key)

    while not shutdown_event.is_set():
        try:
            result = await r.brpop(wait_key, timeout=POLL_INTERVAL)
            if result is None:
                continue

            _queue_name, raw_value = result

            job_entry = json.loads(raw_value)
            job_id = job_entry.get("id", "unknown")

            await r.lpush(active_key, json.dumps(job_entry))

            await process_job(raw_value)

            await r.lrem(active_key, 1, json.dumps(job_entry))

        except asyncio.CancelledError:
            break
        except Exception:
            logger.exception("[worker] Error in main loop")
            await asyncio.sleep(1)

    await r.aclose()
    logger.info("[worker] Shutdown complete")


if __name__ == "__main__":
    signal.signal(signal.SIGINT, handle_signal)
    signal.signal(signal.SIGTERM, handle_signal)

    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        pass
