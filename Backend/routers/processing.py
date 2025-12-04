from fastapi import APIRouter, UploadFile, File, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from typing import List
import shutil
import os
from database import get_db
from models import ProcessedImage
from schemas import ProcessedImageResponse
from yolo_service import process_image, process_video, UPLOAD_DIR

router = APIRouter(
    prefix="/process",
    tags=["processing"]
)

@router.post("/", response_model=List[ProcessedImageResponse])
async def process_images(request: Request, files: List[UploadFile] = File(...), db: Session = Depends(get_db)):
    results = []
    base_url = str(request.base_url).rstrip("/")
    
    for file in files:
        # Save uploaded file
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
            
        # Process image or video
        try:
            if file.content_type.startswith("video") or file.filename.lower().endswith(('.mp4', '.avi', '.mov')):
                video_results = process_video(file_path, file.filename)
                
                for res in video_results:
                    # Construct URLs
                    original_url = f"{base_url}/{res['original_path']}"
                    processed_url = f"{base_url}/{res['processed_path']}"
                    
                    # Save to DB
                    db_image = ProcessedImage(
                        filename=res['filename'],
                        original_path=res['original_path'],
                        processed_path=res['processed_path'],
                        original_url=original_url,
                        processed_url=processed_url
                    )
                    db.add(db_image)
                    db.commit()
                    db.refresh(db_image)
                    
                    response = ProcessedImageResponse.from_orm(db_image)
                    response.detections = res['detections']
                    results.append(response)
                    
            else:
                processed_path, detections = process_image(file_path, file.filename)
                
                # Construct URLs
                original_url = f"{base_url}/{file_path}"
                processed_url = f"{base_url}/{processed_path}"

                # Save to DB
                db_image = ProcessedImage(
                    filename=file.filename,
                    original_path=file_path,
                    processed_path=processed_path,
                    original_url=original_url,
                    processed_url=processed_url
                )
                db.add(db_image)
                db.commit()
                db.refresh(db_image)
                
                response = ProcessedImageResponse.from_orm(db_image)
                response.detections = detections
                results.append(response)

        except Exception as e:
            print(f"Error processing file {file.filename}: {e}")
            raise HTTPException(status_code=500, detail=str(e))
        
    return results
