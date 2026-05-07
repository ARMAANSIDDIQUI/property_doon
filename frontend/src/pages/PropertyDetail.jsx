import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { FaMapMarkerAlt } from 'react-icons/fa';

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, userInfo } = useSelector(state => state.auth);
  
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentProof, setPaymentProof] = useState('');

  useEffect(() => {
    const getProperty = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/properties/${id}`);
        setProperty(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getProperty();
  }, [id]);

  const handleBook = () => {
    if (!isAuthenticated) {
      alert("Please login first to book or request details.");
      navigate('/login');
      return;
    }
    setShowPayment(true);
  };

  const submitProof = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${userInfo?.token}` } };
      await axios.post('http://localhost:5000/api/leads', { propertyId: id, paymentProof }, { withCredentials: true });
      alert("Request submitted! Our team will verify and contact you.");
      setShowPayment(false);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to submit request.");
    }
  };

  if (loading) return <div className="text-center p-10 animate-pulse">Loading...</div>;
  if (!property) return <div className="text-center p-10 text-red-500">Property not found</div>;

  const imageUrl = property.media?.length > 0 ? property.media[0] : 'https://placehold.co/1200x500/png?text=Property+Image';
  const locationText = property.collegeDistances?.length > 0 ? `Near ${property.collegeDistances[0].college}` : 'Dehradun Region';

  return (
    <div className="glass-card overflow-hidden">
      <img src={imageUrl} alt={property.title} className="w-full h-64 md:h-96 object-cover" />
      
      <div className="p-8">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{property.title}</h1>
            <p className="text-gray-500 mt-2 text-lg flex items-center"><FaMapMarkerAlt className="mr-2 text-primary" /> {locationText} (Exact location hidden for privacy)</p>
          </div>
          <div className="bg-primary/10 p-4 rounded-xl text-center">
            <p className="text-primary font-bold text-2xl">₹{property.rent} <span className="text-sm font-normal">/ month</span></p>
            <p className="text-xs text-gray-500 uppercase tracking-wide mt-1">{property.category} • {property.sharingType}</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-3">About the space</h3>
          <p className="text-gray-600 leading-relaxed text-lg">{property.description || "A wonderful place tailored for students."}</p>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Amenities Include</h3>
          <div className="flex flex-wrap gap-3">
            {property.features?.map((f, i) => (
              <span key={i} className="bg-secondary text-primary px-4 py-2 rounded-lg font-medium shadow-sm">{f}</span>
            ))}
            <span className="bg-secondary text-primary px-4 py-2 rounded-lg font-medium shadow-sm">{property.furnishing}</span>
          </div>
        </div>

        {!showPayment ? (
          <button onClick={handleBook} className="btn-primary w-full text-lg py-4">Request Details & Booking Info</button>
        ) : (
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mt-6">
            <h3 className="text-2xl font-semibold mb-2">Secure Your Booking</h3>
            <p className="mb-4 text-gray-600">Send ₹1000 to the UPI ID below to confirm your interest. This ensures priority processing and is 100% refundable if you don't finalize the property.</p>
            <div className="bg-gray-50 p-4 rounded-lg mb-4 flex items-center justify-center">
               <img src="https://placehold.co/200x200/png?text=QR+Code" alt="UPI QR" className="w-32 h-32" />
               <div className="ml-6">
                 <p className="font-bold text-lg">UPI ID: hostelbooking@ybl</p>
                 <p className="text-sm text-gray-500">Bank Details on request</p>
               </div>
            </div>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Upload Payment Proof (Screenshot of transaction)</label>
              <input 
                type="file" 
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-opacity-90" 
                onChange={async (e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const data = new FormData();
                    data.append('media', file);
                    try {
                      const res = await axios.post('http://localhost:5000/api/upload', data);
                      setPaymentProof(res.data.url);
                    } catch (err) {
                      alert("Upload failed");
                    }
                  }
                }} 
              />
              {paymentProof && <p className="text-xs text-emerald-600 mt-2 font-bold">Proof uploaded successfully!</p>}
            </div>
            
            <div className="flex gap-4">
              <button className="btn-primary flex-1" onClick={submitProof} disabled={!paymentProof}>Submit Proof</button>
              <button className="btn-secondary" onClick={() => setShowPayment(false)}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDetail;
