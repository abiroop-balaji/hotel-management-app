import React, { useEffect, useState } from 'react';
import { Calendar, Save, FileText } from 'lucide-react';

type LaundryItems = {
  towels: number;
  bedsheets: number;
  pillowcovers: number;
  blankets: number;
};
type LaundryRecord = {
  id: string;
  date: string;
  collected: LaundryItems;
  returned: LaundryItems;
  pending?: LaundryItems;
};

const calcPending = (rec: LaundryRecord): LaundryItems => ({
  towels: rec.collected.towels - rec.returned.towels,
  bedsheets: rec.collected.bedsheets - rec.returned.bedsheets,
  pillowcovers: rec.collected.pillowcovers - rec.returned.pillowcovers,
  blankets: rec.collected.blankets - rec.returned.blankets,
});

export default function LaundryManagement() {
  const [collected, setCollected] = useState<LaundryItems>({ towels:0, bedsheets:0, pillowcovers:0, blankets:0 });
  const [returned, setReturned]   = useState<LaundryItems>({ towels:0, bedsheets:0, pillowcovers:0, blankets:0 });
  const [records, setRecords]     = useState<LaundryRecord[]>([]);
  const [showRecords, setShowRecords] = useState(false);
  const today = new Date().toISOString().split('T')[0];

  // 1) Helper to load all records
  const loadRecords = async () => {
    try {
      const res = await fetch('http://localhost:5000/laundry');
      const data: LaundryRecord[] = await res.json();
      const withPending = data.map(r => ({ ...r, pending: calcPending(r) }));
      setRecords(withPending);
      if (withPending.length) setReturned({ ...withPending[0].collected });
    } catch (err) {
      console.error('Failed to load records:', err);
    }
  };

  // 2) On mount, load
  useEffect(() => { loadRecords(); }, []);

  // 3) Save collection, then reload
  const saveCollection = async () => {
    const id = Date.now().toString();
    const payload = { id, date: today, collected, returned:{ towels:0, bedsheets:0, pillowcovers:0, blankets:0 } };

    try {
      await fetch('http://localhost:5000/laundry', {
        method: 'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error('Collection save error:', err);
      alert('❌ Save collection failed (still reloading...)');
    } finally {
      await loadRecords();
      setCollected({ towels:0, bedsheets:0, pillowcovers:0, blankets:0 });
      alert('✅ Collection saved (and reloaded)');
    }
  };

  // 4) Save return, then reload
  const saveReturn = async () => {
    if (!records[0]) return alert('No record to return to');
    try {
      await fetch(`http://localhost:5000/laundry/${records[0].id}`, {
        method: 'PUT',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ returned }),
      });
    } catch (err) {
      console.error('Return save error:', err);
      alert('❌ Save return failed (still reloading...)');
    } finally {
      await loadRecords();
      alert('✅ Return saved (and reloaded)');
    }
  };

  return (
    <div className="bg-black/30 border border-red-800 rounded-lg p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Laundry Management</h2>
        <div className="flex items-center text-gray-300"><Calendar className="w-5 h-5 mr-2"/> {today}</div>
      </div>

      {/* Collection & Return */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Collection */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white">New Collection</h3>
          {(['towels','bedsheets','pillowcovers','blankets'] as (keyof LaundryItems)[]).map(k=>(
            <div key={k}>
              <label className="block text-gray-300 mb-1">{k}</label>
              <input
                type="number"
                value={collected[k]}
                onChange={e => setCollected(prev=>({ ...prev, [k]: parseInt(e.target.value)||0 }))}
                className="w-full px-3 py-2 bg-black/20 border border-red-800 rounded text-white"
              />
            </div>
          ))}
          <button onClick={saveCollection}
            className="mt-2 flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            <Save className="w-5 h-5"/> Save Collection
          </button>
        </div>

        {/* Return */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white">Returned Items</h3>
          {(['towels','bedsheets','pillowcovers','blankets'] as (keyof LaundryItems)[]).map(k=>(
            <div key={k}>
              <label className="block text-gray-300 mb-1">{k}</label>
              <input
                type="number"
                value={returned[k]}
                onChange={e => setReturned(prev=>({ ...prev, [k]: parseInt(e.target.value)||0 }))}
                className="w-full px-3 py-2 bg-black/20 border border-red-800 rounded text-white"
              />
            </div>
          ))}
          <button onClick={saveReturn}
            className="mt-2 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            <Save className="w-5 h-5"/> Save Return
          </button>
        </div>
      </div>

      {/* View Records */}
      <button onClick={()=>setShowRecords(true)}
        className="flex items-center gap-2 text-white hover:underline"
      >
        <FileText className="w-5 h-5"/> Recent Records
      </button>

      {/* Pending Summary */}
      <div className="border-t border-red-800 pt-4">
        <h4 className="text-white font-semibold mb-2">Pending Items</h4>
        <div className="grid grid-cols-4 gap-4 text-white text-center">
          <div><strong>T:</strong> {records.reduce((s,r)=>s+(r.pending?.towels||0),0)}</div>
          <div><strong>B:</strong> {records.reduce((s,r)=>s+(r.pending?.bedsheets||0),0)}</div>
          <div><strong>P:</strong> {records.reduce((s,r)=>s+(r.pending?.pillowcovers||0),0)}</div>
          <div><strong>L:</strong> {records.reduce((s,r)=>s+(r.pending?.blankets||0),0)}</div>
        </div>
      </div>

      {/* Modal */}
      {showRecords && (
        <div className="fixed inset-0 bg-black/80 z-50 flex justify-center items-center p-4">
          <div className="bg-white text-black p-6 rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-auto relative">
            <button onClick={()=>setShowRecords(false)}
              className="absolute top-3 right-4 text-black hover:text-red-600"
            >✖</button>
            <h2 className="text-2xl font-bold mb-4">Recent Laundry Records</h2>
            {records.length === 0
              ? <p className="text-gray-500">No records yet.</p>
              : records.map((rec,i)=>(
                <div key={i} className="border-b pb-3 mb-3">
                  <p><strong>Date:</strong> {rec.date}</p>
                  <p><strong>Collected:</strong> T={rec.collected.towels},B={rec.collected.bedsheets},P={rec.collected.pillowcovers},L={rec.collected.blankets}</p>
                  <p><strong>Returned:</strong> T={rec.returned.towels},B={rec.returned.bedsheets},P={rec.returned.pillowcovers},L={rec.returned.blankets}</p>
                  <p><strong>Pending:</strong> T={rec.pending?.towels},B={rec.pending?.bedsheets},P={rec.pending?.pillowcovers},L={rec.pending?.blankets}</p>
                </div>
              ))
            }
          </div>
        </div>
      )}
    </div>
  );
}
