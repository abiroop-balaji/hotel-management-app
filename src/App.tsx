import React, { useState } from 'react';
import { Hotel } from 'lucide-react';
import { Routes, Route, Navigate } from 'react-router-dom';
import CustomerDashboard from './components/CustomerDashboard';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard'; // Assuming you have this

function App() {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // If entering admin mode but not logged in, show login
  if (isAdminMode && !isLoggedIn) {
    return (
      <AdminLogin
        onLogin={(success) => {
          if (success) setIsLoggedIn(true);
          else setIsAdminMode(false);
        }}
      />
    );
  }

  // If admin and logged in, show admin dashboard
  if (isAdminMode && isLoggedIn) {
    return (
      <AdminDashboard
        onLogout={() => {
          setIsLoggedIn(false);
          setIsAdminMode(false);
        }}
      />
    );
  }

  // Customer-facing site
  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 to-black text-white">
      <Routes>
        <Route
          path="/"
          element={
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="text-center mb-12">
                <Hotel className="w-16 h-16 text-blue-500 mx-auto mb-6" />
                <h1 className="text-5xl font-bold mb-4 bg-clip-text text-transparent from-white to-blue-400 bg-gradient-to-r">
                  Welcome to The New Hotel Rajitha Mahal
                </h1>
                <p className="text-xl text-gray-300">Experience luxury at its finest</p>
              </div>
              <CustomerDashboard />
              <div className="mt-12 text-center">
                <button
                  onClick={() => setIsAdminMode(true)}
                  className="inline-flex items-center px-8 py-4 border-2 border-blue-500 text-lg font-medium rounded-md text-white bg-transparent hover:bg-blue-500/10 transition-all duration-300"
                >
                  Hotel Management
                </button>
              </div>
            </div>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
