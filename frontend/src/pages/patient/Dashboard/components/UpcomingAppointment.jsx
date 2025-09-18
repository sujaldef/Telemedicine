import { useState } from "react";
// Removed unused imports: Link, useNavigate, IoArrowBack, IoLocation
import { IoClose, IoCall } from "react-icons/io5";
import { Video, Calendar } from "lucide-react";
import { format } from "date-fns";

// Dummy data with family members and appointment types
const sampleAppointments = [
  {
    id: 1,
    for: "Me",
    doctor: "Dr. John Doe",
    specialty: "Cardiologist",
    date: new Date(2025, 8, 17, 10, 30), // Sept 17, 2025
    notes: "Routine checkup. Bring previous reports.",
    type: "offline",
    status: "Confirmed",
    patientInfo: { age: 30, contact: "+91-98765-43210", bloodType: "O+" },
  },
  {
    id: 2,
    for: "Mother",
    doctor: "Dr. Sarah Smith",
    specialty: "Dermatologist",
    date: new Date(2025, 8, 18, 14, 0), // Sept 18, 2025
    notes: "Consult for skin rash.",
    type: "video",
    status: "Confirmed",
    patientInfo: { age: 55, contact: "+91-98765-43211", bloodType: "A+" },
  },
  {
    id: 3,
    for: "Father",
    doctor: "Dr. Michael Lee",
    specialty: "Pediatrician", // Corrected for context, assuming father might take a child
    date: new Date(2025, 8, 20, 9, 0), // Sept 20, 2025
    notes: "Vaccination appointment.",
    type: "offline",
    status: "Confirmed",
    patientInfo: { age: 60, contact: "+91-98765-43212", bloodType: "B+" },
  },
];

const UpcomingAppointment = () => {
  const [search, setSearch] = useState("");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  // --- FIX 1: Added missing state for the reschedule modal ---
  const [showReschedule, setShowReschedule] = useState(false);
  const [newDateTime, setNewDateTime] = useState("");

  const filteredAppointments = sampleAppointments.filter(
    (a) =>
      a.for.toLowerCase().includes(search.toLowerCase()) ||
      a.doctor.toLowerCase().includes(search.toLowerCase()) ||
      a.specialty.toLowerCase().includes(search.toLowerCase()) ||
      format(a.date, "PPpp").toLowerCase().includes(search.toLowerCase())
  );

  const closeModal = () => {
    setSelectedAppointment(null);
    setShowReschedule(false); // Also hide reschedule modal if open
  };

  const handleJoinCall = (appt) => {
    if (appt.type === "video") {
      alert(`Joining video call with ${appt.doctor}...`);
    } else {
      alert(`Opening directions to clinic for ${appt.doctor}...`);
      window.open("https://maps.google.com/", "_blank");
    }
  };

  const handleCancelAppointment = (appt) => {
    alert(
      `Appointment with ${appt.doctor} for ${appt.for} has been cancelled.`
    );
    closeModal();
  };

  // --- FIX 2: Moved this function inside the component ---
  const handleRescheduleSubmit = () => {
    if (!newDateTime) {
      alert("Please select a new date & time");
      return;
    }

    // Placeholder for API call
    console.log(
      `Rescheduling appointment ${selectedAppointment.id} to ${newDateTime}`
    );
    alert("Appointment rescheduled successfully!");
    closeModal();
    // In a real app, you would refetch the appointments list here
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)]">
      {/* Header Section */}
      <header
        className="p-3 flex items-center justify-center"
        style={{ backgroundColor: "var(--primary-color)" }}
      >
        <h1 className="text-xl font-semibold text-white">
          Upcoming Appointments
        </h1>
      </header>

      <main className="flex-grow p-4">
        {/* Search Bar */}
        <div className="mb-6 flex items-center bg-white shadow rounded-xl p-3 border border-[var(--border-color)]">
          <IoCall className="text-[var(--text-light)] mr-2 text-xl" />
          <input
            type="text"
            placeholder="Search by person, doctor, specialty, or date"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none text-[var(--text-dark)] placeholder-[var(--text-light)] bg-white px-4 py-2 rounded-lg"
          />
        </div>

        {/* Appointment List */}
        <div className="space-y-4">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((appt) => (
              <div
                key={appt.id}
                className="bg-white rounded-xl shadow-md p-4 border border-[var(--border-color)] flex justify-between items-center"
              >
                <div className="flex flex-col">
                  <h3 className="text-base font-semibold text-[var(--text-dark)]">
                    {appt.doctor} ({appt.for})
                  </h3>
                  <p className="text-sm text-[var(--text-medium)]">
                    {appt.specialty}
                  </p>
                  <p className="text-sm text-[var(--primary-color)] mt-1">
                    {format(appt.date, "PPpp")}{" "}
                    {appt.type === "video" ? (
                      <Video className="inline ml-1 h-4 w-4 text-[var(--primary-color)]" />
                    ) : (
                      <Calendar className="inline ml-1 h-4 w-4 text-[var(--primary-color)]" />
                    )}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedAppointment(appt)}
                  className="bg-[var(--primary-color)] text-[var(--primary-text-color)] text-sm px-4 py-2 rounded-lg shadow hover:opacity-90 hover:shadow-md transition"
                >
                  View Details
                </button>
              </div>
            ))
          ) : (
            <p className="text-[var(--text-light)] text-center mt-10">
              No appointments found
            </p>
          )}
        </div>
      </main>

      {/* Popup Info Modal */}
      {selectedAppointment && !showReschedule && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div
            className="absolute inset-0 backdrop-blur-md bg-black/60"
            onClick={closeModal}
          ></div>
          <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-lg z-10">
            {/* Modal Header */}
            <div
              className="p-4 flex items-center justify-between rounded-t-2xl"
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              <h2 className="text-xl font-semibold text-white">
                Appointment Details
              </h2>
              <button
                onClick={closeModal}
                className="text-white hover:text-gray-200 transition"
              >
                <IoClose className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-dark)]">
                  {selectedAppointment.doctor} ({selectedAppointment.for})
                </h3>
                <p className="text-sm text-[var(--text-medium)]">
                  Specialty: {selectedAppointment.specialty}
                </p>
                <p className="text-sm text-[var(--text-medium)]">
                  Date: {format(selectedAppointment.date, "PPpp")}
                </p>
                <p className="text-sm text-[var(--text-medium)]">
                  Type:{" "}
                  {selectedAppointment.type === "video"
                    ? "Video Call"
                    : "Offline (In-person)"}
                </p>
                <p className="text-sm text-[var(--text-medium)]">
                  Status:{" "}
                  <span className="text-green-600 font-semibold">
                    {selectedAppointment.status}
                  </span>
                </p>
              </div>
              <div className="bg-gray-100 p-4 rounded-lg">
                <h4 className="text-sm font-semibold text-[var(--text-dark)] mb-2">
                  Patient Info
                </h4>
                <p className="text-sm text-[var(--text-medium)]">
                  Name: {selectedAppointment.for}
                </p>
                <p className="text-sm text-[var(--text-medium)]">
                  Age: {selectedAppointment.patientInfo.age}
                </p>
                <p className="text-sm text-[var(--text-medium)]">
                  Contact: {selectedAppointment.patientInfo.contact}
                </p>
                <p className="text-sm text-[var(--text-medium)]">
                  Blood Type: {selectedAppointment.patientInfo.bloodType}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[var(--text-dark)] mb-2">
                  Notes
                </h4>
                <p className="text-sm text-[var(--text-medium)]">
                  {selectedAppointment.notes}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-[var(--border-color)] grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => setShowReschedule(true)}
                className="w-full px-6 py-3 rounded-lg border text-[var(--text-dark)] hover:bg-gray-100 transition"
              >
                Reschedule
              </button>
              <button
                onClick={() => handleCancelAppointment(selectedAppointment)}
                className="w-full px-6 py-3 rounded-lg border text-red-600 border-red-300 hover:bg-red-50 transition"
              >
                Cancel Appointment
              </button>
              <button
                onClick={() => handleJoinCall(selectedAppointment)}
                className="sm:col-span-2 w-full px-6 py-3 rounded-lg bg-[var(--primary-color)] text-white hover:opacity-90 transition"
              >
                {selectedAppointment.type === "video"
                  ? "Join Video Call"
                  : "Get Directions"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {showReschedule && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div
            className="absolute inset-0 backdrop-blur-md bg-black/60"
            onClick={() => setShowReschedule(false)}
          ></div>
          <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-md z-10 p-6">
            <h2 className="text-xl font-semibold text-[var(--text-dark)] mb-4">
              Reschedule Appointment
            </h2>
            <label className="block mb-2 text-sm font-medium text-[var(--text-dark)]">
              Select new date & time
            </label>
            <input
              type="datetime-local"
              className="w-full border rounded-lg p-2 mb-4 focus:ring-2 focus:ring-[var(--primary-color)] outline-none"
              value={newDateTime}
              onChange={(e) => setNewDateTime(e.target.value)}
            />
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleRescheduleSubmit}
                className="flex-1 bg-[var(--primary-color)] text-white py-2 rounded-lg hover:opacity-90 transition"
              >
                Submit
              </button>
              <button
                onClick={() => setShowReschedule(false)}
                className="flex-1 border rounded-lg py-2 text-[var(--text-dark)] hover:bg-gray-100 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpcomingAppointment;