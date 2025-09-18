import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  IoArrowBack, IoSearchOutline, IoFilter, IoClose, IoEyeOutline,
  IoCheckmarkCircle, IoMailOutline, IoCalendarOutline
} from "react-icons/io5";
import BottomNavAdmin from '../BottomNavAdmin'; // Adjust path if needed

// --- ENHANCED MOCK DATA ---
const initialPharmacists = [
  { id: 1, name: 'Pharm. Alice Brown', location: 'Nabha Pharmacy', status: 'Active', profilePic: '/src/assets/user.jpg', email: 'alice.b@pharmacy.com', phone: '+91 98765 55555', license: 'PCI/11223', joinDate: '2024-07-20' },
  { id: 2, name: 'Pharm. Bob Johnson', location: 'Rural Medicos, Alour', status: 'Pending Approval', profilePic: '/src/assets/user.jpg', email: 'bob.j@pharmacy.com', phone: '+91 98765 66666', license: 'PCI/44556', joinDate: '2025-09-12' },
  { id: 3, name: 'Pharm. Carol Green', location: 'City Medicos, Kakrala', status: 'Active', profilePic: '/src/assets/user.jpg', email: 'carol.g@pharmacy.com', phone: '+91 98765 77777', license: 'PCI/77889', joinDate: '2023-01-30' },
  { id: 4, name: 'Pharm. David Lee', location: 'Wellness Forever, Rohti', status: 'Suspended', profilePic: '/src/assets/user.jpg', email: 'david.l@pharmacy.com', phone: '+91 98765 88888', license: 'PCI/10101', joinDate: '2022-10-05' },
];

// --- MODAL & SUB-COMPONENTS ---
const ActionModal = ({ activeModal, onClose, onConfirm }) => {
    if (!activeModal.data) return null;
    const { type, data: pharmacist } = activeModal;

    const content = {
        view: {
            title: "Pharmacist Profile",
            body: <div className="space-y-3 text-sm">
                <div className="text-center mb-4"><img src={pharmacist.profilePic} alt={pharmacist.name} className="w-20 h-20 rounded-full mx-auto border-4 border-[var(--primary-color-light)]" /></div>
                <div><p className="text-[var(--text-light)]">Name</p><p className="font-semibold text-lg">{pharmacist.name}</p></div>
                <div><p className="text-[var(--text-light)]">Location</p><p>{pharmacist.location}</p></div>
                <div><p className="text-[var(--text-light)]">Contact</p><p>{pharmacist.email} / {pharmacist.phone}</p></div>
                <div><p className="text-[var(--text-light)]">License No.</p><p>{pharmacist.license}</p></div>
            </div>,
            actions: <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700">Close</button>
        },
        approve: { title: "Approve Pharmacist", body: `Are you sure you want to approve the account for ${pharmacist.name}?`, confirmText: "Yes, Approve", color: 'bg-[var(--success-color)]'},
        suspend: { title: "Suspend Pharmacist", body: `Are you sure you want to suspend ${pharmacist.name}?`, confirmText: "Yes, Suspend", color: 'bg-orange-500'},
        delete: { title: "Delete Pharmacist", body: `This action is irreversible. Are you sure you want to delete ${pharmacist.name}?`, confirmText: "Yes, Delete", color: 'bg-[var(--danger-color)]'},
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
                             <button onClick={() => { onConfirm(type, pharmacist.id); onClose(); }} className={`w-full py-3 rounded-lg font-semibold text-white ${currentContent.color}`}>{currentContent.confirmText}</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- MAIN PHARMACISTS MANAGEMENT PAGE ---
const PharmacistsManagementPage = () => {
  const navigate = useNavigate();
  const [pharmacists, setPharmacists] = useState(initialPharmacists);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [activeModal, setActiveModal] = useState({ type: null, data: null });

  const handleConfirmAction = (action, pharmacistId) => {
      let newStatus = '';
      if (action === 'approve') newStatus = 'Active';
      if (action === 'suspend') newStatus = 'Suspended';
      
      if (action === 'delete') {
          setPharmacists(prev => prev.filter(p => p.id !== pharmacistId));
      } else {
          setPharmacists(prev => prev.map(p => p.id === pharmacistId ? { ...p, status: newStatus } : p));
      }
  };

  const filteredPharmacists = pharmacists.filter(p => 
    (filterStatus === 'All' || p.status === filterStatus) &&
    (searchTerm === '' || p.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );
  
  const StatusPill = ({ status }) => {
    const styles = { Active: 'bg-green-100 text-green-700', 'Pending Approval': 'bg-yellow-100 text-yellow-700', Suspended: 'bg-orange-100 text-orange-700' };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>{status}</span>;
  };
  
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} onConfirm={handleConfirmAction} />

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
        <h2 className="text-lg font-semibold">Manage Pharmacists</h2>
      </header>
      
      <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] flex items-center gap-2 border-b border-[var(--border-color)]">
        <div className="relative flex-grow"><IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" /><input type="text" placeholder="Search by name or location..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] bg-[var(--background-card)]"/></div>
        <select onChange={(e) => setFilterStatus(e.target.value)} className="p-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)] text-[var(--text-dark)]"><option>All</option><option>Active</option><option>Pending Approval</option><option>Suspended</option></select>
      </div>

      <main className="p-4 space-y-4 overflow-y-auto flex-1 pb-24">
        {filteredPharmacists.length > 0 ? (
          filteredPharmacists.map((pharm) => (
            <div key={pharm.id} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <img src={pharm.profilePic} alt={pharm.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1">
                  <p className="font-bold text-[var(--text-dark)]">{pharm.name}</p>
                  <p className="text-sm text-[var(--text-light)]">{pharm.location}</p>
                </div>
                <StatusPill status={pharm.status} />
              </div>
              
              <div className="flex gap-2 pt-3 border-t border-[var(--border-color)]">
                {pharm.status === 'Pending Approval' ? (
                  <>
                    <button onClick={() => setActiveModal({ type: 'view', data: pharm })} className="flex-1 py-2 text-sm text-center font-semibold bg-gray-100 text-gray-700 rounded-lg flex items-center justify-center gap-2">
                        <IoEyeOutline /> View Details
                    </button>
                    <button onClick={() => setActiveModal({ type: 'approve', data: pharm })} className="flex-1 py-2 text-sm text-center font-semibold bg-[var(--success-color-light)] text-[var(--success-color)] rounded-lg flex items-center justify-center gap-2">
                        <IoCheckmarkCircle /> Approve
                    </button>
                  </>
                ) : (
                  <button onClick={() => setActiveModal({ type: 'view', data: pharm })} className="w-full py-2 text-sm text-center font-semibold bg-[var(--primary-color)] text-white rounded-lg flex items-center justify-center gap-2">
                    <IoEyeOutline /> View Profile
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-[var(--text-light)] py-10"><p>No pharmacists found for the selected filters.</p></div>
        )}
      </main>

      <BottomNavAdmin />
    </div>
  );
};

export default PharmacistsManagementPage;