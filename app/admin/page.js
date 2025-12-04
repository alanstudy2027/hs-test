"use client";
import { useState, useEffect } from 'react';
import { getAdminData } from '../../utils/api';
import ImageModal from '../../components/ImageModal';
import ExportButton from '../../components/ExportButton';
import { Search, Calendar, User, TrendingUp, Database, Filter, Shield, Lock } from 'lucide-react';

export default function AdminDashboard() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [usernameFilter, setUsernameFilter] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    // Always start unauthenticated - admin must login each time
    localStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [searchTerm, dateFilter, usernameFilter, isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (loginUsername !== 'admin' || loginPassword !== 'admin') {
      setLoginError('Invalid admin credentials');
      return;
    }
    
    localStorage.setItem('adminAuth', 'true');
    setIsAuthenticated(true);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (dateFilter) params.date_filter = dateFilter;
      if (usernameFilter) params.username_filter = usernameFilter;
      
      const data = await getAdminData(params);
      const imagesWithFeedback = data.filter(img => img.feedback);
      setImages(imagesWithFeedback);
    } catch (error) {
      console.error("Error fetching admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getUniqueDates = () => {
    const dates = images.map(img => new Date(img.timestamp).toISOString().split('T')[0]);
    return [...new Set(dates)].sort().reverse();
  };

  const getUniqueUsernames = () => {
    const usernames = images
      .filter(img => img.feedback && img.feedback.username)
      .map(img => img.feedback.username);
    return [...new Set(usernames)].sort();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
        <div className="relative bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl mb-4 shadow-lg">
              <Shield className="text-white" size={40} />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Admin Access</h1>
            <p className="text-purple-200">Analytics Dashboard Login</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-purple-200 mb-2">
                Admin Username
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300" size={20} />
                <input
                  type="text"
                  value={loginUsername}
                  onChange={(e) => {
                    setLoginUsername(e.target.value);
                    setLoginError('');
                  }}
                  className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-purple-300/50 backdrop-blur-sm"
                  placeholder="Enter admin username"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-purple-200 mb-2">
                Admin Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-300" size={20} />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(e.target.value);
                    setLoginError('');
                  }}
                  className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-purple-300/50 backdrop-blur-sm"
                  placeholder="Enter admin password"
                />
              </div>
            </div>

            {loginError && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-xl text-sm backdrop-blur-sm">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Shield size={20} />
              Access Dashboard
            </button>
          </form>

          <p className="text-center text-xs text-purple-300 mt-6">
            Secure admin access only
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl shadow-lg">
                <TrendingUp className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Analytics Dashboard
                </h1>
                <p className="text-gray-500 mt-1">Monitor and analyze model performance</p>
              </div>
            </div>
          </div>
          <ExportButton />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Images</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{images.length}</p>
              </div>
              <div className="p-4 bg-blue-100 rounded-xl">
                <Database className="text-blue-600" size={24} />
              </div>
            </div>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Active Users</p>
                <p className="text-3xl font-bold text-gray-800 mt-1">{getUniqueUsernames().length}</p>
              </div>
              <div className="p-4 bg-green-100 rounded-xl">
                <User className="text-green-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/50 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="text-purple-600" size={20} />
            <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search by object class..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-800 transition-all"
              />
            </div>
            
            <div className="relative group">
              <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" size={20} />
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-800 appearance-none bg-white transition-all"
              >
                <option value="">All Dates</option>
                {getUniqueDates().map(date => (
                  <option key={date} value={date}>{date}</option>
                ))}
              </select>
            </div>

            <div className="relative group">
              <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-purple-500 transition-colors" size={20} />
              <select
                value={usernameFilter}
                onChange={(e) => setUsernameFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 text-gray-800 appearance-none bg-white transition-all"
              >
                <option value="">All Users</option>
                {getUniqueUsernames().map(username => (
                  <option key={username} value={username}>{username}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Image Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-purple-200 border-t-purple-600 mb-4"></div>
            <p className="text-gray-500">Loading analytics...</p>
          </div>
        ) : images.length === 0 ? (
          <div className="text-center py-16 bg-white/50 backdrop-blur-sm rounded-2xl border-2 border-dashed border-gray-300">
            <Database className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-500 text-lg">No results found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((img) => (
              <div 
                key={img.id} 
                onClick={() => setSelectedImage(img)}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 group transform hover:-translate-y-1"
              >
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                  <img 
                    src={img.processed_url} 
                    alt={img.filename} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                  />
                  {img.feedback && (
                    <div className="absolute top-3 right-3 bg-gradient-to-r from-green-400 to-emerald-500 px-3 py-1 rounded-full text-white text-xs font-medium shadow-lg">
                      ✓ Reviewed
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 truncate mb-2" title={img.filename}>{img.filename}</h3>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500">{new Date(img.timestamp).toLocaleDateString()}</span>
                    {img.feedback && img.feedback.username && (
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">
                        {img.feedback.username}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedImage && (
          <ImageModal 
            data={selectedImage} 
            onClose={() => setSelectedImage(null)} 
          />
        )}
      </div>
    </div>
  );
}
