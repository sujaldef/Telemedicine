import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isToday, isTomorrow, parseISO } from 'date-fns';
import { 
  IoArrowBack, IoSearchOutline, IoFilter, IoClose, IoVideocamOutline, IoCallOutline, IoChatbubblesOutline,
  IoCheckmark, IoTimeOutline, IoCalendarClearOutline, IoCloseCircleOutline, IoWarningOutline, IoLocationOutline,
  IoMedkitOutline, IoFlaskOutline, IoPersonOutline, IoAlertCircleOutline
} from "react-icons/io5";
import BottomNavDoc from '../Bottomnavdoc';

// --- RURAL HEALTHCARE FOCUSED MOCK DATA ---
const initialAppointments = [
  { 
    id: 1, 
    name: 'Ram Sharma', 
    age: 35, 
    gender: 'M', 
    time: '10:00 AM', 
    date: '2025-09-17T10:00:00', 
    reason: 'Fever & Cough', 
    status: 'Waiting', 
    priority: 'Normal', 
    type: 'Video',
    village: 'Sanaur',
    distance: '8 km',
    aiSummary: 'Patient has seasonal allergies history. Last visit 2 months ago. Farming work exposure to dust. No chronic conditions recorded.',
    aiSuggestions: { meds: ['Paracetamol 500mg', 'Cetirizine 10mg'], labs: ['CBC'] },
    language: 'Punjabi'
  },
  { 
    id: 2, 
    name: 'Sneha Reddy', 
    age: 31, 
    gender: 'F', 
    time: '11:30 AM', 
    date: '2025-09-17T11:30:00', 
    reason: 'High BP concern', 
    status: 'Upcoming', 
    priority: 'Emergency', 
    type: 'In-person',
    village: 'Ghanaur', 
    distance: '12 km',
    aiSummary: 'New patient. BP reading 150/95 at health camp. Dizziness reported. Daily wage worker, high stress.',
    aiSuggestions: { meds: ['Amlodipine 5mg'], labs: ['ECG', 'Lipid Profile', 'Random Blood Sugar'] },
    language: 'Hindi'
  },
  { 
    id: 3, 
    name: 'Priya Patel', 
    age: 28, 
    gender: 'F', 
    time: '02:00 PM', 
    date: '2025-09-17T14:00:00', 
    reason: 'Lab results discussion', 
    status: 'Upcoming', 
    priority: 'Follow-up', 
    type: 'Chat',
    village: 'Bhadson',
    distance: '15 km',
    aiSummary: 'Follow-up for CBC and Thyroid reports. Hemoglobin low (9.2). Thyroid normal. Pregnant (2nd trimester).',
    aiSuggestions: { meds: ['Iron + Folic Acid'], labs: [] },
    language: 'Gujarati'
  },
  { 
    id: 4, 
    name: 'Vikram Chauhan', 
    age: 52, 
    gender: 'M', 
    time: '09:30 AM', 
    date: '2025-09-18T09:30:00', 
    reason: 'Knee pain', 
    status: 'Upcoming', 
    priority: 'Normal', 
    type: 'In-person',
    village: 'Nabha (Civil Hospital)',
    distance: '0 km',
    aiSummary: 'Farmer with 5-year osteoarthritis history. Heavy manual work. Pain increased during monsoon season.',
    aiSuggestions: { meds: ['Etoricoxib 90mg', 'Calcium + Vitamin D'], labs: ['X-Ray Knee (Both)'] },
    language: 'Punjabi'
  },
  {
    id: 5,
    name: 'Seema Kaur',
    age: 45,
    gender: 'F',
    time: '03:30 PM',
    date: '2025-09-17T15:30:00',
    reason: 'Diabetes checkup',
    status: 'Upcoming',
    priority: 'Follow-up',
    type: 'Video',
    village: 'Lehra Gaga',
    distance: '20 km',
    aiSummary: 'Type 2 diabetes for 3 years. Missed last appointment due to transport issues. HbA1c was 8.2% last time.',
    aiSuggestions: { meds: ['Metformin 500mg'], labs: ['HbA1c', 'Random Blood Sugar'] },
    language: 'Punjabi'
  }
];

// --- MODAL COMPONENTS ---
const FilterModal = ({ filters, onApply, onClose }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col gap-4" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center">
          <h4 className="font-bold text-lg text-[var(--text-dark)]">Filter Patients</h4>
          <button onClick={onClose} className="text-[var(--text-light)]"><IoClose size={24} /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-1">Date</label>
            <select 
              value={localFilters.date} 
              onChange={e => setLocalFilters({...localFilters, date: e.target.value})} 
              className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]"
            >
              <option>Today</option>
              <option>Tomorrow</option>
              <option>All</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-1">Status</label>
            <select 
              value={localFilters.status} 
              onChange={e => setLocalFilters({...localFilters, status: e.target.value})} 
              className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]"
            >
              <option>All Status</option>
              <option>Upcoming</option>
              <option>Waiting</option>
              <option>Completed</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-[var(--text-dark)] mb-1">Priority</label>
            <select 
              value={localFilters.priority} 
              onChange={e => setLocalFilters({...localFilters, priority: e.target.value})} 
              className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]"
            >
              <option>All Priorities</option>
              <option>Emergency</option>
              <option>Follow-up</option>
              <option>Normal</option>
            </select>
          </div>
        </div>
        <button 
          onClick={() => { onApply(localFilters); onClose(); }} 
          className="w-full py-3 mt-4 rounded-lg font-semibold bg-[var(--primary-color)] text-white"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};

const ActionModal = ({ activeModal, onClose }) => {
    if (!activeModal.data) return null;
    const { type, data: appointment } = activeModal;

    const renderContent = () => {
        switch (type) {
            case 'summary':
                return {
                    title: 'Pre-Consultation Summary',
                    body: (
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <IoPersonOutline className="h-5 w-5 text-[var(--primary-color)] mt-1" />
                                <div className="flex-1">
                                    <p className="font-semibold text-[var(--text-dark)]">{appointment.name}</p>
                                    <p className="text-sm text-[var(--text-light)]">{appointment.age} years • {appointment.gender === 'M' ? 'Male' : 'Female'}</p>
                                    <div className="flex items-center gap-1 mt-1">
                                        <IoLocationOutline className="h-4 w-4 text-[var(--text-light)]" />
                                        <span className="text-xs text-[var(--text-light)]">{appointment.village} • {appointment.distance}</span>
                                    </div>
                                </div>
                                <span className="text-xs bg-[var(--primary-color)] text-white px-2 py-1 rounded">{appointment.language}</span>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-[var(--text-dark)] mb-1">Chief Complaint</p>
                                <p className="text-sm bg-white p-3 rounded-lg border">{appointment.reason}</p>
                            </div>

                            <div>
                                <p className="text-sm font-medium text-[var(--text-dark)] mb-1">AI Health Summary</p>
                                <p className="bg-blue-50 p-3 rounded-lg text-sm text-gray-700">{appointment.aiSummary}</p>
                            </div>

                            {appointment.aiSuggestions && (
                                <div>
                                    <p className="text-sm font-medium text-[var(--text-dark)] mb-2">AI Suggestions</p>
                                    <div className="space-y-2">
                                        {appointment.aiSuggestions.meds.length > 0 && (
                                            <div>
                                                <p className="text-xs text-[var(--text-light)] mb-1 flex items-center gap-1">
                                                    <IoMedkitOutline className="h-3 w-3" /> Medicines
                                                </p>
                                                <div className="flex flex-wrap gap-1">
                                                    {appointment.aiSuggestions.meds.map(m => 
                                                        <span key={m} className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">{m}</span>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                        {appointment.aiSuggestions.labs.length > 0 && (
                                            <div>
                                                <p className="text-xs text-[var(--text-light)] mb-1 flex items-center gap-1">
                                                    <IoFlaskOutline className="h-3 w-3" /> Lab Tests
                                                </p>
                                                <div className="flex flex-wrap gap-1">
                                                    {appointment.aiSuggestions.labs.map(l => 
                                                        <span key={l} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">{l}</span>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    ),
                    actions: (
                        <div className="space-y-3">
                            <p className="text-sm font-medium text-[var(--text-dark)]">Start Consultation</p>
                            <div className="grid grid-cols-3 gap-2">
                                <button className="py-3 rounded-lg font-medium bg-[var(--primary-color)] text-white flex items-center justify-center gap-2">
                                    <IoVideocamOutline size={18}/> Video
                                </button>
                                <button className="py-3 rounded-lg font-medium bg-[var(--background-card)] border border-[var(--border-color)] text-[var(--text-dark)] flex items-center justify-center gap-2">
                                    <IoCallOutline size={18}/> Voice
                                </button>
                                <button className="py-3 rounded-lg font-medium bg-[var(--background-card)] border border-[var(--border-color)] text-[var(--text-dark)] flex items-center justify-center gap-2">
                                    <IoChatbubblesOutline size={18}/> Chat
                                </button>
                            </div>
                        </div>
                    )
                };
            case 'reschedule':
                return { 
                    title: "Reschedule Appointment", 
                    body: (
                        <div className="space-y-4">
                            <p className="text-sm text-[var(--text-dark)]">Reschedule appointment for <strong>{appointment.name}</strong></p>
                            <div>
                                <label className="block text-sm font-medium text-[var(--text-dark)] mb-1">New Date</label>
                                <input type="date" className="w-full p-3 rounded-lg border border-[var(--border-color)]" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[var(--text-dark)] mb-1">New Time</label>
                                <input type="time" className="w-full p-3 rounded-lg border border-[var(--border-color)]" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[var(--text-dark)] mb-1">Reason for Rescheduling</label>
                                <textarea className="w-full p-3 rounded-lg border border-[var(--border-color)]" rows="3" placeholder="Optional reason..."></textarea>
                            </div>
                        </div>
                    ),
                    actions: <button className="w-full py-3 rounded-lg font-semibold text-white bg-[var(--primary-color)]">Confirm Reschedule</button>
                };
            case 'cancel':
                return { 
                    title: "Cancel Appointment", 
                    body: (
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-red-600">
                                <IoAlertCircleOutline size={24} />
                                <p className="font-medium">Are you sure you want to cancel?</p>
                            </div>
                            <div className="bg-red-50 p-3 rounded-lg">
                                <p className="text-sm text-red-700">
                                    <strong>{appointment.name}</strong> from {appointment.village} will be notified via SMS. 
                                    They may have already started their journey ({appointment.distance} travel distance).
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[var(--text-dark)] mb-1">Cancellation Reason</label>
                                <select className="w-full p-3 rounded-lg border border-[var(--border-color)]">
                                    <option>Doctor unavailable</option>
                                    <option>Emergency case priority</option>
                                    <option>Technical issues</option>
                                    <option>Patient requested</option>
                                    <option>Other</option>
                                </select>
                            </div>
                        </div>
                    ),
                    actions: (
                        <div className="space-y-2">
                            <button className="w-full py-3 rounded-lg font-semibold text-white bg-red-500">
                                Confirm Cancellation
                            </button>
                            <button onClick={onClose} className="w-full py-2 text-[var(--text-dark)]">
                                Keep Appointment
                            </button>
                        </div>
                    )
                };
            default: return null;
        }
    }
    
    const content = renderContent();
    if (!content) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-lg flex flex-col max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h4 className="font-bold text-lg text-[var(--text-dark)]">{content.title}</h4>
                    <button onClick={onClose} className="text-[var(--text-light)]">
                        <IoClose size={24} />
                    </button>
                </div>
                <div className="flex-1 mb-4">{content.body}</div>
                {content.actions && <div className="pt-4 border-t border-[var(--border-color)]">{content.actions}</div>}
            </div>
        </div>
    );
};

// --- MAIN COMPONENT ---
const DoctorPatientsPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ date: 'Today', status: 'All Status', priority: 'All Priorities' });
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [activeModal, setActiveModal] = useState({ type: null, data: null });

  const filteredAppointments = appointments.filter(a => {
    const dateMatch = (filters.date === 'All') || 
                     (filters.date === 'Today' && isToday(parseISO(a.date))) || 
                     (filters.date === 'Tomorrow' && isTomorrow(parseISO(a.date)));
    const statusMatch = filters.status === 'All Status' || a.status === filters.status;
    const priorityMatch = filters.priority === 'All Priorities' || a.priority === filters.priority;
    const searchMatch = searchTerm === '' || 
                       a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       a.village.toLowerCase().includes(searchTerm.toLowerCase());
    return dateMatch && statusMatch && priorityMatch && searchMatch;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'Waiting': return 'bg-orange-100 text-orange-700';
      case 'Upcoming': return 'bg-blue-100 text-blue-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'Emergency': return 'bg-red-100 text-red-700';
      case 'Follow-up': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      {isFilterModalOpen && <FilterModal filters={filters} onApply={setFilters} onClose={() => setIsFilterModalOpen(false)} />}
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} />

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4">
          <IoArrowBack className="h-6 w-6" />
        </button>
        <h2 className="text-lg font-semibold flex-1">Today's Patients</h2>
        <div className="text-sm">
          <span className="bg-white/20 px-2 py-1 rounded">{filteredAppointments.length} patients</span>
        </div>
      </header>
      
      <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] flex items-center gap-2 border-b border-[var(--border-color)]">
        <div className="relative flex-grow">
          <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" />
          <input 
            type="text" 
            placeholder="Search by name or village..." 
            value={searchTerm} 
            onChange={e => setSearchTerm(e.target.value)} 
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] bg-[var(--background-card)]"
          />
        </div>
        <button 
          onClick={() => setIsFilterModalOpen(true)} 
          className="p-3 rounded-lg bg-[var(--background-card)] border border-[var(--border-color)] text-[var(--primary-color)]"
        >
          <IoFilter size={20}/>
        </button>
      </div>

      <main className="p-4 space-y-4 overflow-y-auto flex-1 pb-24">
        {filteredAppointments.length > 0 ? (
          filteredAppointments.map((appointment) => (
            <div key={appointment.id} className="w-full bg-[var(--background-card)] p-4 rounded-2xl shadow-sm border border-[var(--border-color)] text-left">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-[var(--text-dark)] font-bold text-base">{appointment.name}</h3>
                  <p className="text-[var(--text-light)] text-sm">{appointment.age} years • {appointment.gender === 'M' ? 'Male' : 'Female'}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <IoLocationOutline className="h-4 w-4 text-[var(--text-light)]" />
                    <span className="text-xs text-[var(--text-light)]">{appointment.village} • {appointment.distance}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-sm text-[var(--primary-color)]">{appointment.time}</span>
                  <div className="flex gap-1 mt-1">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-[var(--text-dark)] text-sm font-medium mb-1">Chief Complaint:</p>
                <p className="text-[var(--text-dark)] text-sm">{appointment.reason}</p>
              </div>

              <div className="flex items-center gap-2 mb-4">
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-[var(--primary-color)] text-white">
                  {appointment.type}
                </span>
                {appointment.priority !== 'Normal' && (
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(appointment.priority)} flex items-center gap-1`}>
                    {appointment.priority === 'Emergency' && <IoWarningOutline className="h-3 w-3"/>}
                    {appointment.priority}
                  </span>
                )}
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                  {appointment.language}
                </span>
              </div>

              <div className="flex gap-2 pt-3 border-t border-[var(--border-color)]">
                <button 
                  onClick={() => setActiveModal({ type: 'summary', data: appointment })} 
                  className="flex-1 py-2.5 text-sm font-semibold bg-[var(--primary-color)] text-white rounded-lg flex items-center justify-center gap-2"
                >
                  {appointment.status === 'Waiting' ? (
                    <>
                      <IoTimeOutline size={16}/> Start Now
                    </>
                  ) : (
                    <>
                      <IoCheckmark size={16}/> View Details
                    </>
                  )}
                </button>
                <button 
                  onClick={() => setActiveModal({ type: 'reschedule', data: appointment })} 
                  className="py-2.5 px-3 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg"
                  title="Reschedule"
                >
                  <IoCalendarClearOutline size={16}/>
                </button>
                <button 
                  onClick={() => setActiveModal({ type: 'cancel', data: appointment })} 
                  className="py-2.5 px-3 text-sm font-medium bg-gray-100 text-gray-700 rounded-lg"
                  title="Cancel"
                >
                  <IoCloseCircleOutline size={16}/>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-[var(--text-light)] py-20">
            <IoPersonOutline className="h-16 w-16 mx-auto mb-4 text-[var(--text-light)]" />
            <p className="text-lg font-medium mb-2">No patients found</p>
            <p className="text-sm">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </main>

      <BottomNavDoc />
    </div>
  );
};

export default DoctorPatientsPage;