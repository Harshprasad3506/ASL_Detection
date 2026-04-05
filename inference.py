import json
import numpy as np
from tensorflow.keras.models import load_model
from preprocessing import preprocess_image
import config

model = load_model(config.MODEL_PATH)

with open(config.CLASS_PATH, "r") as f:
    class_dict = json.load(f)

class_names = {v: k for k, v in class_dict.items()}

def predict(image_path):
    img = preprocess_image(image_path)

    pred = model.predict(img)
    class_id = np.argmax(pred)

    return class_names[class_id]
