import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { 
  IoNotificationsOutline, IoPersonAddOutline, IoStorefrontOutline, IoPeopleOutline, IoChatbubbleEllipsesOutline,
  IoArrowBack, IoClose, IoCheckmarkCircle, IoCloseCircle, IoSend, IoPersonCircleOutline
} from "react-icons/io5";
import BottomNavAdmin from "../BottomNavAdmin"; // Adjust path as needed
import user from "../../../assets/user.jpg"; // Import user image

// --- MOCK DATA ---
const adminName = "Admin John";
const analyticsSummary = { totalDoctors: 11, totalPharmacists: 5, totalPatients: 1500, totalConsultations: 500 };
const doctors = [
  { id: 1, name: "Dr. Jane Doe", specialty: "General Physician", status: "Active" },
  { id: 2, name: "Dr. Michael Smith", specialty: "Cardiologist", status: "Pending Approval" },
  { id: 3, name: "Dr. Emily White", specialty: "Pediatrician", status: "Active" },
];
const pharmacists = [
  { id: 1, name: "Pharm. Alice Brown", location: "Nabha Pharmacy", status: "Active" },
  { id: 2, name: "Pharm. Bob Johnson", location: "Rural Pharmacy", status: "Pending Approval" },
  { id: 3, name: "Pharm. Carol Green", location: "City Medicos", status: "Active" },
];
const suggestions = [
  { id: 1, from: "Dr. Jane Doe", message: "It would be helpful to see patient allergies in the pre-consultation summary.", response: null },
  { id: 2, from: "Pharm. Alice Brown", message: "The stock for Paracetamol is running low. Please re-order.", response: "Acknowledged. Order placed." },
];

// --- MODAL & SUB-COMPONENTS ---
const ActionModal = ({ activeModal, onClose }) => {
    // (This component remains unchanged)
    if (!activeModal.data) return null;
    const { type, data } = activeModal;
    const renderContent = () => {
        switch (type) {
            case 'approve': case 'reject':
                const isDoctor = 'specialty' in data;
                const actionText = type === 'approve' ? 'Approve' : 'Reject';
                const colorClass = type === 'approve' ? 'bg-[var(--success-color)]' : 'bg-[var(--danger-color)]';
                return { title: `${actionText} Account`, body: <p>Are you sure you want to <span className="font-bold">{actionText.toLowerCase()}</span> the account for <span className="font-bold">{data.name}</span>?</p>, actions: <button className={`w-full py-3 rounded-lg font-semibold text-white ${colorClass}`}>{actionText}</button> };
            case 'suggestion':
                 return { title: `Suggestion from ${data.from}`, body: (<div className="space-y-4"><div><p className="text-sm text-[var(--text-light)]">Suggestion:</p><p className="bg-gray-50 p-3 rounded-md text-sm">{data.message}</p></div><div><label className="text-sm font-medium text-[var(--text-light)]">Your Response:</label><textarea rows="3" placeholder="Type your response here..." className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div></div>), actions: <button className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white flex items-center justify-center gap-2"><IoSend/> Send Response</button> };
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

// --- MAIN ADMIN DASHBOARD ---
const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeModal, setActiveModal] = useState({ type: null, data: null });

  const pendingDoctors = doctors.filter(d => d.status === 'Pending Approval');
  const pendingPharmacists = pharmacists.filter(p => p.status === 'Pending Approval');

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} />

      {/* --- UPDATED HEADER --- */}
      <header className="flex justify-between items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <img src={user} alt="Admin Profile" className="w-10 h-10 rounded-full"/>
          <div><p className="text-sm text-white/80">Welcome,</p><h2 className="font-bold text-lg">{adminName}</h2></div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate("/admin/notifications")} className="p-2 rounded-full hover:bg-white/20 transition"><IoNotificationsOutline className="h-6 w-6" /></button>
          <button onClick={() => navigate("/admin/profile")} className="p-2 rounded-full hover:bg-white/20 transition"><IoPersonCircleOutline className="h-7 w-7" /></button>
        </div>
      </header>
      
      <main className="p-4 flex flex-col gap-6 pb-24">
        
        {/* Section: Analytics Overview (Moved to top and expanded) */}
        <section>
          <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Analytics Overview</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md"><IoPeopleOutline size={24} className="text-[var(--primary-color)] mb-2" /><p className="text-3xl font-bold text-[var(--text-dark)]">{analyticsSummary.totalDoctors}</p><p className="text-sm text-[var(--text-light)]">Total Doctors</p></div>
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md"><IoStorefrontOutline size={24} className="text-[var(--primary-color)] mb-2" /><p className="text-3xl font-bold text-[var(--text-dark)]">{analyticsSummary.totalPharmacists}</p><p className="text-sm text-[var(--text-light)]">Total Pharmacists</p></div>
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md"><IoPeopleOutline size={24} className="text-[var(--primary-color)] mb-2" /><p className="text-3xl font-bold text-[var(--text-dark)]">{analyticsSummary.totalPatients}</p><p className="text-sm text-[var(--text-light)]">Total Patients</p></div>
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md"><IoChatbubbleEllipsesOutline size={24} className="text-[var(--primary-color)] mb-2" /><p className="text-3xl font-bold text-[var(--text-dark)]">{analyticsSummary.totalConsultations}</p><p className="text-sm text-[var(--text-light)]">Total Consultations</p></div>
          </div>
          <Link to="/admin/analytics" className="block mt-4 text-center text-sm font-semibold text-[var(--primary-color)] py-2 rounded-lg hover:bg-gray-100">View Full Analytics →</Link>
        </section>
        
        {/* Section: Pending Approvals (Shortened to summary cards with links) */}
        {(pendingDoctors.length > 0 || pendingPharmacists.length > 0) && (
          <section>
            <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Pending Approvals</h3>
            <div className="grid grid-cols-2 gap-4">
              {pendingDoctors.length > 0 && (
                <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md">
                  <IoPersonAddOutline size={24} className="text-[var(--primary-color)] mb-2" />
                  <p className="text-3xl font-bold text-[var(--text-dark)]">{pendingDoctors.length}</p>
                  <p className="text-sm text-[var(--text-light)]">Pending Doctors</p>
                  <Link to="/admin/doctors?filter=pending" className="block mt-2 text-sm font-semibold text-[var(--primary-color)]">Review →</Link>
                </div>
              )}
              {pendingPharmacists.length > 0 && (
                <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md">
                  <IoStorefrontOutline size={24} className="text-[var(--primary-color)] mb-2" />
                  <p className="text-3xl font-bold text-[var(--text-dark)]">{pendingPharmacists.length}</p>
                  <p className="text-sm text-[var(--text-light)]">Pending Pharmacists</p>
                  <Link to="/admin/pharmacists?filter=pending" className="block mt-2 text-sm font-semibold text-[var(--primary-color)]">Review →</Link>
                </div>
              )}
            </div>
          </section>
        )}
        
        {/* --- UPDATED MANAGEMENT SECTION --- */}
        <section>
          <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Management</h3>
          <div className="bg-[var(--background-card)] rounded-2xl shadow-md p-4">
            <div className="space-y-3">
              {/* Button to navigate to the Doctors management page */}
              <Link 
                to="/admin/doctors" 
                className="w-full flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
              >
                <div className="flex items-center gap-3">
                  <IoPeopleOutline size={22} className="text-[var(--primary-color)]" />
                  <span className="font-semibold text-[var(--text-dark)]">Manage Doctors</span>
                </div>
                <span className="text-lg font-bold text-[var(--text-light)]">→</span>
              </Link>
              {/* Button to navigate to the Pharmacists management page */}
              <Link 
                to="/admin/pharmacists" 
                className="w-full flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition"
              >
                <div className="flex items-center gap-3">
                  <IoStorefrontOutline size={22} className="text-[var(--primary-color)]" />
                  <span className="font-semibold text-[var(--text-dark)]">Manage Pharmacists</span>
                </div>
                <span className="text-lg font-bold text-[var(--text-light)]">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Section: Recent Suggestions (Unchanged) */}
        <section>
          <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Recent Suggestions</h3>
          <div className="space-y-3">
            {suggestions.map((sug) => (
              <button key={sug.id} onClick={() => setActiveModal({type: 'suggestion', data: sug})} className="w-full bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex items-start text-left gap-4"><div className="p-3 bg-gray-100 rounded-full"><IoChatbubbleEllipsesOutline size={20} className="text-[var(--text-dark)]" /></div><div><p className="font-semibold text-[var(--text-dark)]">{sug.from}</p><p className="text-sm text-[var(--text-light)] line-clamp-1">{sug.message}</p></div></button>
            ))}
          </div>
        </section>

      </main>

      <BottomNavAdmin />
    </div>
  );
};

export default AdminDashboard;