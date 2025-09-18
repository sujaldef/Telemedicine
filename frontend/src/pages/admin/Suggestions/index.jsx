import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import {
  IoArrowBack, IoSearchOutline, IoFilter, IoClose, IoEyeOutline,
  IoCheckmarkCircle, IoCloseCircle, IoSend, IoBulbOutline, IoBuildOutline, IoBugOutline
} from "react-icons/io5";
import BottomNavAdmin from '../BottomNavAdmin'; // Adjust path as needed

// --- MOCK DATA ---
const initialSuggestions = [
  { id: 1, from: 'Dr. Jane Doe', role: 'Cardiologist', category: 'App Feature', priority: 'High', date: new Date(2025, 8, 15), status: 'Pending', message: 'It would be very helpful to see a patient\'s listed allergies directly in the pre-consultation summary modal to avoid prescribing conflicting medication.' },
  { id: 2, from: 'Pharm. Alice Brown', role: 'Nabha Pharmacy', category: 'Pharmacy Stock', priority: 'Medium', date: new Date(2025, 9, 1), status: 'Pending', message: 'The local pharmacy in Nabha has been out of Metformin 500mg for the last week. Can we get an update or find an alternative supplier?' },
  { id: 3, from: 'Dr. Michael Smith', role: 'General Physician', category: 'System Bug', priority: 'High', date: new Date(), status: 'Approved', message: 'The "Download PDF" button on the analytics page is not working. It logs a message to the console but no file is downloaded.' },
];

// --- MODAL & SUB-COMPONENTS ---
const ActionModal = ({ activeModal, onClose, onConfirm }) => {
    if (!activeModal.data) return null;
    const { type, data: suggestion } = activeModal;

    const content = {
        view: {
            title: "Suggestion Details",
            body: (
                <div className="space-y-4">
                    <div><p className="text-sm text-[var(--text-light)]">From</p><p className="font-semibold">{suggestion.from} <span className="text-xs text-[var(--text-light)]">({suggestion.role})</span></p></div>
                    <div><p className="text-sm text-[var(--text-light)]">Suggestion</p><p className="bg-gray-50 p-3 rounded-md text-sm">{suggestion.message}</p></div>
                    <div><label className="text-sm font-medium text-[var(--text-light)]">Your Response</label><textarea rows="3" placeholder="Type your response to the user..." className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>
                </div>
            ),
            actions: <button className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white flex items-center justify-center gap-2"><IoSend/> Send Response</button>
        },
        approve: { title: "Approve Suggestion", body: `Are you sure you want to approve this suggestion? The user will be notified.`, confirmText: "Yes, Approve", color: 'bg-[var(--success-color)]'},
        decline: { title: "Decline Suggestion", body: `Are you sure you want to decline this suggestion? This action cannot be undone.`, confirmText: "Yes, Decline", color: 'bg-[var(--danger-color)]'},
    };

    const currentContent = content[type];
    if (!currentContent) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center"><h4 className="font-bold text-lg text-[var(--text-dark)]">{currentContent.title}</h4><button onClick={onClose}><IoClose size={24} /></button></div>
                <div className="my-4">{currentContent.body}</div>
                <div className="pt-4 border-t border-[var(--border-color)]">
                    {currentContent.actions || (
                        <div className="flex gap-2">
                             <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700">Cancel</button>
                             <button onClick={() => { onConfirm(type, suggestion.id); onClose(); }} className={`w-full py-3 rounded-lg font-semibold text-white ${currentContent.color}`}>{currentContent.confirmText}</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- MAIN SUGGESTIONS PAGE ---
const AdminSuggestionsPage = () => {
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ status: 'All', category: 'All' });
  const [activeModal, setActiveModal] = useState({ type: null, data: null });

  const handleConfirmAction = (action, suggestionId) => {
      const newStatus = action === 'approve' ? 'Approved' : 'Declined';
      setSuggestions(prev => prev.map(s => s.id === suggestionId ? { ...s, status: newStatus } : s));
  };

  const filteredSuggestions = suggestions.filter(s =>
    (filters.status === 'All' || s.status === s.status) &&
    (filters.category === 'All' || s.category === filters.category) &&
    (searchTerm === '' || s.message.toLowerCase().includes(searchTerm.toLowerCase()) || s.from.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const StatusPill = ({ status }) => {
    const styles = { Pending: 'bg-yellow-100 text-yellow-700', Approved: 'bg-green-100 text-green-700', Declined: 'bg-red-100 text-red-700' };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>{status}</span>;
  };
  
  const getCategoryIcon = (category) => {
    const iconStyle = "w-5 h-5";
    switch (category) {
      case 'App Feature': return <IoBulbOutline className={`${iconStyle} text-purple-500`} />;
      case 'Pharmacy Stock': return <IoBuildOutline className={`${iconStyle} text-orange-500`} />;
      case 'System Bug': return <IoBugOutline className={`${iconStyle} text-red-500`} />;
      default: return <IoChatboxEllipsesOutline className={`${iconStyle} text-gray-500`} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} onConfirm={handleConfirmAction} />

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
        <h2 className="text-lg font-semibold">Manage Suggestions</h2>
      </header>
      
      <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] flex flex-col gap-3 border-b border-[var(--border-color)]">
        <div className="relative"><IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" /><input type="text" placeholder="Search suggestions..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] bg-[var(--background-card)]"/></div>
        <div className="flex gap-2">
          <select onChange={e => setFilters({...filters, status: e.target.value})} className="flex-1 p-2 text-sm rounded-md border border-[var(--border-color)] bg-white"><option>All Status</option><option>Pending</option><option>Approved</option><option>Declined</option></select>
          <select onChange={e => setFilters({...filters, category: e.target.value})} className="flex-1 p-2 text-sm rounded-md border border-[var(--border-color)] bg-white"><option>All Categories</option><option>App Feature</option><option>Pharmacy Stock</option><option>System Bug</option></select>
        </div>
      </div>

      <main className="p-4 space-y-4 overflow-y-auto flex-1 pb-24">
        {filteredSuggestions.length > 0 ? (
          filteredSuggestions.map((s) => (
            <div key={s.id} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex flex-col gap-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-100 rounded-full">{getCategoryIcon(s.category)}</div>
                  <div>
                    <p className="font-bold text-[var(--text-dark)]">{s.from}</p>
                    <p className="text-xs text-[var(--text-light)]">{formatDistanceToNow(s.date, { addSuffix: true })}</p>
                  </div>
                </div>
                <StatusPill status={s.status} />
              </div>
              <p className="text-sm text-[var(--text-medium)] line-clamp-2">{s.message}</p>
              <div className="flex items-center justify-between pt-3 border-t border-[var(--border-color)]">
                <button onClick={() => setActiveModal({type: 'view', data: s})} className="text-sm font-semibold text-[var(--primary-color)] flex items-center gap-1"><IoEyeOutline/> View Details</button>
                {s.status === 'Pending' && (
                  <div className="flex gap-2">
                    <button onClick={() => setActiveModal({type: 'decline', data: s})} className="px-3 py-1 text-sm font-semibold bg-red-100 text-red-700 rounded-lg">Decline</button>
                    <button onClick={() => setActiveModal({type: 'approve', data: s})} className="px-3 py-1 text-sm font-semibold bg-green-100 text-green-700 rounded-lg">Approve</button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-[var(--text-light)] py-10"><p>No suggestions found for the selected filters.</p></div>
        )}
      </main>

      <BottomNavAdmin />
    </div>
  );
};

export default AdminSuggestionsPage;