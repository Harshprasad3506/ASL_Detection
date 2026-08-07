"""Backward compatible inference module."""

from app.services.preprocessing_service import PreprocessingService
from app.services.inference_service import InferenceService


def predict(image_path: str) -> str:
    """Predicts ASL class for an image path (backward compatible interface)."""
    img_batch = PreprocessingService.preprocess_file_path(image_path)
    res = InferenceService.predict_single(img_batch)
    return res.predicted_label
