from trainer import train
from inference import predict

if __name__ == "__main__":
    print("1. Train Model")
    print("2. Predict Image")

    choice = input("Enter choice: ")

    if choice == "1":
        train()

    elif choice == "2":
        path = input("Enter image path: ")
        result = predict(path)
        print("Prediction:", result)
