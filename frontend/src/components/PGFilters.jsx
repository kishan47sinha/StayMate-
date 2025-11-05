import { Filter } from 'lucide-react';
import { useState } from 'react';

const PGFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    city: '',
    minRent: '',
    maxRent: '',
    wifi: false,
    ac: false,
    foodAvailable: false,
    distance: '',
  });

  const cities = ['Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Hyderabad'];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    setFilters({
      city: '',
      minRent: '',
      maxRent: '',
      wifi: false,
      ac: false,
      foodAvailable: false,
      distance: '',
    });
    onFilterChange({
      city: '',
      minRent: '',
      maxRent: '',
      wifi: false,
      ac: false,
      foodAvailable: false,
      distance: '',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
        </div>
        <button
          onClick={resetFilters}
          className="text-sm text-blue-600 hover:underline"
        >
          Reset
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* City */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City
          </label>
          <select
            value={filters.city}
            onChange={(e) => handleFilterChange('city', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Rent Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Min Rent (₹)
          </label>
          <input
            type="number"
            value={filters.minRent}
            onChange={(e) => handleFilterChange('minRent', e.target.value)}
            placeholder="0"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Max Rent (₹)
          </label>
          <input
            type="number"
            value={filters.maxRent}
            onChange={(e) => handleFilterChange('maxRent', e.target.value)}
            placeholder="100000"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>

        {/* Distance */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Distance
          </label>
          <select
            value={filters.distance}
            onChange={(e) => handleFilterChange('distance', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="">Any Distance</option>
            <option value="1 km">&lt; 1 km</option>
            <option value="2 km">&lt; 2 km</option>
            <option value="5 km">&lt; 5 km</option>
          </select>
        </div>

        {/* Amenities */}
        <div className="flex flex-col gap-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amenities
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.wifi}
              onChange={(e) => handleFilterChange('wifi', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-600"
            />
            <span className="text-sm text-gray-700">Wi-Fi</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.ac}
              onChange={(e) => handleFilterChange('ac', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-600"
            />
            <span className="text-sm text-gray-700">AC</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filters.foodAvailable}
              onChange={(e) => handleFilterChange('foodAvailable', e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-600"
            />
            <span className="text-sm text-gray-700">Food Available</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default PGFilters;
