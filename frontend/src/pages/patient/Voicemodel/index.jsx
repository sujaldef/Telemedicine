import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoArrowBack, IoClose, IoCheckmark } from "react-icons/io5";
import BottomNav from "../../../components/layout/BottomNav";
import VoiceRecorder from "./components/VoiceRecorder";

const VoiceSymptoms = () => {
  const navigate = useNavigate();
  const [detectedText, setDetectedText] = useState("");
  const [selectedPerson, setSelectedPerson] = useState("Me");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editedText, setEditedText] = useState("");

  const handleTextUpdate = (text) => {
    setDetectedText(text);
    setEditedText(text);
  };

  const handleConfirm = (symptoms) => {
    setIsModalOpen(true);
    setEditedText(detectedText);
  };

  const handleModalConfirm = () => {
    const symptoms = extractSymptoms(editedText);
    navigate("/patient/result", { state: { selectedSymptoms: symptoms, for: selectedPerson } });
    setIsModalOpen(false);
  };

  const extractSymptoms = (text) => {
    const allSymptoms = [
      "headache", "fever", "cough", "sore throat", "runny nose", "fatigue",
      "stomach pain", "loose motions", "vomiting", "chest pain", "shortness of breath",
      "joint pain", "skin rash", "muscle ache", "loss of appetite", "chills",
      "sweating", "dizziness", "itching", "nausea"
    ];
    return allSymptoms.filter((symptom) => text.toLowerCase().includes(symptom));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background-main)]">
      {/* Header Section */}
      <header
        className="p-4 flex items-center justify-between"
        style={{ backgroundColor: "var(--primary-color)" }}
      >
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="text-white text-2xl">
            <IoArrowBack />
          </button>
          <h1 className="text-xl font-semibold text-white">Voice Symptom Input</h1>
        </div>
      </header>

      <main className="flex-grow p-4 flex flex-col items-center gap-6">
        {/* Family Member Selector */}
        <div className="w-full max-w-lg">
          <h2 className="text-lg font-semibold text-[var(--text-dark)] mb-2">Symptoms for</h2>
          <select
            value={selectedPerson}
            onChange={(e) => setSelectedPerson(e.target.value)}
            className="w-full bg-white border border-[var(--border-color)] rounded-lg py-3 px-3 text-[var(--text-dark)]"
          >
            {["Me", "Mother", "Father"].map((person) => (
              <option key={person} value={person}>
                {person}
              </option>
            ))}
          </select>
        </div>

        {/* Voice Recorder */}
        <VoiceRecorder onTextUpdate={handleTextUpdate} onConfirm={handleConfirm} />

        {/* Detected Symptoms */}
        <div className="bg-white rounded-2xl shadow-md p-4 border border-[var(--border-color)] w-full max-w-lg">
          <h2 className="text-lg font-semibold text-[var(--primary-color)] mb-3 flex items-center gap-2">
            Detected Symptoms
          </h2>
          <div className="bg-[var(--primary-color-light)] p-4 rounded-lg min-h-[100px] flex items-center justify-center">
            <p className={`text-sm text-[var(--text-medium)] text-center ${detectedText ? "" : "italic opacity-50"}`}>
              {detectedText || "Start speaking to detect symptoms..."}
            </p>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={() => handleConfirm(extractSymptoms(detectedText))}
          disabled={!detectedText}
          className={`bg-[var(--primary-color)] text-white py-3 px-6 rounded-lg shadow-md hover:opacity-90 hover:shadow-lg transition-all duration-300 w-full max-w-lg flex items-center justify-center gap-2 font-semibold ${
            !detectedText ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
          }`}
        >
          <IoCheckmark className="h-5 w-5" />
          Confirm Symptoms
        </button>
      </main>

      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 animate-in fade-in duration-300">
          <div className="absolute inset-0 backdrop-blur-md bg-black/60"></div>
          <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-lg z-10">
            {/* Modal Header */}
            <div
              className="p-4 flex items-center justify-between rounded-t-2xl"
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              <h2 className="text-xl font-semibold text-white">Confirm Symptoms</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-white hover:text-gray-200 transition"
              >
                <IoClose className="h-6 w-6" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-dark)] mb-2">
                  Symptoms for {selectedPerson}
                </h3>
                <p className="text-sm text-[var(--text-medium)]">Please review and edit if needed:</p>
              </div>
              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                className="w-full h-32 p-3 border rounded-lg bg-white text-[var(--text-dark)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
                style={{ borderColor: "var(--border-color)" }}
                placeholder="Enter or edit symptoms..."
              />
              <div className="bg-[var(--primary-color-light)] p-3 rounded-lg">
                <h4 className="text-sm font-semibold text-[var(--text-dark)] mb-2">Detected Symptoms</h4>
                <p className="text-sm text-[var(--text-medium)]">
                  {extractSymptoms(editedText).join(", ") || "No symptoms detected"}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-[var(--border-color)] flex gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2 rounded-lg border text-[var(--text-dark)] hover:bg-[var(--border-color)] transition"
                style={{ borderColor: "var(--border-color)" }}
              >
                Cancel
              </button>
              <button
                onClick={handleModalConfirm}
                className="flex-1 bg-[var(--primary-color)] text-white py-2 rounded-lg hover:opacity-90 hover:shadow-md transition flex items-center justify-center gap-2"
              >
                <IoCheckmark className="h-5 w-5" />
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
};

export default VoiceSymptoms;