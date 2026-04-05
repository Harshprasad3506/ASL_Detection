from sklearn.metrics import classification_report
import numpy as np

def evaluate(model, test_data):
    preds = model.predict(test_data)
    y_pred = np.argmax(preds, axis=1)

    print(classification_report(test_data.classes, y_pred))
