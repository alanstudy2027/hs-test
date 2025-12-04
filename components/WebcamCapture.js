"use client";
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Webcam from 'react-webcam';
import { Camera, X, Check } from 'lucide-react';

export default function WebcamCapture({ onCapture, onClose }) {
  const webcamRef = useRef(null);
  const [imgSrc, setImgSrc] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);
  }, [webcamRef]);

  const retake = () => {
    setImgSrc(null);
  };

  const confirm = () => {
    if (imgSrc) {
      // Convert base64 to blob/file
      fetch(imgSrc)
        .then(res => res.blob())
        .then(blob => {
          const file = new File([blob], `webcam_${Date.now()}.jpg`, { type: "image/jpeg" });
          onCapture([file]);
          onClose();
        });
    }
  };

  if (!mounted) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl overflow-hidden max-w-2xl w-full relative shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70"
        >
          <X size={24} />
        </button>

        <div className="relative aspect-video bg-black">
          {!imgSrc ? (
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="w-full h-full object-cover"
            />
          ) : (
            <img src={imgSrc} alt="Captured" className="w-full h-full object-contain" />
          )}
        </div>

        <div className="p-6 flex justify-center gap-4 bg-gray-900">
          {!imgSrc ? (
            <button
              onClick={capture}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors font-medium"
            >
              <Camera size={20} />
              Capture Photo
            </button>
          ) : (
            <>
              <button
                onClick={retake}
                className="px-6 py-3 bg-gray-600 text-white rounded-full hover:bg-gray-700 transition-colors font-medium"
              >
                Retake
              </button>
              <button
                onClick={confirm}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors font-medium"
              >
                <Check size={20} />
                Confirm
              </button>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
