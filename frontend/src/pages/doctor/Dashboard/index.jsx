import React, { useState } from "react";
import {
  IoCalendarOutline,
  IoCheckmarkCircleOutline,
  IoTimeOutline,
  IoPeopleOutline,
  IoDocumentTextOutline,
  IoNotifications,
  IoClose, // Added for the modal close button
} from "react-icons/io5";
import { useNavigate } from "react-router-dom"; // For navigation
import { Link } from "react-router-dom";
import BottomNavDoc from "../Bottomnavdoc"; 
import doctorDp from "../../../assets/doctordp.jpg"; // Import doctor image
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./components/CustomCalendar.css"; // We'll add custom styles here

// --- MOCK DATA for appointments ---
// In a real app, this would come from an API
const mockAppointments = [
  { date: "2025-09-17", patientName: "Aarav Sharma", time: "09:30 AM", status: "Completed" },
  { date: "2025-09-19", patientName: "Priya Patel", time: "10:00 AM", status: "Upcoming" },
  { date: "2025-09-19", patientName: "Rohan Verma", time: "11:30 AM", status: "Upcoming" },
  { date: "2025-09-22", patientName: "Saanvi Gupta", time: "02:00 PM", status: "Upcoming" },
  { date: "2025-09-22", patientName: "Arjun Reddy", time: "03:00 PM", status: "Upcoming" },
  { date: "2025-09-25", patientName: "Diya Mehta", time: "10:30 AM", status: "Upcoming" },
];

const DoctorDashboard = () => {
  const [date, setDate] = useState(new Date());
  const navigate = useNavigate();

  // --- MODAL STATE ---
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  // --- Analytics Data ---
  const appointmentsToday = 8;
  const consultationsCompleted = 5;
  const patientsPending = appointmentsToday - consultationsCompleted;
  const totalPatientsTreated = 150;
  const progressPercentage = (consultationsCompleted / appointmentsToday) * 100;
  
  // Helper to get appointments for the selected date in the modal
  const appointmentsForSelectedDay = selectedDate
    ? mockAppointments.filter(
        (app) => new Date(app.date).toDateString() === selectedDate.toDateString()
      )
    : [];
    
  // Function to render markers on calendar days with appointments
  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const hasAppointment = mockAppointments.some(
        (app) => new Date(app.date).toDateString() === date.toDateString()
      );
      if (hasAppointment) {
        return <div className="h-1.5 w-1.5 bg-red-500 rounded-full mx-auto mt-1"></div>;
      }
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-[var(--background-main)] font-sans">
<header className="sticky top-0 z-10 flex justify-between items-center p-4 bg-[var(--primary-color)] text-white">
  {/* Left: Doctor info */}
  <div className="flex items-center">
    <img
      src={doctorDp}
      alt="Doctor"
      className="w-10 h-10 rounded-full mr-3"
    />
    <div>
      <p className="text-sm text-white/80">Welcome back,</p>
      <h2 className="font-bold text-lg">Dr. John Doe</h2>
    </div>
  </div>

  {/* Right: Action icons */}
  <div className="flex space-x-3">
    {/* Clock icon (static for now) */}
   
      <Link
      to="/doctor/notifications"
      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
    >
      <IoNotifications className="h-6 w-6" />
      </Link>
   

    {/* Profile icon (navigates to /doctor/profile) */}
    <Link
      to="/doctor/profile"
      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
    >
      <IoPeopleOutline className="h-6 w-6" />
    </Link>
  </div>
</header>

      <main className="p-4 flex flex-col gap-6 pb-24">
        {/* Section 1: Analytics Overview */}
        <section>
          <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Today's Overview</h3>
          <div className="flex flex-col gap-4">
            <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md w-full">
              <p className="font-bold text-[var(--text-dark)] mb-2">Daily Progress</p>
              <div className="w-full bg-[var(--primary-color-light)] rounded-full h-2.5 mb-3">
                <div className="bg-[var(--success-color)] h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
              </div>
              <div className="flex justify-between items-center text-xs sm:text-sm">
                 <div className="flex items-center text-[var(--success-color)]"><IoCheckmarkCircleOutline className="mr-1 h-5 w-5" /><span className="font-semibold">{consultationsCompleted} Done</span></div>
                 <div className="flex items-center text-[var(--danger-color)]"><IoTimeOutline className="mr-1 h-5 w-5" /><span className="font-semibold">{patientsPending} Pending</span></div>
                 <div className="flex items-center text-[var(--text-medium)]"><IoCalendarOutline className="mr-1 h-5 w-5" /><span>Total: {appointmentsToday}</span></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[var(--primary-color)] p-4 rounded-2xl shadow-md flex items-center space-x-3 text-white"><IoPeopleOutline className="h-8 w-8 opacity-90" /><div><p className="text-xl font-bold">{totalPatientsTreated}</p><p className="text-xs opacity-90">Total Patients</p></div></div>
              <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex items-center space-x-3"><IoDocumentTextOutline className="h-8 w-8 text-[var(--primary-color)]" /><div><p className="text-xl font-bold text-[var(--text-dark)]">24</p><p className="text-xs text-[var(--text-light)]">Reports Viewed</p></div></div>
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <button onClick={() => navigate('/doctor/analytics')} className="px-4 py-2 rounded-xl bg-transparent text-[var(--primary-color)] text-sm font-semibold hover:bg-gray-100 transition">View More →</button>
          </div>
        </section>

        {/* Section 2: Quick Actions */}
        <section>
          <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => navigate('/doctor/history')} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex flex-col items-center justify-center hover:bg-gray-50 transition-colors"><IoDocumentTextOutline className="h-8 w-8 text-[var(--primary-color)] mb-2" /><p className="text-[var(--text-dark)] font-semibold">History</p></button>
            <button onClick={() => navigate('/doctor/patients')} className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md flex flex-col items-center justify-center hover:bg-gray-50 transition-colors"><IoPeopleOutline className="h-8 w-8 text-[var(--primary-color)] mb-2" /><p className="text-[var(--text-dark)] font-semibold">Patients</p></button>
          </div>
        </section>

        {/* Section 3: Calendar */}
        <section>
          <h3 className="text-[var(--text-dark)] font-semibold text-lg mb-3">Your Schedule</h3>
          <div className="bg-[var(--background-card)] p-4 rounded-2xl shadow-md">
            <Calendar value={date} tileContent={tileContent} className="react-calendar-small" />
            <button onClick={() => setIsModalOpen(true)} className="mt-4 w-full bg-[var(--primary-color)] text-white py-3 rounded-lg flex items-center justify-center hover:opacity-90 transition-opacity font-semibold">
              View Full Calendar
            </button>
          </div>
        </section>
      </main>

      <BottomNavDoc />

      {/* --- CALENDAR MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-[var(--background-card)] rounded-2xl shadow-xl p-4 m-4 w-full max-w-md flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <h4 className="font-bold text-lg text-[var(--text-dark)]">Full Schedule</h4>
              <button onClick={() => setIsModalOpen(false)} className="text-[var(--text-light)]"><IoClose size={24} /></button>
            </div>
            
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate || new Date()}
              tileContent={tileContent}
              className="react-calendar"
            />
            
            <div className="border-t border-[var(--border-color)] pt-4 min-h-[100px]">
              <h5 className="font-semibold text-[var(--text-dark)] mb-2">
                Appointments for: <span className="text-[var(--primary-color)]">{selectedDate ? selectedDate.toLocaleDateString() : '...'}</span>
              </h5>
              {appointmentsForSelectedDay.length > 0 ? (
                <ul className="space-y-2">
                  {appointmentsForSelectedDay.map((app, index) => (
                    <li key={index} className="flex justify-between items-center bg-gray-50 p-2 rounded-md">
                      <div>
                        <p className="font-semibold text-sm text-[var(--text-dark)]">{app.patientName}</p>
                        <p className="text-xs text-[var(--text-light)]">{app.time}</p>
                      </div>
                      <span className={`text-xs font-bold ${app.status === 'Completed' ? 'text-green-500' : 'text-blue-500'}`}>{app.status}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-center text-[var(--text-light)] pt-4">
                  {selectedDate ? "No appointments scheduled for this day." : "Select a day to see appointments."}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;