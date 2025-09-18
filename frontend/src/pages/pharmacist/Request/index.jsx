import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoArrowBack, IoSearchOutline, IoFilter, IoClose, IoCheckmarkCircle, IoCloseCircle } from "react-icons/io5";
import BottomNavPhar from '../BottomNavPhar'; // Adjust path

// --- MOCK DATA ---
const initialRequests = [
  { id: 1, patient: 'Ravi Kumar', doctor: 'Dr. Jane Doe', date: new Date(2025, 8, 17, 11, 45), status: 'Pending', medicines: [{ name: 'Paracetamol', qty: 10 }, { name: 'Amoxicillin', qty: 15 }] },
  { id: 2, patient: 'Priya Patel', doctor: 'Dr. Michael Smith', date: new Date(2025, 8, 17, 9, 30), status: 'Pending', medicines: [{ name: 'Ibuprofen', qty: 20 }] },
  { id: 3, patient: 'Amit Singh', doctor: 'Dr. Jane Doe', date: new Date(2025, 8, 16, 15, 0), status: 'Fulfilled', medicines: [{ name: 'Metformin', qty: 30 }] },
];

// --- MODAL ---
const ActionModal = ({ activeModal, onClose, onConfirm }) => {
    if (!activeModal.data) return null;
    const { type, data: request } = activeModal;
    const content = {
        fulfill: { title: "Fulfill Request", body: `Mark the prescription for ${request.patient} as fulfilled?`, confirmText: "Yes, Fulfill", color: 'bg-[var(--success-color)]'},
        reject: { title: "Reject Request", body: `Are you sure you want to reject the prescription for ${request.patient}?`, confirmText: "Yes, Reject", color: 'bg-[var(--danger-color)]'},
    };
    const current = content[type];
    if (!current) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center"><h4 className="font-bold text-lg text-[var(--text-dark)]">{current.title}</h4><button onClick={onClose}><IoClose size={24} /></button></div>
                <div className="my-4">{current.body}</div>
                <div className="flex gap-2 mt-2 pt-4 border-t border-[var(--border-color)]"><button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700">Cancel</button><button onClick={() => { onConfirm(type, request.id); onClose(); }} className={`w-full py-3 rounded-lg font-semibold text-white ${current.color}`}>{current.confirmText}</button></div>
            </div>
        </div>
    );
};

// --- MAIN PAGE ---
const MedicineRequestsPage = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState(initialRequests);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('Pending');
  const [activeModal, setActiveModal] = useState({ type: null, data: null });

  const handleConfirm = (type, id) => setRequests(prev => prev.map(r => r.id === id ? { ...r, status: type === 'fulfill' ? 'Fulfilled' : 'Rejected' } : r));

  const filteredRequests = requests.filter(r => (filter === 'All' || r.status === filter) && (searchTerm === '' || r.patient.toLowerCase().includes(searchTerm.toLowerCase())));

  const StatusPill = ({ status }) => {
    const styles = { Pending: 'bg-yellow-100 text-yellow-700', Fulfilled: 'bg-green-100 text-green-700', Rejected: 'bg-red-100 text-red-700' };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>{status}</span>;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
        <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} onConfirm={handleConfirm} />

        <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20"><button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button><h2 className="text-lg font-semibold">Medicine Requests</h2></header>
        
        <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] flex items-center gap-2 border-b border-[var(--border-color)]">
            <div className="relative flex-grow"><IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" /><input type="text" placeholder="Search by patient name..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)]"/></div>
            <select onChange={e => setFilter(e.target.value)} value={filter} className="p-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)] text-[var(--text-dark)]"><option>All</option><option>Pending</option><option>Fulfilled</option><option>Rejected</option></select>
        </div>

        <main className="p-4 space-y-4 overflow-y-auto flex-1 pb-24">
            {filteredRequests.length > 0 ? filteredRequests.map(req => (
                <div key={req.id} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md">
                    <div className="flex justify-between items-start mb-2"><h4 className="font-bold text-[var(--text-dark)]">{req.patient}</h4><StatusPill status={req.status} /></div>
                    <p className="text-sm text-[var(--text-light)] mb-3">From: {req.doctor}</p>
                    <ul className="text-sm space-y-1 mb-4">{req.medicines.map(med => <li key={med.name}>{med.name} <span className="font-semibold">x {med.qty}</span></li>)}</ul>
                    {req.status === 'Pending' && <div className="flex gap-2 pt-3 border-t border-[var(--border-color)]"><button onClick={() => setActiveModal({type: 'reject', data: req})} className="flex-1 py-2 text-sm font-semibold bg-red-100 text-red-700 rounded-lg">Reject</button><button onClick={() => setActiveModal({type: 'fulfill', data: req})} className="flex-1 py-2 text-sm font-semibold bg-green-100 text-green-700 rounded-lg">Fulfill</button></div>}
                </div>
            )) : <div className="text-center text-[var(--text-light)] py-10"><p>No requests match your filters.</p></div>}
        </main>
        
        <BottomNavPhar />
    </div>
  );
};

export default MedicineRequestsPage;