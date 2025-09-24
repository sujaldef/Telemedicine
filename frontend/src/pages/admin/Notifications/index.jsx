import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  IoArrowBack, 
  IoSearchOutline, 
  IoFilter, 
  IoClose,
  IoAlertCircleOutline,
  IoPersonOutline,
  IoInformationCircleOutline,
  IoArrowUpCircleOutline,
  IoCreateOutline,
  IoCheckmarkCircleOutline,
  IoCloseCircleOutline,
  IoEyeOutline,
  IoTrashOutline,
  IoSend
} from "react-icons/io5";
import BottomNavAdmin from '../BottomNavAdmin';

// ✅ date-fns helpers
import { isWithinInterval, parseISO, subDays } from "date-fns";

// --- MOCK NOTIFICATIONS DATA ---
const initialNotifications = [
  { id: 1, type: 'emergency', title: 'Emergency Alert: Nabha Region', message: 'Flood-related health crisis reported.', time: '2025-09-23T11:30:00', read: false, status: 'pending' },
  { id: 2, type: 'registration', title: 'New Doctor: Dr. Michael Smith', message: 'Pending approval for cardiology.', time: '2025-09-23T10:45:00', read: true, status: 'pending' },
  { id: 3, type: 'registration', title: 'New Pharmacist: Pharm. Bob Johnson', message: 'Awaiting verification.', time: '2025-09-23T09:15:00', read: false, status: 'pending' },
  { id: 4, type: 'system', title: 'System Update', message: 'Offline sync feature deployed.', time: '2025-09-22T15:00:00', read: true, status: 'done' },
  { id: 5, type: 'registration', title: 'New Nurse: Jane Doe', message: 'Registration approved.', time: '2025-09-22T11:00:00', read: true, status: 'approved' },
];

// --- FILTER MODAL COMPONENT ---
const FilterModal = ({ filters, onApply, onClose, onReset }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col gap-4" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center"><h4 className="font-bold text-lg text-[var(--text-dark)]">Filters</h4><button onClick={onClose}><IoClose size={24} /></button></div>
        <div className="space-y-4">
          <select value={localFilters.type} onChange={e => setLocalFilters({...localFilters, type: e.target.value})} className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]">
            <option value="All Types">All Types</option>
            <option value="emergency">Emergency</option>
            <option value="registration">Registration</option>
            <option value="system">System</option>
          </select>
          <select value={localFilters.status} onChange={e => setLocalFilters({...localFilters, status: e.target.value})} className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]">
            <option value="All">All</option>
            <option value="unread">Unread</option>
            <option value="read">Read</option>
          </select>
        </div>
        <div className="flex gap-2 mt-4">
          <button onClick={() => { onReset(); onClose(); }} className="w-full py-3 rounded-lg font-semibold bg-[var(--background-secondary)] text-[var(--text-dark)]">Reset</button>
          <button onClick={() => { onApply(localFilters); onClose(); }} className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white">Apply</button>
        </div>
      </div>
    </div>
  );
};

// --- ACTION MODAL COMPONENT ---
const ActionModal = ({ activeModal, onClose, onConfirm }) => {
  if (!activeModal.data) return null;
  const { type, data } = activeModal;
  const renderContent = () => {
    switch (type) {
      case 'approve': case 'reject':
        const actionText = type === 'approve' ? 'Approve' : 'Reject';
        const colorClass = type === 'approve' ? 'bg-[var(--success-color)]' : 'bg-[var(--danger-color)]';
        return { 
          title: `${actionText} Notification`, 
          body: <p>Are you sure you want to <span className="font-bold">{actionText.toLowerCase()}</span> the registration for <span className="font-bold">{data.title}</span>?</p>, 
          actions: <button onClick={() => { onConfirm(type, data.id); onClose(); }} className={`w-full py-3 rounded-lg font-semibold text-white ${colorClass}`}>{actionText}</button> 
        };
      case 'dismiss':
        return { 
          title: 'Dismiss Notification', 
          body: <p>Are you sure you want to dismiss this notification?</p>, 
          actions: <button onClick={() => { onConfirm(type, data.id); onClose(); }} className="w-full py-3 rounded-lg font-semibold text-white bg-[var(--danger-color)]">Dismiss</button> 
        };
      case 'view':
        return { 
          title: data.title, 
          body: <p className="text-sm text-[var(--text-light)]">{data.message}</p>, 
          actions: <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white">Close</button> 
        };
      default: return null;
    }
  };
  const content = renderContent();
  if (!content) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center"><h4 className="font-bold text-lg text-[var(--text-dark)]">{content.title}</h4><button onClick={onClose}><IoClose size={24} /></button></div>
        <div className="my-4">{content.body}</div>
        <div className="pt-4 border-t border-[var(--border-color)]">{content.actions}</div>
      </div>
    </div>
  );
};

// --- MAIN NOTIFICATIONS COMPONENT ---
const Notifications = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ type: 'All Types', status: 'All' });
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [activeModal, setActiveModal] = useState({ type: null, data: null });

  const handleToggleRead = (id) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: !n.read } : n));
  };

  const handleActionConfirm = (actionType, id) => {
    if (actionType === 'approve' || actionType === 'reject') {
      const newStatus = actionType === 'approve' ? 'approved' : 'rejected';
      setNotifications(notifications.map(n => n.id === id ? { ...n, status: newStatus, read: true } : n));
    } else if (actionType === 'dismiss') {
      setNotifications(notifications.filter(n => n.id !== id));
    }
  };

  const filteredNotifications = notifications.filter(n => {
    const today = new Date(); // Use the actual current time for a dynamic feel
    const timeMatch = isWithinInterval(parseISO(n.time), { start: subDays(today, 7), end: today });
    const typeMatch = filters.type === 'All Types' || n.type === filters.type;
    const statusMatch = filters.status === 'All' || (filters.status === 'unread' ? !n.read : n.read);
    return (searchTerm === '' || n.title.toLowerCase().includes(searchTerm.toLowerCase())) && 
           timeMatch && typeMatch && statusMatch;
  }).sort((a, b) => new Date(b.time) - new Date(a.time));

  const getTimeAgo = (dateStr) => {
    const now = new Date();
    const diffMs = now - new Date(dateStr);
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hr ago`;
    return `${diffDays} day ago`;
  };

  const getIcon = (type) => {
     switch (type) {
      case 'emergency': return <IoAlertCircleOutline className="text-[var(--danger-color)]" />;
      case 'registration': return <IoPersonOutline className="text-[var(--primary-color)]" />;
      case 'system': return <IoInformationCircleOutline className="text-[var(--text-light)]" />;
      default: return null;
    }
  };

  const getActionButtons = (notification) => {
    const { id, type, status } = notification;

    if (type === 'registration' && status === 'pending') {
      return (
        <>
          <button 
            onClick={() => setActiveModal({ type: 'reject', data: notification })}
            className="flex items-center gap-1 py-1 px-3 text-1xl font-semibold rounded-lg bg-[var(--background-secondary)] text-[var(--danger-color)]">
            <IoCloseCircleOutline /> Reject
          </button>
          <button 
            onClick={() => setActiveModal({ type: 'approve', data: notification })}
            className="flex items-center gap-1 py-1 px-3 text-1xl font-semibold rounded-lg bg-[var(--success-color)] text-white">
            <IoCheckmarkCircleOutline /> Approve
          </button>
        </>
      );
    }
    
    if (type === 'emergency') {
        return (
            <button
              onClick={() => setActiveModal({ type: 'view', data: notification })}
              className="flex items-center gap-1 py-1 px-3 text-1xl font-semibold rounded-lg bg-[var(--primary-color)] text-white">
                <IoEyeOutline /> View Details
            </button>
        );
    }

    if (type === 'system') {
        return (
            <button
              onClick={() => setActiveModal({ type: 'dismiss', data: notification })}
              className="flex items-center gap-1 py-1 px-3 text-1xl font-semibold rounded-lg bg-[var(--background-secondary)] text-[var(--text-light)]">
                <IoTrashOutline /> Dismiss
            </button>
        );
    }

    return null;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      {isFilterModalOpen && <FilterModal filters={filters} onApply={setFilters} onClose={() => setIsFilterModalOpen(false)} onReset={() => setFilters({ type: 'All Types', status: 'All' })} />}
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} onConfirm={handleActionConfirm} />

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-30">
        <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
        <h2 className="font-semibold">Notifications</h2>
      </header>
      
      {/* Search and Filter Bar */}
      <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] flex flex-col gap-2 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-2">
            <div className="relative flex-grow">
                <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" />
                <input 
                type="text" 
                placeholder="Search by keyword..." 
                value={searchTerm} 
                onChange={e => setSearchTerm(e.target.value)} 
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] bg-[var(--background-card)]"
                />
            </div>
            <button onClick={() => setIsFilterModalOpen(true)} className="p-3 rounded-lg bg-[var(--background-card)] border border-[var(--border-color)] text-[var(--primary-color)]">
                <IoFilter size={24} />
            </button>
        </div>
      </div>


      <main className="p-4 space-y-4 overflow-y-auto flex-1 pb-24">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((n) => (
            <div 
                key={n.id} 
                className={`w-full bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex flex-col text-left transition-opacity ${n.read ? 'opacity-70' : 'opacity-100'}`}
                onClick={() => handleToggleRead(n.id)}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 text-center">{getIcon(n.type)}</div>
                  <div>
                    <h3 className={`text-[var(--text-dark)] font-bold ${!n.read ? 'font-extrabold' : ''}`}>{n.title}</h3>
                    <p className="text-[var(--text-light)] text-sm">{n.message}</p>
                  </div>
                </div>
                <span className={`text-1xl flex-shrink-0 ml-2 ${!n.read ? 'font-semibold text-[var(--primary-color)]' : 'text-[var(--text-light)]'}`}>
                  {getTimeAgo(n.time)}
                </span>
              </div>
              
              {/* Visual indicator for registration status */}
              {n.type === 'registration' && n.status !== 'pending' && (
                <div className="mt-2 text-1xl font-bold uppercase">
                    {n.status === 'approved' && <p className='text-[var(--success-color)]'>STATUS: APPROVED</p>}
                    {n.status === 'rejected' && <p className='text-[var(--danger-color)]'>STATUS: REJECTED</p>}
                </div>
              )}

              <div className="mt-3 flex justify-end gap-2">
                {getActionButtons(n)}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-[var(--text-light)] py-10"><p>No notifications found. Try adjusting your filters.</p></div>
        )}
      </main>

      <BottomNavAdmin />
    </div>
  );
};

export default Notifications;