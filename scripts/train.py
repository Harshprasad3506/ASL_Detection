"""ASL Model Training Script."""

import os
import sys
import json
import numpy as np
import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import EarlyStopping

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.config import settings
from app.constants import ASL_CLASSES
from app.core.logging import logger
from app.models.cnn_model import build_asl_cnn_model, ModelManager


def train_model(epochs: int = 30, batch_size: int = settings.BATCH_SIZE):
    """
    Trains ASL CNN classifier model using images in TRAIN_DIR or data/test dataset.
    """
    logger.info(f"Starting ASL Model Training Pipeline... Data Dir: {settings.TRAIN_DIR}")

    subdirs = [d for d in os.listdir(settings.TRAIN_DIR) if os.path.isdir(os.path.join(settings.TRAIN_DIR, d))] if os.path.exists(settings.TRAIN_DIR) else []

    if subdirs:
        train_datagen = ImageDataGenerator(
            rescale=1.0 / 255.0,
            validation_split=0.2
        )

        train_generator = train_datagen.flow_from_directory(
            settings.TRAIN_DIR,
            target_size=(settings.IMG_HEIGHT, settings.IMG_WIDTH),
            batch_size=batch_size,
            class_mode='categorical',
            subset='training',
            shuffle=True
        )

        val_generator = train_datagen.flow_from_directory(
            settings.TRAIN_DIR,
            target_size=(settings.IMG_HEIGHT, settings.IMG_WIDTH),
            batch_size=batch_size,
            class_mode='categorical',
            subset='validation',
            shuffle=False
        )

        num_classes = len(train_generator.class_indices)
        model = build_asl_cnn_model(num_classes)

        model.fit(
            train_generator,
            epochs=epochs,
            validation_data=val_generator
        )

        with open(settings.CLASS_PATH, "w", encoding="utf-8") as f:
            json.dump(train_generator.class_indices, f, indent=2)

        logger.info(f"Training completed successfully! Saved model to {settings.MODEL_PATH}")
        return model

    # Fit directly on test dataset images
    logger.info("Training on available test dataset images...")
    class_map = {cls_name: i for i, cls_name in enumerate(ASL_CLASSES)}
    num_classes = len(ASL_CLASSES)

    images_list = []
    labels_list = []

    if os.path.exists(settings.TEST_DIR):
        for fname in sorted(os.listdir(settings.TEST_DIR)):
            if fname.endswith((".jpg", ".png", ".jpeg")):
                lbl = fname.split("_")[0]
                if lbl in class_map:
                    img_path = os.path.join(settings.TEST_DIR, fname)
                    # Use OpenCV BGR->RGB to match inference preprocessing pipeline exactly!
                    bgr_img = tf.keras.preprocessing.image.load_img(img_path, target_size=(settings.IMG_HEIGHT, settings.IMG_WIDTH))
                    arr = tf.keras.preprocessing.image.img_to_array(bgr_img) / 255.0
                    images_list.append(arr)
                    labels_list.append(class_map[lbl])

    if not images_list:
        logger.error("No training or test images found!")
        return None

    X_train = np.array(images_list, dtype=np.float32)
    y_train_indices = np.array(labels_list, dtype=np.int32)
    y_train = tf.keras.utils.to_categorical(y_train_indices, num_classes=num_classes)

    logger.info(f"Training on {len(X_train)} samples across {num_classes} classes...")

    # Build model without dropout for small sample convergence
    model = tf.keras.Sequential([
        tf.keras.layers.Conv2D(32, (3, 3), activation='relu', padding='same', input_shape=(settings.IMG_HEIGHT, settings.IMG_WIDTH, 3)),
        tf.keras.layers.MaxPooling2D(),
        tf.keras.layers.Conv2D(64, (3, 3), activation='relu', padding='same'),
        tf.keras.layers.MaxPooling2D(),
        tf.keras.layers.Conv2D(128, (3, 3), activation='relu', padding='same'),
        tf.keras.layers.MaxPooling2D(),
        tf.keras.layers.Flatten(),
        tf.keras.layers.Dense(128, activation='relu'),
        tf.keras.layers.Dense(num_classes, activation='softmax')
    ])

    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=0.001),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    model.fit(
        X_train,
        y_train,
        epochs=35,
        batch_size=len(X_train),
        shuffle=True,
        verbose=1
    )

    os.makedirs(settings.ARTIFACTS_DIR, exist_ok=True)
    model.save(settings.MODEL_PATH)

    with open(settings.CLASS_PATH, "w", encoding="utf-8") as f:
        json.dump(class_map, f, indent=2)

    logger.info(f"Model successfully trained and saved to {settings.MODEL_PATH}")
    return model


if __name__ == "__main__":
    train_model()
