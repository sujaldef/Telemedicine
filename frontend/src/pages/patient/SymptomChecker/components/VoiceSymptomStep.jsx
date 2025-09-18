// src/pages/patient/SymptomChecker/components/VoiceSymptomStep.jsx
const VoiceSymptomStep = () => {
  return (
    <div className="bg-white rounded-lg shadow p-4 mb-4">
      <h2 className="text-lg font-semibold text-teal-500 mb-2">Step 1: Voice Input</h2>
      <p className="text-sm text-gray-600 mb-2">Speak your symptoms.</p>
      <button className="bg-green-500 text-white py-2 px-4 rounded-lg">Start Voice</button>
    </div>
  );
};

export default VoiceSymptomStep;