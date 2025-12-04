"use client";
import Link from 'next/link';
import { Home, BarChart2, Sparkles } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path) => {
    if (path === '/home') return pathname === '/home';
    return pathname === path || pathname.startsWith(path);
  };

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 via-indigo-900 to-purple-900 text-white h-screen flex flex-col fixed left-0 top-0 shadow-2xl">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gradient-to-br from-blue-400 to-purple-500 rounded-xl shadow-lg">
            <Sparkles size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide">HEARSIGHT</h1>
            <p className="text-xs text-purple-300">AI Vision Platform</p>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        <Link href="/home">
          <div className={`flex items-center gap-3 p-4 rounded-xl transition-all duration-200 ${
            isActive('/home') 
              ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg transform scale-105' 
              : 'text-purple-200 hover:bg-white/10 hover:text-white'
          }`}>
            <Home size={22} />
            <span className="font-medium">Home</span>
          </div>
        </Link>
        
        <Link href="/admin">
          <div className={`flex items-center gap-3 p-4 rounded-xl transition-all duration-200 ${
            isActive('/admin') 
              ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg transform scale-105' 
              : 'text-purple-200 hover:bg-white/10 hover:text-white'
          }`}>
            <BarChart2 size={22} />
            <span className="font-medium">Analytics</span>
          </div>
        </Link>
      </nav>
      
      {/* Footer */}
      <div className="p-4 border-t border-white/10">
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-3 text-center">
          <p className="text-xs text-purple-300 font-medium">&copy; 2025 Hearsight AI</p>
          <p className="text-xs text-purple-400 mt-1">Powered by YOLOv8</p>
        </div>
      </div>
    </div>
  );
}
