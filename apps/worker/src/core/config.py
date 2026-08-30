import os
from pathlib import Path

def _load_env_files():
    # Look for .env.local and .env in current dir and parent dirs
    current = Path(__file__).resolve().parent
    search_dirs = [
        current,
        current.parent,           # src
        current.parent.parent,    # worker
        current.parent.parent.parent,       # apps
        current.parent.parent.parent.parent,  # project root (D:\Mini-video-tool)
        Path.cwd(),               # also try the process working directory
    ]
    env_filenames = [".env.local", ".env"]

    for d in search_dirs:
        for fname in env_filenames:
            env_path = d / fname
            if env_path.is_file():
                try:
                    with open(env_path, "r", encoding="utf-8") as f:
                        for line in f:
                            line = line.strip()
                            if not line or line.startswith("#") or "=" not in line:
                                continue
                            key, val = line.split("=", 1)
                            key = key.strip()
                            val = val.strip().strip("'\"")
                            if key not in os.environ:
                                os.environ[key] = val
                except Exception:
                    pass

_load_env_files()

WEB_INTERNAL_URL = os.getenv("WEB_INTERNAL_URL", "http://localhost:3000")
WORKER_CALLBACK_SECRET = os.getenv("WORKER_CALLBACK_SECRET", "")
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")
CLOUDINARY_CLOUD_NAME = os.getenv("CLOUDINARY_CLOUD_NAME") or os.getenv("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME", "")
CLOUDINARY_API_KEY = os.getenv("CLOUDINARY_API_KEY", "")
CLOUDINARY_API_SECRET = os.getenv("CLOUDINARY_API_SECRET", "")
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
REPLICATE_API_TOKEN = os.getenv("REPLICATE_API_TOKEN", "")
PIPER_BINARY = os.getenv("PIPER_BINARY", "piper")
PIPER_MODELS_DIR = os.getenv("PIPER_MODELS_DIR", "models/piper")
SKIP_AVATAR = os.getenv("SKIP_AVATAR", "false").lower() in ("1", "true", "yes")
# D-ID uses a hyphen in the env var name; normalise it here
DID_API_KEY = os.getenv("DID_API_KEY") or os.getenv("D-ID_API_KEY", "")
