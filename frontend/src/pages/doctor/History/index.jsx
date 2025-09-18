import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { subDays, isWithinInterval, parseISO } from 'date-fns';
import { 
  IoArrowBack, 
  IoSearchOutline, 
  IoFilter, 
  IoClose,
  IoDocumentTextOutline, 
  IoCalendarNumberOutline 
} from "react-icons/io5";
import { FaFileMedical } from "react-icons/fa6";
import { FiX, FiCheckCircle, FiFileText, FiDownload } from "react-icons/fi";
import BottomNavDoc from '../Bottomnavdoc';

// --- MOCK DATA (with more detailed notes) ---
const consultations = [
  { id: 1, name: 'Ram Sharma', age: 35, gender: 'M', date: '2025-09-16T10:00:00', status: 'Completed', complaint: 'Fever & cough', notes: 'Patient reported high fever (102°F) for 2 days. Examination revealed mild throat inflammation. Prescribed Paracetamol 500mg (SOS), Azithromycin 500mg (1 OD for 3 days), and advised steam inhalation. Follow-up if symptoms persist.', type: 'Follow-up' },
  { id: 2, name: 'Priya Patel', age: 28, gender: 'F', date: '2025-09-15T14:30:00', status: 'Cancelled', complaint: 'Migraine attack', notes: 'Patient cancelled due to inability to travel. Staff rescheduled for next week.', type: 'New Consultation' },
  { id: 3, name: 'Amit Singh', age: 45, gender: 'M', date: '2025-09-14T09:15:00', status: 'Completed', complaint: 'Routine check-up', notes: 'Blood pressure (120/80 mmHg) and random blood sugar (95 mg/dL) are normal. All vitals are stable. Advised maintaining a healthy diet and regular exercise.', type: 'New Consultation' },
  { id: 4, name: 'Sneha Reddy', age: 31, gender: 'F', date: '2025-09-12T11:00:00', status: 'Completed', complaint: 'Anxiety and stress', notes: 'Discussed coping mechanisms and stress management techniques. Prescribed mild anxiolytic (Etizolam 0.25mg) for short-term use if needed. Recommended therapy.', type: 'Follow-up' },
];

// --- REUSABLE COMPONENTS ---
const ActionButton = ({ icon, text, onClick }) => (
  <button 
    onClick={onClick}
    className="flex-1 text-sm font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-2"
    style={{ backgroundColor: 'var(--primary-color)', color: 'var(--primary-text-color)' }}
  >
    {icon}
    {text}
  </button>
);

const FilterModal = ({ filters, onApply, onClose, onReset }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-6 m-4 w-full max-w-md flex flex-col gap-4" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center"><h4 className="font-bold text-lg text-[var(--text-dark)]">Filters</h4><button onClick={onClose}><IoClose size={24} /></button></div>
        <div className="space-y-4">
          <select value={localFilters.dateRange} onChange={e => setLocalFilters({...localFilters, dateRange: e.target.value})} className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]">
            <option value="Last 7 days">Last 7 days</option>
            <option value="Last Month">Last Month</option>
            <option value="All Time">All Time</option>
          </select>
          <select value={localFilters.status} onChange={e => setLocalFilters({...localFilters, status: e.target.value})} className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]">
            <option value="All Status">All Status</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <select value={localFilters.type} onChange={e => setLocalFilters({...localFilters, type: e.target.value})} className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]">
            <option value="All Types">All Types</option>
            <option value="Follow-up">Follow-up</option>
            <option value="New Consultation">New Consultation</option>
          </select>
          <select value={localFilters.sort} onChange={e => setLocalFilters({...localFilters, sort: e.target.value})} className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-white text-[var(--text-dark)]">
            <option value="Most Recent">Most Recent</option>
            <option value="Name A-Z">Name A-Z</option>
          </select>
        </div>
        <div className="flex gap-2 mt-4">
          <button onClick={() => { onReset(); onClose(); }} className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700">Reset</button>
          <button onClick={() => { onApply(localFilters); onClose(); }} className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white">Apply</button>
        </div>
      </div>
    </div>
  );
};

const ActionModal = ({ activeModal, onClose }) => {
  if (!activeModal.data) return null;
  const { type, data: consultation } = activeModal;

  const renderContent = ({ type, consultation, onClose }) => {
    switch (type) {
      case 'report':
        return {
          title: 'Consultation Report',
          body: (
            <div className="space-y-6 p-6 max-h-[70vh] overflow-y-auto">
              {/* Header Section */}
              <div className="flex items-center gap-4 border-b border-[var(--border-color)] pb-4">
                <div className="p-2 rounded-lg" style={{ backgroundColor: 'var(--primary-color-light)' }}>
                  <FiFileText className="text-xl" style={{ color: 'var(--primary-color)' }} />
                </div>
                <div>
                  <h2 className="text-xl font-bold" style={{ color: 'var(--text-dark)' }}>
                    {consultation.name}'s Report
                  </h2>
                  <p className="text-sm" style={{ color: 'var(--text-light)' }}>
                    Report Date: {new Date(consultation.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })}
                  </p>
                </div>
              </div>

              {/* Patient Info */}
              <div className="grid grid-cols-2 gap-4 text-sm bg-[var(--background-main)] p-4 rounded-lg">
                <div>
                  <span style={{ color: 'var(--text-light)' }}>Patient Name:</span>
                  <p className="font-medium" style={{ color: 'var(--text-dark)' }}>{consultation.name}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--text-light)' }}>Date & Time:</span>
                  <p className="font-medium" style={{ color: 'var(--text-dark)' }}>{new Date(consultation.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })}</p>
                </div>
                <div>
                  <span style={{ color: 'var(--text-light)' }}>Status:</span>
                  <p className="font-medium" style={{ color: 'var(--text-dark)' }}>
                    {consultation.status === 'Completed' ? '✅ Completed' : consultation.status === 'Cancelled' ? '❌ Cancelled' : '⏳ Pending'}
                  </p>
                </div>
              </div>

              {/* Notes Section */}
              <div className="p-4 bg-white rounded-lg border border-[var(--border-color)]">
                <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-dark)' }}>Doctor’s Notes</h3>
                <p className="text-sm bg-gray-50 p-2 rounded-md" style={{ color: 'var(--text-medium)' }}>
                  {consultation.notes || 'No additional notes available.'}
                </p>
              </div>

              {/* Test Results (Mock Data) */}
              <div className="space-y-3">
                <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--text-dark)' }}>Test Results</h3>
                {[
                  { parameter: 'Hemoglobin', value: '14.2 g/dL', normalRange: '12.0-15.5 g/dL', status: 'Normal' },
                  { parameter: 'WBC Count', value: '7,200/μL', normalRange: '4,000-11,000/μL', status: 'Normal' },
                  { parameter: 'Platelet Count', value: '250,000/μL', normalRange: '150,000-400,000/μL', status: 'Normal' },
                  { parameter: 'Blood Sugar', value: '95 mg/dL', normalRange: '70-100 mg/dL', status: 'Normal' },
                ].map((test, index) => (
                  <div key={index} className="bg-white border rounded-lg p-4" style={{ borderColor: 'var(--border-color)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium" style={{ color: 'var(--text-dark)' }}>{test.parameter}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${test.status === 'Normal' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                        <FiCheckCircle className="inline w-3 h-3 mr-1" />
                        {test.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span style={{ color: 'var(--text-light)' }}>Value: </span>
                        <span className="font-medium" style={{ color: 'var(--text-dark)' }}>{test.value}</span>
                      </div>
                      <div>
                        <span style={{ color: 'var(--text-light)' }}>Normal Range: </span>
                        <span className="font-medium" style={{ color: 'var(--text-dark)' }}>{test.normalRange}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Overall Result */}
              <div className="mt-6 p-4 rounded-lg border-l-4" style={{ backgroundColor: '#ecfdf5', borderColor: '#10b981' }}>
                <h4 className="font-semibold mb-2" style={{ color: 'var(--text-dark)' }}>Overall Result</h4>
                <p className="text-sm text-green-600">Normal - All parameters are within normal limits. Continue current health routine.</p>
              </div>
            </div>
          ),
          actions: (
            <div className="p-6 border-t flex gap-3" style={{ borderColor: 'var(--border-color)' }}>
              <button
                onClick={() => {
                  console.log(`Downloading PDF for ${consultation.name}...`);
                  onClose();
                }}
                className="flex-1 text-white py-2.5 px-4 rounded-lg font-medium transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                <FiDownload className="text-lg" />
                Download PDF
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-lg font-medium border transition-all duration-300"
                style={{ borderColor: 'var(--border-color)', color: 'var(--text-medium)' }}
              >
                Close
              </button>
            </div>
          ),
        };
      case 'schedule':
        return {
          title: 'Schedule Follow-up',
          body: <p>Are you sure you want to schedule a follow-up appointment for <span className="font-bold">{consultation.name}</span>?</p>,
          actions: (
            <div className="flex gap-2 mt-4">
              <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-gray-100 text-gray-700">Cancel</button>
              <button onClick={onClose} className="w-full py-3 rounded-lg font-semibold bg-[var(--primary-color)] text-white">Confirm</button>
            </div>
          ),
        };
      default:
        return null;
    }
  };

  const content = renderContent({ type, consultation, onClose });
  if (!content) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-[var(--background-card)] rounded-2xl shadow-2xl p-4 m-4 w-full max-w-lg flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-2">
          <h4 className="font-bold text-lg text-[var(--text-dark)]">{content.title}</h4>
          <button onClick={onClose}><IoClose size={24} /></button>
        </div>
        <div className="my-4">{content.body}</div>
        <div className="pt-4 border-t border-[var(--border-color)]">{content.actions}</div>
      </div>
    </div>
  );
};

// --- MAIN HISTORY COMPONENT ---
const DoctorHistory = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({ dateRange: 'Last 7 days', status: 'All Status', type: 'All Types', sort: 'Most Recent' });
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [activeModal, setActiveModal] = useState({ type: null, data: null });

  const filteredConsultations = consultations.filter(c => {
    const today = new Date('2025-09-17T10:42:00'); // Current date and time: 10:42 AM IST, September 17, 2025
    const dateMatch = (filters.dateRange === 'All Time') || 
      (filters.dateRange === 'Last 7 days' && isWithinInterval(parseISO(c.date), { start: subDays(today, 7), end: today })) || 
      (filters.dateRange === 'Last Month' && isWithinInterval(parseISO(c.date), { start: subDays(today, 30), end: today }));
    return (searchTerm === '' || c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.id.toString() === searchTerm) && 
           dateMatch && 
           (filters.status === 'All Status' || c.status === filters.status) && 
           (filters.type === 'All Types' || c.type === filters.type);
  }).sort((a, b) => filters.sort === 'Most Recent' ? new Date(b.date) - new Date(a.date) : a.name.localeCompare(b.name));

  const StatusPill = ({ status }) => {
    const styles = { Completed: 'bg-green-100 text-green-700', Cancelled: 'bg-red-100 text-red-700' };
    return <span className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status] || ''}`}>{status}</span>;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      {isFilterModalOpen && <FilterModal filters={filters} onApply={setFilters} onClose={() => setIsFilterModalOpen(false)} onReset={() => setFilters({ dateRange: 'Last 7 days', status: 'All Status', type: 'All Types', sort: 'Most Recent' })} />}
      <ActionModal activeModal={activeModal} onClose={() => setActiveModal({ type: null, data: null })} />

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
        <h2 className="text-lg font-semibold">Consultation History</h2>
      </header>

      <div className="p-4 sticky top-[64px] z-20 bg-[var(--background-main)] flex items-center gap-2 border-b border-[var(--border-color)]">
        <div className="relative flex-grow">
          <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" />
          <input 
            type="text" 
            placeholder="Search by name or ID..." 
            value={searchTerm} 
            onChange={e => setSearchTerm(e.target.value)} 
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] bg-[var(--background-card)]"
          />
        </div>
        <button onClick={() => setIsFilterModalOpen(true)} className="p-3 rounded-lg bg-[var(--background-card)] border border-[var(--border-color)] text-[var(--primary-color)]">
          <IoFilter size={24} />
        </button>
      </div>

      <main className="p-4 space-y-4 overflow-y-auto flex-1 pb-24">
        {filteredConsultations.length > 0 ? (
          filteredConsultations.map((c) => (
            <div key={c.id} className="w-full bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex flex-col text-left">
              {/* Card Header */}
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="text-[var(--text-dark)] font-bold">{c.name}</h3>
                  <p className="text-[var(--text-light)] text-sm">{c.age}/{c.gender}</p>
                </div>
                <StatusPill status={c.status} />
              </div>
              {/* Card Body */}
              <div className="mb-4">
                <p className="text-[var(--text-light)] text-sm mb-1">{new Date(c.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata' })}</p>
                <p className="text-[var(--text-dark)] text-sm italic">"{c.complaint}"</p>
              </div>
              {/* Card Footer with Buttons */}
              <div className="flex gap-2 pt-3 border-t border-[var(--border-color)]">
                <ActionButton icon={<IoDocumentTextOutline />} text="View Report" onClick={() => setActiveModal({ type: 'report', data: c })} />
                <ActionButton icon={<IoCalendarNumberOutline />} text="Follow-up" onClick={() => setActiveModal({ type: 'schedule', data: c })} />
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-[var(--text-light)] py-10"><p>No consultations found. Try adjusting your filters.</p></div>
        )}
      </main>

      <BottomNavDoc />
    </div>
  );
};

export default DoctorHistory;