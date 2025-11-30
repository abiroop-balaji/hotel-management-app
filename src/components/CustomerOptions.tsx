import React from 'react';
import { Tv, Wifi, Bell } from 'lucide-react';

interface Props {
  onViewChange: (view: 'main' | 'tv' | 'wifi' | 'service') => void;
}

export default function CustomerOptions({ onViewChange }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <button
        onClick={() => onViewChange('tv')}
        className="flex flex-col items-center p-8 bg-black/50 rounded-xl border border-red-800 hover:border-blue-500 transition-all duration-300"
      >
        <Tv className="w-12 h-12 text-blue-500 mb-4" />
        <span className="text-lg font-semibold">TV Channels</span>
      </button>

      <button
        onClick={() => onViewChange('wifi')}
        className="flex flex-col items-center p-8 bg-black/50 rounded-xl border border-red-800 hover:border-blue-500 transition-all duration-300"
      >
        <Wifi className="w-12 h-12 text-blue-500 mb-4" />
        <span className="text-lg font-semibold">Wi-Fi Access</span>
      </button>

      <button
        onClick={() => onViewChange('service')}
        className="flex flex-col items-center p-8 bg-black/50 rounded-xl border border-red-800 hover:border-blue-500 transition-all duration-300"
      >
        <Bell className="w-12 h-12 text-blue-500 mb-4" />
        <span className="text-lg font-semibold">Call Service</span>
      </button>
    </div>
  );
}