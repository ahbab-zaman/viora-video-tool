import asyncio
import signal
import sys
import urllib.parse

from bullmq import Worker

from core.config import REDIS_URL
from core.logging import configure_logging, get_logger
from jobs.generate_video import handle_generate_video

configure_logging()
logger = get_logger("worker")

QUEUE_NAME = "generate-video"

shutdown_event = asyncio.Event()


def _parse_redis_opts(url: str) -> dict:
    """
    Parse a Redis URL (redis:// or rediss://) into the connection-options dict
    that bullmq's Worker constructor expects.
    """
    parsed = urllib.parse.urlparse(url)
    opts: dict = {
        "host": parsed.hostname or "localhost",
        "port": parsed.port or 6379,
    }
    if parsed.password:
        opts["password"] = parsed.password
    if parsed.username and parsed.username != "default":
        opts["username"] = parsed.username
    if parsed.scheme == "rediss":
        opts["ssl"] = True
    return opts


async def process(job, job_token):  # noqa: ARG001
    """Called by the BullMQ worker for every dequeued job."""
    job_name = job.name or "generate-video-v1"
    data = job.data or {}

    logger.info("[worker] Processing job: %s (id=%s)", job_name, data.get("jobId"))

    try:
        await handle_generate_video(data)
    except Exception:
        logger.exception("[worker] Unexpected error processing job %s", data.get("jobId"))
        raise   # let BullMQ mark the job as failed so retries kick in


def handle_signal(sig: int, frame: object) -> None:
    logger.info("[worker] Received signal %s, shutting down", sig)
    shutdown_event.set()


async def main() -> None:
    logger.info("[worker] Starting worker, connecting to Redis: %s", REDIS_URL)

    redis_opts = _parse_redis_opts(REDIS_URL)

    worker = Worker(
        QUEUE_NAME,
        process,
        {
            "connection": redis_opts,
            "concurrency": 2,          # process up to 2 jobs at a time
            "lockDuration": 300_000,   # 5-minute lock — avatar gen can be slow
        },
    )

    logger.info("[worker] Listening on queue: %s", QUEUE_NAME)

    try:
        await shutdown_event.wait()
    finally:
        await worker.close()
        logger.info("[worker] Shutdown complete")


if __name__ == "__main__":
    signal.signal(signal.SIGINT, handle_signal)
    signal.signal(signal.SIGTERM, handle_signal)

    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        pass
