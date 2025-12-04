from ultralytics import YOLO
import os
import cv2
import shutil

# Load model
MODEL_PATH = "yolov8n.pt"
try:
    model = YOLO(MODEL_PATH)
except Exception as e:
    print(f"Error loading model from {MODEL_PATH}: {e}")
    # Fallback or exit? For now, we assume the file exists as per instructions.
    model = None

UPLOAD_DIR = "static/uploads"
PROCESSED_DIR = "static/processed"

os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(PROCESSED_DIR, exist_ok=True)

def process_image(file_path: str, filename: str):
    if not model:
        raise Exception("Model not loaded")

    # Run inference
    results = model(file_path)
    
    # Save processed image
    processed_filename = f"processed_{filename}"
    processed_path = os.path.join(PROCESSED_DIR, processed_filename)
    
    # Plot results on the image
    res_plotted = results[0].plot()
    cv2.imwrite(processed_path, res_plotted)
    
    # Extract detections
    detections = []
    for box in results[0].boxes:
        cls = int(box.cls[0])
        conf = float(box.conf[0])
        label = model.names[cls]
        detections.append({"class": label, "confidence": conf})
        
    return processed_path, detections

def process_video(file_path: str, filename: str):
    if not model:
        raise Exception("Model not loaded")
        
    cap = cv2.VideoCapture(file_path)
    if not cap.isOpened():
        raise Exception("Error opening video file")
        
    fps = cap.get(cv2.CAP_PROP_FPS)
    if fps <= 0:
        fps = 30 # Fallback
        
    frame_interval = int(fps) # 1 frame per second
    
    frame_count = 0
    results_list = []
    
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break
            
        if frame_count % frame_interval == 0:
            # Process this frame
            timestamp = frame_count / fps
            frame_filename = f"{filename}_frame_{int(timestamp)}.jpg"
            frame_path = os.path.join(UPLOAD_DIR, frame_filename)
            
            # Save original frame
            cv2.imwrite(frame_path, frame)
            
            # Run inference on frame
            processed_path, detections = process_image(frame_path, frame_filename)
            
            results_list.append({
                "original_path": frame_path,
                "processed_path": processed_path,
                "detections": detections,
                "filename": frame_filename
            })
            
        frame_count += 1
                
    cap.release()
    
    return results_list

