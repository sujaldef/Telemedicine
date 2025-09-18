import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../../../components/layout/BottomNav";
import { IoArrowBack } from "react-icons/io5";
import { FaHeartbeat, FaCheckCircle, FaSpinner } from "react-icons/fa";

const Emergency = () => {
  const [isHolding, setIsHolding] = useState(false);
  const [emergencyTriggered, setEmergencyTriggered] = useState(false);
  const [statusUpdates, setStatusUpdates] = useState([]);
  const [location, setLocation] = useState("Getting location...");
  const navigate = useNavigate();
  const timerRef = useRef(null);

  // Simulate getting location
  useEffect(() => {
    const locationTimer = setTimeout(() => {
      setLocation("123 MG Road, Indore, Madhya Pradesh 452001");
    }, 1500);
    return () => clearTimeout(locationTimer);
  }, []);

  // Handle press & hold SOS button
  const handlePressStart = () => {
    setIsHolding(true);
    // Trigger emergency after 3 seconds
    timerRef.current = setTimeout(() => {
      setEmergencyTriggered(true);
      setIsHolding(false);
    }, 3000);
  };

  // If the user releases the button before 3 seconds, cancel the trigger
  const handlePressEnd = () => {
    setIsHolding(false);
    clearTimeout(timerRef.current);
  };

  // Cancel emergency after it has been triggered
  const handleCancelEmergency = () => {
    setEmergencyTriggered(false);
    setStatusUpdates([]);
    alert("Emergency alert has been cancelled.");
  };

  // Show sequential status updates after the emergency is triggered
  useEffect(() => {
    if (emergencyTriggered) {
      // Initial status
      setStatusUpdates(["Contacting emergency services..."]);

      // Second status after a delay
      const secondUpdateTimer = setTimeout(() => {
        setStatusUpdates((prev) => [...prev, `Sharing location: ${location}`]);
      }, 2000);

      // Final confirmation after another delay
      const finalUpdateTimer = setTimeout(() => {
        setStatusUpdates((prev) => [...prev, "Help is on the way. Stay calm."]);
      }, 4000);
      
      return () => {
        clearTimeout(secondUpdateTimer);
        clearTimeout(finalUpdateTimer);
      };
    }
  }, [emergencyTriggered, location]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header
        className="p-4 flex items-center gap-4 text-white"
        style={{ backgroundColor: "var(--primary-color)" }}
      >
        <button onClick={() => navigate(-1)} className="text-2xl">
          <IoArrowBack />
        </button>
        <h1 className="text-xl font-semibold">Emergency SOS</h1>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col justify-center items-center p-4 text-center">
        {!emergencyTriggered ? (
          <>
            {/* SOS Button */}
            <div className="relative flex flex-col items-center">
              <button
                onMouseDown={handlePressStart}
                onMouseUp={handlePressEnd}
                onTouchStart={handlePressStart}
                onTouchEnd={handlePressEnd}
                className={`relative w-48 h-48 rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg transition-transform duration-300 ${
                  isHolding ? "scale-110 bg-red-700" : "bg-red-600"
                }`}
              >
                SOS
                {/* Progress indicator */}
                {isHolding && (
                  <div
                    className="absolute inset-0 w-full h-full rounded-full border-[10px] border-red-400 border-t-white animate-spin"
                    style={{ animationDuration: "3s" }}
                  ></div>
                )}
              </button>
              <p className="mt-4 text-lg font-semibold text-gray-700">
                Press and Hold for 3 Seconds
              </p>
            </div>

            {/* Disclaimer */}
            <div className="absolute bottom-24 px-4 text-center">
              <p className="text-sm text-gray-500">
                <strong>Disclaimer:</strong> This feature is for assistance and
                not a substitute for direct calls to emergency services. For
                critical situations, please call 108 or 112 directly.
              </p>
            </div>
          </>
        ) : (
          // Emergency Triggered View
          <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-xl border border-red-200">
            <div className="flex items-center gap-3 mb-4">
              <FaHeartbeat className="w-8 h-8 text-red-600 animate-pulse" />
              <div>
                <h2 className="text-xl font-bold text-red-800">Emergency Alert Sent</h2>
                <p className="text-red-700">Help is being dispatched.</p>
              </div>
            </div>

            {/* Status Updates */}
            <div className="space-y-3 text-left my-4">
              {statusUpdates.map((status, idx) => (
                <div key={idx} className="flex items-center gap-3 text-gray-800">
                  <FaCheckCircle className="text-green-500 flex-shrink-0" />
                  <span>{status}</span>
                </div>
              ))}
              {statusUpdates.length < 3 && (
                <div className="flex items-center gap-3 text-gray-500">
                  <FaSpinner className="animate-spin flex-shrink-0" />
                  <span>Awaiting confirmation...</span>
                </div>
              )}
            </div>
            
            <button
              onClick={handleCancelEmergency}
              className="mt-4 w-full bg-gray-700 text-white py-3 px-4 rounded-lg hover:bg-gray-800 transition"
            >
              Cancel Alert
            </button>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default Emergency;