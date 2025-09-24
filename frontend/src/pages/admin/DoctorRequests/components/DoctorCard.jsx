import React from 'react';
import { IoMailOutline, IoCalendarOutline, IoEyeOutline, IoCheckmarkCircle } from "react-icons/io5";

const StatusPill = ({ status }) => {
  const styles = { 
    Active: 'bg-[var(--success-color-light)] text-[var(--success-color)]', 
    'Pending Approval': 'bg-yellow-100 text-yellow-700', 
    Suspended: 'bg-[var(--danger-color-light)] text-[var(--danger-color)]' 
  };
  return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status]}`}>{status}</span>;
};

const DoctorCard = ({ doctor, setActiveModal }) => {
  return (
    <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <img src={doctor.profilePic} alt={doctor.name} className="w-12 h-12 rounded-full object-cover" />
        <div className="flex-1">
          <p className="font-bold text-[var(--text-dark)]">{doctor.name}</p>
          <p className="text-sm text-[var(--text-light)]">{doctor.specialty}</p>
        </div>
        <StatusPill status={doctor.status} />
      </div>

      <div className="text-sm space-y-2 border-t border-[var(--border-color)] pt-3">
        <div className="flex items-center gap-2 text-[var(--text-light)]">
          <IoMailOutline />
          <p>{doctor.email}</p>
        </div>
        <div className="flex items-center gap-2 text-[var(--text-light)]">
          <IoCalendarOutline />
          <p>Joined on {new Date(doctor.joinDate).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="flex gap-2 pt-3 border-t border-[var(--border-color)]">
        {doctor.status === 'Pending Approval' ? (
          <>
            <button 
              onClick={() => setActiveModal({ type: 'view', data: doctor })} 
              className="flex-1 py-2 text-sm text-center font-semibold bg-gray-100 text-[var(--text-medium)] rounded-lg flex items-center justify-center gap-2"
            >
              <IoEyeOutline /> View Details
            </button>
            <button 
              onClick={() => setActiveModal({ type: 'approve', data: doctor })} 
              className="flex-1 py-2 text-sm text-center font-semibold bg-[var(--success-color-light)] text-[var(--success-color)] rounded-lg flex items-center justify-center gap-2"
            >
              <IoCheckmarkCircle /> Approve
            </button>
          </>
        ) : (
          <button 
            onClick={() => setActiveModal({ type: 'view', data: doctor })} 
            className="w-full py-2 text-sm text-center font-semibold bg-[var(--primary-color)] text-[var(--primary-text-color)] rounded-lg flex items-center justify-center gap-2"
          >
            <IoEyeOutline /> View Profile
          </button>
        )}
      </div>
    </div>
  );
};

export default DoctorCard;