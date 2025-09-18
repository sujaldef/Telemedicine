import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { 
  IoArrowBack, IoSettingsOutline, IoLogOutOutline, IoPencil, IoClose,
  IoMailOutline, IoCallOutline, IoPersonOutline, IoTimeOutline, IoCameraOutline
} from "react-icons/io5";
import BottomNavAdmin from '../BottomNavAdmin'; // Adjust path if needed
import user from '../../../assets/user.jpg'; // Make sure this path is correct
// --- MOCK ADMIN PROFILE DATA ---
const initialProfile = {
  name: "Admin John",
  email: "john.admin@punjab.gov.in",
  phone: "+91 98765 43210",
  role: "System Administrator - Nabha",
  joined: "2025-01-15",
  avatar: user, // Make sure this path is correct
};

// --- MODAL COMPONENTS ---
const EditProfileModal = ({ profile, onClose, onSave }) => {
    const [formData, setFormData] = useState(profile);
    const handleSave = () => { onSave(formData); onClose(); };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col gap-4" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center"><h4 className="font-bold text-lg text-[var(--text-dark)]">Edit Profile</h4><button onClick={onClose}><IoClose size={24} /></button></div>
                <div className="space-y-4">
                    <div className="relative w-24 h-24 mx-auto">
                        <img src={formData.avatar} alt="Profile" className="w-24 h-24 rounded-full border-4 border-[var(--primary-color-light)]" />
                        <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 p-2 rounded-full bg-[var(--primary-color)] text-white cursor-pointer"><IoCameraOutline/></label>
                        <input id="avatar-upload" type="file" className="hidden"/>
                    </div>
                    <div><label className="text-sm font-medium text-[var(--text-light)]">Full Name</label><input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>
                    <div><label className="text-sm font-medium text-[var(--text-light)]">Email Address</label><input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>
                    <div><label className="text-sm font-medium text-[var(--text-light)]">Phone Number</label><input type="tel" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full mt-1 p-3 rounded-lg border border-[var(--border-color)] bg-white"/></div>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-[var(--border-color)]">
                    <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700">Cancel</button>
                    <button onClick={handleSave} className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white">Save Changes</button>
                </div>
            </div>
        </div>
    );
};

const LogoutModal = ({ onClose, onConfirm }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
        <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
            <h4 className="font-bold text-lg text-[var(--text-dark)]">Confirm Logout</h4>
            <p className="my-4">Are you sure you want to log out of your account?</p>
            <div className="flex gap-2 mt-4 pt-4 border-t border-[var(--border-color)]">
                <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700">Cancel</button>
                <button onClick={onConfirm} className="w-full py-3 rounded-lg font-semibold bg-[var(--danger-color)] text-white">Log Out</button>
            </div>
        </div>
    </div>
);

// --- MAIN PROFILE PAGE ---
const AdminProfilePage = () => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(initialProfile);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      {isEditModalOpen && <EditProfileModal profile={profileData} onSave={setProfileData} onClose={() => setIsEditModalOpen(false)} />}
      {isLogoutModalOpen && <LogoutModal onConfirm={() => console.log('Logging out...')} onClose={() => setIsLogoutModalOpen(false)} />}

      <header className="flex items-center justify-between p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)}><IoArrowBack className="h-6 w-6" /></button>
            <h2 className="text-lg font-semibold">My Profile</h2>
        </div>
        <button onClick={() => setIsEditModalOpen(true)} className="font-semibold text-sm flex items-center gap-1 py-2 px-3 rounded-lg bg-white/20 hover:bg-white/30 transition">
            <IoPencil size={16}/> Edit Profile
        </button>
      </header>

      <main className="p-4 flex flex-col gap-6 pb-24">
        
        {/* Profile Summary Card */}
        <section className="bg-[var(--background-card)] p-6 rounded-2xl shadow-md flex flex-col items-center text-center">
          <img src={profileData.avatar} alt="Profile" className="w-24 h-24 rounded-full border-4 border-[var(--primary-color)] object-cover mb-4" />
          <h2 className="text-2xl font-bold text-[var(--text-dark)]">{profileData.name}</h2>
          <p className="text-md text-[var(--primary-color)] font-semibold">{profileData.role}</p>
        </section>
        
        {/* Details Cards */}
        <section className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md space-y-4">
          <div className="flex items-center gap-4"><IoMailOutline size={22} className="text-[var(--primary-color)]"/><div className="flex-1"><p className="text-xs text-[var(--text-light)]">Email</p><p className="font-semibold text-[var(--text-dark)]">{profileData.email}</p></div></div>
          <hr className="border-[var(--border-color)]"/>
          <div className="flex items-center gap-4"><IoCallOutline size={22} className="text-[var(--primary-color)]"/><div className="flex-1"><p className="text-xs text-[var(--text-light)]">Phone</p><p className="font-semibold text-[var(--text-dark)]">{profileData.phone}</p></div></div>
          <hr className="border-[var(--border-color)]"/>
          <div className="flex items-center gap-4"><IoTimeOutline size={22} className="text-[var(--primary-color)]"/><div className="flex-1"><p className="text-xs text-[var(--text-light)]">Joined On</p><p className="font-semibold text-[var(--text-dark)]">{new Date(profileData.joined).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p></div></div>
        </section>

        {/* Action Menu */}
        <section className="space-y-3">
            <Link to="/admin/settings" className="flex items-center gap-4 bg-[var(--background-card)] p-4 rounded-2xl shadow-md text-[var(--text-dark)] font-semibold hover:bg-gray-50 transition-colors">
                <IoSettingsOutline size={22} className="text-[var(--primary-color)]" /><span>Account Settings</span>
            </Link>
            <button onClick={() => setIsLogoutModalOpen(true)} className="w-full flex items-center gap-4 bg-[var(--danger-color-light)] p-4 rounded-2xl shadow-md text-[var(--danger-color)] font-bold hover:bg-red-100 transition-colors">
                <IoLogOutOutline size={22} /><span>Log Out</span>
            </button>
        </section>

      </main>
      
      <BottomNavAdmin />
    </div>
  );
};

export default AdminProfilePage;