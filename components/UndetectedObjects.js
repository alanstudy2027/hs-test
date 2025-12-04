"use client";
import { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { getObjects } from '../utils/api';

export default function UndetectedObjects({ onChange }) {
  const [availableObjects, setAvailableObjects] = useState([]);
  const [selectedObjects, setSelectedObjects] = useState([]);
  const [currentSelection, setCurrentSelection] = useState("");

  useEffect(() => {
    getObjects().then(setAvailableObjects).catch(console.error);
  }, []);

  useEffect(() => {
    const combined = [...selectedObjects];
    if (currentSelection && !combined.includes(currentSelection)) {
      combined.push(currentSelection);
    }
    onChange(combined);
  }, [selectedObjects, currentSelection]);

  const handleAdd = () => {
    if (currentSelection && !selectedObjects.includes(currentSelection)) {
      const newSelection = [...selectedObjects, currentSelection];
      setSelectedObjects(newSelection);
      setCurrentSelection("");
    }
  };

  const handleDelete = (obj) => {
    const newSelection = selectedObjects.filter(item => item !== obj);
    setSelectedObjects(newSelection);
  };

  return (
    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
      <h4 className="font-medium text-gray-700 mb-2">Undetected Objects</h4>
      
      <div className="flex gap-2 mb-3">
        <select
          value={currentSelection}
          onChange={(e) => setCurrentSelection(e.target.value)}
          className="flex-1 p-2 border rounded-lg text-sm text-black"
        >
          <option value="">Select an object...</option>
          {availableObjects.map((obj, idx) => (
            <option key={idx} value={obj}>{obj}</option>
          ))}
        </select>
        
        <button
          onClick={handleAdd}
          disabled={!currentSelection}
          className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          <Plus size={20} />
        </button>
      </div>

      {selectedObjects.length > 0 && (
        <div className="space-y-2">
          {selectedObjects.map((obj, idx) => (
            <div key={idx} className="flex justify-between items-center bg-white p-2 rounded border">
              <span className="text-sm text-gray-700">{obj}</span>
              <button
                onClick={() => handleDelete(obj)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
