import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const FilterBar = ({ filters, setFilters }) => {
  const [filterData, setFilterData] = useState({ colleges: [], categories: [] });

  useEffect(() => {
    api.get('/properties/filter-data')
      .then(res => setFilterData(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-8">
      {/* College Filter */}
      <div className="space-y-3">
        <label className="text-sm font-black text-gray-400 uppercase tracking-widest">Select University</label>
        <select 
          name="college" 
          value={filters.college || ''} 
          onChange={handleChange}
          className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 font-bold text-gray-700 focus:border-primary outline-none transition-all appearance-none cursor-pointer"
        >
          <option value="">All Universities</option>
          {filterData.colleges.map((c, i) => <option key={i} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Distance Filter */}
      <div className="space-y-3">
        <label className="text-sm font-black text-gray-400 uppercase tracking-widest">Distance Range (KM)</label>
        <select 
          name="maxDistance" 
          value={filters.maxDistance || ''} 
          onChange={handleChange}
          className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 font-bold text-gray-700 focus:border-primary outline-none transition-all appearance-none cursor-pointer"
        >
          <option value="">Any distance</option>
          <option value="1">Within 1 KM</option>
          <option value="2">Within 2 KM</option>
          <option value="5">Within 5 KM</option>
          <option value="10">Within 10 KM</option>
        </select>
      </div>

      {/* Category Filter */}
      <div className="space-y-3">
        <label className="text-sm font-black text-gray-400 uppercase tracking-widest">Stay Type</label>
        <div className="grid grid-cols-2 gap-3">
           {filterData.categories.map(cat => (
             <button
               key={cat}
               onClick={() => setFilters({...filters, category: filters.category === cat ? '' : cat})}
               className={`px-4 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all border-2 ${filters.category === cat ? 'bg-primary border-primary text-white shadow-lg shadow-emerald-500/30' : 'bg-white border-gray-100 text-gray-400 hover:border-emerald-200'}`}
             >
               {cat}
             </button>
           ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <label className="text-sm font-black text-gray-400 uppercase tracking-widest">Monthly Rent (₹)</label>
        <div className="flex gap-4 items-center">
           <input 
             type="number" 
             name="rentMin" 
             placeholder="Min" 
             value={filters.rentMin || ''} 
             onChange={handleChange}
             className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-3 font-bold text-sm outline-none focus:border-primary transition-all"
           />
           <span className="text-gray-300 font-black">-</span>
           <input 
             type="number" 
             name="rentMax" 
             placeholder="Max" 
             value={filters.rentMax || ''} 
             onChange={handleChange}
             className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-4 py-3 font-bold text-sm outline-none focus:border-primary transition-all"
           />
        </div>
      </div>

      <button 
        onClick={() => setFilters({})}
        className="w-full py-4 text-gray-400 font-bold hover:text-red-500 transition-colors text-sm"
      >
        Reset all filters
      </button>
    </div>
  );
};

export default FilterBar;
