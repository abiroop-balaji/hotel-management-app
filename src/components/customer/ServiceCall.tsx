import React from 'react';
import { Phone, Bell } from 'lucide-react';

export default function ServiceCall() {
  const handleCall = () => {
    // In a real app, this would initiate a call or notification
    alert('Service has been notified. Someone will assist you shortly.');
  };

  return (
    <div className="bg-black/50 rounded-xl border border-red-800 p-6">
      <div className="flex items-center mb-6">
        <Bell className="w-8 h-8 text-blue-500 mr-3" />
        <h2 className="text-2xl font-bold">Service Assistance</h2>
      </div>

      <div className="text-center py-8">
        <div className="mb-8">
          <p className="text-lg mb-2">On-duty Service Assistant:</p>
          <p className="text-2xl font-bold text-blue-400">raju</p>
          <p className="text-xl font-mono mt-2">+91 99999999999</p>
        </div>

        <button
          onClick={handleCall}
          className="inline-flex items-center px-8 py-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          <Phone className="w-6 h-6 mr-2" />
          Call Service
        </button>
      </div>
    </div>
  );
}