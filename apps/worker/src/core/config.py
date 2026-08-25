import os

WEB_INTERNAL_URL = os.getenv("WEB_INTERNAL_URL", "http://localhost:3000")
WORKER_CALLBACK_SECRET = os.getenv("WORKER_CALLBACK_SECRET", "")
REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379")
CLOUDINARY_CLOUD_NAME = os.getenv("CLOUDINARY_CLOUD_NAME", "")
CLOUDINARY_API_KEY = os.getenv("CLOUDINARY_API_KEY", "")
CLOUDINARY_API_SECRET = os.getenv("CLOUDINARY_API_SECRET", "")
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
REPLICATE_API_TOKEN = os.getenv("REPLICATE_API_TOKEN", "")
PIPER_BINARY = os.getenv("PIPER_BINARY", "piper")
PIPER_MODELS_DIR = os.getenv("PIPER_MODELS_DIR", "models/piper")