"use client";
import { useState } from 'react';
import { Send } from 'lucide-react';
import { submitFeedback } from '../utils/api';
import UndetectedObjects from './UndetectedObjects';

export default function FeedbackControls({ imageId, detections, username }) {
  // detections is array of {class: "car", confidence: 0.9}
  // We need to track Accept/Deny for each detection
  // State: { "car_0": "Accept", "person_1": "Deny" }
  // Since detections don't have unique IDs, we'll use index
  
  const [detectionFeedback, setDetectionFeedback] = useState({});
  const [undetectedObjects, setUndetectedObjects] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDetectionFeedback = (idx, status) => {
    setDetectionFeedback(prev => ({
      ...prev,
      [idx]: status
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Format detected objects feedback
      // We want {"object_class": "Accept/Deny"}
      // But multiple objects of same class might exist.
      // The requirement says: {"object1":"Accept", "object2":"Deny"}
      // Let's map detections to a more readable format if possible, or just use class name + index
      
      const formattedDetected = {};
      detections.forEach((det, idx) => {
        const key = `${det.class}_${idx+1}`; // e.g. car_1
        const status = detectionFeedback[idx] || "Pending";
        formattedDetected[key] = status;
      });

      await submitFeedback(imageId, username, formattedDetected, undetectedObjects);
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting feedback:", error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="mt-4 p-3 bg-green-50 text-green-700 rounded-lg text-center text-sm font-medium">
        Feedback submitted successfully!
      </div>
    );
  }

  return (
    <div className="mt-4 border-t pt-4">
      <h4 className="font-medium text-gray-700 mb-2">Detected Objects</h4>
      <div className="space-y-2 mb-4">
        {detections && detections.length > 0 ? (
          detections.map((det, idx) => (
            <div key={idx} className="flex items-center justify-between bg-gray-50 p-2 rounded">
              <span className="text-sm font-medium text-gray-700">
                {det.class} <span className="text-gray-400 text-xs">({Math.round(det.confidence * 100)}%)</span>
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleDetectionFeedback(idx, 'Accept')}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    detectionFeedback[idx] === 'Accept' 
                      ? 'bg-green-600 text-white' 
                      : 'bg-gray-200 text-gray-600 hover:bg-green-100'
                  }`}
                >
                  Accept
                </button>
                <button
                  onClick={() => handleDetectionFeedback(idx, 'Deny')}
                  className={`px-3 py-1 text-xs rounded-full transition-colors ${
                    detectionFeedback[idx] === 'Deny' 
                      ? 'bg-red-600 text-white' 
                      : 'bg-gray-200 text-gray-600 hover:bg-red-100'
                  }`}
                >
                  Deny
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500 italic">No objects detected.</p>
        )}
      </div>

      <UndetectedObjects onChange={setUndetectedObjects} />

      <button
        onClick={handleSubmit}
        disabled={loading || (detections && detections.length > 0 && Object.keys(detectionFeedback).length < detections.length)}
        className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Send size={18} />
        Submit Feedback
      </button>
    </div>
  );
}
