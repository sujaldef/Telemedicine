const SortingBar = ({ sortOption, setSortOption }) => {
  return (
    <div className="mb-4">
      <select
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        className="w-full bg-[var(--background-card)] border border-[var(--primary-color)] rounded-lg py-2 px-3 text-[var(--primary-color)]"
      >
        <option value="priceLow">Price: Low to High</option>
        <option value="priceHigh">Price: High to Low</option>
        <option value="distance">Distance: Nearest First</option>
      </select>
    </div>
  );
};

export default SortingBar;
