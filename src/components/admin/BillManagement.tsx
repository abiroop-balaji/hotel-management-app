import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Printer, Save } from 'lucide-react';
import { useParams, Link, useNavigate } from 'react-router-dom';

// Define types
interface Bill {
  id: string;
  room_number: number;
  arrival_date: string;
  arrival_time: string;
  departure_date: string;
  departure_time: string;
  number_of_days: number;
  rent_per_day: number;
  rent_amount: number;
  bill_date: string;
  customer_name?: string;
  customer_address?: string;
  advance_receipt_number?: string;
  number_of_persons?: number;
}

interface BillManagementProps {
  type: 'newBill' | 'oldBills' | 'viewBill';
}

export default function BillManagement({ type }: BillManagementProps) {
  const [bills, setBills] = useState<Bill[]>([]);
  const [bill, setBill] = useState<Bill | null>(null);
  const [form, setForm] = useState<Partial<Bill>>({});
  const navigate = useNavigate();
  const { id } = useParams();

  const baseURL = 'http://localhost:5000';

  // ✅ Fetch bills or single bill based on type
  useEffect(() => {
    if (type === 'oldBills') {
      axios.get(`${baseURL}/bills`)
        .then(res => setBills(res.data))
        .catch(console.error);
    } else if (type === 'viewBill' && id) {
      axios.get(`${baseURL}/bills/${id}`)
        .then(res => {
          setBill(res.data);
          setForm(res.data);
        })
        .catch(console.error);
    }
  }, [type, id]);

  // 👀 Old bills list view
  if (type === 'oldBills') {
    return (
      <div className="max-w-4xl mx-auto p-4 space-y-4">
        <h2 className="text-2xl font-bold text-white">Previous Bills</h2>
        {bills.map(b => (
          <Link to={`/bills/${b.id}`} key={b.id}>
            <div className="p-4 bg-black/30 border border-red-800 rounded hover:border-blue-500">
              <div className="flex justify-between">
                <span className="text-lg font-semibold text-white">{b.customer_name||'Guest'}</span>
                <span className="text-lg font-bold text-blue-400">₹{b.rent_amount}</span>
              </div>
              <div className="text-sm text-gray-300">
                Room {b.room_number} • Bill Date: {b.bill_date}
              </div>
            </div>
          </Link>
        ))}
      </div>
    );
  }

  // ✅ Bill details and printing
  if (type === 'viewBill' && bill) {
    const handleChange = (field: keyof Bill, value: string|number) => {
      setForm(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
      await axios.put(`${baseURL}/bills/${bill.id}`, {
        customer_name: form.customer_name,
        customer_address: form.customer_address,
        advance_receipt_number: form.advance_receipt_number,
        number_of_persons: form.number_of_persons
      });
      alert('Bill details updated');
      navigate('/bills'); // go back to list
    };

    const handlePrint = () => {
      const win = window.open('', 'PrintWindow');
      if (!win) return;

      const b = { ...bill, ...form };
      const html = `
<html><head><title>Bill</title>
<style>
  body{font-family:Arial;color:black;padding:20px}
  table{width:100%;border-collapse:collapse;}
  td,th{border:1px solid black;padding:8px}
  .center{text-align:center}
  .right{text-align:right}
</style>
</head><body>
<h2 class="center">Hotel XYZ</h2>
<table>
  <tr><td><b>Bill ID</b></td><td>${b.id}</td>
      <td><b>Bill Date</b></td><td>${b.bill_date}</td></tr>
  <tr><td><b>Room No</b></td><td>${b.room_number}</td>
      <td><b>Days</b></td><td>${b.number_of_days}</td></tr>
  <tr><td><b>Check-in</b></td><td>${b.arrival_date} ${b.arrival_time}</td>
      <td><b>Check-out</b></td><td>${b.departure_date} ${b.departure_time}</td></tr>
  <tr><td><b>Persons</b></td><td>${b.number_of_persons||'-'}</td>
      <td><b>Rent/Day</b></td><td>₹${b.rent_per_day}</td></tr>
  <tr><td><b>Total Rent</b></td><td colspan="3">₹${b.rent_amount}</td></tr>
  <tr><td><b>Customer Name</b></td><td colspan="3">${b.customer_name||''}</td></tr>
  <tr><td><b>Address</b></td><td colspan="3">${b.customer_address||''}</td></tr>
  <tr><td><b>Advance Receipt</b></td><td colspan="3">${b.advance_receipt_number||''}</td></tr>
</table>
<script>window.print();setTimeout(()=>window.close(),500);</script>
</body></html>`;
      win.document.write(html);
      win.document.close();
    };

    return (
      <div className="max-w-xl mx-auto p-4 space-y-4 bg-black/30 rounded">
        <h2 className="text-2xl font-bold text-white">Bill Details</h2>
        {/* Editable fields */}
        {['customer_name','customer_address','advance_receipt_number','number_of_persons'].map((f) => (
          <div key={f}>
            <label className="text-gray-300">{f.replace('_',' ').toUpperCase()}</label>
            <input
              value={(form as any)[f] || ''}
              onChange={e => handleChange(f as any, e.target.value)}
              className="w-full p-2 bg-black/20 text-white rounded border border-gray-600"
            />
          </div>
        ))}
        <div className="flex gap-4 pt-4">
          <button onClick={handleSave} className="flex-1 bg-blue-500 text-white py-2 rounded">
            <Save /> Save
          </button>
          <button onClick={handlePrint} className="flex-1 bg-white text-black py-2 rounded">
            <Printer /> Print
          </button>
        </div>
      </div>
    );
  }

  // ✅ Placeholder for New Bill
  return (
    <div className="text-center text-white py-20 font-semibold">
      New Bill functionality is handled via Room Checkout—click “Print Bill” from room details!
    </div>
  );
}
