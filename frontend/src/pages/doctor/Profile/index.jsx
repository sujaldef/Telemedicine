import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from "react-router-dom";
let App;
if (typeof window !== 'undefined' && window.Capacitor) {
  try {
    App = require('@capacitor/app').App;
  } catch (e) {
    App = null;
  }
}


import BottomNavDoc from '../BottomNavDoc'; // Adjust path if needed
import doctorDp from '../../../assets/doctorDp.jpg'; // Import image

// --- ICONS ---
import { FiChevronRight, FiEdit, FiSave, FiLogOut, FiHelpCircle } from "react-icons/fi";
import { IoArrowBack } from "react-icons/io5";
import { MdOutlineSecurity } from "react-icons/md";
import { Camera, Mail, Phone, GraduationCap, Medal, FileText } from 'lucide-react';

// --- Reusable PageHeader Component ---
const PageHeader = ({ title, onBack, rightAction }) => (
  <header className="fixed top-0 left-0 right-0 h-14 flex items-center justify-between px-4 bg-[var(--primary-color)] text-white z-20 safe-area-inset-top">
    <div className="flex items-center gap-4">
      <button onClick={onBack} className="text-white text-2xl">
        <IoArrowBack />
      </button>
      <h1 className="text-xl font-semibold">{title}</h1>
    </div>
    {rightAction}
  </header>
);

// --- Reusable Menu Item Component ---
const MenuItem = ({ icon, text, to }) => (
  <Link to={to} className="bg-white p-4 rounded-xl flex items-center shadow-sm border border-[var(--border-color)]">
    <div className="mr-4 text-[var(--primary-color)]">{icon}</div>
    <span className="flex-grow font-medium text-[var(--text-medium)]">{text}</span>
    <FiChevronRight className="h-5 w-5 text-[var(--text-light)]" />
  </Link>
);

// --- Main Profile Component ---
const DoctorProfile = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isEditing, setIsEditing] = useState(false);
  const [showExitDialog, setShowExitDialog] = useState(false);

  // --- State for Profile Data ---
  const [profileData, setProfileData] = useState({
    name: "Dr. John Doe",
    specialization: "Cardiologist",
    email: "john.doe@hospital.com",
    phone: "+91 98765 43210",
    qualifications: "MBBS, MD (Cardiology)",
    experience: "15 Years",
    medicalLicense: "MCI/12345",
  });

  const [formData, setFormData] = useState({ ...profileData });

  // --- Handlers for Editing ---
  const handleSave = () => {
    setProfileData({ ...formData });
    setIsEditing(false);
    console.log('Doctor profile updated:', formData);
  };

  const handleCancel = () => {
    setFormData({ ...profileData });
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // --- Back Button Handler for Android ---
useEffect(() => {
  if (!App) return; // Skip on web

  const handleBackButton = () => {
    if (location.pathname === '/doctor/profile') {
      setShowExitDialog(true);
    } else {
      navigate(-1);
    }
  };

  const listener = App.addListener('backButton', handleBackButton);

  return () => {
    listener.remove();
  };
}, [navigate, location.pathname]);

  // --- Reusable Info Field Component ---
  const InfoField = ({ field, label, icon, value }) => (
    <div className="flex items-center gap-3">
      <div className="text-[var(--text-light)]">{icon}</div>
      <div className="flex-1">
        <label className="text-sm block mb-1 text-[var(--text-light)]">{label}</label>
        {isEditing ? (
          <input
            type="text"
            value={formData[field]}
            onChange={(e) => handleInputChange(field, e.target.value)}
            className="w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 bg-[var(--background-main)] text-[var(--text-dark)] border-[var(--border-color)]"
          />
        ) : (
          <p className="font-medium text-[var(--text-dark)]">{value}</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[var(--background-main)] pt-14 pb-16">
      {/* --- Page Header --- */}
      <PageHeader
        title="My Profile"
        onBack={() => navigate(-1)}
        rightAction={
          isEditing ? (
            <div className="flex gap-2">
              <button onClick={handleCancel} className="px-3 py-2 rounded-lg text-sm font-medium border border-white/30 text-white">Cancel</button>
              <button onClick={handleSave} className="px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1 bg-white text-[var(--primary-color)]">
                <FiSave size={16} /> Save
              </button>
            </div>
          ) : (
            <button onClick={() => setIsEditing(true)} className="px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1 border border-white/30 text-white">
              <FiEdit size={16} /> Edit
            </button>
          )
        }
      />

      {/* --- Sticky Sorting Bar (Placeholder) --- */}
      <div className="fixed top-14 left-0 right-0 bg-white p-4 shadow-sm z-10 safe-area-inset-top">
        <div className="flex justify-between">
          <button className="px-3 py-1 rounded-lg bg-[var(--primary-color)] text-white">Today</button>
          <button className="px-3 py-1 rounded-lg bg-gray-200 text-[var(--text-dark)]">Week</button>
          <button className="px-3 py-1 rounded-lg bg-gray-200 text-[var(--text-dark)]">Month</button>
        </div>
      </div>

      <main className="flex-grow p-4 pt-16 pb-24">
        {/* --- Profile Summary --- */}
        <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col items-center text-center mb-6">
          <div className="relative mb-4">
            <img src={doctorDp} alt="Doctor profile" className="w-24 h-24 rounded-full object-cover border-4 border-[var(--primary-color-light)]" />
            {isEditing && (
              <button className="absolute bottom-0 right-0 p-2 rounded-full border-2 border-white bg-[var(--primary-color)]">
                <Camera className="w-4 h-4 text-white" />
              </button>
            )}
          </div>
          
          {isEditing ? (
            <input type="text" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} className="text-2xl font-bold text-center bg-transparent border-b-2 outline-none mb-2 text-[var(--text-dark)] border-[var(--primary-color)]" />
          ) : (
            <h2 className="text-2xl font-bold mb-1 text-[var(--text-dark)]">{profileData.name}</h2>
          )}
          
          {isEditing ? (
            <input type="text" value={formData.specialization} onChange={(e) => handleInputChange('specialization', e.target.value)} className="text-center bg-transparent border-b-2 outline-none text-[var(--primary-color)] border-[var(--primary-color)]" />
          ) : (
            <p className="font-semibold text-[var(--primary-color)]">{profileData.specialization}</p>
          )}
        </div>

        {/* --- Professional Information --- */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
          <h3 className="text-lg font-semibold mb-4 text-[var(--text-dark)]">Professional Details</h3>
          <div className="space-y-4">
            <InfoField field="qualifications" label="Qualifications" icon={<GraduationCap className="w-5 h-5" />} value={profileData.qualifications} />
            <InfoField field="experience" label="Experience" icon={<Medal className="w-5 h-5" />} value={profileData.experience} />
            <InfoField field="medicalLicense" label="Medical License" icon={<FileText className="w-5 h-5" />} value={profileData.medicalLicense} />
          </div>
        </div>

        {/* --- Contact Information --- */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
          <h3 className="text-lg font-semibold mb-4 text-[var(--text-dark)]">Contact Information</h3>
          <div className="space-y-4">
            <InfoField field="email" label="Email" icon={<Mail className="w-5 h-5" />} value={profileData.email} />
            <InfoField field="phone" label="Phone" icon={<Phone className="w-5 h-5" />} value={profileData.phone} />
          </div>
        </div>
        
        {/* --- Settings Menu --- */}
        <div className="space-y-3">
          <MenuItem icon={<MdOutlineSecurity size={24} />} text="Account Settings" to="/doctor/settings/security" />
          <MenuItem icon={<FiHelpCircle size={24} />} text="Help & Support" to="/doctor/support" />
          <Link to="/logout" className="p-4 rounded-xl flex items-center shadow-sm bg-[var(--danger-color-light)]">
            <div className="mr-4 text-[var(--danger-color)]"><FiLogOut size={24}/></div>
            <span className="flex-grow font-semibold text-[var(--danger-color)]">Logout</span>
          </Link>
        </div>
      </main>

      {/* --- Exit Confirmation Dialog --- */}
      {showExitDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-30">
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-4">Exit App?</h3>
            <p className="text-[var(--text-medium)] mb-6">Are you sure you want to exit the app?</p>
            <div className="flex gap-4">
              <button onClick={handleExitCancel} className="flex-1 px-4 py-2 rounded-lg border border-[var(--border-color)] text-[var(--text-dark)]">Cancel</button>
              <button onClick={handleExitConfirm} className="flex-1 px-4 py-2 rounded-lg bg-[var(--danger-color)] text-white">Exit</button>
            </div>
          </div>
        </div>
      )}

      <BottomNavDoc />
    </div>
  );
};

export default DoctorProfile;