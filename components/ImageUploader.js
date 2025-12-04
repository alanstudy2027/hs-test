"use client";
import { useState, useRef } from 'react';
import { Upload, Camera } from 'lucide-react';
import WebcamCapture from './WebcamCapture';

export default function ImageUploader({ onUpload }) {
  const fileInputRef = useRef(null);
  const [showWebcam, setShowWebcam] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      onUpload(e.target.files);
    }
  };

  return (
    <>
      <div className="flex gap-4 mb-8">
        <input
          type="file"
          multiple
          accept="image/*,video/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleFileChange}
        />
        
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Upload size={20} />
          Upload Images
        </button>
        
        <button
          onClick={() => setShowWebcam(true)}
          className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm"
        >
          <Camera size={20} />
          Take Photo
        </button>
      </div>

      {showWebcam && (
        <WebcamCapture 
          onCapture={onUpload} 
          onClose={() => setShowWebcam(false)}
        />
      )}
    </>
  );
}
