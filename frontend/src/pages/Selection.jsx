import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import { useSelector } from 'react-redux';
import PropertyCard from '../components/PropertyCard';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Selection = () => {
  const { userInfo } = useSelector(state => state.auth);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userInfo) return navigate('/login');

    const fetchShortlist = async () => {
      try {
        const { data } = await api.get('/auth/profile');
        const res = await api.get('/properties');
        const shortlisted = res.data.properties.filter(p => data.shortlistedProperties?.includes(p._id));
        setProperties(shortlisted);
      } catch (error) {
        toast.error("Failed to fetch your selection");
      } finally {
        setLoading(false);
      }
    };

    fetchShortlist();
  }, [userInfo, navigate]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
         <h1 className="text-5xl font-black text-gray-900 mb-4">My Selection</h1>
         <p className="text-gray-400 font-bold text-lg">Your curated vault of potential stays. Compare and book your top picks.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
           {[1,2,3].map(i => <div key={i} className="h-96 bg-gray-50 rounded-[40px] animate-pulse"></div>)}
        </div>
      ) : properties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
           {properties.map(prop => (
             <PropertyCard key={prop._id} property={prop} onClick={() => navigate(`/property/${prop.slug}`)} />
           ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-gray-50 rounded-[60px] border-4 border-dashed border-gray-100">
           <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
           </div>
           <h3 className="text-2xl font-black text-gray-900 mb-2">Your selection is empty</h3>
           <p className="text-gray-400 font-bold mb-8">Shortlist some properties to see them here.</p>
           <button onClick={() => navigate('/properties')} className="bg-primary text-white px-10 py-4 rounded-2xl font-black shadow-lg shadow-emerald-500/30 hover:scale-105 transition-all">Explore Properties</button>
        </div>
      )}
    </div>
  );
};

export default Selection;
