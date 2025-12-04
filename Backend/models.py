from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, JSON
from sqlalchemy.orm import relationship
from database import Base
import datetime

class ProcessedImage(Base):
    __tablename__ = "processed_images"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, index=True)
    original_path = Column(String)
    processed_path = Column(String)
    original_url = Column(String)
    processed_url = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    
    feedback = relationship("Feedback", back_populates="image", uselist=False)

class Feedback(Base):
    __tablename__ = "feedback"

    id = Column(Integer, primary_key=True, index=True)
    image_id = Column(Integer, ForeignKey("processed_images.id"))
    username = Column(String, index=True)  # Track who submitted feedback
    detected_objects = Column(JSON) # {"object1": "Accept", "object2": "Deny"}
    undetected_objects = Column(JSON) # ["object3", "object4"]
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

    image = relationship("ProcessedImage", back_populates="feedback")
