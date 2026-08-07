"""Model Inference Service."""

import time
import numpy as np
from typing import List, Dict, Any, Tuple
from app.config import settings
from app.core.logging import logger
from app.core.exceptions import PredictionFailedException, ModelNotReadyException
from app.models.cnn_model import ModelManager
from app.schemas.prediction import PredictResponse, CandidatePrediction, BatchPredictResponse, BatchPredictItemResponse


class InferenceService:
    """Handles model execution, top-k candidate ranking, confidence thresholding, and timing metrics."""

    @classmethod
    def predict_image_batch(
        cls,
        image_batch: np.ndarray,
        top_k: int = 3
    ) -> Tuple[str, float, List[CandidatePrediction], float]:
        """
        Executes model inference on a preprocessed batch tensor.
        Returns (predicted_label, confidence, top_k_candidates, inference_time_ms).
        """
        model = ModelManager.get_model()
        index_to_class = ModelManager.get_class_mapping()

        if model is None or index_to_class is None:
            raise ModelNotReadyException("Model is not initialized.")

        try:
            start_time = time.perf_counter()
            
            # Predict softmax probabilities
            predictions = model.predict(image_batch, verbose=0)
            
            elapsed_ms = (time.perf_counter() - start_time) * 1000.0

            probs = predictions[0]  # First item in batch
            top_indices = np.argsort(probs)[::-1][:top_k]

            predicted_idx = int(top_indices[0])
            predicted_label = index_to_class.get(predicted_idx, "Unknown")
            confidence = float(probs[predicted_idx])

            # Build top-K list
            top_candidates = []
            for idx in top_indices:
                class_idx = int(idx)
                class_label = index_to_class.get(class_idx, "Unknown")
                class_conf = float(probs[class_idx])
                top_candidates.append(
                    CandidatePrediction(
                        label=class_label,
                        confidence=class_conf,
                        percentage=f"{class_conf * 100.0:.2f}%"
                    )
                )

            return predicted_label, confidence, top_candidates, elapsed_ms

        except Exception as e:
            logger.error(f"Inference execution error: {e}", exc_info=True)
            raise PredictionFailedException(f"Model prediction failed: {str(e)}")

    @classmethod
    def predict_single(cls, image_batch: np.ndarray) -> PredictResponse:
        """Executes prediction and returns formatted PredictResponse schema."""
        label, confidence, top_candidates, elapsed_ms = cls.predict_image_batch(image_batch)

        is_confident = confidence >= settings.CONFIDENCE_THRESHOLD

        return PredictResponse(
            success=True,
            predicted_label=label,
            confidence=confidence,
            confidence_percentage=f"{confidence * 100.0:.2f}%",
            is_confident=is_confident,
            top_candidates=top_candidates,
            inference_time_ms=round(elapsed_ms, 2)
        )
