import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { 
  IoArrowBack, IoAdd, IoClose, IoChatboxEllipsesOutline, IoBulbOutline, IoBuildOutline, IoBugOutline,
  IoAttachOutline, IoCheckmarkCircle, IoSyncCircle, IoTime, IoCloseCircle
} from "react-icons/io5";
import BottomNavDoc from '../Bottomnavdoc';

// --- ENHANCED MOCK DATA with Priority & History ---
const initialSuggestions = [
  { 
    id: 1, title: 'Add patient allergies to summary', category: 'App Feature', date: new Date(2025, 8, 15), status: 'Implemented', priority: 'High', details: 'It would be very helpful to see a patient\'s listed allergies directly in the pre-consultation summary modal to avoid prescribing conflicting medication.',
    history: [
      { status: 'Submitted', date: new Date(2025, 8, 15), comment: 'Initial suggestion from Dr. John Doe.' },
      { status: 'In Review', date: new Date(2025, 8, 16), comment: 'Admin: Acknowledged. We are reviewing this feature for the next sprint.' },
      { status: 'Implemented', date: new Date(2025, 8, 25), comment: 'Admin: Great suggestion! This has been added in the latest update (v1.2).' }
    ]
  },
  { 
    id: 2, title: 'Pharmacy stock for "Metformin"', category: 'Pharmacy Stock', date: new Date(2025, 9, 1), status: 'In Review', priority: 'Medium', details: 'The local pharmacy in Nabha has been out of Metformin 500mg for the last week. Can we get an update or find an alternative supplier?',
    history: [
        { status: 'Submitted', date: new Date(2025, 9, 1), comment: 'Initial request from Dr. John Doe.'},
        { status: 'In Review', date: new Date(2025, 9, 2), comment: 'Admin: Thanks for the alert. We are contacting the supplier and will update the pharmacy status.'}
    ]
  },
];

// --- MODAL & SUB-COMPONENTS ---
const StatusPill = ({ status }) => {
    const styles = { Pending: 'bg-yellow-100 text-yellow-800', 'In Review': 'bg-blue-100 text-blue-800', Implemented: 'bg-green-100 text-green-800', Rejected: 'bg-red-100 text-red-800' };
    return <span className={`px-3 py-1 text-xs font-bold rounded-full ${styles[status]}`}>{status}</span>;
};

const ActionModal = ({ activeModal, onClose, onSubmit }) => {
  if (!activeModal.type) return null;

  const [formState, setFormState] = useState({ category: 'App Feature', title: '', details: '', priority: 'Medium', attachment: null });

  const handleFileChange = (e) => setFormState({...formState, attachment: e.target.files[0] });
  const handleSubmit = (e) => { e.preventDefault(); onSubmit(formState); onClose(); };
  
  const renderContent = () => {
    switch (activeModal.type) {
      case 'create':
        return {
          title: 'New Suggestion / Request',
          body: (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div><label className="text-sm font-medium text-[var(--text-light)]">Category</label><select value={formState.category} onChange={e => setFormState({...formState, category: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"><option>App Feature</option><option>Pharmacy Stock</option><option>System Bug</option><option>Other</option></select></div>
              <div><label className="text-sm font-medium text-[var(--text-light)]">Priority</label><select value={formState.priority} onChange={e => setFormState({...formState, priority: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"><option>Low</option><option>Medium</option><option>High</option></select></div>
              <div><label className="text-sm font-medium text-[var(--text-light)]">Title</label><input type="text" placeholder="e.g., Improve report UI" required value={formState.title} onChange={e => setFormState({...formState, title: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>
              <div><label className="text-sm font-medium text-[var(--text-light)]">Details</label><textarea rows="4" placeholder="Describe your suggestion..." required value={formState.details} onChange={e => setFormState({...formState, details: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>
              <div><label className="text-sm font-medium text-[var(--text-light)]">Attachment (Optional)</label><div className="mt-1 flex items-center gap-2 p-3 rounded-lg border border-[var(--border-color)] bg-white"><IoAttachOutline className="text-[var(--text-light)]" /><input type="file" onChange={handleFileChange} className="text-sm text-[var(--text-medium)]"/></div></div>
              <button type="submit" className="w-full py-3 mt-2 rounded-lg font-semibold bg-[var(--primary-color)] text-white">Submit Suggestion</button>
            </form>
          )
        };
      case 'view':
        const { data: suggestion } = activeModal;
        const timelineIcons = { Submitted: <IoTime className="text-yellow-500"/>, 'In Review': <IoSyncCircle className="text-blue-500"/>, Implemented: <IoCheckmarkCircle className="text-green-500"/>, Rejected: <IoCloseCircle className="text-red-500"/> };
        return {
          title: 'Suggestion Details',
          body: (
            <div className="space-y-4">
              <div><p className="text-sm text-[var(--text-light)]">Title</p><p className="font-semibold text-lg">{suggestion.title}</p></div>
              <div className="grid grid-cols-3 gap-4">
                <div><p className="text-sm text-[var(--text-light)]">Status</p><StatusPill status={suggestion.status}/></div>
                <div><p className="text-sm text-[var(--text-light)]">Category</p><p className="font-semibold">{suggestion.category}</p></div>
                <div><p className="text-sm text-[var(--text-light)]">Priority</p><p className="font-semibold">{suggestion.priority}</p></div>
              </div>
              <div><h4 className="font-semibold text-[var(--text-dark)] mt-4 mb-2">Communication History</h4>
                <div className="space-y-4 border-l-2 border-gray-200 ml-2">
                  {suggestion.history.map((event, index) => (
                    <div key={index} className="relative pl-6">
                      <div className="absolute -left-[11px] top-1 bg-white p-1 rounded-full">{timelineIcons[event.status]}</div>
                      <p className="text-xs text-[var(--text-light)]">{format(event.date, 'PPp')}</p>
                      <p className="font-semibold text-sm text-[var(--text-dark)]">{event.status}</p>
                      <p className="text-sm text-[var(--text-medium)] italic">"{event.comment}"</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        };
      default: return null;
    }
  }

  const content = renderContent();
  if (!content) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-lg flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4"><h4 className="font-bold text-lg text-[var(--text-dark)]">{content.title}</h4><button onClick={onClose}><IoClose size={24} /></button></div>
        <div className="overflow-y-auto">{content.body}</div>
      </div>
    </div>
  );
};

// --- MAIN PAGE COMPONENT ---
const DoctorSuggestionsPage = () => {
  const navigate = useNavigate();
  const [suggestions, setSuggestions] = useState(initialSuggestions);
  const [activeModal, setActiveModal] = useState({ type: null, data: null });
  const [filters, setFilters] = useState({ status: 'All', category: 'All' });

  const handleSuggestionSubmit = (newSuggestion) => {
    const suggestionToAdd = { ...newSuggestion, id: Date.now(), date: new Date(), status: 'Pending', history: [{ status: 'Submitted', date: new Date(), comment: newSuggestion.details }] };
    setSuggestions([suggestionToAdd, ...suggestions]);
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

  const filteredSuggestions = suggestions.filter(s => 
    (filters.status === 'All' || s.status === filters.status) &&
    (filters.category === 'All' || s.category === filters.category)
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} onSubmit={handleSuggestionSubmit} />

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
        <h2 className="text-lg font-semibold">Suggestions & Feedback</h2>
      </header>
      
      <main className="p-4 flex-1 flex flex-col gap-4 pb-24">
        <button onClick={() => setActiveModal({ type: 'create' })} className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white flex items-center justify-center gap-2">
          <IoAdd size={22} /> Add Suggestion
        </button>
        <div className="flex gap-2 p-2 bg-[var(--primary-color-light)] rounded-lg">
          <select onChange={(e) => setFilters({...filters, status: e.target.value})} className="flex-1 p-2 text-sm rounded-md border-none bg-white"><option>All Status</option><option>Pending</option><option>In Review</option><option>Implemented</option><option>Rejected</option></select>
          <select onChange={(e) => setFilters({...filters, category: e.target.value})} className="flex-1 p-2 text-sm rounded-md border-none bg-white"><option>All Categories</option><option>App Feature</option><option>Pharmacy Stock</option><option>System Bug</option><option>Other</option></select>
        </div>
        <div className="space-y-3 overflow-y-auto">
          {filteredSuggestions.length > 0 ? (
            filteredSuggestions.map((s) => (
              <button key={s.id} onClick={() => setActiveModal({ type: 'view', data: s })} className="w-full bg-[var(--background-card)] p-4 rounded-xl shadow-md flex items-start text-left gap-4">
                <div className="p-3 bg-gray-100 rounded-full">{getCategoryIcon(s.category)}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-[var(--text-dark)] font-bold pr-2 line-clamp-1">{s.title}</h3>
                    <StatusPill status={s.status} />
                  </div>
                  <p className="text-[var(--text-light)] text-sm">{format(s.date, 'PP')}</p>
                </div>
              </button>
            ))
          ) : (
            <div className="text-center text-[var(--text-light)] py-10"><p>No suggestions match your filters.</p></div>
          )}
        </div>
      </main>

      <BottomNavDoc />
    </div>
  );
};

export default DoctorSuggestionsPage;