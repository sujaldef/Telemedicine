// src/pages/patient/Appointment/components/SymptomInputCard.jsx
const SymptomInputCard = ({ symptom }) => {
  return (
    <div className="bg-[var(--background-card)] rounded-xl shadow-md p-4 border border-[var(--border-color)]">
      <h3 className="text-md font-medium text-[var(--text-dark)] mb-2">{symptom}</h3>
      <textarea
        className="w-full border border-[var(--primary-color-light)] rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition-all duration-200"
        placeholder="Describe details..."
        rows="3"
      />
    </div>
  );
};

export default SymptomInputCard;