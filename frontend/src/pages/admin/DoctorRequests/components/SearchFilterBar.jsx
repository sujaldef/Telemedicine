import React from 'react';
import { IoSearchOutline } from "react-icons/io5";

const SearchFilterBar = ({ searchTerm, setSearchTerm, filterStatus, setFilterStatus }) => {
  return (
    <div className="p-4 sticky top-16 z-20 bg-[var(--background-main)] flex items-center gap-2 border-b border-[var(--border-color)]">
      <div className="relative flex-grow">
        <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-[var(--text-light)]" />
        <input 
          type="text" 
          placeholder="Search by doctor's name..." 
          value={searchTerm} 
          onChange={e => setSearchTerm(e.target.value)} 
          className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--border-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] bg-[var(--background-card)]"
        />
      </div>
      <select 
        onChange={(e) => setFilterStatus(e.target.value)} 
        value={filterStatus}
        className="p-3 rounded-lg border border-[var(--border-color)] bg-[var(--background-card)] text-[var(--text-dark)]"
      >
        <option>All</option>
        <option>Active</option>
        <option>Pending Approval</option>
        <option>Suspended</option>
      </select>
    </div>
  );
};

export default SearchFilterBar;