"""Pydantic Request and Response Schemas for API Endpoints."""

from typing import List, Optional, Dict
from pydantic import BaseModel, Field


class CandidatePrediction(BaseModel):
    """Top-K prediction item."""
    label: str = Field(..., description="Predicted ASL label/alphabet")
    confidence: float = Field(..., description="Softmax confidence score (0.0 to 1.0)")
    percentage: str = Field(..., description="Formatted confidence percentage")


class PredictResponse(BaseModel):
    """Response model for single image prediction."""
    success: bool = True
    predicted_label: str = Field(..., description="Highest confidence ASL sign prediction")
    confidence: float = Field(..., description="Confidence score between 0.0 and 1.0")
    confidence_percentage: str = Field(..., description="Human-readable confidence percentage")
    is_confident: bool = Field(..., description="True if confidence exceeds confidence threshold")
    top_candidates: List[CandidatePrediction] = Field(default=[], description="Top-3 candidate predictions")
    inference_time_ms: float = Field(..., description="Inference execution time in milliseconds")


class BatchPredictItemResponse(BaseModel):
    """Individual item prediction in batch response."""
    filename: str
    predicted_label: str
    confidence: float
    confidence_percentage: str
    is_confident: bool


class BatchPredictResponse(BaseModel):
    """Response model for batch predictions."""
    success: bool = True
    total_processed: int
    predictions: List[BatchPredictItemResponse]
    total_time_ms: float


class FramePredictRequest(BaseModel):
    """Base64 frame prediction request payload."""
    image_base64: str = Field(..., description="Base64 encoded webcam image frame (JPEG/PNG data URI or raw base64 string)")
    reset_history: bool = Field(default=False, description="Reset debouncing history buffer")


class FramePredictResponse(BaseModel):
    """Response model for realtime frame prediction with debouncing stats."""
    success: bool = True
    predicted_label: str = Field(..., description="Current frame raw prediction")
    confidence: float = Field(..., description="Current frame raw confidence")
    stable_label: str = Field(..., description="Smoothed/debounced prediction over recent frames")
    is_stable: bool = Field(..., description="True if prediction has stabilized across frame history buffer")
    fps: float = Field(..., description="Estimated stream FPS")
    inference_time_ms: float = Field(..., description="Frame processing & inference time in ms")


class ModelInfoResponse(BaseModel):
    """Response model for model metadata endpoint."""
    success: bool = True
    model_name: str
    input_shape: List[int]
    num_classes: int
    classes: List[str]
    confidence_threshold: float
    is_loaded: bool


class HealthResponse(BaseModel):
    """System health check response model."""
    status: str = "ok"
    version: str
    model_loaded: bool
    num_classes: int
    uptime_seconds: float
