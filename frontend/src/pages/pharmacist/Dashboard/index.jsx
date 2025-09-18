import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  IoArrowBack, IoPersonCircleOutline, IoNotificationsOutline, IoClose, 
  IoStorefrontOutline, IoDocumentTextOutline, IoWarningOutline, IoChatboxEllipsesOutline, IoCheckmarkCircle, IoCloseCircle, IoArchiveOutline
} from "react-icons/io5";
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import BottomNavPhar from '../BottomNavPhar';
import user from '../../../assets/user.jpg'; // Make sure this path is correct
// --- MOCK DATA ---
const pharmacistProfile = { name: "Pharm. Alice Brown", location: "Nabha Pharmacy", avatar: user };
const requests = [
  { id: 1, patient: 'Ravi Kumar', doctor: 'Dr. Jane Doe', date: new Date(2025, 8, 17, 11, 45), status: 'Pending', medicines: [{ name: 'Paracetamol', qty: 10 }, { name: 'Amoxicillin', qty: 15 }] },
  { id: 2, patient: 'Priya Patel', doctor: 'Dr. Michael Smith', date: new Date(2025, 8, 17, 9, 30), status: 'Pending', medicines: [{ name: 'Ibuprofen', qty: 20 }] },
];
const medicines = [ { id: 1, name: 'Paracetamol', stock: 8, threshold: 10 }, { id: 2, name: 'Amoxicillin', stock: 25, threshold: 20 }, { id: 3, name: 'Ibuprofen', stock: 50, threshold: 30 }, { id: 4, name: 'Metformin', stock: 12, threshold: 15 } ];
const hourlyActivity = [ { hour: '9am', filled: 2 }, { hour: '10am', filled: 5 }, { hour: '11am', filled: 8 }, { hour: '12pm', filled: 4 } ];

// --- MODAL & SUB-COMPONENTS ---
const ActionModal = ({ activeModal, onClose, onConfirm }) => {
    // This modal logic is robust and remains unchanged
    if (!activeModal.data) return null;
    const { type, data } = activeModal;
    const [stock, setStock] = useState(data.stock || '');
    const content = {
        fulfill: { title: "Fulfill Request", body: `Mark the prescription for ${data.patient} as fulfilled?`, confirmText: "Yes, Fulfill", color: 'bg-[var(--success-color)]'},
        reject: { title: "Reject Request", body: `Are you sure you want to reject the prescription for ${data.patient}?`, confirmText: "Yes, Reject", color: 'bg-[var(--danger-color)]'},
        update_stock: { title: `Update Stock for ${data.name}`, body: <div><label className="text-sm font-medium text-[var(--text-light)]">New Stock Quantity</label><input type="number" value={stock} onChange={e => setStock(e.target.value)} placeholder="e.g., 50" className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>, confirmText: "Save Changes", color: 'bg-[var(--primary-color)]'}
    };
    const current = content[type];
    if (!current) return null;
    return (<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}><div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}><div className="flex justify-between items-center"><h4 className="font-bold text-lg text-[var(--text-dark)]">{current.title}</h4><button onClick={onClose}><IoClose size={24} /></button></div><div className="my-4">{current.body}</div><div className="flex gap-2 mt-2 pt-4 border-t border-[var(--border-color)]"><button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700">Cancel</button><button onClick={() => { onConfirm(type, data.id, type === 'update_stock' ? stock : null); onClose(); }} className={`w-full py-3 rounded-lg font-semibold text-white ${current.color}`}>{current.confirmText}</button></div></div></div>);
};

const MenuItem = ({ icon, text, to }) => (
    <Link to={to} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex items-center hover:bg-gray-50 transition-colors">
        <div className="mr-4 text-[var(--primary-color)]">{icon}</div>
        <span className="flex-grow font-semibold text-[var(--text-dark)]">{text}</span>
    </Link>
);


// --- MAIN PHARMACIST DASHBOARD ---
const PharmacistDashboard = () => {
  const navigate = useNavigate();
  const [requestsList, setRequestsList] = useState(requests);
  const [medicinesList, setMedicinesList] = useState(medicines);
  const [activeModal, setActiveModal] = useState({ type: null, data: null });
  const [activeTab, setActiveTab] = useState('requests');

  const handleConfirmAction = (type, id, value) => {
    if (type === 'fulfill') setRequestsList(prev => prev.filter(r => r.id !== id));
    if (type === 'reject') setRequestsList(prev => prev.map(r => r.id === id ? {...r, status: 'Rejected'} : r));
    if (type === 'update_stock') setMedicinesList(prev => prev.map(m => m.id === id ? {...m, stock: parseInt(value)} : m));
  };

  const pendingRequests = requestsList.filter(r => r.status === 'Pending');
  const lowStockItems = medicinesList.filter(m => m.stock < m.threshold);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} onConfirm={handleConfirmAction} />

      <header className="flex justify-between items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <div className="flex items-center gap-3"><img src={pharmacistProfile.avatar} alt="Profile" className="w-10 h-10 rounded-full"/><div className="text-left"><p className="text-sm text-white/80">{pharmacistProfile.location}</p><h2 className="font-bold text-lg">{pharmacistProfile.name}</h2></div></div>
        <div className="flex items-center gap-3"><button onClick={() => navigate("/pharmacist/notifications")}><IoNotificationsOutline className="h-6 w-6" /></button><button onClick={() => navigate("/pharmacist/profile")}><IoPersonCircleOutline className="h-7 w-7" /></button></div>
      </header>
      
      <main className="p-4 flex-grow flex flex-col gap-6 pb-24">
        
        {/* --- NEW TABBED WORKSPACE --- */}
        <section className="bg-[var(--background-card)] rounded-2xl shadow-md p-4">
            <div className="flex border-b border-[var(--border-color)] mb-4">
              <button onClick={() => setActiveTab('requests')} className={`flex-1 pb-3 text-center font-semibold text-sm ${activeTab === 'requests' ? 'text-[var(--primary-color)] border-b-2 border-[var(--primary-color)]' : 'text-[var(--text-light)]'}`}>Pending Requests ({pendingRequests.length})</button>
              <button onClick={() => setActiveTab('low_stock')} className={`flex-1 pb-3 text-center font-semibold text-sm ${activeTab === 'low_stock' ? 'text-[var(--primary-color)] border-b-2 border-[var(--primary-color)]' : 'text-[var(--text-light)]'}`}>Low Stock ({lowStockItems.length})</button>
              <button onClick={() => setActiveTab('stats')} className={`flex-1 pb-3 text-center font-semibold text-sm ${activeTab === 'stats' ? 'text-[var(--primary-color)] border-b-2 border-[var(--primary-color)]' : 'text-[var(--text-light)]'}`}>Activity</button>
            </div>
            {/* Tab Content */}
            <div className="min-h-[200px]">
                {activeTab === 'requests' && (
                    <div className="space-y-3">
                        {pendingRequests.length > 0 ? pendingRequests.map(req => (
                            <div key={req.id} className="bg-gray-50 p-3 rounded-lg">
                                <p className="font-bold text-sm">{req.patient}</p><p className="text-xs text-[var(--text-light)] mb-2">From: {req.doctor}</p>
                                <ul className="text-xs list-disc list-inside ml-1">{req.medicines.map(m => <li key={m.name}>{m.name} x{m.qty}</li>)}</ul>
                                <div className="flex gap-2 mt-3"><button onClick={() => setActiveModal({type: 'reject', data: req})} className="flex-1 py-1.5 text-xs font-semibold bg-red-100 text-red-700 rounded-md">Reject</button><button onClick={() => setActiveModal({type: 'fulfill', data: req})} className="flex-1 py-1.5 text-xs font-semibold bg-green-100 text-green-700 rounded-md">Fulfill</button></div>
                            </div>
                        )) : <p className="text-center text-sm text-[var(--text-light)] pt-10">No pending requests.</p>}
                    </div>
                )}
                {activeTab === 'low_stock' && (
                    <div className="space-y-3">
                        {lowStockItems.length > 0 ? lowStockItems.map(med => (
                            <div key={med.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg"><div><p className="font-semibold text-sm">{med.name}</p><p className="text-xs text-[var(--danger-color)]">Stock: {med.stock}</p></div><button onClick={() => setActiveModal({type: 'update_stock', data: med})} className="text-xs font-semibold text-[var(--primary-color)]">Update</button></div>
                        )) : <p className="text-center text-sm text-[var(--text-light)] pt-10">All medicine stocks are healthy.</p>}
                    </div>
                )}
                {activeTab === 'stats' && (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                           <div className="bg-gray-50 p-3 rounded-lg"><p className="text-xl font-bold text-[var(--text-dark)]">12</p><p className="text-xs text-[var(--text-light)]">Filled Today</p></div>
                           <div className="bg-gray-50 p-3 rounded-lg"><p className="text-xl font-bold text-[var(--text-dark)]">₹ 1,520</p><p className="text-xs text-[var(--text-light)]">Revenue Today</p></div>
                        </div>
                        <p className="text-xs font-semibold text-center text-[var(--text-light)] pt-2">PRESCRIPTIONS FILLED BY HOUR</p>
                        <ResponsiveContainer width="100%" height={100}><BarChart data={hourlyActivity}><Tooltip cursor={{fill: 'rgba(0,0,0,0.05)'}}/><Bar dataKey="filled" fill="var(--primary-color)"/></BarChart></ResponsiveContainer>
                    </div>
                )}
            </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Quick Actions</h3>
          <div className="space-y-3">
            <MenuItem icon={<IoArchiveOutline size={22}/>} text="Manage Full Inventory" to="/pharmacist/manage-meds" />
            <MenuItem icon={<IoDocumentTextOutline size={22}/>} text="View Request History" to="/pharmacist/req-of-meds" />
            <MenuItem icon={<IoChatboxEllipsesOutline size={22}/>} text="Suggestions & Feedback" to="/pharmacist/suggestions" />
          </div>
        </section>
        
      </main>

      <BottomNavPhar />
    </div>
  );
};

export default PharmacistDashboard;