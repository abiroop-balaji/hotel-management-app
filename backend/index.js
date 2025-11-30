// index.js

const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// ────────────────────────────────
// ✅ Root Route
// ────────────────────────────────
app.get('/', (req, res) => {
  res.send('✅ Backend server running!');
});

// ────────────────────────────────
// 🏨 ROOM ENDPOINTS
// ────────────────────────────────

// Get all rooms
app.get('/rooms', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM rooms ORDER BY number');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
});

// Save room (check-in)
app.post('/rooms', async (req, res) => {
  const { number, isOccupied, checkInDate, checkInTime, rate } = req.body;
  try {
    await pool.query(`
      INSERT INTO rooms (number, is_occupied, check_in_date, check_in_time, rate)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (number) DO UPDATE SET
        is_occupied = EXCLUDED.is_occupied,
        check_in_date = EXCLUDED.check_in_date,
        check_in_time = EXCLUDED.check_in_time,
        rate = EXCLUDED.rate
    `, [number, isOccupied, checkInDate, checkInTime, rate]);

    res.status(200).json({ message: 'Room check-in updated' });
  } catch (err) {
    console.error('❌ Error saving room:', err.stack);
    res.status(500).json({ error: 'Error saving room' });
  }
});

// Checkout room and generate bill
app.patch('/rooms/:number/checkout', async (req, res) => {
  const roomNumber = req.params.number;

  try {
    const existing = await pool.query(`
      SELECT check_in_date, check_in_time, rate
      FROM rooms WHERE number = $1
    `, [roomNumber]);

    if (existing.rows.length === 0) {
      return res.status(404).json({ error: 'Room not found' });
    }

    const { check_in_date, check_in_time, rate } = existing.rows[0];

    if (!check_in_date || rate === null || rate === undefined) {
      return res.status(400).json({ error: 'Room has incomplete check-in data' });
    }

    const now = new Date();
    const departure_date = now.toISOString().slice(0, 10);
    const departure_time = now.toTimeString().slice(0, 5);
    const number_of_days = Math.max(1, Math.ceil((now - new Date(check_in_date)) / (1000 * 60 * 60 * 24)));

    // Clear room
    await pool.query(`
      UPDATE rooms SET
        is_occupied = false,
        check_in_date = NULL,
        check_in_time = NULL,
        rate = NULL
      WHERE number = $1
    `, [roomNumber]);

    // Insert bill
    const billId = Date.now().toString();
    const rentAmount = number_of_days * rate;

    await pool.query(`
      INSERT INTO bills (
        id, room_number, arrival_date, arrival_time,
        departure_date, departure_time, number_of_days,
        rent_per_day, rent_amount, bill_date
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9, now()::date)
    `, [
      billId, roomNumber,
      check_in_date, check_in_time,
      departure_date, departure_time,
      number_of_days, rate,
      rentAmount
    ]);

    res.status(200).json({
      message: '✅ Checked out and bill created',
      billId,
      bill: {
        id: billId,
        room_number: roomNumber,
        arrival_date: check_in_date,
        arrival_time: check_in_time,
        departure_date,
        departure_time,
        number_of_days,
        rent_per_day: rate,
        rent_amount: rentAmount
      }
    });
  } catch (err) {
    console.error('❌ Checkout failed:', err.stack);
    res.status(500).json({ error: 'Checkout failed' });
  }
});

// ────────────────────────────────
// 📜 BILL ENDPOINTS
// ────────────────────────────────

app.get('/bills', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM bills ORDER BY bill_date DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('❌ Failed to fetch bills:', err);
    res.status(500).json({ error: 'Failed to fetch bills' });
  }
});

app.get('/bills/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM bills WHERE id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error('❌ Error fetching bill:', err);
    res.status(500).json({ error: 'Failed to fetch bill' });
  }
});

// ✅ FIXED THIS ROUTE
app.put('/bills/:id', async (req, res) => {
  const { id } = req.params;
  const {
    customer_name,
    customer_address,
    advance_receipt_number,
    number_of_persons
  } = req.body;

  try {
    await pool.query(`
      UPDATE bills SET
        customer_name = $1,
        customer_address = $2,
        advance_receipt_number = $3,
        number_of_persons = $4
      WHERE id = $5
    `, [
      customer_name, customer_address,
      advance_receipt_number, number_of_persons,
      id
    ]);
    res.status(200).json({ message: 'Bill updated successfully' });
  } catch (err) {
    console.error('❌ Error updating bill:', err);
    res.status(500).json({ error: 'Failed to update bill' });
  }
});

// ────────────────────────────────
// 🚀 START SERVER
// ────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
