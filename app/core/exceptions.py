"""Custom Exception Definitions and Exception Handlers."""

from fastapi import Request, status
from fastapi.responses import JSONResponse
from app.core.logging import logger


class ASLBaseException(Exception):
    """Base exception class for ASL Detection Backend."""
    def __init__(self, message: str, status_code: int = status.HTTP_500_INTERNAL_SERVER_ERROR):
        self.message = message
        self.status_code = status_code
        super().__init__(self.message)


class ModelNotReadyException(ASLBaseException):
    """Raised when the ML model fails to load or is not ready."""
    def __init__(self, message: str = "Machine learning model is not ready or failed to load."):
        super().__init__(message=message, status_code=status.HTTP_503_SERVICE_UNAVAILABLE)


class InvalidImageException(ASLBaseException):
    """Raised when uploaded image is invalid, corrupted, or unsupported."""
    def __init__(self, message: str = "Invalid image payload or corrupted image file."):
        super().__init__(message=message, status_code=status.HTTP_400_BAD_REQUEST)


class PredictionFailedException(ASLBaseException):
    """Raised when model inference fails."""
    def __init__(self, message: str = "Model prediction execution failed."):
        super().__init__(message=message, status_code=status.HTTP_500_INTERNAL_SERVER_ERROR)


async def asl_exception_handler(request: Request, exc: ASLBaseException):
    """Global exception handler for ASL custom exceptions."""
    logger.error(f"Custom Exception path={request.url.path}: {exc.message}")
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "success": False,
            "error": exc.__class__.__name__,
            "message": exc.message,
            "path": request.url.path,
        },
    )


async def global_exception_handler(request: Request, exc: Exception):
    """Global fallback exception handler."""
    logger.error(f"Unhandled Server Error path={request.url.path}: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={
            "success": False,
            "error": "InternalServerError",
            "message": "An unexpected server error occurred.",
            "details": str(exc) if settings_debug_mode() else None,
            "path": request.url.path,
        },
    )


def settings_debug_mode() -> bool:
    from app.config import settings
    return settings.DEBUG
