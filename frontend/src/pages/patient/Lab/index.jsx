import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IoArrowBack, IoFilter } from "react-icons/io5";
import LabReportCard from "./components/LabReportCard";

const Lab = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All"); // Track selected filter
  const navigate = useNavigate();

  const reports = [
    { name: "Blood Test", date: "2025-09-01", result: "Normal" },
    { name: "X-Ray", date: "2025-08-15", result: "No issues" },
    { name: "MRI Scan", date: "2025-08-10", result: "Follow-up recommended" },
  ];

  // Handle filter toggle
  const handleFilterClick = () => {
    setShowFilters(!showFilters);
  };

  // Handle filter selection
  const handleFilterSelect = (filter) => {
    setSelectedFilter(filter);
    setShowFilters(false); // Close filter dropdown after selection
  };

  // Filter reports based on selected result
  const filteredReports = selectedFilter === "All"
    ? reports
    : reports.filter((report) => report.result === selectedFilter);

  // Available filter options
  const filterOptions = ["All", "Normal", "No issues", "Follow-up recommended"];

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
          <h1 className="text-xl font-semibold text-white">Lab Reports</h1>
        </div>
        <div className="relative">
          <button
            onClick={handleFilterClick}
            className="text-white p-2 rounded-lg border border-white/30 flex items-center gap-2"
          >
            <IoFilter />
            Filters
          </button>
          {/* Filter Dropdown */}
          {showFilters && (
            <div
              className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg z-10"
              style={{ borderColor: "var(--border-color)" }}
            >
              {filterOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => handleFilterSelect(option)}
                  className={`w-full text-left px-4 py-2 text-sm font-medium ${
                    selectedFilter === option
                      ? "bg-[var(--primary-color)] text-white"
                      : "text-[var(--text-dark)] hover:bg-gray-100"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* Main Section */}
      <main className="flex-grow p-4">
        {/* Report Cards */}
        <div className="space-y-4">
          {filteredReports.length > 0 ? (
            filteredReports.map((report, index) => (
              <LabReportCard key={index} {...report} />
            ))
          ) : (
            <p className="text-[var(--text-medium)] text-center">
              No reports match the selected filter.
            </p>
          )}
        </div>

        {/* Request Lab Test Button */}
        <Link
          to="/patient/request-lab"
          className="bg-[var(--primary-color)] text-[var(--primary-text-color)] py-3 rounded-lg text-center font-medium mt-6 shadow hover:scale-105 transition block"
        >
          Request New Lab Test
        </Link>
      </main>
    </div>
  );
};

export default Lab;