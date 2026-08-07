"""Main FastAPI Application Entry Point."""

from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse, JSONResponse
from app.config import settings
from app.core.logging import logger
from app.core.exceptions import ASLBaseException, asl_exception_handler, global_exception_handler
from app.models.cnn_model import ModelManager
from app.api.routes import router as api_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """FastAPI Lifespan Context Manager: Handles application startup and shutdown events."""
    logger.info("Starting ASL Detection API server...")
    logger.info(f"Initializing & loading TensorFlow model from {settings.MODEL_PATH}...")
    try:
        ModelManager.load_model_and_classes()
        logger.info("Model pre-warming complete! API server ready for requests.")
    except Exception as e:
        logger.error(f"Error during startup model loading: {e}", exc_info=True)

    yield  # Application runs while yielded

    logger.info("Shutting down ASL Detection API server...")


app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="Production-Grade FastAPI Backend for Realtime American Sign Language (ASL) Alphabet Detection & Classification.",
    docs_url="/docs",
    redoc_url="/redoc",
    lifespan=lifespan
)

# CORS Middleware Setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Custom Exception Handlers
app.add_exception_handler(ASLBaseException, asl_exception_handler)
app.add_exception_handler(Exception, global_exception_handler)

# Include API Router
app.include_router(api_router, prefix=settings.API_PREFIX)


@app.get("/", include_in_schema=False)
async def root():
    """Redirect root path to interactive Swagger API documentation."""
    return RedirectResponse(url="/docs")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG
    )
