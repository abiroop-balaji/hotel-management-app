import React from 'react';
import { Clock } from 'lucide-react';
import { StaffRecord } from '../../types';

const SAMPLE_STAFF: StaffRecord[] = [
  { id: '1', name: 'raju ', checkIn: '08:00', checkOut: '16:00' },
  { id: '2', name: 'ram', checkIn: '08:15', checkOut: null },
  { id: '3', name: 'pradeep', checkIn: '09:00', checkOut: '17:00' },
  { id: '4', name: 'fffg', checkIn: '08:30', checkOut: null },
  { id: '5', name: 'David Wilson', checkIn: '08:45', checkOut: '16:45' },
  { id: '6', name: 'Lisa Anderson', checkIn: '09:15', checkOut: null }
];

export default function StaffAttendance() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <h2 className="text-2xl font-bold text-white">Staff Attendance</h2>
        <div className="flex items-center text-gray-300">
          <Clock className="w-5 h-5 mr-2" />
          {new Date().toLocaleTimeString()}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-red-800">
              <th className="text-left py-3 px-4 text-gray-300">Staff ID</th>
              <th className="text-left py-3 px-4 text-gray-300">Name</th>
              <th className="text-left py-3 px-4 text-gray-300">Check In</th>
              <th className="text-left py-3 px-4 text-gray-300">Check Out</th>
              <th className="text-left py-3 px-4 text-gray-300">Status</th>
            </tr>
          </thead>
          <tbody>
            {SAMPLE_STAFF.map((staff) => (
              <tr
                key={staff.id}
                className="border-b border-red-800/30 hover:bg-black/30"
              >
                <td className="py-3 px-4 text-white">#{staff.id}</td>
                <td className="py-3 px-4 text-white">{staff.name}</td>
                <td className="py-3 px-4 text-gray-300">{staff.checkIn}</td>
                <td className="py-3 px-4 text-gray-300">
                  {staff.checkOut || '-'}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      staff.checkOut
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-blue-500/20 text-blue-400'
                    }`}
                  >
                    {staff.checkOut ? 'Completed' : 'On Duty'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}