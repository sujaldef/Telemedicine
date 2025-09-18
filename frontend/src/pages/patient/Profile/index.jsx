import React, { useState } from 'react';
import { Link } from "react-router-dom";
import BottomNav from "../../../components/layout/BottomNav";
import user from '../../../assets/user.jpg';
import { FiChevronRight, FiEdit, FiLogOut, FiHelpCircle, FiSave } from "react-icons/fi";
import { IoMdNotificationsOutline } from "react-icons/io";
import { MdOutlineSecurity } from "react-icons/md";
import { IoArrowBack } from "react-icons/io5";
import { 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  Heart, 
  AlertTriangle, 
  Camera,
  Users,
  FileText
} from 'lucide-react';

const MenuItem = ({ icon, text, to }) => (
  <Link to={to} className="bg-white p-4 rounded-xl flex items-center shadow-sm border" style={{ borderColor: 'var(--border-color)' }}>
    <div className="mr-4" style={{ color: 'var(--primary-color)' }}>{icon}</div>
    <span className="flex-grow font-medium" style={{ color: 'var(--text-medium)' }}>{text}</span>
    <FiChevronRight className="h-5 w-5" style={{ color: 'var(--text-light)' }} />
  </Link>
);

const PatientProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "Ram",
    email: "ram@example.com",
    phone: "+91 98765 43210",
    age: "32",
    bloodType: "A+",
    allergies: "None",
    emergencyContact: "Sita - +91 98765 43211",
    patientId: "#12345"
  });

  const [formData, setFormData] = useState({ ...profileData });

  const handleSave = () => {
    setProfileData({ ...formData });
    setIsEditing(false);
    // Here you would typically make an API call to save the data
    console.log('Profile updated:', formData);
  };

  const handleCancel = () => {
    setFormData({ ...profileData });
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ backgroundColor: 'var(--background-main)' }}>
      
  <header 
  className="p-4 flex items-center justify-between" 
  style={{ backgroundColor: 'var(--primary-color)' }}
>
  {/* Left Section (Back + Title) */}
  <div className="flex items-center gap-4">
    <Link 
      to="/patient/dashboard" 
      className="text-white text-2xl"
    >
      <IoArrowBack />
    </Link>
    <h1 className="text-xl font-semibold text-white">My Profile</h1>
  </div>

  {/* Right Section (Actions) */}
  <div className="flex gap-2">
    {isEditing ? (
      <>
        <button
          onClick={handleCancel}
          className="px-3 py-2 rounded-lg text-sm font-medium border border-white/30 text-white"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          className="px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1 bg-white text-[var(--primary-color)]"
        >
          <FiSave size={16} />
          Save
        </button>
      </>
    ) : (
      <button
        onClick={() => setIsEditing(true)}
        className="px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-1 border border-white/30 text-white"
      >
        <FiEdit size={16} />
        Edit
      </button>
    )}
  </div>
</header>

      
      <main className="flex-grow p-4">
        {/* Profile Header */}
        <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col items-center text-center mb-6">
          <div className="relative mb-4">
            <img
              src={user}
              alt="User profile"
              className="w-24 h-24 rounded-full object-cover border-4"
              style={{ borderColor: 'var(--primary-color-light)' }}
            />
            {isEditing && (
              <button className="absolute bottom-0 right-0 p-2 rounded-full border-2 border-white" style={{ backgroundColor: 'var(--primary-color)' }}>
                <Camera className="w-4 h-4 text-white" />
              </button>
            )}
          </div>
          
          {isEditing ? (
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="text-2xl font-bold text-center bg-transparent border-b-2 outline-none mb-2"
              style={{ 
                color: 'var(--text-dark)', 
                borderColor: 'var(--primary-color)' 
              }}
            />
          ) : (
            <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-dark)' }}>
              {profileData.name}
            </h2>
          )}
          
          {isEditing ? (
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="text-center bg-transparent border-b-2 outline-none mb-2"
              style={{ 
                color: 'var(--text-light)', 
                borderColor: 'var(--primary-color)' 
              }}
            />
          ) : (
            <p className="mb-2" style={{ color: 'var(--text-light)' }}>
              {profileData.email}
            </p>
          )}
          
          <p className="text-sm" style={{ color: 'var(--text-light)' }}>
            Patient ID: {profileData.patientId}
          </p>
        </div>

        {/* Personal Information */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
          <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-dark)' }}>
            Personal Information
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" style={{ color: 'var(--text-light)' }} />
              <div className="flex-1">
                <label className="text-sm block mb-1" style={{ color: 'var(--text-light)' }}>
                  Phone
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border outline-none focus:ring-2"
                    style={{ 
                      borderColor: 'var(--border-color)',
                      backgroundColor: 'var(--background-main)',
                      color: 'var(--text-dark)'
                    }}
                  />
                ) : (
                  <p className="font-medium" style={{ color: 'var(--text-dark)' }}>
                    {profileData.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5" style={{ color: 'var(--text-light)' }} />
              <div className="flex-1">
                <label className="text-sm block mb-1" style={{ color: 'var(--text-light)' }}>
                  Age
                </label>
                {isEditing ? (
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border outline-none focus:ring-2"
                    style={{ 
                      borderColor: 'var(--border-color)',
                      backgroundColor: 'var(--background-main)',
                      color: 'var(--text-dark)'
                    }}
                  />
                ) : (
                  <p className="font-medium" style={{ color: 'var(--text-dark)' }}>
                    {profileData.age} years
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Medical Information */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
          <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-dark)' }}>
            Medical Information
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Heart className="w-5 h-5 text-red-600" />
              <div className="flex-1">
                <label className="text-sm block mb-1" style={{ color: 'var(--text-light)' }}>
                  Blood Type
                </label>
                {isEditing ? (
                  <select
                    value={formData.bloodType}
                    onChange={(e) => handleInputChange('bloodType', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border outline-none focus:ring-2"
                    style={{ 
                      borderColor: 'var(--border-color)',
                      backgroundColor: 'var(--background-main)',
                      color: 'var(--text-dark)'
                    }}
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                  </select>
                ) : (
                  <p className="font-medium" style={{ color: 'var(--text-dark)' }}>
                    {profileData.bloodType}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-600 mt-1" />
              <div className="flex-1">
                <label className="text-sm block mb-1" style={{ color: 'var(--text-light)' }}>
                  Allergies
                </label>
                {isEditing ? (
                  <textarea
                    value={formData.allergies}
                    onChange={(e) => handleInputChange('allergies', e.target.value)}
                    placeholder="Enter allergies separated by commas"
                    className="w-full px-3 py-2 rounded-lg border outline-none focus:ring-2 resize-none"
                    style={{ 
                      borderColor: 'var(--border-color)',
                      backgroundColor: 'var(--background-main)',
                      color: 'var(--text-dark)'
                    }}
                    rows={2}
                  />
                ) : (
                  <p className="font-medium" style={{ color: 'var(--text-dark)' }}>
                    {profileData.allergies}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-blue-600 mt-1" />
              <div className="flex-1">
                <label className="text-sm block mb-1" style={{ color: 'var(--text-light)' }}>
                  Emergency Contact
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.emergencyContact}
                    onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border outline-none focus:ring-2"
                    style={{ 
                      borderColor: 'var(--border-color)',
                      backgroundColor: 'var(--background-main)',
                      color: 'var(--text-dark)'
                    }}
                  />
                ) : (
                  <p className="font-medium" style={{ color: 'var(--text-dark)' }}>
                    {profileData.emergencyContact}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Link
            to="/patient/family"
            className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center text-center border"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <Users className="w-6 h-6 mb-2" style={{ color: 'var(--primary-color)' }} />
            <span className="font-medium" style={{ color: 'var(--text-dark)' }}>
              Family Members
            </span>
          </Link>
          <Link
            to="/patient/history"
            className="bg-white p-4 rounded-xl shadow-sm flex flex-col items-center text-center border"
            style={{ borderColor: 'var(--border-color)' }}
          >
            <FileText className="w-6 h-6 mb-2" style={{ color: 'var(--primary-color)' }} />
            <span className="font-medium" style={{ color: 'var(--text-dark)' }}>
              Medical History
            </span>
          </Link>
        </div>

        {/* Settings Menu */}
        <div className="space-y-3 mb-20">
          <MenuItem 
            icon={<IoMdNotificationsOutline size={24} />} 
            text="Notifications" 
            to="/patient/notifications"
          />
          <MenuItem 
            icon={<MdOutlineSecurity size={24} />} 
            text="Password & Security" 
            to="/patient/settings/security"
          />
          <MenuItem 
            icon={<FiHelpCircle size={24} />} 
            text="Help & Support" 
            to="/patient/support"
          />
          <Link 
            to="/logout" 
            className="p-4 rounded-xl flex items-center shadow-sm" 
            style={{ backgroundColor: 'var(--danger-color-light)' }}
          >
            <div className="mr-4" style={{ color: 'var(--danger-color)' }}>
              <FiLogOut size={24}/>
            </div>
            <span className="flex-grow font-semibold" style={{ color: 'var(--danger-color)' }}>
              Logout
            </span>
          </Link>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default PatientProfile;