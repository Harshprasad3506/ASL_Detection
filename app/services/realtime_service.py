"""Realtime Webcam Stream Processing, Frame Skipping, Debouncing, and Stabilization Service."""

import time
import cv2
import numpy as np
from collections import deque, Counter
from typing import Dict, Any, Optional, Tuple
from app.config import settings
from app.core.logging import logger
from app.services.preprocessing_service import PreprocessingService
from app.services.inference_service import InferenceService
from app.schemas.prediction import FramePredictResponse


class RealtimeStreamManager:
    """
    Manages realtime camera stream predictions with temporal prediction smoothing,
    debouncing, confidence thresholding, frame rate tracking, and frame skipping.
    """

    def __init__(self, buffer_size: int = settings.REALTIME_BUFFER_SIZE):
        self.buffer_size = buffer_size
        self.history_buffer = deque(maxlen=buffer_size)
        self.frame_count = 0
        self.last_frame_time = time.perf_counter()
        self.fps = 0.0
        self.last_stable_prediction = "nothing"

    def reset_buffer(self) -> None:
        """Clears frame history buffer."""
        self.history_buffer.clear()
        self.frame_count = 0
        self.last_stable_prediction = "nothing"

    def update_fps(self) -> float:
        """Calculates moving average frames-per-second."""
        now = time.perf_counter()
        delta = now - self.last_frame_time
        self.last_frame_time = now
        if delta > 0:
            current_fps = 1.0 / delta
            # Exponential moving average smoothing for FPS
            self.fps = 0.8 * self.fps + 0.2 * current_fps if self.fps > 0 else current_fps
        return round(self.fps, 1)

    def process_frame_base64(
        self,
        base64_str: str,
        reset_history: bool = False
    ) -> FramePredictResponse:
        """
        Preprocesses incoming base64 webcam frame, runs inference,
        applies temporal debouncing, and estimates stream performance.
        """
        if reset_history:
            self.reset_buffer()

        self.frame_count += 1
        fps = self.update_fps()

        # Frame Skipping check
        if settings.FRAME_SKIP_COUNT > 0 and (self.frame_count % (settings.FRAME_SKIP_COUNT + 1)) != 0:
            return FramePredictResponse(
                success=True,
                predicted_label=self.history_buffer[-1] if self.history_buffer else "nothing",
                confidence=0.0,
                stable_label=self.last_stable_prediction,
                is_stable=True,
                fps=fps,
                inference_time_ms=0.0
            )

        start_time = time.perf_counter()

        # 1. Preprocess Base64 Image payload to RGB 64x64 batch
        image_batch = PreprocessingService.preprocess_base64_string(base64_str)

        # 2. Run Inference
        label, confidence, top_candidates, inference_ms = InferenceService.predict_image_batch(image_batch)

        # 3. Confidence Filtering: Ignore weak/noisy predictions
        if confidence >= settings.CONFIDENCE_THRESHOLD:
            self.history_buffer.append(label)
        else:
            self.history_buffer.append("nothing")

        # 4. Debouncing & Temporal Smoothing (Majority voting across history window)
        stable_label, is_stable = self._calculate_stable_label()

        total_ms = (time.perf_counter() - start_time) * 1000.0

        return FramePredictResponse(
            success=True,
            predicted_label=label,
            confidence=round(confidence, 4),
            stable_label=stable_label,
            is_stable=is_stable,
            fps=fps,
            inference_time_ms=round(total_ms, 2)
        )

    def _calculate_stable_label(self) -> Tuple[str, bool]:
        """
        Performs majority vote debouncing over recent prediction buffer.
        Returns (stable_label, is_stable).
        """
        if not self.history_buffer:
            return "nothing", False

        counts = Counter(self.history_buffer)
        most_common_label, count = counts.most_common(1)[0]

        # Calculate stability fraction
        stability_ratio = count / len(self.history_buffer)
        is_stable = stability_ratio >= settings.REALTIME_DEBOUNCE_THRESHOLD

        if is_stable:
            self.last_stable_prediction = most_common_label

        return self.last_stable_prediction, is_stable


# Global realtime stream manager instance
realtime_manager = RealtimeStreamManager()
