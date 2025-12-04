from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class FeedbackBase(BaseModel):
    username: str
    detected_objects: dict # {"object1": "Accept", "object2": "Deny"}
    undetected_objects: List[str] # ["object3", "object4"]

class FeedbackCreate(FeedbackBase):
    image_id: int

class FeedbackResponse(FeedbackBase):
    id: int
    timestamp: datetime

    class Config:
        from_attributes = True

class ProcessedImageBase(BaseModel):
    filename: str
    original_path: str
    processed_path: str
    original_url: Optional[str] = None
    processed_url: Optional[str] = None

class ProcessedImageResponse(ProcessedImageBase):
    id: int
    timestamp: datetime
    feedback: Optional[FeedbackResponse] = None
    detections: Optional[List[dict]] = None # To hold detection details if needed in response

    class Config:
        from_attributes = True
