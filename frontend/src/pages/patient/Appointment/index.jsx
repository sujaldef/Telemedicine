import { Link, useNavigate } from "react-router-dom";
import { IoArrowBack } from "react-icons/io5";
import BottomNav from "../../../components/layout/BottomNav";
import { useState } from "react";
import Voiceassist from "../../../assets/voiceassist.jpg";
import { 
  FaHeadSideCough, 
  FaThermometer, 
  FaStethoscope, 
  FaBed,
  FaHeart,
  FaWind,
  FaAllergies,
  FaSkullCrossbones
} from "react-icons/fa";

const Appointment = () => {
  const navigate = useNavigate();
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  // Expanded symptom list for ML prediction
  const availableSymptoms = [
    { id: 1, icon: <FaHeadSideCough className="text-2xl" />, name: "Cough" },
    { id: 2, icon: <FaThermometer className="text-2xl" />, name: "Fever" },
    { id: 3, icon: <FaStethoscope className="text-2xl" />, name: "Stomach Pain" },
    { id: 4, icon: <FaBed className="text-2xl" />, name: "Fatigue" },
    { id: 5, icon: <FaHeart className="text-2xl" />, name: "Chest Pain" },
    { id: 6, icon: <FaWind className="text-2xl" />, name: "Breathlessness" },
    { id: 7, icon: <FaAllergies className="text-2xl" />, name: "Allergies" },
    { id: 8, icon: <FaSkullCrossbones className="text-2xl" />, name: "Dizziness" },
  ];

  const handleSymptomToggle = (id) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  const handleVoiceAssist = () => {
    navigate("/patient/voice-symptoms");
  };

  const handleConfirm = () => {
    navigate("/patient/result");
  };

  return (
    <div className="min-h-screen bg-[var(--background-main)] flex flex-col  pb-20">
      <header className="p-4 flex bg-[var(--primary-color)] items-center gap-3 border-b border-[var(--border-color)]">
        <Link to="/patient/dashboard" className="text-white">
          <IoArrowBack className="h-6 w-6" />
        </Link>
        <h1 className="text-xl font-bold text-white">Appoint doctor</h1>
      </header>

      <div className="flex p-4 flex-col gap-6 mt-6">
        {/* Voice Assistant Option */}
        <div className="bg-[var(--primary-color)] text-[var(--primary-text-color)] rounded-2xl p-6 shadow-lg flex flex-col items-center">
          <img
            src={Voiceassist}
            alt="Voice Assistant"
            className="w-28 h-28 rounded-full mb-4 object-cover"
          />
          <h2 className="text-lg font-semibold mb-2">Speak Symptoms</h2>
          <button
            onClick={handleVoiceAssist}
            className="bg-[var(--success-color)] text-[var(--primary-text-color)] py-4 px-8 rounded-lg hover:bg-opacity-90 transition-all duration-200 w-full text-lg"
          >
            Tap to Speak
          </button>
        </div>

        {/* Manual Selection Option */}
        <div className="bg-[var(--background-card)] rounded-2xl shadow-lg p-6 border border-[var(--border-color)]">
          <h2 className="text-lg font-semibold text-[var(--primary-color)] mb-6">Tap Your Symptoms</h2>
          <div className="grid grid-cols-3 gap-4">
            {availableSymptoms.map((symptom) => (
              <button
                key={symptom.id}
                onClick={() => handleSymptomToggle(symptom.id)}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-200 h-28 ${
                  selectedSymptoms.includes(symptom.id)
                    ? "bg-[var(--primary-color-light)] border-[var(--primary-color)]"
                    : "bg-white border-[var(--border-color)]"
                }`}
              >
                {symptom.icon}
                <span className="text-xs mt-2 text-center">{symptom.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Confirmation */}
        <button
          onClick={handleConfirm}
          className="bg-[var(--success-color)] text-[var(--primary-text-color)] py-4 px-8 rounded-lg hover:bg-opacity-90 transition-all duration-200 w-full mt-6 text-lg"
          disabled={selectedSymptoms.length === 0}
        >
          Next
        </button>
      </div>

      <BottomNav />
    </div>
  );
};

export default Appointment;
