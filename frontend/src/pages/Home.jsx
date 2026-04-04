import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProperties } from '../redux/slices/propertySlice';
import PropertyCard from '../components/PropertyCard';
import FilterBar from '../components/FilterBar';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, loading, error } = useSelector(state => state.properties);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    // Basic debouncing can be implemented here for real-typing
    const delayDebounceFn = setTimeout(() => {
      dispatch(fetchProperties(filters));
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [filters, dispatch]);

  const handlePropertyClick = (id) => {
    navigate(`/property/${id}`);
  };

  return (
    <div>
      <div className="text-center mb-10 mt-6">
        <h2 className="text-4xl font-bold mb-4">Find Your Perfect Stay Near Campus</h2>
        <p className="text-lg opacity-80 max-w-2xl mx-auto">Vetted hostels, PGs, and flats right next to colleges in Dehradun. Discover, book, and settle in with zero hassle.</p>
      </div>

      <FilterBar filters={filters} setFilters={setFilters} />

      {loading ? (
        <div className="text-center p-10"><p className="text-xl animate-pulse">Loading properties...</p></div>
      ) : error ? (
        <div className="text-red-500 text-center p-5">{error}</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.length > 0 ? (
            list.map(property => (
              <PropertyCard key={property._id} property={property} onClick={handlePropertyClick} />
            ))
          ) : (
            <div className="col-span-full text-center p-10 glass-card">
              <p className="text-gray-500">No properties found matching your criteria.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Home;
