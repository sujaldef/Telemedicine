// src/pages/patient/Appointment/components/ConfirmationCard.jsx
const ConfirmationCard = () => {
  return (
    <div className="bg-[var(--background-card)] rounded-xl shadow-lg p-5 border border-[var(--border-color)]">
      <h3 className="text-lg font-semibold text-[var(--primary-color)] mb-3">Confirm Observations</h3>
      <div className="space-y-2 text-sm text-[var(--text-medium)]">
        <p>Age: 30</p>
        <p>Other details...</p>
      </div>
      <button
        className="bg-[var(--success-color)] text-[var(--primary-text-color)] py-2 px-4 rounded-lg mt-4 w-full hover:bg-opacity-90 transition-all duration-200"
        onClick={() => alert("Symptoms submitted!")}
      >
        OK
      </button>
    </div>
  );
};

export default ConfirmationCard;