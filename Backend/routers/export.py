from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from database import get_db
from models import ProcessedImage, Feedback
import pandas as pd
import os
from datetime import datetime

router = APIRouter(
    prefix="/export",
    tags=["export"]
)

@router.get("/")
def export_data(db: Session = Depends(get_db)):
    # Query data
    results = db.query(ProcessedImage, Feedback).outerjoin(Feedback, ProcessedImage.id == Feedback.image_id).all()
    
    data = []
    for image, feedback in results:
        entry = {
            "Filename": image.filename,
            "Original Path": image.original_path,
            "Processed Path": image.processed_path,
            "Original URL": image.original_url,
            "Processed URL": image.processed_url,
            "Processed Timestamp": image.timestamp,
            "Detected Objects Feedback": str(feedback.detected_objects) if feedback else "",
            "Undetected Objects": str(feedback.undetected_objects) if feedback else "",
            "Feedback Timestamp": feedback.timestamp if feedback else ""
        }
        data.append(entry)
        
    # Create DataFrame
    df = pd.DataFrame(data)
    
    # Save to Excel
    filename = f"export_{datetime.now().strftime('%Y%m%d_%H%M%S')}.xlsx"
    filepath = os.path.join("static", filename)
    df.to_excel(filepath, index=False)
    
    return FileResponse(filepath, filename=filename)
