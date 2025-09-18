import React, { useState } from 'react';
import { FiMapPin } from "react-icons/fi";
import { Pill, X, Minus, Plus } from "lucide-react";

export const ReservationModal = ({ isOpen, onClose, vendorData }) => {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !vendorData) return null;

  const handleConfirm = () => {
    alert(`Reserved ${quantity} of ${vendorData.medicine} from ${vendorData.vendor}.`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white shadow-lg">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-semibold text-[var(--text-dark)]">Confirm Reservation</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><X size={24} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <p className="text-sm text-gray-500">Medicine</p>
            <p className="text-lg font-bold text-[var(--primary-color)]">{vendorData.medicine}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Vendor</p>
            <p className="font-medium text-[var(--text-dark)]">{vendorData.vendor}</p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Quantity (Max: {vendorData.stock})</p>
            <div className="flex items-center gap-2">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"><Minus size={16} /></button>
              <span className="w-10 text-center font-semibold">{quantity}</span>
              <button onClick={() => setQuantity(q => Math.min(vendorData.stock, q + 1))} className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"><Plus size={16} /></button>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Total Price</p>
            <p className="text-2xl font-bold text-[var(--text-dark)]">₹{vendorData.price * quantity}</p>
          </div>
        </div>
        <div className="p-4 bg-gray-50 rounded-b-2xl flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-lg border hover:bg-gray-100">Cancel</button>
          <button onClick={handleConfirm} className="flex-1 py-3 rounded-lg bg-[var(--primary-color)] text-white hover:opacity-90 transition">Confirm & Reserve</button>
        </div>
      </div>
    </div>
  );
};

export const VendorCard = ({ medicine, vendor, price, isFreeForPoor, distance, stock, available, locationLink, onReserve }) => {
  return (
    <div className="bg-[var(--background-card)] rounded-xl shadow-md p-4 border border-[var(--border-color)] flex justify-between items-center">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <Pill className="w-5 h-5 text-[var(--primary-color)]" />
          <h3 className="text-lg font-semibold text-[var(--primary-color)]">{medicine}</h3>
        </div>
        <p className="text-[var(--text-medium)] text-sm mb-1">Vendor: {vendor}</p>
        <p className="text-[var(--text-medium)] text-sm mb-1">Price: ₹{price} {isFreeForPoor && <span className="text-[var(--danger-color)] font-bold">(Free for poor)</span>}</p>
        <p className="text-[var(--text-medium)] text-sm mb-1 flex items-center"><FiMapPin className="mr-1 text-[var(--primary-color)]" /> {distance} km</p>
        <p className="text-[var(--text-medium)] text-sm">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${available ? 'bg-[var(--primary-color)] text-white' : 'bg-red-200 text-red-800'}`}>
            {available ? `${stock} in stock` : 'Out of stock'}
          </span>
        </p>
      </div>
      <div className="ml-4">
        {available ? (
          <button onClick={onReserve} className="bg-[var(--primary-color)] text-white py-2 px-4 rounded-lg shadow hover:scale-105 transition">Reserve</button>
        ) : (
          <button disabled className="bg-gray-300 text-gray-600 py-2 px-4 rounded-lg shadow cursor-not-allowed">Unavailable</button>
        )}
      </div>
    </div>
  );
};