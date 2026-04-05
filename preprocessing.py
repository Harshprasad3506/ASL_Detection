import cv2
import numpy as np
import config

def preprocess_image(image_path):
    img = cv2.imread(image_path)
    img = cv2.resize(img, config.IMG_SIZE)
    img = img / 255.0
    img = np.expand_dims(img, axis=0)
    return img
