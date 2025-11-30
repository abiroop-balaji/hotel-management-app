import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Room } from '../../types';
import { Dialog } from '@headlessui/react';
import DatePicker from 'react-datepicker';
import TimePicker from 'react-time-picker';
import 'react-datepicker/dist/react-datepicker.css';
import 'react-time-picker/dist/TimePicker.css';
import { useNavigate } from 'react-router-dom';

export default function RoomManagement() {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [selected, setSelected] = useState<Room | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    checkInDate: new Date(),
    checkInTime: '',
    rate: 2000,
  });

  const navigate = useNavigate();

  useEffect(() => {
    loadRooms();
  }, []);

  const loadRooms = async () => {
    try {
      const res = await axios.get('http://localhost:5000/rooms');
      const fixedRooms = res.data.map((room: any) => ({
        number: room.number,
        checkInDate: room.check_in_date ? new Date(room.check_in_date) : null,
        checkInTime: room.check_in_time || '',
        rate: parseFloat(room.rate),
        isOccupied: room.is_occupied,
      }));
      setRooms(fixedRooms);
    } catch (err) {
      console.error('Error loading rooms', err);
    }
  };

  const openModal = (room: Room) => {
    const now = new Date();
    const defaultTime = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });

    setSelected(room);
    setForm({
      checkInDate: room.checkInDate ? new Date(room.checkInDate) : now,
      checkInTime: room.checkInTime || defaultTime,
      rate: room.rate || 2000,
    });
    setModalOpen(true);
  };

  const save = async () => {
    if (!selected) return;

    const { checkInDate, checkInTime, rate } = form;

    if (!checkInTime || !rate || !checkInDate) {
      alert("Fill all fields");
      return;
    }

    try {
      const payload = {
        number: selected.number,
        isOccupied: true,
        checkInDate: checkInDate.toISOString().slice(0, 10),
        checkInTime,
        rate,
      };

      await axios.post('http://localhost:5000/rooms', payload);

      setRooms((prev) =>
        prev.map((r) =>
          r.number === selected.number
            ? { ...r, ...payload }
            : r
        )
      );

      setModalOpen(false);
    } catch (err: any) {
      console.error('Save failed', err);
      alert('Save failed: ' + err.message);
    }
  };

  const checkOut = async () => {
    if (!selected || !window.confirm('Confirm checkout?')) return;

    try {
      const res = await axios.patch(`http://localhost:5000/rooms/${selected.number}/checkout`);

      if (res.data?.bill) {
        const bill = res.data.bill;

        setRooms((prev) =>
          prev.map((r) =>
            r.number === selected.number
              ? {
                  ...r,
                  isOccupied: false,
                  checkInDate: null,
                  checkInTime: '',
                  rate: 0,
                }
              : r
          )
        );

        setModalOpen(false);
        navigate(`/bills/${bill.id}`);
      } else {
        alert("Checkout successful, but no bill returned.");
      }
    } catch (err: any) {
      console.error('Checkout failed', err);
      alert("Checkout failed: " + err.message);
    }
  };

  const calculateDays = (date: Date | string) => {
    const diff = Date.now() - new Date(date).getTime();
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  return (
    <div className="space-y-8">
      {['Third Floor', 'Fourth Floor'].map((floor, idx) => {
        const start = idx === 0 ? 301 : 401;
        const end = start + 7;
        return (
          <section key={floor}>
            <h2 className="text-xl font-bold text-white mb-2">{floor}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {rooms
                .filter((r) => r.number >= start && r.number <= end)
                .map((room) => (
                  <RoomCard
                    key={room.number}
                    room={room}
                    onClick={openModal}
                    calculateDays={calculateDays}
                  />
                ))}
            </div>
          </section>
        );
      })}

      {modalOpen && selected && (
        <Dialog open onClose={() => setModalOpen(false)} className="fixed inset-0 z-50">
          <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <Dialog.Panel className="bg-gradient-to-br from-green-600 to-black rounded-xl p-6 shadow-xl w-full max-w-md">
              <Dialog.Title className="text-2xl text-white font-bold mb-4">
                {selected.isOccupied
                  ? `Room ${selected.number} Details`
                  : `Check-in Room ${selected.number}`}
              </Dialog.Title>

              <div className="space-y-4">
                <div>
                  <label className="block text-white mb-1">Date</label>
                  <DatePicker
                    selected={form.checkInDate}
                    onChange={(d) => setForm({ ...form, checkInDate: d! })}
                    className="w-full p-2 rounded bg-blue-100 text-black"
                  />
                </div>
                <div>
                  <label className="block text-white mb-1">Time</label>
                  <TimePicker
                    onChange={(t) => setForm({ ...form, checkInTime: t || '' })}
                    value={form.checkInTime}
                    disableClock
                    className="w-full bg-blue-100 text-black rounded"
                  />
                </div>
                <div>
                  <label className="block text-white mb-1">Rate per day (₹)</label>
                  <input
                    type="number"
                    value={form.rate}
                    onChange={(e) => setForm({ ...form, rate: +e.target.value })}
                    className="w-full p-2 rounded bg-blue-100 text-black"
                  />
                </div>

                {selected.isOccupied && (
                  <div className="text-white mt-4 space-y-1">
                    <p>Days: {calculateDays(selected.checkInDate!)}</p>
                    <p>
                      Total: ₹
                      {(
                        calculateDays(selected.checkInDate!) * (selected.rate || 0)
                      ).toFixed(2)}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {!selected.isOccupied ? (
                  <button
                    onClick={save}
                    className="px-4 py-2 bg-blue-500 text-white rounded"
                  >
                    Save
                  </button>
                ) : (
                  <>
                    <button
                      onClick={checkOut}
                      className="px-4 py-2 bg-yellow-500 text-white rounded"
                    >
                      Check Out
                    </button>
                    <button
                      onClick={() => window.print()}
                      className="px-4 py-2 bg-red-600 text-white rounded"
                    >
                      Print Bill
                    </button>
                  </>
                )}
                <button
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-white"
                >
                  Cancel
                </button>
              </div>
            </Dialog.Panel>
          </div>
        </Dialog>
      )}
    </div>
  );
}

function RoomCard({
  room,
  onClick,
  calculateDays,
}: {
  room: Room;
  onClick: (room: Room) => void;
  calculateDays: (date: Date | string) => number;
}) {
  return (
    <div
      onClick={() => onClick(room)}
      className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
        room.isOccupied
          ? 'bg-red-500/20 border-red-800 hover:border-red-600'
          : 'bg-green-500/20 border-green-800 hover:border-green-600'
      }`}
    >
      <div className="flex justify-between items-center">
        <span className="text-white font-bold">Room {room.number}</span>
        {room.isOccupied && room.checkInDate && (
          <span className="text-gray-300">{calculateDays(room.checkInDate)}d</span>
        )}
      </div>
    </div>
  );
}
