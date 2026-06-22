function FilterPanel({ location, setLocation }) {
  return (
    <select
      value={location}
      onChange={(e) => setLocation(e.target.value)}
      className="px-4 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="">All Locations</option>
      <option value="Delhi">Delhi</option>
      <option value="Tamil Nadu">Tamil Nadu</option>
      <option value="Mumbai">Mumbai</option>
      <option value="Chennai">Chennai</option>
      <option value="Rajasthan">Rajasthan</option>
    </select>
  );
}

export default FilterPanel;