from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db, engine, Base
from models import ProcessedImage, Feedback
import os
import glob

router = APIRouter(
    prefix="/cleanup",
    tags=["cleanup"]
)

@router.delete("/")
def cleanup_data(db: Session = Depends(get_db)):
    try:
        # 1. Delete all data from database tables
        db.query(Feedback).delete()
        db.query(ProcessedImage).delete()
        db.commit()
        
        # 2. Delete files from static/uploads
        upload_files = glob.glob("static/uploads/*")
        for f in upload_files:
            try:
                os.remove(f)
            except Exception as e:
                print(f"Error deleting {f}: {e}")
                
        # 3. Delete files from static/processed
        processed_files = glob.glob("static/processed/*")
        for f in processed_files:
            try:
                os.remove(f)
            except Exception as e:
                print(f"Error deleting {f}: {e}")

        # 4. Delete exported excel files from static
        excel_files = glob.glob("static/*.xlsx")
        for f in excel_files:
            try:
                os.remove(f)
            except Exception as e:
                print(f"Error deleting {f}: {e}")
                
        return {"message": "Cleanup successful. Database cleared and files deleted."}
        
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Cleanup failed: {str(e)}")
