import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const { userInfo, isAuthenticated } = useSelector(state => state.auth);
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchMyLeads = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/leads/my-leads', {
          headers: { Authorization: `Bearer ${userInfo?.token}` },
          withCredentials: true
        });
        setLeads(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyLeads();
  }, [isAuthenticated, navigate, userInfo]);

  return (
    <div className="max-w-6xl mx-auto p-4 md:py-10">
      <div className="flex justify-between items-end mb-8 border-b pb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">My Dashboard</h1>
          <p className="text-gray-500">Welcome back, {userInfo?.name}</p>
        </div>
        <Link to="/properties" className="btn-secondary text-sm">Find more stays</Link>
      </div>

      <div className="glass-card p-6 md:p-10">
        <h2 className="text-2xl font-semibold mb-6">Your Booking Requests</h2>
        {loading ? (
          <p className="text-gray-500 animate-pulse">Loading your requests...</p>
        ) : leads.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500 mb-4">You haven't requested any properties yet.</p>
            <Link to="/properties" className="btn-primary">Browse Properties</Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-600">
                  <th className="p-4 font-semibold rounded-tl-lg">Property Name</th>
                  <th className="p-4 font-semibold">Type</th>
                  <th className="p-4 font-semibold">Rent Expected</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold rounded-tr-lg">Action</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead._id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                    <td className="p-4 font-medium text-gray-800">{lead.propertyId?.title || 'Unknown Property'}</td>
                    <td className="p-4 uppercase text-xs tracking-wide text-gray-500">{lead.propertyId?.category || 'N/A'}</td>
                    <td className="p-4 text-primary font-medium">₹{lead.propertyId?.rent || '--'} /mo</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        lead.status === 'pending' ? 'bg-orange-100 text-orange-600' :
                        lead.status === 'verified' ? 'bg-green-100 text-green-600' :
                        'bg-red-100 text-red-600'
                      }`}>
                        {lead.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4">
                      <Link to={`/property/${lead.propertyId?._id}`} className="text-primary hover:underline text-sm font-medium">View Property</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
