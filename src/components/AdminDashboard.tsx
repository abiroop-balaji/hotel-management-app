// src/components/AdminDashboard.tsx
import React, { useState } from 'react';
import {
  Receipt,
  History,
  Shirt,
  Users,
  Home,
  LogOut,
} from 'lucide-react';

import RoomManagement from './admin/RoomManagement';
import BillManagement from './admin/BillManagement';
import LaundryManagement from './admin/LaundryManagement';
import StaffAttendance from './admin/StaffAttendance';

type Section = 'rooms' | 'newBill' | 'oldBills' | 'laundry' | 'staff';

interface Props {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: Props) {
  const [activeSection, setActiveSection] = useState<Section>('rooms');

  const renderContent = () => {
    switch (activeSection) {
      case 'rooms':
        return <RoomManagement />;
      case 'newBill':
        return <BillManagement type="newBill" />;
      case 'oldBills':
        return <BillManagement type="oldBills" />;
      case 'laundry':
        return <LaundryManagement />;
      case 'staff':
        return <StaffAttendance />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-b from-red-900 to-black">
      {/* Sidebar */}
      <aside className="w-64 bg-black/50 border-r border-red-800 relative">
        <header className="p-6 border-b border-red-800">
          <h2 className="text-xl font-bold text-white">Hotel Management</h2>
        </header>
        <nav className="mt-6 space-y-1">
          <button
            onClick={() => setActiveSection('rooms')}
            className={`w-full flex items-center px-6 py-3 hover:bg-blue-500/10 transition ${
              activeSection === 'rooms'
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-white'
            }`}
          >
            <Home className="w-5 h-5 mr-3" />
            Room Occupancy
          </button>
          <button
            onClick={() => setActiveSection('newBill')}
            className={`w-full flex items-center px-6 py-3 hover:bg-blue-500/10 transition ${
              activeSection === 'newBill'
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-white'
            }`}
          >
            <Receipt className="w-5 h-5 mr-3" />
            New Bill
          </button>
          <button
            onClick={() => setActiveSection('oldBills')}
            className={`w-full flex items-center px-6 py-3 hover:bg-blue-500/10 transition ${
              activeSection === 'oldBills'
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-white'
            }`}
          >
            <History className="w-5 h-5 mr-3" />
            Old Bills
          </button>
          <button
            onClick={() => setActiveSection('laundry')}
            className={`w-full flex items-center px-6 py-3 hover:bg-blue-500/10 transition ${
              activeSection === 'laundry'
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-white'
            }`}
          >
            <Shirt className="w-5 h-5 mr-3" />
            Laundry
          </button>
          <button
            onClick={() => setActiveSection('staff')}
            className={`w-full flex items-center px-6 py-3 hover:bg-blue-500/10 transition ${
              activeSection === 'staff'
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-white'
            }`}
          >
            <Users className="w-5 h-5 mr-3" />
            Staff
          </button>
        </nav>

        {/* Logout fixed at bottom */}
        <div className="absolute bottom-0 w-full p-6 border-t border-red-800">
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 text-red-400 hover:bg-red-500/10 rounded-lg py-2"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="bg-black/50 rounded-xl border border-red-800 p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
