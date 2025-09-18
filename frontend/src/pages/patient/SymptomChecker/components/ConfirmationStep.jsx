// src/pages/patient/SymptomChecker/components/ConfirmationStep.jsx
const ConfirmationStep = () => {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold text-teal-500 mb-2">Step 3: Confirm</h2>
      <p className="text-sm text-gray-600 mb-2">Age: 30, Symptoms: Headache, Fever</p>
      <button className="bg-green-500 text-white py-2 px-4 rounded-lg w-full" onClick={() => alert("Checked!")}>
        Check Now
      </button>
    </div>
  );
};

export default ConfirmationStep;