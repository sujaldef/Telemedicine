// src/pages/patient/SymptomChecker/index.jsx
import ProgressSteps from "./components/ProgressSteps";
import VoiceSymptomStep from "./components/VoiceSymptomStep";
import SymptomSelectionStep from "./components/SymptomSelectionStep";
import ConfirmationStep from "./components/ConfirmationStep";
import BottomNav from "../../../components/layout/BottomNav";

const SymptomChecker = () => {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col p-4 pb-16">
      <h1 className="text-2xl font-bold text-green-700 mb-4">Symptom Checker</h1>
      <ProgressSteps />
      <VoiceSymptomStep />
      <SymptomSelectionStep />
      <ConfirmationStep />
      <BottomNav />
    </div>
  );
};

export default SymptomChecker;