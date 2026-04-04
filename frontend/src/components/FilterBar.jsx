import React from 'react';

const FilterBar = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="glass-card p-4 md:p-6 mb-8 flex flex-col md:flex-row gap-4 sticky top-4 z-50">
      <input 
        type="text" 
        name="college" 
        placeholder="Enter College (e.g. UPES)" 
        className="input-field flex-1"
        value={filters.college || ''}
        onChange={handleChange}
      />
      <select name="category" className="input-field flex-1" value={filters.category || ''} onChange={handleChange}>
        <option value="">Any Category</option>
        <option value="flat">Flat</option>
        <option value="pg">PG</option>
        <option value="hostel">Hostel</option>
        <option value="villa">Villa</option>
      </select>
      <select name="sharingType" className="input-field flex-1" value={filters.sharingType || ''} onChange={handleChange}>
        <option value="">Any Sharing</option>
        <option value="single">Single</option>
        <option value="double">Double</option>
        <option value="triple">Triple</option>
      </select>
      <select name="furnishing" className="input-field flex-1" value={filters.furnishing || ''} onChange={handleChange}>
        <option value="">Any Furnishing</option>
        <option value="furnished">Furnished</option>
        <option value="semi-furnished">Semi-Furnished</option>
        <option value="unfurnished">Unfurnished</option>
      </select>
    </div>
  );
};

export default FilterBar;
