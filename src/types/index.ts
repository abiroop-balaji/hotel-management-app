// types.ts

// Single item in a bill (e.g., room rent, food, laundry)
export interface BillItem {
  description: string;
  quantity: number;
  price: number;
}

// Complete Bill
export interface Bill {
  id: string;
  room_number: number;
  arrival_date: string;
  arrival_time?: string;
  departure_date: string;
  departure_time?: string;
  rent_amount: number;
  rent_per_day?: number;
  number_of_days?: number;
  customer_name?: string;
  customer_address?: string;
  advance_receipt_number?: string;
  number_of_persons?: number;
  bill_date?: string;
  items?: BillItem[]; // Optional – dynamically added from frontend
  total?: number;     // Computed in frontend for print
}

// Laundry structure
export interface LaundryItems {
  towels: number;
  bedsheets: number;
  pillowcovers: number;
  blankets: number;
}

// Laundry record with collected + returned + computed pending
export interface LaundryRecord {
  id: string;
  date: string;
  collected: LaundryItems;
  returned: LaundryItems;
  pending: LaundryItems;
}

// Staff attendance record
export interface StaffRecord {
  id: string;
  name: string;
  checkIn: string;
  checkOut: string | null;
}

// Room data
export interface Room {
  number: number;
  isOccupied: boolean;
  checkInDate: Date | null;
  checkInTime: string;
  rate: number;
}

// WiFi network config
export interface WifiNetwork {
  name: string;
  password: string;
}

// TV channel list
export interface TvChannel {
  number: number;
  name: string;
  category: string;
}
