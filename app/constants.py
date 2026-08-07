"""ASL Detection System Constants."""

import os

# Standard ASL Alphabet Classes (29 classes)
ASL_CLASSES = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
    "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T",
    "U", "V", "W", "X", "Y", "Z", "del", "nothing", "space"
]

DEFAULT_IMG_SIZE = (64, 64)
DEFAULT_IMG_CHANNELS = 3
DEFAULT_CONFIDENCE_THRESHOLD = 0.40
REALTIME_SMOOTHING_WINDOW = 5
MAX_BATCH_SIZE = 32
ALLOWED_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".webp"}
