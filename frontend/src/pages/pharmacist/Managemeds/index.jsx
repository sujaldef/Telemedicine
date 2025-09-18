import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  IoArrowBack, IoSearchOutline, IoFilter, IoClose, IoAdd
} from "react-icons/io5";
import BottomNavPhar from '../BottomNavPhar'; // Adjust path

// --- MOCK DATA ---
const initialMedicines = [
  { id: 1, name: 'Paracetamol 500mg', stock: 8, threshold: 10 },
  { id: 2, name: 'Amoxicillin 250mg', stock: 25, threshold: 20 },
  { id: 3, name: 'Ibuprofen 200mg', stock: 0, threshold: 15 },
  { id: 4, name: 'Metformin 500mg', stock: 12, threshold: 15 },
  { id: 5, name: 'Atorvastatin 10mg', stock: 50, threshold: 30 },
];

// --- MODAL & SUB-COMPONENTS ---
const ActionModal = ({ activeModal, onClose, onSave }) => {
    if (!activeModal.type) return null;
    const isEditing = activeModal.type === 'update';
    const [formData, setFormData] = useState({
        name: isEditing ? activeModal.data.name : '',
        stock: isEditing ? activeModal.data.stock : '',
        threshold: isEditing ? activeModal.data.threshold : '',
    });

    const handleSubmit = () => onSave(formData, isEditing ? activeModal.data.id : null);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col gap-4" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center"><h4 className="font-bold text-lg text-[var(--text-dark)]">{isEditing ? 'Update Medicine' : 'Add New Medicine'}</h4><button onClick={onClose}><IoClose size={24} /></button></div>
                <div className="space-y-4">
                    <div><label className="text-sm font-medium text-[var(--text-light)]">Medicine Name</label><input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>
                    <div className="grid grid-cols-2 gap-4">
                        <div><label className="text-sm font-medium text-[var(--text-light)]">Stock Quantity</label><input type="number" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>
                        <div><label className="text-sm font-medium text-[var(--text-light)]">Low Stock Threshold</label><input type="number" value={formData.threshold} onChange={e => setFormData({...formData, threshold: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>
                    </div>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-[var(--border-color)]">
                    <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700">Cancel</button>
                    <button onClick={handleSubmit} className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white">Save Medicine</button>
                </div>
            </div>
        </div>
    );
};

// --- MAIN PAGE COMPONENT ---
const ManageMedsPage = () => {
  const navigate = useNavigate();
  const [medicines, setMedicines] = useState(initialMedicines);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [activeModal, setActiveModal] = useState({ type: null, data: null });

  const handleSave = (formData, id) => {
    if (id) { // Update existing
      setMedicines(prev => prev.map(med => med.id === id ? { ...med, ...formData } : med));
    } else { // Add new
      setMedicines(prev => [{ id: Date.now(), ...formData }, ...prev]);
    }
    setActiveModal({ type: null, data: null });
  };

  const filteredMedicines = medicines.filter(med => {
    const statusMatch = filter === 'All' || 
                        (filter === 'Low Stock' && med.stock > 0 && med.stock <= med.threshold) ||
                        (filter === 'Out of Stock' && med.stock === 0) ||
                        (filter === 'In Stock' && med.stock > med.threshold);
    const searchMatch = searchTerm === '' || med.name.toLowerCase().includes(searchTerm.toLowerCase());
    return statusMatch && searchMatch;
  });

  const StockIndicator = ({ stock, threshold }) => {
      const percentage = Math.min((stock / (threshold * 1.5)) * 100, 100);
      let color = 'bg-[var(--success-color)]';
      if (stock === 0) color = 'bg-[var(--danger-color)]';
      else if (stock <= threshold) color = 'bg-yellow-500';
      return <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1"><div className={color} style={{ width: `${percentage}%`, height: '100%', borderRadius: 'inherit'}}></div></div>;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} onSave={handleSave} />
      
      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
        <h2 className="text-lg font-semibold">Manage Inventory</h2>
      </header>
      
      <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] flex items-center gap-2 border-b border-[var(--border-color)]">
        <div className="relative flex-grow"><IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" /><input type="text" placeholder="Search medicine..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)]"/></div>
        <select onChange={e => setFilter(e.target.value)} className="p-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)] text-[var(--text-dark)]"><option>All</option><option>In Stock</option><option>Low Stock</option><option>Out of Stock</option></select>
      </div>

      <main className="p-4 flex-1 flex flex-col gap-4 pb-24">
        <button onClick={() => setActiveModal({ type: 'add', data: null })} className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white flex items-center justify-center gap-2"><IoAdd size={22} /> Add New Medicine</button>
        <div className="space-y-3 overflow-y-auto">
          {filteredMedicines.map(med => (
            <div key={med.id} className="bg-[var(--background-card)] p-4 rounded-xl shadow-md">
              <div className="flex justify-between items-start">
                  <div><p className="font-bold text-[var(--text-dark)]">{med.name}</p><p className="text-sm text-[var(--text-light)]">Threshold: {med.threshold} units</p></div>
                  <p className="font-semibold text-[var(--text-dark)]">{med.stock} <span className="text-sm text-[var(--text-light)]">units</span></p>
              </div>
              <StockIndicator stock={med.stock} threshold={med.threshold}/>
              <button onClick={() => setActiveModal({ type: 'update', data: med })} className="w-full mt-3 text-center text-sm font-semibold text-[var(--primary-color)] py-2 rounded-lg bg-[var(--primary-color-light)]">Update</button>
            </div>
          ))}
        </div>
      </main>
      
      <BottomNavPhar />
    </div>
  );
};

export default ManageMedsPage;