"use client";
import { Download } from 'lucide-react';
import { exportData } from '../utils/api';

export default function ExportButton() {
  const handleExport = async () => {
    try {
      const blob = await exportData();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `export_${new Date().toISOString().slice(0,10)}.xlsx`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Error exporting data:", error);
    }
  };

  return (
    <button
      onClick={handleExport}
      className="fixed bottom-8 right-8 flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-colors z-50"
    >
      <Download size={20} />
      Export to Excel
    </button>
  );
}
