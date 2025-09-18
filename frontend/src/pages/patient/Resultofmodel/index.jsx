import { useLocation, useNavigate } from "react-router-dom";
import { IoArrowBack, IoCheckmark } from "react-icons/io5";
import BottomNav from "../../../components/layout/BottomNav";
import BookingModal from "./components/BookingModal";
import { useState } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const Resultofmodel = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedSymptoms = [], for: person = "You" } = location.state || {};

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock model prediction with Indian context
  const predictDisease = (symptoms) => {
    if (symptoms.length === 0) {
      return {
        disease: "No symptoms selected",
        risk: "Low",
        explanation: "Please provide symptoms for analysis. Try recording or entering symptoms again.",
      };
    }

    if (symptoms.includes("fever") && symptoms.includes("cough") && symptoms.includes("sore throat")) {
      return {
        disease: "Common Cold",
        risk: "Low",
        explanation: "The common cold is a viral infection causing fever, cough, and sore throat. It usually resolves within 7-10 days with rest and hydration.",
      };
    } else if (symptoms.includes("chest pain") && symptoms.includes("shortness of breath")) {
      return {
        disease: "Possible Heart Issue",
        risk: "High",
        explanation: "Chest pain and shortness of breath may indicate a serious condition like a heart attack. Seek immediate medical attention at a hospital.",
      };
    } else if (symptoms.includes("stomach pain") && symptoms.includes("loose motions")) {
      return {
        disease: "Gastroenteritis",
        risk: "Medium",
        explanation: "Stomach pain and loose motions suggest a stomach infection, possibly viral or bacterial. Stay hydrated and consult a doctor for evaluation.",
      };
    } else {
      return {
        disease: "General Illness",
        risk: "Medium",
        explanation: "Your symptoms may indicate a mild infection, allergy, or other condition. Consult a doctor for a proper diagnosis.",
      };
    }
  };

  const { disease, risk, explanation } = predictDisease(selectedSymptoms);

  // Map risk to % for the progress circle
  const riskMap = { Low: 30, Medium: 60, High: 90 };
  const riskPercent = riskMap[risk] || 0;

  const suggestions = {
    Low: ["Rest well and get adequate sleep", "Drink plenty of fluids", "Monitor symptoms for a few days"],
    Medium: ["Consult a doctor if symptoms persist", "Take over-the-counter medication as needed", "Maintain hydration and a balanced diet"],
    High: ["Seek immediate medical attention at a hospital", "Avoid strenuous activity", "Call 108 for emergency services if needed"],
  };

  const handleBookAppointment = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleBackToDashboard = () => navigate("/patient/dashboard");

  return (
    <div className="min-h-screen mb-30 flex flex-col bg-[var(--background-main)]">
      {/* Header Section */}
      <header
        className="p-4 flex items-center justify-between"
        style={{ backgroundColor: "var(--primary-color)" }}
      >
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="text-white text-2xl">
            <IoArrowBack />
          </button>
          <h1 className="text-xl font-semibold text-white">Symptom Analysis Result</h1>
        </div>
      </header>

      <main className="flex-grow p-4 flex flex-col items-center gap-6">
        {/* Disclaimer */}
        <div className="bg-red-100 text-red-700 p-4 rounded-2xl border border-red-200 w-full max-w-lg">
          <h2 className="text-lg font-semibold mb-2">Disclaimer</h2>
          <p className="text-sm">
            This symptom checker provides a predictive outcome based on your input. It is not a substitute for professional medical advice. Please consult a doctor for an accurate diagnosis and treatment.
          </p>
        </div>

        {/* Symptoms Input */}
        <div className="bg-white rounded-2xl shadow-md p-4 border border-[var(--border-color)] w-full max-w-lg">
          <h2 className="text-lg font-semibold text-[var(--primary-color)] mb-3">Input Symptoms for {person}</h2>
          <p className="text-sm text-[var(--text-medium)]">
            {selectedSymptoms.length > 0 ? selectedSymptoms.join(", ") : "No symptoms provided"}
          </p>
        </div>

        {/* Risk Graph */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-[var(--border-color)] w-full max-w-lg">
          <h2 className="text-lg font-semibold text-[var(--primary-color)] mb-4">Risk Level</h2>
          <div className="w-32 h-32 mx-auto">
            <CircularProgressbar
              value={riskPercent}
              text={risk}
              styles={buildStyles({
                pathColor: risk === "High" ? "#dc2626" : risk === "Medium" ? "#d69e2e" : "#10b981",
                textColor: "var(--primary-color)",
                trailColor: "var(--primary-color-light)",
                textSize: "18px",
              })}
            />
          </div>
        </div>

        {/* Predicted Condition */}
        <div className="bg-white rounded-2xl shadow-md p-5 border border-[var(--border-color)] w-full max-w-lg">
          <h2 className="text-lg font-semibold text-[var(--primary-color)] mb-2">Predicted Condition</h2>
          <p className="text-md font-medium text-[var(--text-dark)]">{disease}</p>
        </div>

        {/* Explanation */}
        <div className="bg-white rounded-2xl shadow-md p-5 border border-[var(--border-color)] w-full max-w-lg">
          <h2 className="text-lg font-semibold text-[var(--primary-color)] mb-2">Explanation</h2>
          <p className="text-sm text-[var(--text-medium)]">{explanation}</p>
        </div>

        {/* Suggestions */}
        <div className="bg-white rounded-2xl shadow-md p-5 border border-[var(--border-color)] w-full max-w-lg">
          <h2 className="text-lg font-semibold text-[var(--primary-color)] mb-2">Suggestions</h2>
          <ul className="list-disc list-inside space-y-1">
            {suggestions[risk]?.map((item, idx) => (
              <li key={idx} className="text-sm text-[var(--text-medium)]">{item}</li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-lg flex gap-3">
          <button
            onClick={handleBookAppointment}
            className="flex-1 bg-[var(--primary-color)] text-white py-3 rounded-lg shadow-md hover:opacity-90 hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
          >
            <IoCheckmark className="h-5 w-5" />
            Book Appointment
          </button>
          <button
            onClick={handleBackToDashboard}
            className="flex-1 bg-[var(--border-color)] text-[var(--text-dark)] py-3 rounded-lg shadow-md hover:bg-opacity-90 transition-all duration-300"
          >
            Back to Dashboard
          </button>
        </div>
      </main>

      {isModalOpen && <BookingModal onClose={handleCloseModal} person={person} />}
      <BottomNav />
    </div>
  );
};

export default Resultofmodel;