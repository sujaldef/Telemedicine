import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoClose, IoCheckmark } from "react-icons/io5";

const BookingModal = ({ onClose, person }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    for: person || "Me",
    doctorId: "1",
  });
  const [error, setError] = useState("");

  // Mock doctor list with assigned time and method
  const doctors = [
    {
      id: "1",
      name: "Dr. Anil Gupta",
      specialty: "General Physician",
      image: "/src/assets/doctor1.jpg",
      assignedDate: "2025-09-21",
      assignedTime: "10:30 AM",
      assignedMethod: "Offline",
    },
    {
      id: "2",
      name: "Dr. Priya Sharma",
      specialty: "Cardiologist",
      image: "/src/assets/doctor2.jpg",
      assignedDate: "2025-09-22",
      assignedTime: "02:00 PM",
      assignedMethod: "Video",
    },
    {
      id: "3",
      name: "Dr. Sanjay Patel",
      specialty: "Dermatologist",
      image: "/src/assets/doctor3.jpg",
      assignedDate: "2025-09-23",
      assignedTime: "09:15 AM",
      assignedMethod: "Offline",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleConfirmBooking = () => {
    if (!formData.for || !formData.doctorId) {
      setError("Please select a family member and doctor.");
      return;
    }
    const selectedDoctor = doctors.find((doc) => doc.id === formData.doctorId);
    alert(
      `Appointment booked for ${formData.for} with ${selectedDoctor.name} on ${selectedDoctor.assignedDate} at ${selectedDoctor.assignedTime} (${selectedDoctor.assignedMethod})`
    );
    onClose();
    navigate("/patient/dashboard");
  };

  const selectedDoctor = doctors.find((doc) => doc.id === formData.doctorId);

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
      <div className="absolute inset-0 backdrop-blur-md bg-black/60"></div>
      <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-lg z-10">
        {/* Modal Header */}
        <div
          className="p-4 flex items-center justify-between rounded-t-2xl"
          style={{ backgroundColor: "var(--primary-color)" }}
        >
          <h2 className="text-xl font-semibold text-white">Book Appointment</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 transition"
          >
            <IoClose className="h-6 w-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4">
          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
              {error}
            </div>
          )}
          <div className="grid grid-cols-1 gap-4">
            <label className="block">
              <span className="text-[var(--text-medium)] mb-1 font-medium">For</span>
              <select
                name="for"
                value={formData.for}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                style={{ borderColor: "var(--border-color)" }}
              >
                {["Me", "Mother", "Father"].map((person) => (
                  <option key={person} value={person}>
                    {person}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-[var(--text-medium)] mb-1 font-medium">Doctor</span>
              <select
                name="doctorId"
                value={formData.doctorId}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                style={{ borderColor: "var(--border-color)" }}
              >
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} ({doctor.specialty})
                  </option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <span className="text-[var(--text-medium)] mb-1 font-medium">Assigned Date</span>
                <p className="w-full px-4 py-2 border rounded-lg bg-[var(--primary-color-light)] text-[var(--text-dark)]">
                  {selectedDoctor?.assignedDate || "Select a doctor"}
                </p>
              </div>
              <div>
                <span className="text-[var(--text-medium)] mb-1 font-medium">Assigned Time</span>
                <p className="w-full px-4 py-2 border rounded-lg bg-[var(--primary-color-light)] text-[var(--text-dark)]">
                  {selectedDoctor?.assignedTime || "Select a doctor"}
                </p>
              </div>
              <div>
                <span className="text-[var(--text-medium)] mb-1 font-medium">Method</span>
                <p className="w-full px-4 py-2 border rounded-lg bg-[var(--primary-color-light)] text-[var(--text-dark)]">
                  {selectedDoctor?.assignedMethod || "Select a doctor"}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--primary-color-light)] p-3 rounded-lg">
            <h4 className="text-sm font-semibold text-[var(--text-dark)] mb-2">Selected Doctor</h4>
            <div className="flex items-center gap-3">
              <img
                src={selectedDoctor?.image}
                alt="Doctor"
                className="w-12 h-12 rounded-full object-cover border border-[var(--border-color)]"
              />
              <div>
                <p className="text-sm font-medium text-[var(--text-dark)]">
                  {selectedDoctor?.name || "Select a doctor"}
                </p>
                <p className="text-sm text-[var(--text-medium)]">
                  {selectedDoctor?.specialty || ""}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-[var(--border-color)] flex gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-lg border text-[var(--text-dark)] hover:bg-[var(--border-color)] transition"
            style={{ borderColor: "var(--border-color)" }}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmBooking}
            disabled={!formData.doctorId || !formData.for}
            className={`flex-1 bg-[var(--primary-color)] text-white py-2 rounded-lg hover:opacity-90 hover:shadow-md transition flex items-center justify-center gap-2 ${
              !formData.doctorId || !formData.for ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <IoCheckmark className="h-5 w-5" />
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;