"""FastAPI Route Definitions for Health, Model Meta, Predict, Batch Predict, and Realtime Stream."""

import time
from typing import List
from fastapi import APIRouter, File, UploadFile, HTTPException, Query, status
from app.config import settings
from app.core.logging import logger
from app.core.exceptions import InvalidImageException
from app.models.cnn_model import ModelManager
from app.services.preprocessing_service import PreprocessingService
from app.services.inference_service import InferenceService
from app.services.realtime_service import realtime_manager
from app.schemas.prediction import (
    PredictResponse,
    BatchPredictResponse,
    BatchPredictItemResponse,
    FramePredictRequest,
    FramePredictResponse,
    ModelInfoResponse,
    HealthResponse
)

router = APIRouter()
SERVER_START_TIME = time.time()


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="System Health & Readiness Check",
    tags=["System"]
)
async def health_check():
    """Returns application health status, uptime, and model loading state."""
    model_loaded = ModelManager.is_loaded()
    num_classes = len(ModelManager.get_class_mapping()) if model_loaded else 0
    uptime = time.time() - SERVER_START_TIME

    return HealthResponse(
        status="ok" if model_loaded else "degraded",
        version=settings.VERSION,
        model_loaded=model_loaded,
        num_classes=num_classes,
        uptime_seconds=round(uptime, 2)
    )


@router.get(
    "/model/info",
    response_model=ModelInfoResponse,
    summary="Retrieve ASL ML Model Metadata",
    tags=["Model"]
)
async def get_model_info():
    """Returns active model details, input shape, class count, and full list of ASL labels."""
    is_loaded = ModelManager.is_loaded()
    class_map = ModelManager.get_class_mapping()
    classes_list = [class_map[i] for i in sorted(class_map.keys())]

    return ModelInfoResponse(
        success=True,
        model_name="ASL_CNN_Classifier",
        input_shape=[settings.IMG_HEIGHT, settings.IMG_WIDTH, settings.IMG_CHANNELS],
        num_classes=len(classes_list),
        classes=classes_list,
        confidence_threshold=settings.CONFIDENCE_THRESHOLD,
        is_loaded=is_loaded
    )


@router.post(
    "/predict",
    response_model=PredictResponse,
    summary="Predict Single Image Sign Language Gesture",
    tags=["Prediction"]
)
async def predict_single_image(
    file: UploadFile = File(..., description="Uploaded image file (JPG, PNG, WebP)")
):
    """
    Accepts an uploaded sign language image file, preprocesses it to RGB 64x64,
    executes CNN model inference, and returns predicted ASL label with top candidates.
    """
    if not file or not file.filename:
        raise InvalidImageException("No file provided in request payload.")

    try:
        content = await file.read()
        if len(content) == 0:
            raise InvalidImageException("Uploaded file payload is 0 bytes.")

        # Preprocess bytes
        image_batch = PreprocessingService.preprocess_image_bytes(content)

        # Run Prediction
        response = InferenceService.predict_single(image_batch)
        logger.info(f"Predict success file='{file.filename}': label='{response.predicted_label}' ({response.confidence_percentage})")

        return response

    except InvalidImageException:
        raise
    except Exception as e:
        logger.error(f"Error predicting image file {file.filename}: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Inference execution failed: {str(e)}"
        )


@router.post(
    "/predict/batch",
    response_model=BatchPredictResponse,
    summary="Predict Batch of Sign Language Images",
    tags=["Prediction"]
)
async def predict_batch_images(
    files: List[UploadFile] = File(..., description="List of image files to classify")
):
    """Performs bulk inference on multiple uploaded sign language images."""
    if not files:
        raise InvalidImageException("No files uploaded for batch prediction.")

    start_batch_time = time.perf_counter()
    batch_results: List[BatchPredictItemResponse] = []

    for file in files:
        try:
            content = await file.read()
            image_batch = PreprocessingService.preprocess_image_bytes(content)
            res = InferenceService.predict_single(image_batch)

            batch_results.append(
                BatchPredictItemResponse(
                    filename=file.filename,
                    predicted_label=res.predicted_label,
                    confidence=res.confidence,
                    confidence_percentage=res.confidence_percentage,
                    is_confident=res.is_confident
                )
            )
        except Exception as e:
            logger.warning(f"Batch prediction item failure file={file.filename}: {e}")
            batch_results.append(
                BatchPredictItemResponse(
                    filename=file.filename,
                    predicted_label="error",
                    confidence=0.0,
                    confidence_percentage="0.0%",
                    is_confident=False
                )
            )

    elapsed_ms = (time.perf_counter() - start_batch_time) * 1000.0

    return BatchPredictResponse(
        success=True,
        total_processed=len(files),
        predictions=batch_results,
        total_time_ms=round(elapsed_ms, 2)
    )


@router.post(
    "/predict/frame",
    response_model=FramePredictResponse,
    summary="Predict Realtime Camera Frame Stream",
    tags=["Realtime"]
)
async def predict_realtime_frame(payload: FramePredictRequest):
    """
    Realtime webcam stream endpoint.
    Accepts Base64 image payload, performs frame preprocessing, runs model inference,
    applies temporal debouncing over frame history queue, and tracks stream FPS.
    """
    if not payload.image_base64:
        raise InvalidImageException("Missing Base64 image frame.")

    try:
        response = realtime_manager.process_frame_base64(
            base64_str=payload.image_base64,
            reset_history=payload.reset_history
        )
        return response

    except InvalidImageException:
        raise
    except Exception as e:
        logger.error(f"Realtime frame endpoint error: {e}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Frame processing failed: {str(e)}"
        )


@router.get(
    "/analytics/summary",
    summary="Retrieve Realtime System Analytics Summary",
    tags=["Analytics"]
)
async def get_analytics_summary():
    """Returns aggregated system runtime statistics and health metrics for dashboard."""
    is_loaded = ModelManager.is_loaded()
    uptime = time.time() - SERVER_START_TIME

    return {
        "success": True,
        "server_status": "ok" if is_loaded else "degraded",
        "uptime_seconds": round(uptime, 2),
        "model_name": "ASL_CNN_Classifier",
        "num_classes": 29,
        "input_shape": [settings.IMG_HEIGHT, settings.IMG_WIDTH, settings.IMG_CHANNELS],
        "total_frames_processed": realtime_manager.frame_count,
        "current_fps": realtime_manager.fps,
        "confidence_threshold": settings.CONFIDENCE_THRESHOLD,
    }

