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
  IoCreateOutline
} from "react-icons/io5";
import BottomNavAdmin from '../BottomNavAdmin';

// ✅ date-fns helpers
import { isWithinInterval, parseISO, subDays } from "date-fns";

// --- MOCK NOTIFICATIONS DATA ---
const notifications = [
  { id: 1, type: 'emergency', title: 'Emergency Alert: Nabha Region', message: 'Flood-related health crisis reported.', time: '2025-09-17T11:30:00', read: false },
  { id: 2, type: 'registration', title: 'New Doctor: Dr. Michael Smith', message: 'Pending approval for cardiology.', time: '2025-09-17T10:45:00', read: true },
  { id: 3, type: 'registration', title: 'New Pharmacist: Pharm. Bob Johnson', message: 'Awaiting verification.', time: '2025-09-17T09:15:00', read: false },
  { id: 4, type: 'system', title: 'System Update', message: 'Offline sync feature deployed.', time: '2025-09-16T15:00:00', read: true },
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

// --- MAIN NOTIFICATIONS COMPONENT ---
const Notifications = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ type: 'All Types', status: 'All' });
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [selectedActions, setSelectedActions] = useState({});

  // Handle quick actions (mock implementation)
  const handleQuickAction = (action, notificationId) => {
    console.log(`Quick Action: ${action} for Notification ID ${notificationId}`);
    setSelectedActions(prev => ({ ...prev, [notificationId]: action }));
    // Add API call or state update logic here (e.g., modify/escalate)
  };

  const filteredNotifications = notifications.filter(n => {
    const today = new Date('2025-09-17T12:14:00'); // Current date and time: 12:14 PM IST, September 17, 2025
    const timeMatch = isWithinInterval(parseISO(n.time), { start: subDays(today, 7), end: today }); // Show last 7 days by default
    const typeMatch = filters.type === 'All Types' || n.type === filters.type;
    const statusMatch = filters.status === 'All' || (filters.status === 'unread' ? !n.read : n.read);
    return (searchTerm === '' || n.title.toLowerCase().includes(searchTerm.toLowerCase())) && 
           timeMatch && typeMatch && statusMatch;
  }).sort((a, b) => new Date(b.time) - new Date(a.time));

  const getTimeAgo = (dateStr) => {
    const now = new Date('2025-09-17T12:14:00');
    const diffMs = now - new Date(dateStr);
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    if (diffMins < 60) return `${diffMins} min${diffMins !== 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  };

  const getIcon = (type) => {
    switch (type) {
      case 'emergency': return <IoAlertCircleOutline className="text-[var(--danger-color)]" />;
      case 'registration': return <IoPersonOutline className="text-[var(--primary-color)]" />;
      case 'system': return <IoInformationCircleOutline className="text-[var(--text-light)]" />;
      default: return null;
    }
  };

  const getQuickActions = (type, id, read) => {
    switch (type) {
      case 'emergency':
        return (
          <button
            onClick={() => handleQuickAction('escalate', id)}
            className={`py-1 px-3 rounded-lg text-white text-xs flex items-center gap-1 ${
              selectedActions[id] === 'escalate' ? 'bg-[var(--primary-color)]' : 'bg-[var(--background-secondary)]'
            }`}
          >
            <IoArrowUpCircleOutline className="h-4 w-4" /> Escalate
          </button>
        );
      case 'registration':
        return !read && (
          <button
            onClick={() => handleQuickAction('modify', id)}
            className={`py-1 px-3 rounded-lg text-white text-xs flex items-center gap-1 ${
              selectedActions[id] === 'modify' ? 'bg-[var(--primary-color)]' : 'bg-[var(--background-secondary)]'
            }`}
          >
            <IoCreateOutline className="h-4 w-4" /> Modify
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      {isFilterModalOpen && <FilterModal filters={filters} onApply={setFilters} onClose={() => setIsFilterModalOpen(false)} onReset={() => setFilters({ type: 'All Types', status: 'All' })} />}

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white">
        <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
        <h2 className="font-semibold">Notifications</h2>
      </header>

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
        {/* Quick Filter Buttons */}
        <div className="flex gap-2 flex-wrap">
          <button onClick={() => setFilters({ ...filters, type: 'emergency' })} className="py-1 px-3 rounded-lg bg-[var(--background-secondary)] text-[var(--text-dark)] text-xs">Emergencies</button>
          <button onClick={() => setFilters({ ...filters, type: 'registration' })} className="py-1 px-3 rounded-lg bg-[var(--background-secondary)] text-[var(--text-dark)] text-xs">Registrations</button>
          <button onClick={() => setFilters({ ...filters, type: 'system' })} className="py-1 px-3 rounded-lg bg-[var(--background-secondary)] text-[var(--text-dark)] text-xs">System</button>
          <button onClick={() => setFilters({ ...filters, status: 'unread' })} className="py-1 px-3 rounded-lg bg-[var(--background-secondary)] text-[var(--text-dark)] text-xs">Unread</button>
        </div>
      </div>

      <main className="p-4 space-y-4 overflow-y-auto flex-1 pb-24">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((n) => (
            <div key={n.id} className="w-full bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex flex-col text-left">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  {getIcon(n.type)}
                  <div>
                    <h3 className={`text-[var(--text-dark)] font-bold ${!n.read ? 'font-extrabold' : ''}`}>{n.title}</h3>
                    <p className="text-[var(--text-light)] text-sm">{n.message}</p>
                  </div>
                </div>
                <span className={`text-xs ${!n.read ? 'font-semibold text-[var(--primary-color)]' : 'text-[var(--text-light)]'}`}>
                  {getTimeAgo(n.time)}
                </span>
              </div>
              {n.type === 'emergency' && (
                <div className="mt-2 p-2 bg-[var(--warning-color)] text-[var(--text-dark)] text-sm rounded-lg flex items-center gap-2">
                  <IoAlertCircleOutline className="w-5 h-5" />
                  <span>High Priority - Act Now</span>
                </div>
              )}
              <div className="mt-2 flex justify-end gap-2">
                {getQuickActions(n.type, n.id, n.read)}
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