from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session, joinedload
from database import get_db
from models import ProcessedImage, Feedback
from typing import List, Optional
from pydantic import BaseModel
from datetime import datetime

router = APIRouter(
    prefix="/admin",
    tags=["admin"]
)

class AdminFeedbackResponse(BaseModel):
    username: Optional[str] = None
    detected_objects: Optional[dict] = None
    undetected_objects: Optional[List[str]] = None
    timestamp: datetime

    class Config:
        from_attributes = True

class AdminImageResponse(BaseModel):
    id: int
    filename: str
    original_url: str
    processed_url: str
    timestamp: datetime
    feedback: Optional[AdminFeedbackResponse] = None

    class Config:
        from_attributes = True

@router.get("/data", response_model=List[AdminImageResponse])
def get_admin_data(
    search: Optional[str] = None,
    date_filter: Optional[str] = None,
    username_filter: Optional[str] = None,
    db: Session = Depends(get_db)
):
    # Fetch all images with their feedback
    query = db.query(ProcessedImage).options(joinedload(ProcessedImage.feedback))
    
    # Apply filters if provided
    if date_filter:
        # date_filter format: "YYYY-MM-DD"
        from datetime import datetime as dt
        try:
            filter_date = dt.strptime(date_filter, "%Y-%m-%d").date()
            query = query.filter(ProcessedImage.timestamp >= filter_date)
        except:
            pass
    
    images = query.order_by(ProcessedImage.timestamp.desc()).all()
    
    # Filter by username if provided
    if username_filter:
        images = [img for img in images if img.feedback and img.feedback.username == username_filter]
    
    # Filter by object class if search is provided
    if search:
        filtered_images = []
        for img in images:
            if img.feedback and img.feedback.detected_objects:
                # Check if any detected object contains the search term
                if any(search.lower() in key.lower() for key in img.feedback.detected_objects.keys()):
                    filtered_images.append(img)
            if img.feedback and img.feedback.undetected_objects:
                # Check undetected objects too
                if any(search.lower() in obj.lower() for obj in img.feedback.undetected_objects):
                    if img not in filtered_images:
                        filtered_images.append(img)
        return filtered_images
    
    return images
