import React from 'react';
import { Link } from 'react-router-dom';
import { IoArrowBack } from "react-icons/io5";
import BottomNavAdmin from '../BottomNavAdmin';

// Mock history data
const history = [
  { id: 1, event: 'Doctor Approved: Dr. Jane Doe', time: '2025-09-17 10:00 AM' },
  { id: 2, event: 'Pharmacist Registered: Pharm. Alice Brown', time: '2025-09-16 02:30 PM' },
];

const History = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] text-[var(--text-medium)] font-sans">
      {/* Header */}
      <div className="flex items-center p-4 bg-[var(--primary-color-light)]">
        <Link to="/admin/dashboard"><IoArrowBack className="h-6 w-6 text-[var(--text-dark)] mr-4" /></Link>
        <h2 className="text-[var(--text-dark)] font-semibold">System History</h2>
      </div>

      {/* History List */}
      <div className="p-4 space-y-4">
        {history.map((item) => (
          <div key={item.id} className="bg-[var(--background-card)] p-4 rounded-lg shadow">
            <p className="font-medium">{item.event}</p>
            <p className="text-sm text-[var(--text-light)]">{item.time}</p>
          </div>
        ))}
      </div>

      <BottomNavAdmin />
    </div>
  );
};

export default History;