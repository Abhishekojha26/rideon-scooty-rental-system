import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { mockScooties } from '../mock/data';

export const ScootyList = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [fuelFilter, setFuelFilter] = useState('all');
  const [sortBy, setSortBy] = useState('price-low');

  const locations = ['all', ...Array.from(new Set(mockScooties.map(s => s.location)))];
  const fuelTypes = ['all', 'Petrol', 'Electric'];

  let filtered = mockScooties.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.location.toLowerCase().includes(search.toLowerCase());
    const matchLocation = locationFilter === 'all' || s.location === locationFilter;
    const matchFuel = fuelFilter === 'all' || s.fuelType === fuelFilter;
    return matchSearch && matchLocation && matchFuel;
  });

  if (sortBy === 'price-low') filtered = filtered.sort((a, b) => a.pricePerDay - b.pricePerDay);
  if (sortBy === 'price-high') filtered = filtered.sort((a, b) => b.pricePerDay - a.pricePerDay);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Available Scooties</h1>

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search scooties..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white"
              />
            </div>
            <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} className="px-4 py-2 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white">
              {locations.map(l => <option key={l} value={l}>{l === 'all' ? 'All Locations' : l}</option>)}
            </select>
            <select value={fuelFilter} onChange={(e) => setFuelFilter(e.target.value)} className="px-4 py-2 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white">
              {fuelTypes.map(f => <option key={f} value={f}>{f === 'all' ? 'All Fuel Types' : f}</option>)}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="px-4 py-2 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white">
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Scooty Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {filtered.map(scooty => (
            <div key={scooty.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
              <img src={scooty.image} alt={scooty.name} className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{scooty.name}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${scooty.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {scooty.available ? 'Available' : 'Booked'}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{scooty.model} • {scooty.fuelType} • {scooty.location}</p>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <p className="text-2xl font-bold text-orange-600">₹{scooty.pricePerDay}<span className="text-sm text-gray-500">/day</span></p>
                    <p className="text-sm text-gray-500">₹{scooty.pricePerHour}/hr</p>
                  </div>
                </div>
                <button
                  onClick={() => navigate(`/scooty/${scooty.id}`)}
                  disabled={!scooty.available}
                  className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {scooty.available ? 'Book Now' : 'Not Available'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-xl">No scooties found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};
