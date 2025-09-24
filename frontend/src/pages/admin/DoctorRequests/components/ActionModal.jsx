import React from 'react';
import { IoClose, IoEyeOutline } from "react-icons/io5";

const ActionModal = ({ activeModal, onClose, onConfirm }) => {
  if (!activeModal.data) return null;
  const { type, data: doctor } = activeModal;

  const renderContent = () => {
    const isView = type === 'view';
    const isApprove = type === 'approve';

    let title = "Confirm Action";
    let body = <p>Are you sure?</p>;
    let actions = null;

    if (isView) {
      title = "Doctor Profile";
      body = (
        <div className="space-y-4 text-sm max-h-[60vh] overflow-y-auto pr-2">
          <div className="flex items-center gap-4 p-4 rounded-lg bg-[var(--background-main)]">
            <img src={doctor.profilePic} alt={doctor.name} className="w-16 h-16 rounded-full object-cover" />
            <div>
              <h3 className="font-bold text-lg text-[var(--text-dark)]">{doctor.name}</h3>
              <p className="text-[var(--text-light)]">{doctor.specialty}</p>
              <span className={`mt-1 inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                { 'Active': 'bg-[var(--success-color-light)] text-[var(--success-color)]', 'Pending Approval': 'bg-yellow-100 text-yellow-700', 'Suspended': 'bg-[var(--danger-color-light)] text-[var(--danger-color)]' }[doctor.status]
              }`}>{doctor.status}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><p className="text-[var(--text-light)]">Email Address</p><p className="font-medium">{doctor.email}</p></div>
            <div><p className="text-[var(--text-light)]">Phone Number</p><p className="font-medium">{doctor.phone}</p></div>
            <div><p className="text-[var(--text-light)]">License No.</p><p className="font-medium">{doctor.license}</p></div>
            <div><p className="text-[var(--text-light)]">Member Since</p><p className="font-medium">{new Date(doctor.joinDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</p></div>
            <div><p className="text-[var(--text-light)]">Location</p><p className="font-medium">{doctor.location || 'Nabha Civil Hospital'}</p></div>
            <div><p className="text-[var(--text-light)]">Languages</p><p className="font-medium">{doctor.languages || 'Punjabi, Hindi, English'}</p></div>
          </div>
          <div>
            <h4 className="font-semibold text-[var(--text-dark)] mb-2 mt-2">Professional Details</h4>
            <div className="grid grid-cols-2 gap-3">
              <div><p className="text-[var(--text-light)]">Years of Experience</p><p className="font-medium">{doctor.experience || '10 years'}</p></div>
              <div><p className="text-[var(--text-light)]">Qualifications</p><p className="font-medium">{doctor.qualifications || 'MBBS, MD'}</p></div>
            </div>
          </div>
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
      actions = (
        <div className="w-full flex gap-2">
          {doctor.status === 'Pending Approval' && (
            <>
              <button onClick={() => { onConfirm('reject', doctor.id); onClose(); }} className="flex-1 py-3 rounded-lg font-semibold bg-[var(--background-card)] text-[var(--text-dark)]">Reject</button>
              <button onClick={() => { onConfirm('approve', doctor.id); onClose(); }} className="flex-1 py-3 rounded-lg font-semibold text-[var(--primary-text-color)] bg-[var(--primary-color)]">Approve</button>
            </>
          )}
          {doctor.status === 'Active' && (
            <>
              <button onClick={onClose} className="flex-1 py-3 rounded-lg font-semibold bg-[var(--background-card)] text-[var(--text-dark)]">Close</button>
              <button onClick={() => { onConfirm('delete', doctor.id); onClose(); }} className="py-3 px-4 rounded-lg font-semibold text-[var(--primary-text-color)] bg-[var(--danger-color)]">Delete</button>
            </>
          )}
          {doctor.status === 'Suspended' && (
            <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-[var(--background-card)] text-[var(--text-dark)]">Close</button>
          )}
        </div>
      );
    } else if (isApprove) {
      title = "Approve Doctor";
      body = `Are you sure you want to approve the account for Dr. ${doctor.name}?`;
      actions = (
        <div className="flex gap-2">
          <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-[var(--background-card)] text-[var(--text-dark)]">Cancel</button>
          <button onClick={() => { onConfirm(type, doctor.id); onClose(); }} className="w-full py-3 rounded-lg font-semibold text-[var(--primary-text-color)] bg-[var(--primary-color)]">Yes, Approve</button>
        </div>
      );
    }

    return { title, body, actions };
  };

  const content = renderContent();
  if (!content) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[var(--background-card)] rounded-2xl shadow-lg p-6 m-4 w-full max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center">
          <h4 className="font-bold text-lg text-[var(--text-dark)]">{content.title}</h4>
          <button onClick={onClose}><IoClose size={24} /></button>
        </div>
        <div className="my-4">{content.body}</div>
        <div className="pt-4 border-t border-[var(--border-color)]">{content.actions}</div>
      </div>
    </div>
  );
};

export default ActionModal;