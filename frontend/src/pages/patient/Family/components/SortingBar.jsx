import { IoSearch, IoOptionsOutline } from "react-icons/io5";
import { useState } from "react";

const SortingBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <div className="flex items-center px-4 py-3 bg-[var(--background-card)] rounded-xl shadow-md mb-6">
      <div className="relative flex-grow">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <IoSearch className="h-5 w-5 text-[var(--text-light)]" />
        </div>
        <input
          type="text"
          placeholder="Search by name or relation..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full px-10 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--primary-color-light)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition"
        />
      </div>
      <button
        className="ml-3 p-2 rounded-lg bg-[var(--background-card)] border border-[var(--border-color)] hover:bg-[var(--primary-color-light)] transition"
        aria-label="Sort options"
      >
        <IoOptionsOutline className="h-6 w-6 text-[var(--primary-color)]" />
      </button>
    </div>
  );
};

export default SortingBar;