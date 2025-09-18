import React, { useState } from "react";
import { FiFileText, FiDownload, FiX, FiCheckCircle } from "react-icons/fi";

const LabReportCard = ({ name, date, result, reportData }) => {
  const [showModal, setShowModal] = useState(false);

  // Handle view report
  const handleViewReport = () => {
    setShowModal(true);
  };

  // Handle download
  const handleDownload = () => {
    alert(`Downloading ${name} report...`);
    // In a real app, you would trigger the actual download here
    // const link = document.createElement('a');
    // link.href = reportData.downloadUrl;
    // link.download = `${name}_${date}.pdf`;
    // link.click();
  };

  // Determine result status
  const getResultStatus = (result) => {
    if (result.toLowerCase().includes("normal") || result.toLowerCase().includes("negative")) {
      return { color: "text-green-600", bgColor: "bg-green-50", icon: "✓" };
    } else if (result.toLowerCase().includes("abnormal") || result.toLowerCase().includes("high")) {
      return { color: "text-red-600", bgColor: "bg-red-50", icon: "!" };
    } else {
      return { color: "text-orange-600", bgColor: "bg-orange-50", icon: "●" };
    }
  };

  const resultStatus = getResultStatus(result);

  // Mock report data for the modal
  const mockReportDetails = {
    patientName: reportData?.patientName || "Ram Kumar",
    patientId: reportData?.patientId || "#12345",
    doctorName: reportData?.doctorName || "Dr. Smith",
    labName: reportData?.labName || "City Medical Lab",
    testDetails: [
      { parameter: "Hemoglobin", value: "14.2 g/dL", normalRange: "12.0-15.5 g/dL", status: "Normal" },
      { parameter: "WBC Count", value: "7,200/μL", normalRange: "4,000-11,000/μL", status: "Normal" },
      { parameter: "Platelet Count", value: "250,000/μL", normalRange: "150,000-400,000/μL", status: "Normal" },
      { parameter: "Blood Sugar", value: "95 mg/dL", normalRange: "70-100 mg/dL", status: "Normal" },
    ],
  };

  return (
    <div
      className="bg-white rounded-xl shadow-sm p-5 border transition-all duration-300 hover:shadow-md hover:border-opacity-60"
      style={{ borderColor: "var(--border-color)" }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold" style={{ color: "var(--text-dark)" }}>
            {name}
          </h3>
          <p className="text-sm" style={{ color: "var(--text-light)" }}>
            Report Date: {date}
          </p>
        </div>
        <div
          className={`px-3 py-1 rounded-full text-sm font-medium ${resultStatus.bgColor} ${resultStatus.color} flex items-center gap-1`}
        >
          <span>{resultStatus.icon}</span>
          {result}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={handleViewReport}
          className="flex-1 text-white py-2.5 px-4 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:scale-[1.02] flex items-center justify-center gap-2"
          style={{ backgroundColor: "var(--primary-color)" }}
        >
          <FiFileText className="text-lg" />
          View Report
        </button>
        <button
          onClick={handleDownload}
          className="px-4 py-2.5 rounded-lg font-medium border-2 transition-all duration-300 hover:shadow-md hover:scale-[1.02] flex items-center gap-2"
          style={{
            borderColor: "var(--primary-color)",
            color: "var(--primary-color)",
            backgroundColor: "transparent",
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "var(--primary-color)";
            e.target.style.color = "white";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = "transparent";
            e.target.style.color = "var(--primary-color)";
          }}
        >
          <FiDownload className="text-lg" />
          Download
        </button>
      </div>

      {/* Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 backdrop-blur-md"
            onClick={() => setShowModal(false)}
          ></div>

          {/* Modal Content */}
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
                    {name}
                  </h2>
                  <p className="text-sm" style={{ color: "var(--text-light)" }}>
                    Report Date: {date}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowModal(false)}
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
                  backgroundColor: resultStatus.bgColor,
                  borderColor: resultStatus.color.includes("green")
                    ? "#10b981"
                    : resultStatus.color.includes("red")
                    ? "#ef4444"
                    : "#f59e0b",
                }}
              >
                <h4 className="font-semibold mb-2" style={{ color: "var(--text-dark)" }}>
                  Overall Result
                </h4>
                <p className={`text-sm ${resultStatus.color}`}>
                  {result} - All parameters are within normal limits. Continue current health routine.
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
                onClick={() => setShowModal(false)}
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
    </div>
  );
};

export default LabReportCard;