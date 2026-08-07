"""Application Configuration Module."""

import os
from typing import List
from pydantic import Field
try:
    from pydantic_settings import BaseSettings
except ImportError:
    from pydantic import BaseSettings


class Settings(BaseSettings):
    """Global configuration settings for ASL Detection API."""
    
    PROJECT_NAME: str = "ASL Alphabet Detection API"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api/v1"
    DEBUG: bool = False
    
    # Paths
    BASE_DIR: str = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
    ARTIFACTS_DIR: str = Field(default_factory=lambda: os.path.join(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")), "artifacts"))
    MODEL_PATH: str = Field(default_factory=lambda: os.path.join(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")), "artifacts", "model.h5"))
    CLASS_PATH: str = Field(default_factory=lambda: os.path.join(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")), "artifacts", "class_names.json"))
    TRAIN_DIR: str = Field(default_factory=lambda: os.path.join(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")), "data", "train"))
    TEST_DIR: str = Field(default_factory=lambda: os.path.join(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")), "data", "test"))
    LOGS_DIR: str = Field(default_factory=lambda: os.path.join(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")), "logs"))
    
    # Model parameters
    IMG_HEIGHT: int = 64
    IMG_WIDTH: int = 64
    IMG_CHANNELS: int = 3
    BATCH_SIZE: int = 32
    EPOCHS: int = 15
    CONFIDENCE_THRESHOLD: float = 0.40
    
    # Realtime parameters
    REALTIME_BUFFER_SIZE: int = 5
    REALTIME_DEBOUNCE_THRESHOLD: float = 0.50
    FRAME_SKIP_COUNT: int = 0  # 0 means process every frame
    
    # Server / CORS
    HOST: str = "0.0.0.0"
    PORT: int = 8000
    CORS_ORIGINS: List[str] = ["*"]

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()

# Ensure required directories exist
os.makedirs(settings.ARTIFACTS_DIR, exist_ok=True)
os.makedirs(settings.LOGS_DIR, exist_ok=True)
