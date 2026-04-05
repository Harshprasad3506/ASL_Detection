import os

BASE_DIR = os.getcwd()

TRAIN_DIR = os.path.join(BASE_DIR, "data/train")
TEST_DIR = os.path.join(BASE_DIR, "data/test")

IMG_SIZE = (64, 64)
BATCH_SIZE = 32
EPOCHS = 15

MODEL_PATH = os.path.join(BASE_DIR, "artifacts/model.h5")
CLASS_PATH = os.path.join(BASE_DIR, "artifacts/class_names.json")
