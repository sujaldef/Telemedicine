import { FaFileMedical, FaStethoscope } from "react-icons/fa6";
import { useState } from "react";
import { FiX, FiCheckCircle, FiFileText, FiDownload } from "react-icons/fi";

// A small, reusable button component for the card
const ActionButton = ({ icon, text, onClick }) => (
  <button 
    onClick={onClick}
    className="flex-1 text-sm font-semibold py-2 px-3 rounded-lg flex items-center justify-center gap-2"
    style={{ backgroundColor: 'var(--primary-color)', color: 'var(--primary-text-color)' }}
  >
    {icon}
    {text}
  </button>
);

const HistoryCard = ({ name, date, issue, report, symptoms }) => {
  const [showReportModal, setShowReportModal] = useState(false);
  const [showSymptomsModal, setShowSymptomsModal] = useState(false);

  const handleViewReport = () => {
    setShowReportModal(true);
  };

  const handleViewSymptoms = () => {
    setShowSymptomsModal(true);
  };

  const handleDownload = () => {
    alert(`Downloading report for ${name}...`);
  };

  // Mock report details (adapted from LabReportCard)
  const mockReportDetails = {
    patientName: name,
    patientId: "#12345",
    doctorName: "Dr. Smith",
    labName: "City Medical Lab",
    testDetails: [
      { parameter: "Hemoglobin", value: "14.2 g/dL", normalRange: "12.0-15.5 g/dL", status: "Normal" },
      { parameter: "WBC Count", value: "7,200/μL", normalRange: "4,000-11,000/μL", status: "Normal" },
      { parameter: "Platelet Count", value: "250,000/μL", normalRange: "150,000-400,000/μL", status: "Normal" },
      { parameter: "Blood Sugar", value: "95 mg/dL", normalRange: "70-100 mg/dL", status: "Normal" },
    ],
  };

  const resultStatus = {
    color: "text-green-600",
    bgColor: "bg-green-50",
    icon: "✓",
  }; // Simplified for history (assume normal)

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 border" style={{ borderColor: 'var(--border-color)' }}>
      {/* Card Header */}
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-bold" style={{ color: 'var(--text-dark)' }}>{name}</h3>
        <span className="text-xs font-medium" style={{ color: 'var(--text-light)' }}>{date}</span>
      </div>

      {/* Card Body */}
      <div className="mb-4">
        <p className="text-sm" style={{ color: 'var(--text-medium)' }}>
          <span className="font-semibold" style={{ color: 'var(--text-dark)' }}>Issue: </span>{issue}
        </p>
      </div>

      {/* Card Footer with Action Buttons */}
      <div className="flex space-x-3">
        <ActionButton icon={<FaFileMedical />} text="Report" onClick={handleViewReport} />
        <ActionButton icon={<FaStethoscope />} text="Symptoms" onClick={handleViewSymptoms} />
      </div>

      {/* Report Modal (adapted from LabReportCard) */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 backdrop-blur-md"
            onClick={() => setShowReportModal(false)}
          ></div>

          <div className="relative bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div
              className="p-6 border-b flex items-center justify-between"
              style={{ borderColor: "var(--border-color)" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="p-2 rounded-lg"
                  style={{ backgroundColor: "var(--primary-color-light)" }}
                >
                  <FiFileText
                    className="text-xl"
                    style={{ color: "var(--primary-color)" }}
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold" style={{ color: "var(--text-dark)" }}>
                    {name} Report
                  </h2>
                  <p className="text-sm" style={{ color: "var(--text-light)" }}>
                    Report Date: {date}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowReportModal(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <FiX className="text-xl" style={{ color: "var(--text-dark)" }} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {/* Patient Info */}
              <div
                className="mb-6 p-4 rounded-lg"
                style={{ backgroundColor: "var(--background-main)" }}
              >
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span style={{ color: "var(--text-light)" }}>Patient Name:</span>
                    <p className="font-medium" style={{ color: "var(--text-dark)" }}>
                      {mockReportDetails.patientName}
                    </p>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-light)" }}>Patient ID:</span>
                    <p className="font-medium" style={{ color: "var(--text-dark)" }}>
                      {mockReportDetails.patientId}
                    </p>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-light)" }}>Doctor:</span>
                    <p className="font-medium" style={{ color: "var(--text-dark)" }}>
                      {mockReportDetails.doctorName}
                    </p>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-light)" }}>Lab:</span>
                    <p className="font-medium" style={{ color: "var(--text-dark)" }}>
                      {mockReportDetails.labName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Test Results */}
              <div className="space-y-3">
                <h3
                  className="text-lg font-semibold mb-4"
                  style={{ color: "var(--text-dark)" }}
                >
                  Test Results
                </h3>
                {mockReportDetails.testDetails.map((test, index) => (
                  <div
                    key={index}
                    className="bg-white border rounded-lg p-4"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium" style={{ color: "var(--text-dark)" }}>
                        {test.parameter}
                      </h4>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          test.status === "Normal" ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                        }`}
                      >
                        <FiCheckCircle className="inline w-3 h-3 mr-1" />
                        {test.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span style={{ color: "var(--text-light)" }}>Value: </span>
                        <span className="font-medium" style={{ color: "var(--text-dark)" }}>
                          {test.value}
                        </span>
                      </div>
                      <div>
                        <span style={{ color: "var(--text-light)" }}>Normal Range: </span>
                        <span className="font-medium" style={{ color: "var(--text-dark)" }}>
                          {test.normalRange}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Overall Result */}
              <div
                className="mt-6 p-4 rounded-lg border-l-4"
                style={{
                  backgroundColor: "bg-green-50",
                  borderColor: "#10b981"
                }}
              >
                <h4 className="font-semibold mb-2" style={{ color: "var(--text-dark)" }}>
                  Overall Result
                </h4>
                <p className="text-sm text-green-600">
                  Normal - All parameters are within normal limits. Continue current health routine.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div
              className="p-6 border-t flex gap-3"
              style={{ borderColor: "var(--border-color)" }}
            >
              <button
                onClick={handleDownload}
                className="flex-1 text-white py-2.5 px-4 rounded-lg font-medium transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2"
                style={{ backgroundColor: "var(--primary-color)" }}
              >
                <FiDownload className="text-lg" />
                Download PDF
              </button>
              <button
                onClick={() => setShowReportModal(false)}
                className="px-6 py-2.5 rounded-lg font-medium border transition-all duration-300"
                style={{
                  borderColor: "var(--border-color)",
                  color: "var(--text-medium)",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Symptoms Modal */}
      {showSymptomsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 backdrop-blur-md"
            onClick={() => setShowSymptomsModal(false)}
          ></div>

          <div className="relative bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold" style={{ color: "var(--text-dark)" }}>
                Symptoms for {name}
              </h2>
              <button
                onClick={() => setShowSymptomsModal(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <FiX className="text-xl" style={{ color: "var(--text-dark)" }} />
              </button>
            </div>
            <p className="text-sm" style={{ color: "var(--text-medium)" }}>
              {symptoms}
            </p>
            <button
              onClick={() => setShowSymptomsModal(false)}
              className="mt-4 px-6 py-2.5 rounded-lg font-medium border transition-all duration-300"
              style={{
                borderColor: "var(--border-color)",
                color: "var(--text-medium)",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryCard;