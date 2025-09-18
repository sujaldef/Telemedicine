import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { IoArrowBack, IoAdd, IoClose, IoChatboxEllipsesOutline, IoBuildOutline, IoBugOutline, IoAttachOutline,IoBulbOutline, IoCheckmarkCircle, IoSyncCircle, IoTime } from "react-icons/io5";
import BottomNavPhar from '../BottomNavPhar'; // Adjust path

// --- MOCK DATA ---
const initialSuggestions = [
  { id: 1, title: 'Request for more generic medicines', category: 'Pharmacy Stock', date: new Date(2025, 8, 15), status: 'Implemented', priority: 'Medium', history: [ { status: 'Submitted', date: new Date(2025, 8, 15), comment: 'Initial request.' }, { status: 'Implemented', date: new Date(2025, 8, 25), comment: 'Admin: Approved. New generics have been added to the supply list.' } ] },
  { id: 2, title: 'Improve stock notification system', category: 'App Feature', date: new Date(2025, 9, 1), status: 'In Review', priority: 'High', history: [ { status: 'Submitted', date: new Date(2025, 9, 1), comment: 'Initial suggestion.' }, { status: 'In Review', date: new Date(2025, 9, 2), comment: 'Admin: Acknowledged. Our tech team is looking into this.' } ] },
];

// --- MODAL & SUB-COMPONENTS ---
const ActionModal = ({ activeModal, onClose, onSubmit }) => {
    // This is the same powerful modal from the Doctor's suggestion page
    if (!activeModal.type) return null;
    const [formState, setFormState] = useState({ category: 'Pharmacy Stock', title: '', details: '', priority: 'Medium' });
    const renderContent = () => {
        switch (activeModal.type) {
            case 'create': return { title: 'New Suggestion', body: (<form onSubmit={(e) => { e.preventDefault(); onSubmit(formState); onClose(); }} className="flex flex-col gap-4"><div><label className="text-sm font-medium text-[var(--text-light)]">Category</label><select value={formState.category} onChange={e => setFormState({...formState, category: e.target.value})} className="w-full mt-1 p-3 rounded-lg border"><option>Pharmacy Stock</option><option>App Feature</option><option>System Bug</option></select></div><div><label className="text-sm font-medium text-[var(--text-light)]">Priority</label><select value={formState.priority} onChange={e => setFormState({...formState, priority: e.target.value})} className="w-full mt-1 p-3 rounded-lg border"><option>Low</option><option>Medium</option><option>High</option></select></div><div><label className="text-sm font-medium text-[var(--text-light)]">Title</label><input type="text" placeholder="e.g., Low stock on Paracetamol" required value={formState.title} onChange={e => setFormState({...formState, title: e.target.value})} className="w-full mt-1 p-3 rounded-lg border"/></div><div><label className="text-sm font-medium text-[var(--text-light)]">Details</label><textarea rows="4" placeholder="Describe your suggestion..." required value={formState.details} onChange={e => setFormState({...formState, details: e.target.value})} className="w-full mt-1 p-3 rounded-lg border"/></div><button type="submit" className="w-full py-3 mt-2 rounded-lg font-semibold bg-[var(--primary-color)] text-white">Submit</button></form>) };
            case 'view': const { data: suggestion } = activeModal; const timelineIcons = { Submitted: <IoTime className="text-yellow-500"/>, 'In Review': <IoSyncCircle className="text-blue-500"/>, Implemented: <IoCheckmarkCircle className="text-green-500"/> }; return { title: 'Suggestion Details', body: (<div className="space-y-4"><div className="grid grid-cols-2 gap-4"><div><p className="text-sm text-[var(--text-light)]">Status</p><span className={`px-3 py-1 text-xs font-bold rounded-full ${{ Pending: 'bg-yellow-100 text-yellow-800', 'In Review': 'bg-blue-100 text-blue-800', Implemented: 'bg-green-100 text-green-800'}[suggestion.status]}`}>{suggestion.status}</span></div><div><p className="text-sm text-[var(--text-light)]">Priority</p><p className="font-semibold">{suggestion.priority}</p></div></div><div><h4 className="font-semibold text-[var(--text-dark)] mt-4 mb-2">Communication History</h4><div className="space-y-4 border-l-2 ml-2">{suggestion.history.map((event, index) => (<div key={index} className="relative pl-6"><div className="absolute -left-[11px] top-1 bg-white p-1 rounded-full">{timelineIcons[event.status]}</div><p className="text-xs text-[var(--text-light)]">{format(event.date, 'PPp')}</p><p className="font-semibold text-sm text-[var(--text-dark)]">{event.status}</p><p className="text-sm text-[var(--text-medium)] italic">"{event.comment}"</p></div>))}</div></div></div>) };
            default: return null;
        }
    }
    const content = renderContent();
    if (!content) return null;
    return (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}><div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-lg flex flex-col" onClick={e => e.stopPropagation()}><div className="flex justify-between items-center mb-4"><h4 className="font-bold text-lg text-[var(--text-dark)]">{content.title}</h4><button onClick={onClose}><IoClose size={24} /></button></div><div className="overflow-y-auto">{content.body}</div></div></div>);
};

// --- MAIN PAGE ---
const PharmacistSuggestionsPage = () => {
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [activeModal, setActiveModal] = useState({ type: null, data: null });
  const [filters, setFilters] = useState({ status: 'All', category: 'All' });

  const handleSubmit = (newData) => setSuggestions(prev => [{ id: Date.now(), ...newData, date: new Date(), status: 'Pending', history: [{ status: 'Submitted', date: new Date(), comment: newData.details }] }, ...prev]);

  const filtered = suggestions.filter(s => (filters.status === 'All' || s.status === filters.status) && (filters.category === 'All' || s.category === filters.category));

  const StatusPill = ({ status }) => { const styles = { Pending: 'bg-yellow-100 text-yellow-800', 'In Review': 'bg-blue-100 text-blue-800', Implemented: 'bg-green-100 text-green-800' }; return <span className={`px-3 py-1 text-xs font-bold rounded-full ${styles[status]}`}>{status}</span>; };
  const getCategoryIcon = (category) => { const iconStyle = "w-5 h-5"; switch (category) { case 'App Feature': return <IoBulbOutline className={`${iconStyle} text-purple-500`} />; case 'Pharmacy Stock': return <IoBuildOutline className={`${iconStyle} text-orange-500`} />; default: return <IoBugOutline className={`${iconStyle} text-red-500`} />; } };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
        <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} onSubmit={handleSubmit} />
        <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20"><button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button><h2 className="text-lg font-semibold">Suggestions & Feedback</h2></header>
        <main className="p-4 flex-1 flex flex-col gap-4 pb-24">
            <button onClick={() => setActiveModal({ type: 'create' })} className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white flex items-center justify-center gap-2"><IoAdd size={22} /> Add Suggestion</button>
            <div className="flex gap-2 p-2 bg-[var(--primary-color-light)] rounded-lg">
                <select onChange={e => setFilters({...filters, status: e.target.value})} className="flex-1 p-2 text-sm rounded-md border-none bg-white"><option>All Status</option><option>Pending</option><option>In Review</option><option>Implemented</option></select>
                <select onChange={e => setFilters({...filters, category: e.target.value})} className="flex-1 p-2 text-sm rounded-md border-none bg-white"><option>All Categories</option><option>Pharmacy Stock</option><option>App Feature</option><option>System Bug</option></select>
            </div>
            <div className="space-y-3 overflow-y-auto">
                {filtered.length > 0 ? filtered.map(s => (
                    <button key={s.id} onClick={() => setActiveModal({ type: 'view', data: s })} className="w-full bg-[var(--background-card)] p-4 rounded-xl shadow-md flex items-start text-left gap-4">
                        <div className="p-3 bg-gray-100 rounded-full">{getCategoryIcon(s.category)}</div>
                        <div className="flex-1"><div className="flex justify-between items-center mb-1"><h3 className="text-[var(--text-dark)] font-bold pr-2 line-clamp-1">{s.title}</h3><StatusPill status={s.status} /></div><p className="text-[var(--text-light)] text-sm">{format(s.date, 'PP')}</p></div>
                    </button>
                )) : <div className="text-center text-[var(--text-light)] py-10"><p>No suggestions match your filters.</p></div>}
            </div>
        </main>
        <BottomNavPhar />
    </div>
  );
};

export default PharmacistSuggestionsPage;