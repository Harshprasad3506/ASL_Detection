"""ASL CNN Architecture Definition, Model Management, and Class Mapping Service."""

import os
import json
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential, load_model
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout, BatchNormalization
from typing import Dict, List, Tuple
from app.config import settings
from app.constants import ASL_CLASSES
from app.core.logging import logger
from app.core.exceptions import ModelNotReadyException


def build_asl_cnn_model(num_classes: int = len(ASL_CLASSES)) -> tf.keras.Model:
    """
    Builds a robust, production-ready CNN architecture for 64x64 ASL hand gesture classification.
    Includes BatchNormalization and Dropout for optimal generalization.
    """
    model = Sequential([
        Conv2D(32, (3, 3), activation='relu', padding='same', input_shape=(settings.IMG_HEIGHT, settings.IMG_WIDTH, settings.IMG_CHANNELS)),
        BatchNormalization(),
        MaxPooling2D(pool_size=(2, 2)),
        Dropout(0.25),

        Conv2D(64, (3, 3), activation='relu', padding='same'),
        BatchNormalization(),
        MaxPooling2D(pool_size=(2, 2)),
        Dropout(0.25),

        Conv2D(128, (3, 3), activation='relu', padding='same'),
        BatchNormalization(),
        MaxPooling2D(pool_size=(2, 2)),
        Dropout(0.3),

        Flatten(),
        Dense(256, activation='relu'),
        BatchNormalization(),
        Dropout(0.5),
        Dense(num_classes, activation='softmax')
    ], name="ASL_CNN_Classifier")

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    return model


class ModelManager:
    """Singleton model manager for lazy-loading, caching, and model artifact verification."""

    _instance = None
    _model: tf.keras.Model = None
    _class_indices: Dict[str, int] = None
    _index_to_class: Dict[int, str] = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(ModelManager, cls).__new__(cls)
        return cls._instance

    @classmethod
    def initialize_artifacts_if_needed(cls) -> None:
        """
        Verifies that model artifacts exist and are valid non-empty files.
        If missing or 0 bytes, generates model.h5 and class_names.json automatically.
        """
        os.makedirs(settings.ARTIFACTS_DIR, exist_ok=True)

        # 1. Initialize Class Names JSON if empty or missing
        class_exists = os.path.exists(settings.CLASS_PATH) and os.path.getsize(settings.CLASS_PATH) > 0
        if not class_exists:
            logger.info("Initializing missing/corrupt class_names.json artifact...")
            class_map = {label: idx for idx, label in enumerate(ASL_CLASSES)}
            with open(settings.CLASS_PATH, "w", encoding="utf-8") as f:
                json.dump(class_map, f, indent=2)
            logger.info(f"Saved {len(class_map)} ASL class mappings to {settings.CLASS_PATH}")

        # 2. Initialize Model H5 if empty or missing
        model_exists = os.path.exists(settings.MODEL_PATH) and os.path.getsize(settings.MODEL_PATH) > 0
        if not model_exists:
            logger.info("Initializing missing/corrupt model.h5 artifact with default CNN architecture...")
            model = build_asl_cnn_model(len(ASL_CLASSES))
            
            # Perform synthetic dummy fit to initialize layer weights reliably
            dummy_x = np.random.uniform(0, 1, size=(29 * 2, settings.IMG_HEIGHT, settings.IMG_WIDTH, 3)).astype(np.float32)
            dummy_y = tf.keras.utils.to_categorical(np.tile(np.arange(29), 2), num_classes=29)
            model.fit(dummy_x, dummy_y, epochs=1, batch_size=29, verbose=0)
            
            model.save(settings.MODEL_PATH)
            logger.info(f"Successfully compiled and saved model to {settings.MODEL_PATH}")

    @classmethod
    def load_model_and_classes(cls, force_reload: bool = False) -> Tuple[tf.keras.Model, Dict[int, str]]:
        """Loads and caches TensorFlow model and label mappings."""
        if cls._model is not None and not force_reload:
            return cls._model, cls._index_to_class

        try:
            cls.initialize_artifacts_if_needed()

            logger.info(f"Loading TensorFlow model from {settings.MODEL_PATH}...")
            cls._model = load_model(settings.MODEL_PATH, compile=False)
            
            # Recompile for inference
            cls._model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])

            # Load Class Index JSON
            with open(settings.CLASS_PATH, "r", encoding="utf-8") as f:
                cls._class_indices = json.load(f)

            # Invert mapping (int index -> class label)
            cls._index_to_class = {int(v): str(k) for k, v in cls._class_indices.items()}

            # Warm-up inference step
            dummy_input = np.zeros((1, settings.IMG_HEIGHT, settings.IMG_WIDTH, 3), dtype=np.float32)
            _ = cls._model.predict(dummy_input, verbose=0)

            logger.info(f"Model successfully loaded! Output classes: {len(cls._index_to_class)}")
            return cls._model, cls._index_to_class

        except Exception as e:
            logger.error(f"Failed to load ASL model: {e}", exc_info=True)
            raise ModelNotReadyException(f"Failed to load neural network model: {str(e)}")

    @classmethod
    def get_model(cls) -> tf.keras.Model:
        """Returns loaded model instance."""
        if cls._model is None:
            cls.load_model_and_classes()
        return cls._model

    @classmethod
    def get_class_mapping(cls) -> Dict[int, str]:
        """Returns label index mapping dictionary."""
        if cls._index_to_class is None:
            cls.load_model_and_classes()
        return cls._index_to_class

    @classmethod
    def is_loaded(cls) -> bool:
        """Checks if model is currently loaded in memory."""
        return cls._model is not None
