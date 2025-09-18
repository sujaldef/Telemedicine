import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  IoArrowBack, IoSearchOutline, IoFilter, IoClose, IoEyeOutline,
  IoCheckmarkCircle, IoMailOutline, IoCalendarOutline,
} from "react-icons/io5";
import BottomNavAdmin from '../BottomNavAdmin'; // Adjust path if needed
import user from '../../../assets/user.jpg'; // Make sure this path is correct
import doctordp from '../../../assets/doctordp.jpg'; // Import doctor image
// --- ENHANCED MOCK DATA ---
const initialDoctors = [
  { id: 1, name: 'Dr. Jane Doe', specialty: 'General Physician', status: 'Active', profilePic: doctordp, email: 'jane.doe@health.com', phone: '+91 98765 11111', license: 'MCI/12345', joinDate: '2024-08-15' },
  { id: 2, name: 'Dr. Michael Smith', specialty: 'Cardiologist', status: 'Pending Approval', profilePic: user, email: 'michael.s@health.com', phone: '+91 98765 22222', license: 'MCI/67890', joinDate: '2025-09-10' },
  { id: 3, name: 'Dr. Emily White', specialty: 'Pediatrician', status: 'Active', profilePic: user, email: 'emily.w@health.com', phone: '+91 98765 33333', license: 'MCI/11223', joinDate: '2023-05-20' },
  { id: 4, name: 'Dr. Raj Patel', specialty: 'Orthopedics', status: 'Suspended', profilePic: user, email: 'raj.p@health.com', phone: '+91 98765 44444', license: 'MCI/44556', joinDate: '2022-11-01' },
];

// --- UPDATED ActionModal Component ---
const ActionModal = ({ activeModal, onClose, onConfirm }) => {
    if (!activeModal.data) return null;
    const { type, data: doctor } = activeModal;

    // This function now builds the entire modal content, including actions in the footer
    const renderContent = () => {
        const isView = type === 'view';
        const isApprove = type === 'approve';

        // Base content for confirmation modals
        let title = "Confirm Action";
        let body = <p>Are you sure?</p>;
        let actions = null;

        if (isView) {
            title = "Doctor Profile";
            body = (
                <div className="space-y-4 text-sm max-h-[60vh] overflow-y-auto pr-2">
                    {/* Profile Summary */}
                    <div className="flex items-center gap-4 p-4 rounded-lg bg-[var(--background-main)]">
                        <img src={doctor.profilePic} alt={doctor.name} className="w-16 h-16 rounded-full object-cover" />
                        <div>
                            <h3 className="font-bold text-lg text-[var(--text-dark)]">{doctor.name}</h3>
                            <p className="text-[var(--text-light)]">{doctor.specialty}</p>
                            <span className={`mt-1 inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                                { 'Active': 'bg-[var(--status-active)] text-[var(--text-dark)]', 'Pending Approval': 'bg-[var(--status-pending)] text-[var(--text-dark)]', 'Suspended': 'bg-[var(--status-suspended)] text-[var(--text-dark)]' }[doctor.status]
                            }`}>{doctor.status}</span>
                        </div>
                    </div>
                    {/* Professional & Contact Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div><p className="text-[var(--text-light)]">Email Address</p><p className="font-medium">{doctor.email}</p></div>
                        <div><p className="text-[var(--text-light)]">Phone Number</p><p className="font-medium">{doctor.phone}</p></div>
                        <div><p className="text-[var(--text-light)]">License No.</p><p className="font-medium">{doctor.license}</p></div>
                        <div><p className="text-[var(--text-light)]">Member Since</p><p className="font-medium">{new Date(doctor.joinDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p></div>
                        <div><p className="text-[var(--text-light)]">Location</p><p className="font-medium">{doctor.location || 'Nabha Civil Hospital'}</p></div>
                        <div><p className="text-[var(--text-light)]">Languages</p><p className="font-medium">{doctor.languages || 'Punjabi, Hindi, English'}</p></div>
                    </div>
                    {/* Professional Details */}
                    <div>
                        <h4 className="font-semibold text-[var(--text-dark)] mb-2 mt-2">Professional Details</h4>
                        <div className="grid grid-cols-2 gap-3">
                            <div><p className="text-[var(--text-light)]">Years of Experience</p><p className="font-medium">{doctor.experience || '10 years'}</p></div>
                            <div><p className="text-[var(--text-light)]">Qualifications</p><p className="font-medium">{doctor.qualifications || 'MBBS, MD'}</p></div>
                        </div>
                    </div>
                    {/* Activity Snapshot */}
                    <div>
                        <h4 className="font-semibold text-[var(--text-dark)] mb-2 mt-2">Activity Snapshot</h4>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="bg-[var(--background-card)] p-3 rounded-lg"><p className="text-xl font-bold text-[var(--primary-color)]">{doctor.consultations || '180'}</p><p className="text-xs text-[var(--text-light)]">Consultations (Month)</p></div>
                            <div className="bg-[var(--background-card)] p-3 rounded-lg"><p className="text-xl font-bold text-[var(--primary-color)]">{doctor.rating || '4.8'} ★</p><p className="text-xs text-[var(--text-light)]">Patient Rating</p></div>
                            <div className="bg-[var(--background-card)] p-3 rounded-lg"><p className="text-xl font-bold text-[var(--primary-color)]">{doctor.patients || '500'}</p><p className="text-xs text-[var(--text-light)]">Total Patients</p></div>
                            <div className="bg-[var(--background-card)] p-3 rounded-lg"><p className="text-xl font-bold text-[var(--primary-color)]">{doctor.emergencies || '15'}</p><p className="text-xs text-[var(--text-light)]">Emergency Responses</p></div>
                        </div>
                    </div>
                </div>
            );
            // Conditional actions in the footer based on status
            actions = (
                <div className="w-full flex gap-2">
                    {doctor.status === 'Pending Approval' && (
                        <>
                            <button onClick={() => { onConfirm('reject', doctor.id); onClose(); }} className="flex-1 py-3 rounded-lg font-semibold bg-[var(--background-secondary)] text-[var(--text-dark)]">Reject</button>
                            <button onClick={() => { onConfirm('approve', doctor.id); onClose(); }} className="flex-1 py-3 rounded-lg font-semibold text-white bg-[var(--primary-color)]">Approve</button>
                        </>
                    )}
                    {doctor.status === 'Active' && (
                        <>
                            <button onClick={onClose} className="flex-1 py-3 rounded-lg font-semibold bg-[var(--background-secondary)] text-[var(--text-dark)]">Close</button>
                            <button onClick={() => { onConfirm('delete', doctor.id); onClose(); }} className="py-3 px-4 rounded-lg font-semibold text-white bg-[var(--danger-color)]">Delete</button>
                        </>
                    )}
                    {doctor.status === 'Suspended' && (
                        <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-[var(--background-secondary)] text-[var(--text-dark)]">Close</button>
                    )}
                </div>
            );
        } else if (isApprove) {
            title = "Approve Doctor";
            body = `Are you sure you want to approve the account for Dr. ${doctor.name}?`;
            actions = (
                <div className="flex gap-2">
                    <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-[var(--background-secondary)] text-[var(--text-dark)]">Cancel</button>
                    <button onClick={() => { onConfirm(type, doctor.id); onClose(); }} className="w-full py-3 rounded-lg font-semibold text-white bg-[var(--primary-color)]">Yes, Approve</button>
                </div>
            );
        }

        return { title, body, actions };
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

// --- MAIN DOCTORS MANAGEMENT PAGE ---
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
      // Add other actions like suspend, delete here if needed
  };

  const filteredDoctors = doctors.filter(d => 
    (filterStatus === 'All' || d.status === filterStatus) &&
    (searchTerm === '' || d.name.toLowerCase().includes(searchTerm.toLowerCase()))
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
        <h2 className="text-lg font-semibold">Manage Doctors</h2>
      </header>
      
      <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] flex items-center gap-2 border-b border-[var(--border-color)]">
        <div className="relative flex-grow"><IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" /><input type="text" placeholder="Search by doctor's name..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] bg-[var(--background-card)]"/></div>
        <select onChange={(e) => setFilterStatus(e.target.value)} className="p-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)] text-[var(--text-dark)]"><option>All</option><option>Active</option><option>Pending Approval</option><option>Suspended</option></select>
      </div>

      <main className="p-4 space-y-4 overflow-y-auto flex-1 pb-24">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <div key={doc.id} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex flex-col gap-4">
              {/* Top section */}
              <div className="flex items-center gap-4">
                <img src={doc.profilePic} alt={doc.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="flex-1">
                  <p className="font-bold text-[var(--text-dark)]">{doc.name}</p>
                  <p className="text-sm text-[var(--text-light)]">{doc.specialty}</p>
                </div>
                <StatusPill status={doc.status} />
              </div>
              
              {/* --- NEW Summary Section --- */}
              <div className="text-sm space-y-2 border-t border-[var(--border-color)] pt-3">
                  <div className="flex items-center gap-2 text-[var(--text-light)]"><IoMailOutline/><p>{doc.email}</p></div>
                  <div className="flex items-center gap-2 text-[var(--text-light)]"><IoCalendarOutline/><p>Joined on {new Date(doc.joinDate).toLocaleDateString()}</p></div>
              </div>

              {/* --- NEW Action Button Section --- */}
              <div className="flex gap-2 pt-3 border-t border-[var(--border-color)]">
                {doc.status === 'Pending Approval' ? (
                  <>
                    <button onClick={() => setActiveModal({ type: 'view', data: doc })} className="flex-1 py-2 text-sm text-center font-semibold bg-gray-100 text-gray-700 rounded-lg flex items-center justify-center gap-2">
                        <IoEyeOutline /> View Details
                    </button>
                    <button onClick={() => setActiveModal({ type: 'approve', data: doc })} className="flex-1 py-2 text-sm text-center font-semibold bg-[var(--success-color-light)] text-[var(--success-color)] rounded-lg flex items-center justify-center gap-2">
                        <IoCheckmarkCircle /> Approve
                    </button>
                  </>
                ) : (
                  <button onClick={() => setActiveModal({ type: 'view', data: doc })} className="w-full py-2 text-sm text-center font-semibold bg-[var(--primary-color)] text-white rounded-lg flex items-center justify-center gap-2">
                    <IoEyeOutline /> View Profile
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-[var(--text-light)] py-10"><p>No doctors found for the selected filters.</p></div>
        )}
      </main>

      <BottomNavAdmin />
    </div>
  );
};

export default DoctorsManagementPage;