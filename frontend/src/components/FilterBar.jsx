import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CustomSelect from './CustomSelect';

const FilterBar = ({ filters, setFilters }) => {
  const [isPriceModalOpen, setIsPriceModalOpen] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: filters.minRent || '', max: filters.maxRent || '' });
  const [config, setConfig] = useState({ categories: [], sharingTypes: [], furnishings: [] });

  useEffect(() => {
    // Fetch Dynamic Admin Filters
    axios.get('http://localhost:5000/api/config')
      .then(res => setConfig(res.data))
      .catch(err => console.error("Could not load dynamic config", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyPrice = () => {
    setFilters(prev => ({ ...prev, minRent: priceRange.min, maxRent: priceRange.max, page: 1 }));
    setIsPriceModalOpen(false);
  };

  return (
    <>
      <div className="glass-card p-4 md:p-6 mb-8 flex flex-col md:flex-row gap-4 sticky top-4 z-50">
        <input 
          type="text" 
          name="college" 
          placeholder="Enter College (e.g. UPES)" 
          className="input-field flex-1"
          value={filters.college || ''}
          onChange={handleChange}
        />
        <CustomSelect 
          name="category" 
          placeholder="Any Category" 
          value={filters.category || ''} 
          onChange={handleChange}
          options={config.categories}
        />
        
        {/* Price Trigger Button */}
        <button 
          type="button" 
          onClick={() => setIsPriceModalOpen(true)} 
          className="input-field flex-1 text-left text-gray-500 overflow-hidden text-ellipsis whitespace-nowrap bg-white hover:bg-gray-50 cursor-pointer"
        >
          {filters.minRent || filters.maxRent ? `₹${filters.minRent || 0} - ₹${filters.maxRent || 'Max'}` : 'Price Range'}
        </button>

        <CustomSelect 
          name="sharingType" 
          placeholder="Any Sharing" 
          value={filters.sharingType || ''} 
          onChange={handleChange}
          options={config.sharingTypes}
        />
        <CustomSelect 
          name="furnishing" 
          placeholder="Any Furnishing" 
          value={filters.furnishing || ''} 
          onChange={handleChange}
          options={config.furnishings}
        />
      </div>

      {/* Price Modal Overlay */}
      {isPriceModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-xl font-bold mb-6 text-gray-800">Set Price Range</h3>
            
            <div className="mb-8">
              {/* Alternative Manual Number Inputs */}
              <div className="flex gap-4 mb-8">
                <div className="flex-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Min (₹)</label>
                  <input 
                    type="number" 
                    className="input-field py-2 text-primary font-bold text-center" 
                    value={priceRange.min || 0}
                    onChange={e => setPriceRange({...priceRange, min: Math.min(Number(e.target.value), Number(priceRange.max || 50000))})} 
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Max (₹)</label>
                  <input 
                    type="number" 
                    className="input-field py-2 text-primary font-bold text-center" 
                    value={priceRange.max || 50000}
                    onChange={e => setPriceRange({...priceRange, max: Math.max(Number(e.target.value), Number(priceRange.min || 0))})} 
                  />
                </div>
              </div>

              {/* Single Bar Dual Range Slider */}
              <div className="relative w-full h-2 bg-gray-200 rounded-lg dual-range mt-4 mb-2">
                {/* Active Colored Track */}
                <div 
                  className="absolute h-full bg-primary rounded-lg z-10" 
                  style={{ 
                    left: `${(Number(priceRange.min || 0) / 50000) * 100}%`, 
                    right: `${100 - (Number(priceRange.max || 50000) / 50000) * 100}%` 
                  }}
                ></div>
                
                {/* Overlapping Hidden Sliders */}
                <input 
                  type="range" 
                  min="0" 
                  max="50000" 
                  step="500"
                  value={priceRange.min || 0}
                  onChange={e => setPriceRange({...priceRange, min: Math.min(Number(e.target.value), Number(priceRange.max || 50000))})} 
                  className="absolute w-full -top-1"
                />

                <input 
                  type="range" 
                  min="0" 
                  max="50000" 
                  step="500"
                  value={priceRange.max || 50000}
                  onChange={e => setPriceRange({...priceRange, max: Math.max(Number(e.target.value), Number(priceRange.min || 0))})} 
                  className="absolute w-full -top-1"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setIsPriceModalOpen(false)} 
                className="flex-1 py-3 rounded-xl border border-gray-200 font-medium hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button 
                onClick={handleApplyPrice} 
                className="flex-1 py-3 bg-primary text-white rounded-xl font-bold hover:bg-opacity-90 transition"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FilterBar;
