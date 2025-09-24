import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoArrowBack } from "react-icons/io5";
import DoctorCard from './DoctorCard';
import SearchFilterBar from './SearchFilterBar';
import ActionModal from './ActionModal';
import BottomNavAdmin from '../../../components/BottomNavAdmin';
import doctordp from '../../../assets/doctordp.jpg';
import user from '../../../assets/user.jpg';

const initialDoctors = [
  { id: 1, name: 'Dr. Jane Doe', specialty: 'General Physician', status: 'Active', profilePic: doctordp, email: 'jane.doe@health.com', phone: '+91 98765 11111', license: 'MCI/12345', joinDate: '2024-08-15' },
  { id: 2, name: 'Dr. Michael Smith', specialty: 'Cardiologist', status: 'Pending Approval', profilePic: user, email: 'michael.s@health.com', phone: '+91 98765 22222', license: 'MCI/67890', joinDate: '2025-09-10' },
  { id: 3, name: 'Dr. Emily White', specialty: 'Pediatrician', status: 'Active', profilePic: user, email: 'emily.w@health.com', phone: '+91 98765 33333', license: 'MCI/11223', joinDate: '2023-05-20' },
  { id: 4, name: 'Dr. Raj Patel', specialty: 'Orthopedics', status: 'Suspended', profilePic: user, email: 'raj.p@health.com', phone: '+91 98765 44444', license: 'MCI/44556', joinDate: '2022-11-01' },
];

const DoctorsManagementPage = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState(initialDoctors);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [activeModal, setActiveModal] = useState({ type: null, data: null });

  const handleConfirmAction = (action, doctorId) => {
    if (action === 'approve') {
      setDoctors(prev => prev.map(d => d.id === doctorId ? { ...d, status: 'Active' } : d));
    }
  };

  const filteredDoctors = doctors.filter(d => 
    (filterStatus === 'All' || d.status === filterStatus) &&
    (searchTerm === '' || d.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} onConfirm={handleConfirmAction} />

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-[var(--primary-text-color)] sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4">
          <IoArrowBack className="h-6 w-6" />
        </button>
        <h2 className="text-lg font-bold font-display">Manage Doctor Requests</h2>
      </header>

      <SearchFilterBar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        filterStatus={filterStatus} 
        setFilterStatus={setFilterStatus} 
      />

      <main className="p-4 space-y-4 flex-1 pb-24">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <DoctorCard 
              key={doc.id} 
              doctor={doc} 
              setActiveModal={setActiveModal} 
            />
          ))
        ) : (
          <div className="text-center text-[var(--text-light)] py-10">
            <p>No doctors found for the selected filters.</p>
          </div>
        )}
      </main>

      <BottomNavAdmin />
    </div>
  );
};

export default DoctorsManagementPage;