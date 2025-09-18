import React, { useState, useEffect, Component } from 'react';
import { useNavigate } from 'react-router-dom';
import { IoArrowBack, IoDownloadOutline, IoClose, IoStatsChart, IoPeople, IoCalendar, IoCheckmarkDone, IoTimeOutline, IoPeopleOutline, IoPulseOutline, IoMedkitOutline, IoAlertCircleOutline } from "react-icons/io5";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

import BottomNavDoc from '../Bottomnavdoc';

// --- Error Boundary Component ---
class ErrorBoundary extends Component {
  state = { hasError: false, error: null };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background-main)] text-[var(--text-dark)]">
          <div className="text-center">
            <h2 className="text-2xl font-bold">Something went wrong</h2>
            <p className="mt-2">Error: {this.state.error?.message}</p>
            <button
              onClick={() => this.setState({ hasError: false })}
              className="mt-4 bg-[var(--primary-color)] text-white px-4 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// --- COMPREHENSIVE MOCK DATA ---
const masterData = {
  'Today': {
    metrics: { appointments: 8, completed: 6, pending: 2, newPatients: 2 },
    appointmentTrend: [ { name: '8am', val: 1 }, { name: '10am', val: 3 }, { name: '2pm', val: 2 }, { name: '4pm', val: 2 } ],
    demographics: { age: [ { name: 'Adults', value: 7 }, { name: 'Seniors', value: 1 } ] },
  },
  'This Week': {
    metrics: { appointments: 45, completed: 37, pending: 8, newPatients: 12 },
    appointmentTrend: [ { name: 'Mon', val: 8 }, { name: 'Tue', val: 7 }, { name: 'Wed', val: 10 }, { name: 'Thu', val: 6 }, { name: 'Fri', val: 9 }, { name: 'Sat', val: 5 } ],
    demographics: { age: [ { name: 'Children', value: 5 }, { name: 'Adults', value: 30 }, { name: 'Seniors', value: 10 } ] },
  },
  'This Month': {
    metrics: { appointments: 180, completed: 153, pending: 27, newPatients: 50 },
    appointmentTrend: [ { name: 'Week 1', val: 40 }, { name: 'Week 2', val: 55 }, { name: 'Week 3', val: 42 }, { name: 'Week 4', val: 43 } ],
    demographics: { age: [ { name: 'Children', value: 20 }, { name: 'Adults', value: 110 }, { name: 'Seniors', value: 50 } ] },
  }
};

const staticData = {
  topMedicines: ['Paracetamol', 'Ibuprofen', 'Amoxicillin', 'Omeprazole', 'Aspirin', 'Metformin', 'Atorvastatin'],
  topLabTests: ['Complete Blood Count (CBC)', 'X-Ray (Chest)', 'Urinalysis', 'ECG', 'Lipid Profile', 'Thyroid Function Test'],
};

// Missing data that was being referenced
const genderBreakdown = [
  { name: 'Male', value: 45 },
  { name: 'Female', value: 38 },
  { name: 'Other', value: 2 }
];

const locationData = [
  { village: 'Village A', patients: 25 },
  { village: 'Village B', patients: 18 },
  { village: 'Village C', patients: 22 },
  { village: 'Village D', patients: 15 }
];

const COLORS = ['#63B4B8', '#48BB78', '#F56565', '#A0AEC0', '#9F7AEA'];

// --- Reusable Modal Component ---
const Modal = ({ content, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={onClose}>
    <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-4 m-4 w-full max-w-lg flex flex-col gap-4" onClick={(e) => e.stopPropagation()}>
      <div className="flex justify-between items-center border-b border-[var(--border-color)] pb-2">
        <h4 className="font-bold text-lg text-[var(--text-dark)]">{content.title}</h4>
        <button onClick={onClose} className="text-[var(--text-light)]"><IoClose size={24} /></button>
      </div>
      <div>{content.body}</div>
    </div>
  </div>
);

// --- Main Analytics Component ---
const Analytics = () => {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState('This Week');
  const [currentData, setCurrentData] = useState(masterData[dateRange]);
  const [modalContent, setModalContent] = useState(null);

  useEffect(() => {
    setCurrentData(masterData[dateRange]);
  }, [dateRange]);

  const handleExport = () => console.log('Exporting data...');

  const openMetricModal = (metricType) => {
    const { appointments, completed, pending } = currentData.metrics;
    const breakdownData = [
      { name: 'Completed', value: completed },
      { name: 'Pending/Cancelled', value: pending }
    ];
    setModalContent({
      title: `Appointments Breakdown (${dateRange})`,
      body: (
        <div>
          <p className="mb-4 text-center">Total appointments for this period: <span className="font-bold text-lg">{appointments}</span></p>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={breakdownData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                <Cell fill="#48BB78" /><Cell fill="#F56565" />
              </Pie>
              <Tooltip /> <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )
    });
  };

  const openChartModal = (chartType) => {
    setModalContent({
      title: `${chartType} (${dateRange})`,
      body: (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={currentData.appointmentTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" /> <YAxis /> <Tooltip /> <Legend />
            <Line type="monotone" dataKey="val" name="Appointments" stroke="#63B4B8" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      )
    });
  };

  const openListModal = (listType) => {
    const isMeds = listType === 'Medicines';
    const list = isMeds ? staticData.topMedicines : staticData.topLabTests;
    setModalContent({
      title: `Most Frequent ${listType}`,
      body: (
        <ul className="space-y-2 max-h-64 overflow-y-auto">
          {list.map((item, index) => (
            <li key={index} className="p-2 bg-gray-50 rounded-md text-[var(--text-medium)]">{item}</li>
          ))}
        </ul>
      )
    });
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[var(--background-main)] font-sans">
        {modalContent && <Modal content={modalContent} onClose={() => setModalContent(null)} />}

        <header className="flex items-center p-4 bg-[var(--primary-color)] text-white sticky top-0 z-20">
          <button onClick={() => navigate(-1)} className="mr-4"><IoArrowBack className="h-6 w-6" /></button>
          <h2 className="text-lg font-semibold flex-1">Analytics & Insights</h2>
          <button onClick={handleExport} className="ml-4"><IoDownloadOutline className="h-6 w-6" /></button>
        </header>

        <div className="p-3 flex justify-around bg-[var(--background-card)] border-b border-[var(--border-color)] sticky top-[60px] z-20">
          {['Today', 'This Week', 'This Month'].map((range) => (
            <button key={range} onClick={() => setDateRange(range)} className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${dateRange === range ? 'bg-[var(--primary-color)] text-white' : 'bg-transparent text-[var(--text-medium)]'}`}>
              {range}
            </button>
          ))}
        </div>
        
        <main className="flex-grow p-4 space-y-6 pb-24">
          
          {/* Key Metrics Section */}
          <section>
            <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Key Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => openMetricModal('appointments')} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md text-left">
                <IoCalendar size={24} className="text-[var(--primary-color)] mb-2" />
                <p className="text-3xl font-bold text-[var(--text-dark)]">{currentData.metrics.appointments}</p>
                <p className="text-sm text-[var(--text-light)]">Total Appointments</p>
              </button>
              <button onClick={() => openMetricModal('completed')} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md text-left">
                <IoCheckmarkDone size={24} className="text-green-500 mb-2" />
                <p className="text-3xl font-bold text-[var(--text-dark)]">{currentData.metrics.completed}</p>
                <p className="text-sm text-[var(--text-light)]">Consultations Done</p>
              </button>
              <button onClick={() => openMetricModal('newPatients')} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md text-left">
                <IoPeople size={24} className="text-blue-500 mb-2" />
                <p className="text-3xl font-bold text-[var(--text-dark)]">{currentData.metrics.newPatients}</p>
                <p className="text-sm text-[var(--text-light)]">New Patients</p>
              </button>
              <button onClick={() => openMetricModal('pending')} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md text-left">
                <IoStatsChart size={24} className="text-orange-500 mb-2" />
                <p className="text-3xl font-bold text-[var(--text-dark)]">{Math.round((currentData.metrics.completed / currentData.metrics.appointments) * 100)}%</p>
                <p className="text-sm text-[var(--text-light)]">Completion Rate</p>
              </button>
            </div>
          </section>

          {/* Chart Section */}
          <div className="p-4">
            <h3 className="text-[var(--text-dark)] font-medium mb-4">Detailed Charts</h3>
            {/* Appointments Over Time */}
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg mb-6">
              <h4 className="text-[var(--text-dark)] mb-2">Appointments Over Time</h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={currentData.appointmentTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="val" stroke="#63B4B8" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Consultations Breakdown */}
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg mb-6">
              <h4 className="text-[var(--text-dark)] mb-2">Consultations Breakdown</h4>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Completed', value: currentData.metrics.completed },
                      { name: 'Pending/Cancelled', value: currentData.metrics.pending },
                    ]}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    label
                  >
                    <Cell fill="#48BB78" />
                    <Cell fill="#F56565" />
                  </Pie>
                  <Tooltip /> <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Patient Growth */}
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg">
              <h4 className="text-[var(--text-dark)] mb-2">Patient Growth</h4>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={[{ month: 'Today', newPatients: currentData.metrics.newPatients }]}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="newPatients" fill="#63B4B8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Efficiency Metrics */}
          <div className="p-4">
            <h3 className="text-[var(--text-dark)] font-medium mb-4">Efficiency Metrics</h3>
            <div className="space-y-4">
              <div className="flex items-center bg-[var(--background-card)] p-3 rounded-2xl shadow-lg">
                <IoTimeOutline className="h-8 w-8 mr-3 text-[var(--primary-color)]" />
                <div>
                  <p className="text-sm text-[var(--text-dark)]">Avg Consultation Duration</p>
                  <p className="text-xl font-bold text-[var(--primary-color)]">12 mins</p>
                </div>
              </div>
              <div className="flex items-center bg-[var(--background-card)] p-3 rounded-2xl shadow-lg">
                <IoPeopleOutline className="h-8 w-8 mr-3 text-[var(--primary-color)]" />
                <div>
                  <p className="text-sm text-[var(--text-dark)]">Avg Patients Per Day</p>
                  <p className="text-xl font-bold text-[var(--primary-color)]">8</p>
                </div>
              </div>
              <div className="flex items-center bg-[var(--background-card)] p-3 rounded-2xl shadow-lg">
                <IoPulseOutline className="h-8 w-8 mr-3 text-[var(--primary-color)]" />
                <div>
                  <p className="text-sm text-[var(--text-dark)]">Patient Wait Time</p>
                  <p className="text-xl font-bold text-[var(--primary-color)]">15 mins</p>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Demographics */}
          <div className="p-4">
            <h3 className="text-[var(--text-dark)] font-medium mb-4">Patient Demographics</h3>
            {/* Age Groups */}
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg mb-6">
              <h4 className="text-[var(--text-dark)] mb-2">Age Groups</h4>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={currentData.demographics.age} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                    {currentData.demographics.age.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />  
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Gender */}
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg mb-6">
              <h4 className="text-[var(--text-dark)] mb-2">Gender Breakdown</h4>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={genderBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                    {genderBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />  
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Location */}
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg">
              <h4 className="text-[var(--text-dark)] mb-2">Location Distribution</h4>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={locationData}>
                  <XAxis dataKey="village" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="patients" fill="#63B4B8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Reports & Prescriptions */}
          <div className="p-4">
            <h3 className="text-[var(--text-dark)] font-medium mb-4">Reports & Prescriptions</h3>
            <div className="space-y-6">
              <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg">
                <h4 className="text-[var(--text-dark)] mb-2">Most Prescribed Medicines</h4>
                <ul className="list-disc pl-5">
                  {staticData.topMedicines.map((med, index) => (
                    <li key={index} className="text-[var(--text-medium)]">{med}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg">
                <h4 className="text-[var(--text-dark)] mb-2">Most Ordered Lab Tests</h4>
                <ul className="list-disc pl-5">
                  {staticData.topLabTests.map((test, index) => (
                    <li key={index} className="text-[var(--text-medium)]">{test}</li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center bg-[var(--background-card)] p-3 rounded-2xl shadow-lg">
                <IoMedkitOutline className="h-8 w-8 mr-3 text-[var(--primary-color)]" />
                <div>
                  <p className="text-sm text-[var(--text-dark)]">Reports Viewed</p>
                  <p className="text-xl font-bold text-[var(--primary-color)]">250</p>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Insights */}
          <div className="p-4 pb-20">
            <h3 className="text-[var(--text-dark)] font-medium mb-4">Emergency Insights</h3>
            <div className="space-y-4">
              <div className="flex items-center bg-[var(--background-card)] p-3 rounded-2xl shadow-lg">
                <IoAlertCircleOutline className="h-8 w-8 mr-3 text-red-500" />
                <div>
                  <p className="text-sm text-[var(--text-dark)]">Emergency Triggers Raised</p>
                  <p className="text-xl font-bold text-red-500">5</p>
                </div>
              </div>
              <div className="flex items-center bg-[var(--background-card)] p-3 rounded-2xl shadow-lg">
                <IoTimeOutline className="h-8 w-8 mr-3 text-red-500" />
                <div>
                  <p className="text-sm text-[var(--text-dark)]">Avg Response Time</p>
                  <p className="text-xl font-bold text-red-500">3 mins</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        <BottomNavDoc />
      </div>
    </ErrorBoundary>
  );
};

export default Analytics;