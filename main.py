"""ASL Detection Project Main Launcher."""

import sys
import uvicorn
from app.config import settings
from scripts.train import train_model
from scripts.evaluate import evaluate_model
from app.services.preprocessing_service import PreprocessingService
from app.services.inference_service import InferenceService


def run_cli():
    print("=" * 50)
    print("      ASL ALPHABET DETECTION SYSTEM (CLI/API)      ")
    print("=" * 50)
    print("1. Start FastAPI Production Server")
    print("2. Train ASL Model")
    print("3. Evaluate Model on Test Dataset")
    print("4. Predict Image File (CLI)")
    print("=" * 50)

    choice = input("Enter choice (1-4): ").strip()

    if choice == "1":
        print(f"Launching FastAPI Server on http://{settings.HOST}:{settings.PORT}/docs...")
        uvicorn.run("app.main:app", host=settings.HOST, port=settings.PORT, reload=settings.DEBUG)

    elif choice == "2":
        train_model()

    elif choice == "3":
        evaluate_model()

    elif choice == "4":
        path = input("Enter image file path: ").strip()
        try:
            img_batch = PreprocessingService.preprocess_file_path(path)
            res = InferenceService.predict_single(img_batch)
            print(f"\nPrediction Result: '{res.predicted_label}' | Confidence: {res.confidence_percentage}")
            print("Top Candidates:")
            for cand in res.top_candidates:
                print(f" - {cand.label}: {cand.percentage}")
        except Exception as e:
            print(f"Error executing prediction: {e}")

    else:
        print("Invalid option selected.")


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--server":
        uvicorn.run("app.main:app", host=settings.HOST, port=settings.PORT, reload=settings.DEBUG)
    else:
        run_cli()
