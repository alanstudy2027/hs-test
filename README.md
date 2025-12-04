# YOLO testing webapp

## Features

- **Image Processing**: Upload images or capture via webcam for real-time object detection
- **YOLOv8 Detection**: Powered by state-of-the-art YOLOv8 model for accurate object recognition
- **Feedback System**: Accept/deny detected objects and add undetected objects
- **Admin Dashboard**: View all processed images and feedback data
- **Export Functionality**: Export feedback data to Excel format
- **Cleanup Tools**: Remove specific entries and associated files
- **Database Tracking**: SQLite database for persistent storage

## Architecture

### Frontend (Next.js)
- **Framework**: Next.js 16 with React 19
- **Styling**: Tailwind CSS 4
- **Key Libraries**: 
  - `axios` for API communication
  - `react-webcam` for camera capture
  - `lucide-react` for icons

### Backend (FastAPI)
- **Framework**: FastAPI with Uvicorn
- **Database**: SQLAlchemy with SQLite
- **Object Detection**: Ultralytics YOLOv8
- **Data Export**: Pandas + OpenPyXL

##  Project Structure

```
hearsight/
├── app/                      # Next.js pages
│   ├── page.js              # Login page
│   ├── home/                # Main application
│   ├── admin/               # Admin dashboard
│   └── admin-login/         # Admin login
├── components/              # React components
│   ├── ImageUploader.js     # Image upload component
│   ├── WebcamCapture.js     # Webcam capture
│   ├── ResultDisplay.js     # Detection results
│   ├── FeedbackControls.js  # Feedback interface
│   ├── UndetectedObjects.js # Add undetected objects
│   ├── ImageModal.js        # Image viewer
│   ├── ExportButton.js      # Export functionality
│   └── Sidebar.js           # Navigation sidebar
├── Backend/                 # FastAPI backend
│   ├── main.py             # FastAPI app entry point
│   ├── database.py         # Database configuration
│   ├── models.py           # SQLAlchemy models
│   ├── schemas.py          # Pydantic schemas
│   ├── yolo_service.py     # YOLO detection service
│   ├── routers/            # API endpoints
│   │   ├── processing.py   # Image processing
│   │   ├── feedback.py     # Feedback management
│   │   ├── export.py       # Data export
│   │   ├── admin.py        # Admin operations
│   │   └── cleanup.py      # Cleanup operations
│   └── static/             # Uploaded/processed images
└── utils/
    └── api.js              # Frontend API utilities

```

## Getting Started

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.8+
- **Git**

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/hearsightai/yolo_testing_webapp.git
cd yolo_testing_webapp
```

#### 2. Backend Setup

```bash
cd Backend

# Create virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the backend server
python main.py
```

The backend will run at `http://localhost:8000`

#### 3. Frontend Setup

```bash
# From the project root
npm install

# Start the development server
npm run dev
```

The frontend will run at `http://localhost:3000`

## Usage

### User Flow

1. **Login**: Enter any username with password `1234`
2. **Upload/Capture**: Choose to upload an image or use webcam
3. **View Results**: See detected objects with bounding boxes
4. **Provide Feedback**:
   - Accept or deny each detected object
   - Add objects that weren't detected
5. **Submit**: Save feedback to the database

### Admin Flow

1. **Admin Login**: Access with username and password `admin`
2. **View Data**: See all processed images and feedback
3. **Export**: Download feedback data as Excel
4. **Cleanup**: Remove specific entries if needed

## API Endpoints

### Processing
- `POST /process/` - Process image (upload and detect objects)

### Feedback
- `GET /feedback/objects` - Get detected objects
- `POST /feedback/` - Create feedback for processed image

### Export
- `GET /export/` - Export data to Excel format

### Admin
- `GET /admin/data` - Get admin data (all processed images with feedback)

### Cleanup
- `DELETE /cleanup/` - Cleanup data (remove entries and associated files)

### Default
- `GET /` - Read root (API health check)

## Configuration

### Backend Configuration

The backend uses SQLite by default. Database location: `Backend/app.db`

### Frontend Configuration

API base URL is configured in `utils/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8000';
```
