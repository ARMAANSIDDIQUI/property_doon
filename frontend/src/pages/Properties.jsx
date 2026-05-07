import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProperties } from '../redux/slices/propertySlice';
import PropertyCard from '../components/PropertyCard';
import FilterBar from '../components/FilterBar';
import { useNavigate } from 'react-router-dom';

const Properties = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { list, loading, error } = useSelector(state => state.properties);
  const [filters, setFilters] = useState({ 
    college: '', 
    maxDistance: '', 
    category: '', 
    rentMin: '', 
    rentMax: '' 
  });

  useEffect(() => {
    dispatch(fetchProperties(filters));
  }, [filters, dispatch]);

  const handlePropertyClick = (slug) => {
    navigate(`/property/${slug}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Search Header */}
      <div className="relative py-20 mb-12 rounded-[60px] overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 text-white text-center">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
           <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-600 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10 space-y-6 px-6">
           <h2 className="text-6xl font-black tracking-tight leading-tight">Vetted Stays Near Your University</h2>
           <p className="text-xl font-medium text-gray-300 max-w-2xl mx-auto">Skip the broker. We verify every property, negotiate the best rent, and hide addresses to protect your privacy.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-20">
        {/* Sidebar Filters */}
        <div className="lg:col-span-1">
           <div className="sticky top-28 space-y-8">
              <h3 className="text-2xl font-black text-gray-900">Custom Search</h3>
              <FilterBar filters={filters} setFilters={setFilters} />
           </div>
        </div>

        {/* Results Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {[1,2,3,4].map(i => (
                 <div key={i} className="h-[450px] bg-gray-50 rounded-[40px] animate-pulse"></div>
               ))}
            </div>
          ) : error ? (
            <div className="bg-red-50 p-10 rounded-[40px] border border-red-100 text-center">
               <p className="text-red-500 font-bold text-xl">{error}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {list.length > 0 ? (
                <>
                  {list.map(property => (
                    <PropertyCard key={property._id} property={property} onClick={() => handlePropertyClick(property.slug)} />
                  ))}
                </>
              ) : (
                <div className="col-span-full py-32 text-center bg-gray-50 rounded-[60px] border-4 border-dashed border-gray-100">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                     <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                  </div>
                  <p className="text-gray-400 font-black text-2xl tracking-tight">No stays found matching these filters.</p>
                  <button onClick={() => setFilters({})} className="mt-6 text-primary font-bold hover:underline">Clear all filters</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Properties;
