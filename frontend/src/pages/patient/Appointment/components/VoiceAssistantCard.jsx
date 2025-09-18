// src/pages/patient/Appointment/components/VoiceAssistantCard.jsx
const VoiceAssistantCard = () => {
  return (
    <div className="bg-[var(--primary-color)] text-[var(--primary-text-color)] rounded-xl p-5 shadow-lg">
      <h2 className="text-lg font-semibold mb-2">Voice Assistant</h2>
      <p className="text-sm mb-3">Speak your symptoms or enter manually below.</p>
      <button className="bg-[var(--success-color)] text-[var(--primary-text-color)] py-2 px-4 rounded-lg hover:bg-opacity-90 transition-all duration-200">
        Start Voice Input
      </button>
    </div>
  );
};

export default VoiceAssistantCard;