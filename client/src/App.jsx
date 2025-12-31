import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white selection:bg-purple-500 selection:text-white">
      <Navbar />
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#1f2937',
          color: '#fff',
          border: '1px solid #374151',
        },
      }} />
      <Routes>
        <Route path="/" element={
          <div className="flex items-center justify-center h-screen text-4xl font-bold text-center p-4">
            <div className="animate-in fade-in zoom-in duration-700">
              <h1 className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent mb-4 text-5xl md:text-7xl">NexusTask</h1>
              <p className="text-xl text-gray-400 font-normal">Manage your tasks with style and efficiency.</p>
              <div className="mt-8 flex justify-center gap-4">
                <a href="/register" className="px-6 py-3 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-lg font-medium transition-all shadow-lg shadow-purple-900/20">Get Started</a>
                <a href="/login" className="px-6 py-3 rounded-full border border-gray-700 hover:border-gray-600 text-gray-300 hover:text-white text-lg font-medium transition-all">Login</a>
              </div>
            </div>
          </div>
        } />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </div>
  );
}

export default App;
