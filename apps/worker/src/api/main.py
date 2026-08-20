from fastapi import FastAPI

from core.logging import configure_logging

configure_logging()


def create_app() -> FastAPI:
    app = FastAPI(title="Viora Worker", version="0.1.0")
    return app


app = create_app()


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}