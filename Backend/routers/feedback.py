from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Feedback, ProcessedImage
from schemas import FeedbackCreate, FeedbackResponse

router = APIRouter(
    prefix="/feedback",
    tags=["feedback"]
)

import pandas as pd

@router.get("/objects")
def get_objects():
    try:
        import os
        # Get the directory where this file is located
        current_dir = os.path.dirname(os.path.abspath(__file__))
        excel_path = os.path.join(current_dir, 'drop.xlsx')
        df = pd.read_excel(excel_path)
        # Assuming the column name is 'objects' based on previous check
        objects = df['objects'].dropna().tolist()
        return objects
    except Exception as e:
        print(f"Error reading Excel: {e}")
        return []

@router.post("/", response_model=FeedbackResponse)
def create_feedback(feedback: FeedbackCreate, db: Session = Depends(get_db)):
    print(f"Received feedback request: {feedback}")
    # Check if image exists
    image = db.query(ProcessedImage).filter(ProcessedImage.id == feedback.image_id).first()
    print(f"Found image: {image}")
    if not image:
        print(f"Image with id {feedback.image_id} not found in DB")
        raise HTTPException(status_code=404, detail="Image not found")
        
    # Create feedback
    db_feedback = Feedback(
        image_id=feedback.image_id,
        username=feedback.username,
        detected_objects=feedback.detected_objects,
        undetected_objects=feedback.undetected_objects
    )
    db.add(db_feedback)
    db.commit()
    db.refresh(db_feedback)
    return db_feedback
