"use client";
import { useState, useEffect } from 'react';
import ImageUploader from '../../components/ImageUploader';
import ResultDisplay from '../../components/ResultDisplay';
import FeedbackControls from '../../components/FeedbackControls';
import { processImages } from '../../utils/api';
import { Sparkles, Upload, Zap, LogIn, User, Lock } from 'lucide-react';

export default function HomePage() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [username, setUsername] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    // Always start unauthenticated - user must login each time
    localStorage.removeItem('username');
    setIsAuthenticated(false);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (!loginUsername.trim()) {
      setLoginError('Please enter your username');
      return;
    }
    
    if (loginPassword !== '1234') {
      setLoginError('Invalid password');
      return;
    }
    
    localStorage.setItem('username', loginUsername);
    setUsername(loginUsername);
    setIsAuthenticated(true);
  };

  const handleUpload = async (files) => {
    setLoading(true);
    setError(null);
    try {
      const data = await processImages(files);
      setResults(data);
    } catch (err) {
      setError(err.message || 'Failed to process images');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
        <div className="relative bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/50">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg">
              <Sparkles className="text-white" size={40} />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
              Welcome to Hearsight
            </h1>
            <p className="text-gray-600">Sign in to start processing</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  value={loginUsername}
                  onChange={(e) => {
                    setLoginUsername(e.target.value);
                    setLoginError('');
                  }}
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder-gray-400"
                  placeholder="Enter your username"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    setLoginError('');
                  }}
                  className="w-full pl-12 pr-4 py-4 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-800 placeholder-gray-400"
                  placeholder="Enter password"
                />
              </div>
            </div>

            {loginError && (
              <div className="bg-red-50 border-2 border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <LogIn size={20} />
              Sign In
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-6">
            Default password: 1234
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto p-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg">
              <Sparkles className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Image Processing Studio
              </h1>
              <p className="text-gray-600 mt-1">
                Welcome back, <span className="font-semibold text-indigo-600">{username}</span>
              </p>
            </div>
          </div>
          <p className="text-gray-500 ml-16">Upload images or capture from camera to detect objects with YOLOv8</p>
        </div>

        {/* Upload Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/50 mb-8">
          <div className="flex items-center gap-2 mb-6">
            <Upload className="text-indigo-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-800">Upload & Process</h2>
          </div>
          <ImageUploader onUpload={handleUpload} />
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-16 bg-white/50 backdrop-blur-sm rounded-3xl border-2 border-dashed border-indigo-200">
            <div className="relative">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-indigo-200 border-t-indigo-600"></div>
              <Zap className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-indigo-600" size={32} />
            </div>
            <p className="text-gray-600 mt-4 font-medium">Processing your images...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border-2 border-red-200 text-red-700 px-6 py-4 rounded-2xl mb-6 shadow-sm">
            <p className="font-medium">{error}</p>
          </div>
        )}

        {/* Results */}
        <div className="space-y-8">
          {results.map((result) => (
            <div key={result.id} className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-white/50 overflow-hidden transform transition-all hover:shadow-2xl">
              <ResultDisplay result={result} />
              <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 border-t border-indigo-100">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="text-indigo-600" size={20} />
                  <h3 className="text-lg font-semibold text-gray-800">Provide Feedback</h3>
                </div>
                <FeedbackControls imageId={result.id} detections={result.detections} username={username} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
