import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/patient/Dashboard";
import History from "./pages/patient/History";
import PatientProfile from "./pages/patient/Profile";
import Family from "./pages/patient/Family";
import Appointment from "./pages/patient/Appointment";
import Pharmacy from "./pages/patient/Pharmacy";
import Lab from "./pages/patient/Lab";
import RequestLab from "./pages/patient/RequestLab";
import SymptomChecker from "./pages/patient/SymptomChecker";
import PatientNotifications from "./pages/patient/Notifications/NotificationPage";
import Emergency from "./pages/patient/Emergency";
import VoiceSymptoms from "./pages/patient/Voicemodel";
import Resultofmodel from "./pages/patient/Resultofmodel";
// --- Doctor Pages ---
import DoctorDashboard from "./pages/doctor/Dashboard";
import DoctorAnalytics from "./pages/doctor/Analytics";
import DoctorHistory from "./pages/doctor/History";
import DoctorProfile from "./pages/doctor/Profile";
import DoctorSuggestions from "./pages/doctor/Suggestions";
import NewPatient from "./pages/doctor/NewPatient";
import DoctorNotifications from "./pages/doctor/Notification";

// --- Admin Pages ---
import AdminDashboard from "./pages/admin/Dashboard";
import AdminAnalytics from "./pages/admin/Analytics";
import AdminDoctors from "./pages/admin/DoctorRequests";
import AdminPharmacists from "./pages/admin/PharmacistRequests";
import AdminHistory from "./pages/admin/History";
import AdminSuggestions from "./pages/admin/Suggestions";
import AdminProfile from "./pages/admin/profile";
import AdminNotifications from "./pages/admin/Notifications";

// --- Pharmacist Pages ---
import PharmacistDashboard from "./pages/pharmacist/Dashboard";
import PharmacistProfile from "./pages/pharmacist/Profile";
import PharmacistNotifications from "./pages/pharmacist/Notifications";
import PharmacistSuggestions from "./pages/pharmacist/Suggestions";
import ManageMeds from "./pages/pharmacist/Managemeds";
import ReqOfMeds from "./pages/pharmacist/Request";

function App() {
  return (
    
    <Router>
      <Routes>
        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Patient */}
        <Route path="/patient/dashboard" element={<Dashboard />} />
        <Route path="/patient/notifications" element={<PatientNotifications />} />
        <Route path="/patient/history" element={<History />} />
        <Route path="/patient/family" element={<Family />} />
        <Route path="/patient/profile" element={<PatientProfile />} />
        <Route path="/patient/voice-symptoms" element={<VoiceSymptoms />} />
        <Route path="/patient/result" element={<Resultofmodel />} />
        <Route path="/patient/appointment" element={<Appointment />} />
        <Route path="/patient/pharmacy" element={<Pharmacy />} />
        <Route path="/patient/lab" element={<Lab />} />
        <Route path="/patient/request-lab" element={<RequestLab />} />
        <Route path="/patient/symptom-checker" element={<SymptomChecker />} />
        <Route path="/patient/emergency" element={<Emergency />} />

        {/* Doctor */}
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />
        <Route path="/doctor/notifications" element={<DoctorNotifications />} />
        <Route path="/doctor/analytics" element={<DoctorAnalytics />} />
        <Route path="/doctor/history" element={<DoctorHistory />} />
        <Route path="/doctor/profile" element={<DoctorProfile />} />
        <Route path="/doctor/suggestions" element={<DoctorSuggestions />} />
        <Route path="/doctor/patients" element={<NewPatient />} />

        {/* Admin */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
        <Route path="/admin/doctors" element={<AdminDoctors />} />
        <Route path="/admin/pharmacists" element={<AdminPharmacists />} />
        <Route path="/admin/history" element={<AdminHistory />} />
        <Route path="/admin/suggestions" element={<AdminSuggestions />} />
        <Route path="/admin/profile" element={<AdminProfile />} />
        <Route path="/admin/notifications" element={<AdminNotifications />} />

        {/* Pharmacist */}
        <Route path="/pharmacist/dashboard" element={<PharmacistDashboard />} />
        <Route path="/pharmacist/profile" element={<PharmacistProfile />} />
        <Route path="/pharmacist/notifications" element={<PharmacistNotifications />} />
        <Route path="/pharmacist/suggestions" element={<PharmacistSuggestions />} />
        <Route path="/pharmacist/manage-meds" element={<ManageMeds />} />
        <Route path="/pharmacist/req-of-meds" element={<ReqOfMeds />} />
      </Routes>
    </Router>
  );
}

export default App;