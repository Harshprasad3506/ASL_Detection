"""ASL Model Evaluation Script."""

import os
import sys
import numpy as np
from sklearn.metrics import classification_report, accuracy_score, confusion_matrix

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.config import settings
from app.core.logging import logger
from app.models.cnn_model import ModelManager
from app.services.preprocessing_service import PreprocessingService
from app.services.inference_service import InferenceService


def evaluate_model():
    """Evaluates trained ASL model performance against test images in TEST_DIR."""
    logger.info(f"Evaluating ASL Model against test directory: {settings.TEST_DIR}")
    
    if not os.path.exists(settings.TEST_DIR):
        logger.error(f"Test directory not found at {settings.TEST_DIR}")
        return

    model, index_to_class = ModelManager.load_model_and_classes()
    class_to_index = {v: k for k, v in index_to_class.items()}

    y_true = []
    y_pred = []
    filenames = []

    for fname in os.listdir(settings.TEST_DIR):
        if fname.endswith((".jpg", ".jpeg", ".png")):
            file_path = os.path.join(settings.TEST_DIR, fname)
            true_label = fname.split("_")[0]

            if true_label in class_to_index:
                try:
                    img_batch = PreprocessingService.preprocess_file_path(file_path)
                    res = InferenceService.predict_single(img_batch)

                    y_true.append(true_label)
                    y_pred.append(res.predicted_label)
                    filenames.append(fname)
                except Exception as e:
                    logger.warning(f"Error evaluating test image '{fname}': {e}")

    if not y_true:
        logger.warning("No valid test images matching class dictionary were found.")
        return

    acc = accuracy_score(y_true, y_pred)
    report = classification_report(y_true, y_pred, zero_division=0)

    print("=" * 60)
    print(f"ASL MODEL EVALUATION RESULTS (Total Test Images: {len(y_true)})")
    print("=" * 60)
    print(f"Overall Accuracy: {acc * 100.0:.2f}%\n")
    print("Classification Report:")
    print(report)
    print("=" * 60)

    return acc, report


if __name__ == "__main__":
    evaluate_model()
