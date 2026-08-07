"""Backward compatible preprocessing module."""

import numpy as np
from app.services.preprocessing_service import PreprocessingService


def preprocess_image(image_path: str) -> np.ndarray:
    """Preprocesses image from path for model inference (RGB + normalized)."""
    return PreprocessingService.preprocess_file_path(image_path)
