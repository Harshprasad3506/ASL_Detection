import json
import config
from model import build_model
from data_loader import load_data

def train():
    train_data, val_data = load_data()

    num_classes = len(train_data.class_indices)

    model = build_model(num_classes)

    history = model.fit(
        train_data,
        validation_data=val_data,
        epochs=config.EPOCHS
    )

    model.save(config.MODEL_PATH)

    with open(config.CLASS_PATH, "w") as f:
        json.dump(train_data.class_indices, f)

    print("Training complete!")
