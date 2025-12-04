"use client";
import { getImageUrl } from '../utils/api';

export default function ResultDisplay({ result }) {
  const isVideo = (filename) => {
    return filename.toLowerCase().match(/\.(mp4|avi|mov|mkv)$/);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">{result.filename}</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-sm text-gray-500 mb-2">Original</p>
          <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
            {isVideo(result.filename) ? (
              <video 
                src={getImageUrl(`static/uploads/${result.filename}`)} 
                controls 
                className="w-full h-full object-contain"
              />
            ) : (
              <img 
                src={getImageUrl(`static/uploads/${result.filename}`)} 
                alt="Original" 
                className="object-contain w-full h-full"
              />
            )}
          </div>
        </div>
        
        <div>
          <p className="text-sm text-gray-500 mb-2">Processed</p>
          <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
            {isVideo(result.filename) ? (
              <video 
                src={getImageUrl(result.processed_path)} 
                controls 
                className="w-full h-full object-contain"
              />
            ) : (
              <img 
                src={getImageUrl(result.processed_path)} 
                alt="Processed" 
                className="object-contain w-full h-full"
              />
            )}
          </div>
        </div>
      </div>
      
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-medium text-gray-700 mb-2">Detections:</h4>
        {result.detections && result.detections.length > 0 ? (
          <ul className="space-y-1">
            {result.detections.map((det, idx) => (
              <li key={idx} className="text-sm text-gray-600 flex justify-between">
                <span className="font-medium">{det.class}</span>
                <span>{Math.round(det.confidence * 100)}%</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500">No objects detected.</p>
        )}
      </div>
    </div>
  );
}
