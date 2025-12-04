"use client";
import { X } from 'lucide-react';

export default function ImageModal({ data, onClose }) {
  if (!data) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <div className="bg-white rounded-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto relative animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 text-black right-4 p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">{data.filename}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="font-semibold text-gray-600 mb-2">Original Image</h3>
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden border">
                <img src={data.original_url} alt="Original" className="w-full h-full object-contain" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-600 mb-2">Processed Image</h3>
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden border">
                <img src={data.processed_url} alt="Processed" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl border">
            <h3 className="text-lg font-bold mb-4 text-gray-800">Feedback Analysis</h3>
            
            {data.feedback ? (
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">Detected Objects</h4>
                  {data.feedback.detected_objects && Object.keys(data.feedback.detected_objects).length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {Object.entries(data.feedback.detected_objects).map(([key, status]) => (
                        <div key={key} className={`flex items-center justify-between p-3 rounded-lg border ${
                          status === 'Accept' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                        }`}>
                          <span className="font-medium text-gray-700">{key}</span>
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                            status === 'Accept' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
                          }`}>
                            {status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">No detected objects recorded.</p>
                  )}
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-3">Undetected Objects</h4>
                  {data.feedback.undetected_objects && data.feedback.undetected_objects.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {data.feedback.undetected_objects.map((obj, idx) => (
                        <span key={idx} className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium border border-yellow-200">
                          {obj}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">No undetected objects reported.</p>
                  )}
                </div>
                
                <div className="text-xs text-gray-400 pt-4 border-t">
                  {data.feedback.username && (
                    <p className="mb-1">Submitted by: <span className="text-blue-600 font-medium">{data.feedback.username}</span></p>
                  )}
                  Feedback submitted on: {new Date(data.feedback.timestamp).toLocaleString()}
                </div>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                No feedback has been submitted for this image yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
