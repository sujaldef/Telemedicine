import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  IoArrowBack, 
  IoSearchOutline, 
  IoFilter, 
  IoClose,
  IoAlertCircleOutline,
  IoPersonOutline,
  IoCalendarOutline,
  IoInformationCircleOutline 
} from "react-icons/io5";
import BottomNavDoc from '../Bottomnavdoc';

// --- MOCK NOTIFICATIONS DATA ---
const notifications = [
  { id: 1, type: 'emergency', title: 'Emergency Alert: Ram Sharma', message: 'High fever (104°F) reported. Immediate attention required.', time: '2025-09-17T10:15:00', read: false, patientId: 'PT001' },
  { id: 2, type: 'appointment', title: 'New Appointment: Priya Patel', message: 'Scheduled for 2:00 PM today.', time: '2025-09-17T09:30:00', read: true, patientId: 'PT002' },
  { id: 3, type: 'followup', title: 'Follow-up Reminder: Amit Singh', message: 'Due today at 11:00 AM. Please review notes.', time: '2025-09-17T08:45:00', read: false, patientId: 'PT003' },
  { id: 4, type: 'system', title: 'System Update', message: 'New EHR feature available. Update your profile.', time: '2025-09-16T15:00:00', read: true },
  { id: 5, type: 'emergency', title: 'Critical: Seema Kaur', message: 'Blood sugar critically low (45 mg/dL). Emergency response needed.', time: '2025-09-17T08:20:00', read: false, patientId: 'PT005' },
  { id: 6, type: 'appointment', title: 'Appointment Cancelled: Vikram Chauhan', message: 'Patient unable to travel due to heavy rain. Rescheduled for tomorrow.', time: '2025-09-16T16:30:00', read: true, patientId: 'PT004' },
  { id: 7, type: 'followup', title: 'Lab Results Ready: Meera Sharma', message: 'CBC and thyroid reports available for review.', time: '2025-09-16T14:00:00', read: false, patientId: 'PT006' },
  { id: 8, type: 'system', title: 'Medicine Stock Alert', message: 'Paracetamol running low at Nabha Civil Hospital pharmacy.', time: '2025-09-16T12:00:00', read: true }
];

// --- FILTER MODAL COMPONENT ---
const FilterModal = ({ filters, onApply, onClose, onReset }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col gap-4" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center">
          <h4 className="font-bold text-lg text-[var(--text-dark)]">Filter Notifications</h4>
          <button onClick={onClose} className="text-[var(--text-light)]">
            <IoClose size={24} />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-1">Notification Type</label>
            <select 
              value={localFilters.type} 
              onChange={e => setLocalFilters({...localFilters, type: e.target.value})} 
              className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]"
            >
              <option value="All Types">All Types</option>
              <option value="emergency">Emergency</option>
              <option value="appointment">Appointment</option>
              <option value="followup">Follow-up</option>
              <option value="system">System</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-1">Read Status</label>
            <select 
              value={localFilters.status} 
              onChange={e => setLocalFilters({...localFilters, status: e.target.value})} 
              className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]"
            >
              <option value="All">All</option>
              <option value="unread">Unread Only</option>
              <option value="read">Read Only</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button 
            onClick={() => { onReset(); onClose(); }} 
            className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700"
          >
            Reset
          </button>
          <button 
            onClick={() => { onApply(localFilters); onClose(); }} 
            className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white"
          >
            Apply
          </button>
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

  const filteredNotifications = notifications.filter(n => {
    const typeMatch = filters.type === 'All Types' || n.type === filters.type;
    const statusMatch = filters.status === 'All' || (filters.status === 'unread' ? !n.read : n.read);
    const searchMatch = searchTerm === '' || 
                       n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                       n.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       (n.patientId && n.patientId.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return searchMatch && typeMatch && statusMatch;
  }).sort((a, b) => new Date(b.time) - new Date(a.time));

  const getTimeAgo = (dateStr) => {
    const now = new Date();
    const notificationDate = new Date(dateStr);
    const diffMs = now - notificationDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min${diffMins !== 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
  };

  const getIcon = (type) => {
    switch (type) {
      case 'emergency': return <IoAlertCircleOutline className="text-red-500" size={20} />;
      case 'appointment': return <IoCalendarOutline className="text-blue-500" size={20} />;
      case 'followup': return <IoPersonOutline className="text-green-500" size={20} />;
      case 'system': return <IoInformationCircleOutline className="text-gray-500" size={20} />;
      default: return <IoInformationCircleOutline className="text-gray-500" size={20} />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'emergency': return 'bg-red-100 text-red-700';
      case 'appointment': return 'bg-blue-100 text-blue-700';
      case 'followup': return 'bg-green-100 text-green-700';
      case 'system': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const emergencyCount = notifications.filter(n => n.type === 'emergency' && !n.read).length;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      {isFilterModalOpen && (
        <FilterModal 
          filters={filters} 
          onApply={setFilters} 
          onClose={() => setIsFilterModalOpen(false)} 
          onReset={() => setFilters({ type: 'All Types', status: 'All' })} 
        />
      )}

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4">
          <IoArrowBack className="h-6 w-6" />
        </button>
        <h2 className="text-lg font-semibold flex-1">Notifications</h2>
        <div className="flex items-center gap-2">
          {emergencyCount > 0 && (
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
              {emergencyCount} urgent
            </span>
          )}
          {unreadCount > 0 && (
            <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">
              {unreadCount} unread
            </span>
          )}
        </div>
      </header>

      <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] flex items-center gap-2 border-b border-[var(--border-color)]">
        <div className="relative flex-grow">
          <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" />
          <input 
            type="text" 
            placeholder="Search notifications..." 
            value={searchTerm} 
            onChange={e => setSearchTerm(e.target.value)} 
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] bg-[var(--background-card)]"
          />
        </div>
        <button 
          onClick={() => setIsFilterModalOpen(true)} 
          className="p-3 rounded-lg bg-[var(--background-card)] border border-[var(--border-color)] text-[var(--primary-color)]"
        >
          <IoFilter size={20} />
        </button>
      </div>

      <main className="p-4 space-y-3 overflow-y-auto flex-1 pb-24">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`w-full bg-[var(--background-card)] p-4 rounded-2xl shadow-sm border border-[var(--border-color)] ${!notification.read ? 'border-l-4 border-l-[var(--primary-color)]' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-1">
                  {getIcon(notification.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className={`text-[var(--text-dark)] font-semibold text-sm leading-tight ${!notification.read ? 'font-bold' : ''}`}>
                      {notification.title}
                    </h3>
                    <span className={`text-xs whitespace-nowrap ml-2 ${!notification.read ? 'font-semibold text-[var(--primary-color)]' : 'text-[var(--text-light)]'}`}>
                      {getTimeAgo(notification.time)}
                    </span>
                  </div>
                  
                  <p className="text-[var(--text-medium)] text-sm mb-2 leading-relaxed">
                    {notification.message}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${getTypeColor(notification.type)}`}>
                      {notification.type.charAt(0).toUpperCase() + notification.type.slice(1)}
                    </span>
                    
                    {!notification.read && (
                      <span className="w-2 h-2 bg-[var(--primary-color)] rounded-full"></span>
                    )}
                  </div>
                </div>
              </div>

              {notification.type === 'emergency' && (
                <div className="mt-3 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg flex items-center gap-2">
                  <IoAlertCircleOutline className="w-4 h-4 flex-shrink-0" />
                  <span className="font-medium">High Priority - Immediate Action Required</span>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center text-[var(--text-light)] py-20">
            <IoInformationCircleOutline className="h-16 w-16 mx-auto mb-4 text-[var(--text-light)]" />
            <p className="text-lg font-medium mb-2">No notifications found</p>
            <p className="text-sm">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </main>

      <BottomNavDoc />
    </div>
  );
};

export default Notifications;