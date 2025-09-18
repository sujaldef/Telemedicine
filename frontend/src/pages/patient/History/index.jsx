import { useState } from "react";
import { Link } from "react-router-dom";
import BottomNav from "../../../components/layout/BottomNav";
import SortingBar from "./components/SortingBar";
import HistoryCard from "./components/HistoryCard";
import { IoArrowBack } from "react-icons/io5";

const History = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("desc"); // 'desc' for newest first, 'asc' for oldest first

  // Mock data for cards (self and family)
  const historyItems = [
    { name: "Ram (Me)", date: "2023-10-01", issue: "Fever", report: "Report details...", symptoms: "Headache, cough" },
    { name: "Mother", date: "2023-09-15", issue: "Back Pain", report: "Report details...", symptoms: "Pain in lower back" },
    { name: "Father", date: "2023-08-22", issue: "Annual Checkup", report: "All clear.", symptoms: "N/A" },
  ];

  // Filter by search query (match name or issue)
  const filteredItems = historyItems.filter(
    (item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.issue.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort by date
  const sortedItems = [...filteredItems].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return sortOrder === "desc" ? dateB - dateA : dateA - dateB;
  });

  // Handle sort toggle
  const handleSortClick = () => {
    setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"));
  };

  return (
    <div className="min-h-screen flex flex-col font-sans" style={{ backgroundColor: 'var(--background-main)' }}>
      {/* Page Header */}
      <header className="p-4 mb-4 flex items-center "style={{ backgroundColor: 'var(--primary-color)' }}>
        <Link to="/patient/dashboard" className="mr-4">
          <IoArrowBack className="h-6 w-6 text-white" />
        </Link>
        <h1 className="text-xl font-bold text-white" >My History</h1>
      </header>
      
      <main className="flex-grow px-4">
        <SortingBar 
          searchQuery={searchQuery} 
          onSearchChange={(e) => setSearchQuery(e.target.value)} 
          onSortClick={handleSortClick} 
        />
        <div className="space-y-4">
          {sortedItems.length > 0 ? (
            sortedItems.map((item, index) => (
              <HistoryCard key={index} {...item} />
            ))
          ) : (
            <p className="text-center text-sm" style={{ color: 'var(--text-light)' }}>
              No history items found.
            </p>
          )}
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default History;