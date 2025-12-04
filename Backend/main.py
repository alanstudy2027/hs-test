from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from database import engine, Base
from routers import processing, feedback, export, admin, cleanup
import os

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS
# origins = [
#     "http://localhost:3000",
#     "http://127.0.0.1:3000",
# ]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files
os.makedirs("static", exist_ok=True)
app.mount("/static", StaticFiles(directory="static"), name="static")

# Include routers
app.include_router(processing.router)
app.include_router(feedback.router)
app.include_router(export.router)
app.include_router(admin.router)
app.include_router(cleanup.router)

@app.get("/")
def read_root():
    return {"message": "Hearsight Backend API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
