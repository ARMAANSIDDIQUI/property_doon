import React, { useState, useRef, useEffect } from 'react';
import { FaChevronDown } from 'react-icons/fa';

const CustomSelect = ({ name, value, options, placeholder, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (optionValue) => {
    // Mimic the synthetic event structure the main handleChange expects
    onChange({ target: { name, value: optionValue } });
    setIsOpen(false);
  };

  // Find the display label for the current value
  const selectedDisplay = value 
    ? options.find(opt => typeof opt === 'string' ? opt.toLowerCase() === value.toLowerCase() : opt.value === value) 
    : null;
    
  let displayString = placeholder;
  if (selectedDisplay) {
    displayString = typeof selectedDisplay === 'string' ? selectedDisplay : selectedDisplay.label;
  }

  return (
    <div className="relative flex-1" ref={dropdownRef}>
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl text-left flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition z-10 relative cursor-pointer"
      >
        <span className={value ? "text-gray-800 font-medium" : "text-gray-500"}>{displayString}</span>
        <FaChevronDown className={`text-primary transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl overflow-hidden z-[60] border border-gray-100 animate-in fade-in slide-in-from-top-2 duration-200">
          <ul className="max-h-60 overflow-y-auto custom-scrollbar p-1">
            <li 
              className={`px-4 py-2 hover:bg-primary/5 cursor-pointer rounded-xl font-medium transition-colors ${!value ? 'bg-primary/10 text-primary' : 'text-gray-600'}`}
              onClick={() => handleSelect('')}
            >
              {placeholder}
            </li>
            {options.map((option, idx) => {
              const optVal = typeof option === 'string' ? option.toLowerCase() : option.value;
              const optLabel = typeof option === 'string' ? option : option.label;
              const isSelected = value === optVal;
              return (
                <li
                  key={idx}
                  onClick={() => handleSelect(optVal)}
                  className={`px-4 py-2 hover:bg-primary/10 cursor-pointer rounded-xl font-medium transition-colors ${isSelected ? 'bg-primary text-white hover:bg-primary' : 'text-gray-700'}`}
                >
                  {optLabel}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CustomSelect;
