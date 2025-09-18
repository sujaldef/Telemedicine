import { useState, useRef, useEffect } from "react";
import { IoMic, IoStop, IoCheckmark } from "react-icons/io5";

const VoiceRecorder = ({ onTextUpdate, onConfirm }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [transcribedText, setTranscribedText] = useState("");
  const [error, setError] = useState("");
  const recognitionRef = useRef(null);
  const mediaStreamRef = useRef(null);
  const animationRef = useRef(null);

  const startRecording = async () => {
    if (!("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
      setError("Speech recognition is not supported in this browser. Please use a compatible browser like Chrome.");
      return;
    }

    try {
      mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(mediaStreamRef.current);
      analyser.fftSize = 256;
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);

      microphone.connect(analyser);

      const updateAudioLevel = () => {
        analyser.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / bufferLength;
        setAudioLevel(average / 255);
        animationRef.current = requestAnimationFrame(updateAudioLevel);
      };
      updateAudioLevel();

      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "en-IN"; // Indian English for better recognition

      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join("");
        setTranscribedText(transcript);
        onTextUpdate(transcript);
        setError("");
      };

      recognitionRef.current.onerror = (event) => {
        setError(`Speech recognition error: ${event.error}. Please try again.`);
        stopRecording();
      };

      recognitionRef.current.start();
      setIsRecording(true);
    } catch (err) {
      setError("Microphone access denied. Please allow microphone access in your browser settings.");
      stopRecording();
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setIsRecording(false);
    setAudioLevel(0);
  };

  const handleConfirm = () => {
    const symptoms = extractSymptoms(transcribedText);
    onConfirm(symptoms);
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
    <div className="flex flex-col items-center gap-6 w-full max-w-lg">
      {/* Error Message */}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm w-full">
          {error}
        </div>
      )}

      {/* Mic Section with Circular Sound Bars */}
      <div className="relative w-40 h-40">
        <div
          className="relative rounded-full p-8 shadow-md flex items-center justify-center"
          style={{
            backgroundColor: isRecording ? "var(--primary-color)" : "var(--background-card)",
            transition: "background-color 0.3s ease",
          }}
        >
          <div className={`transition-transform duration-300 ${isRecording ? "scale-110 animate-pulse" : ""}`}>
            <IoMic className={`h-16 w-16 ${isRecording ? "text-white" : "text-[var(--text-light)]"}`} />
          </div>

          {/* Circular Sound Bars */}
          {isRecording && (
            <div className="absolute inset-0 flex items-center justify-center">
              {Array.from({ length: 12 }).map((_, index) => (
                <div
                  key={index}
                  className="absolute w-2 bg-white opacity-60"
                  style={{
                    height: `${Math.min(20, 8 + audioLevel * 30)}px`,
                    transform: `rotate(${index * 30}deg) translateY(-50px)`,
                    transition: "height 0.1s ease-out",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-4">
        <button
          onClick={startRecording}
          disabled={isRecording}
          className={`bg-[var(--primary-color)] text-white py-3 px-6 rounded-lg shadow-md hover:opacity-90 hover:shadow-lg transition-all duration-300 flex items-center gap-2 font-semibold ${
            isRecording ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
          }`}
        >
          <IoMic className="h-5 w-5" />
          Start Recording
        </button>
        <button
          onClick={stopRecording}
          disabled={!isRecording}
          className={`bg-red-500 text-white py-3 px-6 rounded-lg shadow-md hover:opacity-90 hover:shadow-lg transition-all duration-300 flex items-center gap-2 font-semibold ${
            !isRecording ? "opacity-50 cursor-not-allowed" : "hover:scale-105"
          }`}
        >
          <IoStop className="h-5 w-5" />
          Stop Recording
        </button>
      </div>

      {/* Status Indicator */}
      {isRecording && (
        <div className="flex items-center gap-2 text-[var(--primary-color)]">
          <div className="w-2 h-2 bg-[var(--primary-color)] rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">Listening...</span>
        </div>
      )}
    </div>
  );
};

export default VoiceRecorder;