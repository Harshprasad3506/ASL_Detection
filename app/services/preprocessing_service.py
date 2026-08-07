"""Image Preprocessing Service."""

import io
import re
import base64
import cv2
import numpy as np
from PIL import Image
from typing import Tuple, Union
from app.config import settings
from app.core.logging import logger
from app.core.exceptions import InvalidImageException


class PreprocessingService:
    """Handles image loading, color space transformation (BGR->RGB), resizing, and normalization."""

    @staticmethod
    def preprocess_cv2_bgr_image(
        bgr_image: np.ndarray,
        target_size: Tuple[int, int] = (settings.IMG_WIDTH, settings.IMG_HEIGHT)
    ) -> np.ndarray:
        """
        Preprocesses OpenCV BGR image frame to standardized RGB array for model inference.
        Fixes BGR/RGB color channel mismatch.
        """
        if bgr_image is None or not isinstance(bgr_image, np.ndarray) or bgr_image.size == 0:
            raise InvalidImageException("Empty or invalid numpy image array provided.")

        try:
            # 1. Convert BGR to RGB
            if len(bgr_image.shape) == 3 and bgr_image.shape[2] == 3:
                rgb_img = cv2.cvtColor(bgr_image, cv2.COLOR_BGR2RGB)
            elif len(bgr_image.shape) == 2:
                rgb_img = cv2.cvtColor(bgr_image, cv2.COLOR_GRAY2RGB)
            else:
                rgb_img = bgr_image

            # 2. Resize to target dimension (64, 64)
            resized_img = cv2.resize(rgb_img, target_size, interpolation=cv2.INTER_AREA)

            # 3. Normalize pixel values [0.0, 1.0]
            normalized_img = resized_img.astype(np.float32) / 255.0

            # 4. Expand batch dimension -> shape (1, H, W, C)
            batch_img = np.expand_dims(normalized_img, axis=0)

            return batch_img

        except Exception as e:
            logger.error(f"Error preprocessing OpenCV frame: {e}")
            raise InvalidImageException(f"Image preprocessing failed: {str(e)}")

    @classmethod
    def preprocess_image_bytes(
        cls,
        image_bytes: bytes,
        target_size: Tuple[int, int] = (settings.IMG_WIDTH, settings.IMG_HEIGHT)
    ) -> np.ndarray:
        """Decodes raw byte array into preprocessed model batch tensor."""
        if not image_bytes:
            raise InvalidImageException("Image byte payload is empty.")

        try:
            # Load via PIL to guarantee RGB format
            pil_image = Image.open(io.BytesIO(image_bytes))
            pil_image = pil_image.convert("RGB")
            
            # Convert PIL image to numpy array
            rgb_array = np.array(pil_image)
            
            # Resize
            resized_img = cv2.resize(rgb_array, target_size, interpolation=cv2.INTER_AREA)
            
            # Normalize
            normalized_img = resized_img.astype(np.float32) / 255.0
            
            # Expand batch dimension
            batch_img = np.expand_dims(normalized_img, axis=0)
            
            return batch_img

        except Exception as e:
            logger.error(f"Error decoding image bytes: {e}")
            raise InvalidImageException(f"Failed to decode image bytes: {str(e)}")

    @classmethod
    def preprocess_base64_string(
        cls,
        base64_str: str,
        target_size: Tuple[int, int] = (settings.IMG_WIDTH, settings.IMG_HEIGHT)
    ) -> np.ndarray:
        """Decodes Base64 string (data URI or raw base64) into preprocessed model batch tensor."""
        if not base64_str or not isinstance(base64_str, str):
            raise InvalidImageException("Base64 string parameter is missing or invalid.")

        try:
            # Strip data URI prefix (e.g. data:image/jpeg;base64,...)
            if "," in base64_str:
                base64_str = base64_str.split(",", 1)[1]

            image_bytes = base64.b64decode(base64_str)
            return cls.preprocess_image_bytes(image_bytes, target_size=target_size)

        except Exception as e:
            logger.error(f"Error decoding Base64 payload: {e}")
            raise InvalidImageException(f"Failed to decode Base64 image payload: {str(e)}")

    @classmethod
    def preprocess_file_path(
        cls,
        file_path: str,
        target_size: Tuple[int, int] = (settings.IMG_WIDTH, settings.IMG_HEIGHT)
    ) -> np.ndarray:
        """Reads local image file path and returns preprocessed model batch tensor."""
        try:
            bgr_img = cv2.imread(file_path)
            if bgr_img is None:
                raise InvalidImageException(f"Could not read image file at {file_path}")
            return cls.preprocess_cv2_bgr_image(bgr_img, target_size=target_size)
        except Exception as e:
            logger.error(f"Error processing file path '{file_path}': {e}")
            raise InvalidImageException(f"Error reading image file: {str(e)}")
