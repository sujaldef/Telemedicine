import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { 
  IoArrowBack, IoSearchOutline, IoInformationCircleOutline,
  IoMedkitOutline, IoDocumentTextOutline, IoCheckmarkCircleOutline
} from "react-icons/io5";
import BottomNavPhar from '../BottomNavPhar'; // Adjust path

// --- MOCK DATA ---
const initialNotifications = [
  { id: 1, type: 'Stock', title: 'Low Stock: Paracetamol', message: 'Current stock is 8, which is below the threshold of 10.', time: '2025-09-17T12:00:00', read: false },
  { id: 2, type: 'Request', title: 'New Prescription Request', message: 'From Dr. Jane Doe for patient Ravi Kumar.', time: '2025-09-17T11:30:00', read: true },
  { id: 3, type: 'System', title: 'Inventory Sync Complete', message: 'Your inventory has been successfully synced with the central database.', time: '2025-09-17T10:00:00', read: false },
  { id: 4, type: 'Stock', title: 'Out of Stock: Ibuprofen', message: 'You have 0 units of Ibuprofen left in stock.', time: '2025-09-16T15:00:00', read: true },
];

// --- MAIN PAGE COMPONENT ---
const PharmacistNotificationsPage = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(initialNotifications);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const markAsRead = (id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  const filteredNotifications = notifications.filter(n => {
    const filterMatch = activeFilter === 'All' ||
                        (activeFilter === 'Unread' && !n.read) ||
                        (activeFilter === n.type);
    const searchMatch = searchTerm === '' || n.title.toLowerCase().includes(searchTerm.toLowerCase()) || n.message.toLowerCase().includes(searchTerm.toLowerCase());
    return filterMatch && searchMatch;
  });
  
  const getIcon = (type) => {
    const iconStyle = "w-6 h-6";
    switch (type) {
      case 'Stock': return <IoMedkitOutline className={`${iconStyle} text-orange-500`} />;
      case 'Request': return <IoDocumentTextOutline className={`${iconStyle} text-blue-500`} />;
      case 'System': return <IoInformationCircleOutline className={`${iconStyle} text-gray-500`} />;
      default: return null;
    }
  };

  const FilterButton = ({ label }) => (
    <button onClick={() => setActiveFilter(label)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${activeFilter === label ? 'bg-[var(--primary-color)] text-white' : 'bg-[var(--background-card)] text-[var(--text-medium)]'}`}>
      {label}
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
        <h2 className="text-lg font-semibold">Notifications</h2>
      </header>
      
      <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] space-y-3 border-b border-[var(--border-color)]">
        <div className="relative"><IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" /><input type="text" placeholder="Search notifications..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)]"/></div>
        <div className="flex gap-2 overflow-x-auto pb-2">
            <FilterButton label="All" />
            <FilterButton label="Unread" />
            <FilterButton label="Stock" />
            <FilterButton label="Request" />
        </div>
      </div>

      <main className="p-4 space-y-3 overflow-y-auto flex-1 pb-24">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((n) => (
            <div key={n.id} className={`bg-[var(--background-card)] rounded-xl shadow-md flex items-start gap-4 p-4 ${!n.read ? 'border-l-4 border-[var(--primary-color)]' : ''}`}>
              <div className="p-2 bg-gray-100 rounded-full">{getIcon(n.type)}</div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                    <div><h3 className="font-bold text-[var(--text-dark)]">{n.title}</h3><p className="text-sm text-[var(--text-medium)] mt-1">{n.message}</p></div>
                    <p className="text-xs text-[var(--text-light)] whitespace-nowrap pl-2">{formatDistanceToNow(new Date(n.time), { addSuffix: true })}</p>
                </div>
                {!n.read && (
                    <button onClick={() => markAsRead(n.id)} className="mt-3 text-xs font-semibold text-[var(--primary-color)] flex items-center gap-1">
                        <IoCheckmarkCircleOutline/> Mark as Read
                    </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-[var(--text-light)] py-10"><p>No notifications found.</p></div>
        )}
      </main>

      <BottomNavPhar />
    </div>
  );
};

export default PharmacistNotificationsPage;