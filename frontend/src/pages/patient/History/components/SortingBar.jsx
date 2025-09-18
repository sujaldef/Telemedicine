import { IoSearch, IoOptionsOutline } from "react-icons/io5";

const SortingBar = ({ searchQuery, onSearchChange, onSortClick }) => {
  return (
    <div className="flex items-center gap-4 mb-6">
      {/* Modern Search Input */}
      <div className="relative flex-grow">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <IoSearch className="h-5 w-5" style={{ color: 'var(--text-light)' }} />
        </div>
        <input
          type="text"
          placeholder="Search history..."
          value={searchQuery}
          onChange={onSearchChange}
          className="w-full bg-white py-3 pl-10 pr-4 rounded-lg border focus:outline-none focus:ring-2"
          style={{ borderColor: 'var(--border-color)', ringColor: 'var(--primary-color)' }}
        />
      </div>

      {/* Sort Icon Button */}
      <button 
        onClick={onSortClick}
        className="p-3 rounded-lg flex items-center justify-center shadow-sm border" 
        style={{ backgroundColor: 'var(--background-card)', borderColor: 'var(--border-color)' }}
        aria-label="Sort options"
      >
        <IoOptionsOutline className="h-6 w-6" style={{ color: 'var(--primary-color)' }}/>
      </button>
    </div>
  );
};

export default SortingBar;