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
    patientGrowth: [ { name: 'Today', val: 2 } ],
  },
  'This Week': {
    metrics: { appointments: 45, completed: 37, pending: 8, newPatients: 12 },
    appointmentTrend: [ { name: 'Mon', val: 8 }, { name: 'Tue', val: 7 }, { name: 'Wed', val: 10 }, { name: 'Thu', val: 6 }, { name: 'Fri', val: 9 }, { name: 'Sat', val: 5 } ],
    patientGrowth: [ { name: 'Mon', val: 2 }, { name: 'Tue', val: 3 }, { name: 'Wed', val: 2 }, { name: 'Thu', val: 1 }, { name: 'Fri', val: 2 }, { name: 'Sat', val: 2 } ],
  },
  'This Month': {
    metrics: { appointments: 180, completed: 153, pending: 27, newPatients: 50 },
    appointmentTrend: [ { name: 'Week 1', val: 40 }, { name: 'Week 2', val: 55 }, { name: 'Week 3', val: 42 }, { name: 'Week 4', val: 43 } ],
    patientGrowth: [ { name: 'Week 1', val: 12 }, { name: 'Week 2', val: 15 }, { name: 'Week 3', val: 10 }, { name: 'Week 4', val: 13 } ],
  }
};

const staticData = {
  topMedicines: ['Paracetamol', 'Ibuprofen', 'Amoxicillin'],
  topLabTests: ['Complete Blood Count (CBC)', 'X-Ray (Chest)', 'Urinalysis'],
};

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

  const openChartModal = (chartType, dataKey) => {
    setModalContent({
      title: `${chartType} (${dateRange})`,
      body: (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={currentData[dataKey]}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" /> <YAxis /> <Tooltip /> <Legend />
            <Line type="monotone" dataKey="val" name={chartType} stroke="#63B4B8" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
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
              <button onClick={() => openChartModal('Appointments Over Time', 'appointmentTrend')} className="mt-2 text-sm text-[var(--primary-color)]">View Details</button>
            </div>

            {/* Patient Growth */}
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg mb-6">
              <h4 className="text-[var(--text-dark)] mb-2">Patient Growth</h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={currentData.patientGrowth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="val" stroke="#48BB78" />
                </LineChart>
              </ResponsiveContainer>
              <button onClick={() => openChartModal('Patient Growth', 'patientGrowth')} className="mt-2 text-sm text-[var(--primary-color)]">View Details</button>
            </div>

            {/* Consultations Breakdown */}
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-lg">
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
              <button onClick={() => openMetricModal('appointments')} className="mt-2 text-sm text-[var(--primary-color)]">View Details</button>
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
            </div>
          </div>
        </main>

        <BottomNavDoc />
      </div>
    </ErrorBoundary>
  );
};

export default Analytics;