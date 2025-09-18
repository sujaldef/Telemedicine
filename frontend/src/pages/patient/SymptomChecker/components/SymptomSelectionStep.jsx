// src/pages/patient/SymptomChecker/components/SymptomSelectionStep.jsx
const SymptomSelectionStep = () => {
  // Mock icon-based symptoms
  const symptoms = [
    { icon: "🤕", label: "Headache" },
    { icon: "🤒", label: "Fever" },
    { icon: "🤧", label: "Cough" },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-4 mb-4">
      <h2 className="text-lg font-semibold text-teal-500 mb-2">Step 2: Select Symptoms</h2>
      <div className="grid grid-cols-3 gap-4">
        {symptoms.map((sym, index) => (
          <button key={index} className="bg-teal-100 rounded-lg p-2 text-center">
            <span className="text-3xl">{sym.icon}</span>
            <p className="text-sm text-green-700">{sym.label}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SymptomSelectionStep;