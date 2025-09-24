import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  IoArrowBack, IoClose, IoPodiumOutline, IoLocationOutline, IoStatsChartOutline, 
  IoPeopleOutline, IoChatbubblesOutline, IoPersonAddOutline 
} from "react-icons/io5";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import BottomNavAdmin from '../BottomNavAdmin'; // Adjust path

// --- COMPREHENSIVE MOCK DATA ---
const masterData = {
  'This Week': {
    overview: { users: 15, consultations: 45, doctors: 2, alerts: 1 },
    userGrowth: [ { name: 'Mon', Patients: 3, Doctors: 1 }, { name: 'Tue', Patients: 2, Doctors: 0 }, { name: 'Wed', Patients: 4, Doctors: 1 }, { name: 'Thu', Patients: 1, Doctors: 0 }, { name: 'Fri', Patients: 5, Doctors: 0 } ],
    consultationModes: [ { name: 'Video', value: 20 }, { name: 'Voice', value: 15 }, { name: 'Chat', value: 10 } ],
    patientLocations: [ { name: 'Nabha', value: 80 }, { name: 'Alour', value: 45 }, { name: 'Kakrala', value: 25 } ],
  },
  'This Month': {
    overview: { users: 75, consultations: 180, doctors: 5, alerts: 5 },
    userGrowth: [ { name: 'Week 1', Patients: 20, Doctors: 2 }, { name: 'Week 2', Patients: 30, Doctors: 1 }, { name: 'Week 3', Patients: 15, Doctors: 2 }, { name: 'Week 4', Patients: 10, Doctors: 0 } ],
    consultationModes: [ { name: 'Video', value: 80 }, { name: 'Voice', value: 65 }, { name: 'Chat', value: 35 } ],
    patientLocations: [ { name: 'Nabha', value: 400 }, { name: 'Alour', value: 210 }, { name: 'Kakrala', value: 150 }, { name: 'Rohti', value: 90 } ],
  },
};
const staticData = {
    topDoctors: [ { name: 'Dr. Jane Doe', consultations: 95 }, { name: 'Dr. Michael Smith', consultations: 60 }, { name: 'Dr. Emily White', consultations: 25 } ]
};
const COLORS = { primary: '#63B4B8', success: '#48BB78', muted: '#A0AEC0' };

// --- A styled tooltip for better chart appearance ---
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/80 backdrop-blur-sm p-3 border border-[var(--border-color)] rounded-lg shadow-md">
        <p className="font-bold text-sm text-[var(--text-dark)]">{label}</p>
        {payload.map((pld, index) => (
          <p key={index} style={{ color: pld.color }} className="text-xs">{`${pld.name}: ${pld.value}`}</p>
        ))}
      </div>
    );
  }
  return null;
};

// --- MODAL & CHART CARD COMPONENTS ---
const Modal = ({ content, onClose }) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
        <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-4 m-4 w-full max-w-2xl flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-2 mb-4">
                <h4 className="font-bold text-lg text-[var(--text-dark)]">{content.title}</h4>
                <button onClick={onClose}><IoClose size={24} /></button>
            </div>
            <div className="overflow-y-auto">{content.body}</div>
        </div>
    </div>
);

const ChartCard = ({ title, children, info, onDetailsClick }) => (
    <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md">
        <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-[var(--text-dark)]">{title}</h4>
            <button onClick={onDetailsClick} className="text-xs text-[var(--primary-color)] font-semibold">View Details</button>
        </div>
        <ResponsiveContainer width="100%" height={200}>{children}</ResponsiveContainer>
        <div className="mt-4 space-y-2">
            {info.map((item, index) => (
                <div key={index} className="flex justify-between text-sm text-[var(--text-medium)]">
                    <span>{item.label}</span>
                    <span className="font-semibold">{item.value}</span>
                </div>
            ))}
        </div>
    </div>
);

// --- MAIN ANALYTICS PAGE ---
const AdminAnalyticsPage = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState('This Month');
  const [currentData, setCurrentData] = useState(masterData[dateRange]);
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => { setCurrentData(masterData[dateRange]); }, [dateRange]);

  const openModal = (title, chartComponent) => setActiveModal({ title, body: <ResponsiveContainer width="100%" height={400}>{chartComponent}</ResponsiveContainer> });

  // Calculate summary info for each chart
  const userGrowthInfo = [
    { label: 'Total Patients', value: currentData.userGrowth.reduce((sum, day) => sum + day.Patients, 0) },
    { label: 'Total Doctors', value: currentData.userGrowth.reduce((sum, day) => sum + day.Doctors, 0) },
  ];

  const consultationModesInfo = currentData.consultationModes.map(mode => ({
    label: mode.name,
    value: `${mode.value} (${Math.round((mode.value / currentData.overview.consultations) * 100)}%)`,
  }));

  const patientLocationsInfo = currentData.patientLocations.map(loc => ({
    label: loc.name,
    value: loc.value,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
      {activeModal && <Modal content={activeModal} onClose={() => setActiveModal(null)} />}

      <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
        <h2 className="text-lg font-semibold">System Analytics</h2>
      </header>
      
      <div className="p-3 flex justify-around bg-[var(--background-card)] border-b border-[var(--border-color)] sticky top-[64px] z-20">
        {['This Week', 'This Month'].map(range => (
          <button key={range} onClick={() => setDateRange(range)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${dateRange === range ? 'bg-[var(--primary-color)] text-white' : 'bg-transparent text-[var(--text-medium)]'}`}>
            {range}
          </button>
        ))}
      </div>
      
      <main className="p-4 flex-grow space-y-6 pb-24">
        
        <section>
          <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Overview for {dateRange}</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md"><IoPeopleOutline size={24} className="text-[var(--primary-color)] mb-2" /><p className="text-3xl font-bold text-[var(--text-dark)]">{currentData.overview.users}</p><p className="text-sm text-[var(--text-light)]">New Users</p></div>
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md"><IoChatbubblesOutline size={24} className="text-[var(--primary-color)] mb-2" /><p className="text-3xl font-bold text-[var(--text-dark)]">{currentData.overview.consultations}</p><p className="text-sm text-[var(--text-light)]">Consultations</p></div>
          </div>
        </section>

        <section className="space-y-4">
          <ChartCard title="New User Growth" info={userGrowthInfo} onDetailsClick={() => openModal('New User Growth', <LineChart data={currentData.userGrowth}><CartesianGrid/><XAxis dataKey="name"/><YAxis/><Tooltip content={<CustomTooltip/>}/><Legend/><Line type="monotone" dataKey="Patients" stroke={COLORS.primary}/><Line type="monotone" dataKey="Doctors" stroke={COLORS.success}/></LineChart>)}>
            <LineChart data={currentData.userGrowth}><Tooltip content={<CustomTooltip/>}/><Line type="monotone" dataKey="Patients" stroke={COLORS.primary} strokeWidth={2}/><Line type="monotone" dataKey="Doctors" stroke={COLORS.success} strokeWidth={2}/></LineChart>
          </ChartCard>
          
          <ChartCard title="Consultation Modes" info={consultationModesInfo} onDetailsClick={() => openModal('Consultation Modes', <PieChart><Pie data={currentData.consultationModes} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>{currentData.consultationModes.map((entry, index) => <Cell key={`cell-${index}`} fill={[COLORS.primary, COLORS.success, COLORS.muted][index % 3]} />)}</Pie><Tooltip content={<CustomTooltip/>}/><Legend/></PieChart>)}>
            <PieChart><Pie data={currentData.consultationModes} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={5}>{currentData.consultationModes.map((entry, index) => <Cell key={`cell-${index}`} fill={[COLORS.primary, COLORS.success, COLORS.muted][index % 3]} />)}</Pie><Tooltip content={<CustomTooltip/>}/></PieChart>
          </ChartCard>

          <ChartCard title="Patient Location (Villages)" info={patientLocationsInfo} onDetailsClick={() => openModal('Patient Location (Villages)', <BarChart layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }} data={currentData.patientLocations}><CartesianGrid/><XAxis type="number"/><YAxis type="category" dataKey="name" width={60}/><Tooltip content={<CustomTooltip/>}/><Bar dataKey="value" fill={COLORS.primary}/></BarChart>)}>
            <BarChart data={currentData.patientLocations}><Tooltip content={<CustomTooltip/>}/><Bar dataKey="value" fill={COLORS.primary}/></BarChart>
          </ChartCard>
        </section>

        <section>
            <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Doctor Performance</h3>
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md space-y-3">
                {staticData.topDoctors.map((doc, index) => (
                    <div key={index} className="flex items-center gap-3 text-sm">
                        <span className="font-bold text-[var(--primary-color)]">#{index+1}</span>
                        <div className="flex-1"><p className="font-semibold text-[var(--text-dark)]">{doc.name}</p></div>
                        <p className="font-bold">{doc.consultations} <span className="font-normal text-[var(--text-light)]">consults</span></p>
                    </div>
                ))}
            </div>
        </section>

      </main>

      <BottomNavAdmin />
    </div>
  );
};

export default AdminAnalyticsPage;