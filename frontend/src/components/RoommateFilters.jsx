import { Filter } from 'lucide-react';
import { useState } from 'react';

const RoommateFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    city: '',
    genderPreference: '',
    minRent: '',
    maxRent: '',
  });

  const cities = ['Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Hyderabad'];
  const genderOptions = ['Male', 'Female', 'Any'];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const resetFilters = () => {
    setFilters({
      city: '',
      genderPreference: '',
      minRent: '',
      maxRent: '',
    });
    onFilterChange({
      city: '',
      genderPreference: '',
      minRent: '',
      maxRent: '',
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-800">Filters</h3>
        </div>
        <button
          onClick={resetFilters}
          className="text-sm text-green-600 hover:underline"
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
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            <option value="">All Cities</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        {/* Gender Preference */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Gender Preference
          </label>
          <select
            value={filters.genderPreference}
            onChange={(e) => handleFilterChange('genderPreference', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            <option value="">Any</option>
            {genderOptions.map((gender) => (
              <option key={gender} value={gender}>
                {gender}
              </option>
            ))}
          </select>
        </div>

        {/* Rent Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Min Rent Share (₹)
          </label>
          <input
            type="number"
            value={filters.minRent}
            onChange={(e) => handleFilterChange('minRent', e.target.value)}
            placeholder="0"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Max Rent Share (₹)
          </label>
          <input
            type="number"
            value={filters.maxRent}
            onChange={(e) => handleFilterChange('maxRent', e.target.value)}
            placeholder="100000"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>
      </div>
    </div>
  );
};

export default RoommateFilters;
