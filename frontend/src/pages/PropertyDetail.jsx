import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';

const PropertyDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { userInfo } = useSelector(state => state.auth);
  const [property, setProperty] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [paymentProof, setPaymentProof] = useState(null);
  const [isShortlisted, setIsShortlisted] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    api.get(`/properties/slug/${slug}`)
      .then(res => {
        setProperty(res.data);
        if (userInfo && res.data._id) {
           // check if in shortlist
           setIsShortlisted(userInfo.shortlistedProperties?.includes(res.data._id));
        }
      })
      .catch(err => toast.error("Failed to fetch property details"));
  }, [slug, userInfo]);

  const toggleShortlist = async () => {
    if (!userInfo) return toast.error("Please login first");
    const loadingToast = toast.loading("Updating selection...");
    try {
      await api.post('/properties/shortlist', { propertyId: property._id });
      setIsShortlisted(!isShortlisted);
      toast.success(isShortlisted ? "Removed from Selection" : "Added to Selection!", { id: loadingToast });
    } catch (error) {
      toast.error("Failed to update selection", { id: loadingToast });
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!userInfo) return toast.error("Login to book!");
    if (!paymentProof) return toast.error("Please upload payment proof");

    const loadingToast = toast.loading("Uploading proof and submitting booking...");
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('image', paymentProof);
      const { data: uploadData } = await api.post('/upload', formData);

      await api.post('/leads', {
        propertyId: property._id,
        paymentProof: uploadData.url
      });

      toast.success("Booking request submitted! Admin will verify your payment.", { id: loadingToast });
      setShowBookingModal(false);
    } catch (error) {
      toast.error("Failed to submit booking", { id: loadingToast });
    } finally {
      setUploading(false);
    }
  };

  if (!property) return <div className="p-20 text-center font-bold text-2xl animate-pulse">Fetching Secure Details...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Gallery Section */}
        <div className="space-y-6">
          <div className="aspect-[16/10] rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
            <img src={property.media?.[0]} alt={property.title} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-6">
            {property.media?.slice(1, 4).map((img, i) => (
              <div key={i} className="aspect-square rounded-3xl overflow-hidden shadow-lg border-4 border-white hover:scale-105 transition-transform cursor-pointer">
                <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div className="space-y-8">
          <div className="flex justify-between items-start">
             <div>
                <div className="flex gap-2 mb-4">
                   <span className="bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-emerald-100">{property.category}</span>
                   <span className="bg-orange-50 text-orange-600 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-orange-100">Verified Listing</span>
                </div>
                <h1 className="text-5xl font-black text-gray-900 leading-tight">{property.title}</h1>
                <p className="text-gray-400 font-bold mt-3 text-lg">📍 Region: {property.title.split(' ').slice(-1)} Central Area</p>
             </div>
             <button onClick={toggleShortlist} className={`p-5 rounded-[24px] transition-all shadow-xl ${isShortlisted ? 'bg-emerald-500 text-white scale-110 shadow-emerald-500/40' : 'bg-white border border-gray-100 text-gray-400 hover:text-emerald-500'}`}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill={isShortlisted ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
             </button>
          </div>

          <div className="flex items-center gap-4 bg-gray-50 p-6 rounded-[32px] border border-gray-100 w-fit">
            <span className="text-5xl font-black text-emerald-600">₹{property.rent}</span>
            <div className="h-10 w-[2px] bg-gray-200"></div>
            <span className="text-gray-400 font-bold leading-tight">Monthly<br/>Rent</span>
          </div>

          <div className="space-y-6">
             <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-xl shadow-gray-200/40">
                <h3 className="font-black text-gray-900 mb-6 flex items-center gap-3 text-xl">
                   <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center">
                      <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                   </div>
                   University Proximity
                </h3>
                <div className="grid grid-cols-1 gap-4">
                   {property.collegeDistances?.map((dist, i) => (
                     <div key={i} className="flex justify-between items-center bg-gray-50 p-5 rounded-3xl border border-gray-100 hover:border-emerald-200 transition-colors">
                       <span className="font-black text-gray-700">{dist.college}</span>
                       <span className="bg-white text-emerald-600 px-5 py-2 rounded-2xl text-sm font-black shadow-sm border border-emerald-50">{dist.distance} KM</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-white border border-gray-100 rounded-[32px] shadow-lg shadow-gray-100">
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Accomodation</p>
                   <p className="font-black text-xl text-gray-800">{property.sharingType} Sharing</p>
                </div>
                <div className="p-6 bg-white border border-gray-100 rounded-[32px] shadow-lg shadow-gray-100">
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Status</p>
                   <p className="font-black text-xl text-emerald-600">Available Now</p>
                </div>
             </div>
          </div>

          <button onClick={() => setShowBookingModal(true)} className="w-full bg-emerald-600 text-white py-6 rounded-[32px] font-black text-2xl shadow-2xl shadow-emerald-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all">
             Secure This Room
          </button>
          <p className="text-center text-gray-400 text-sm font-bold">Secure pre-payment of ₹500 required</p>
        </div>
      </div>

      {/* Booking Modal Overlay */}
      {showBookingModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
           <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-xl" onClick={() => setShowBookingModal(false)}></div>
           <div className="bg-white w-full max-w-2xl rounded-[60px] overflow-hidden shadow-[0_40px_100px_-12px_rgba(0,0,0,0.5)] relative animate-in fade-in zoom-in duration-500">
              
              <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 p-12 text-white relative">
                 <button onClick={() => setShowBookingModal(false)} className="absolute top-10 right-10 hover:rotate-90 transition-all bg-white/10 p-3 rounded-full">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"/></svg>
                 </button>
                 <h2 className="text-5xl font-black mb-4">Confirm Selection</h2>
                 <p className="text-emerald-100 font-bold text-lg opacity-80">You are about to secure your room at {property.title}</p>
              </div>
              
              <div className="p-12 space-y-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
                 <div className="bg-gray-50 p-6 rounded-[40px] border border-gray-100 space-y-4">
                    <div className="flex justify-between items-center">
                       <span className="font-black text-gray-400 uppercase text-xs tracking-widest">Pre-Booking Amount</span>
                       <span className="font-black text-3xl text-emerald-600">₹500.00</span>
                    </div>
                    <p className="text-xs text-gray-400 font-bold leading-relaxed">This amount is fully refundable if the property doesn't match the description upon visit. It ensures your priority in the verification queue.</p>
                 </div>

                 <div className="space-y-6">
                    <div className="flex flex-col md:flex-row gap-8 items-center p-8 border-4 border-emerald-50 bg-emerald-50/20 rounded-[48px]">
                       <div className="bg-white p-4 rounded-[32px] shadow-2xl border-4 border-white">
                          <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=studentstays@bank&pn=StudentStays&am=500&cu=INR`} alt="QR" className="w-32 h-32" />
                       </div>
                       <div className="text-center md:text-left">
                          <p className="font-black text-2xl text-gray-900 mb-2">Scan & Pay ₹500</p>
                          <div className="space-y-1 text-sm font-bold text-gray-500">
                             <p>UPI: studentstays@okaxis</p>
                             <p>A/C: 9182736450</p>
                             <p>IFSC: UTIB0001234 (AXIS)</p>
                          </div>
                       </div>
                    </div>

                    <form onSubmit={handleBooking} className="space-y-6">
                       <div className="space-y-4">
                          <label className="block text-xl font-black text-gray-900">Proof of Payment</label>
                          <div className="relative group">
                             <input type="file" required onChange={(e) => setPaymentProof(e.target.files[0])} className="absolute inset-0 opacity-0 cursor-pointer z-10" />
                             <div className={`p-12 border-4 border-dashed rounded-[40px] transition-all text-center flex flex-col items-center ${paymentProof ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 group-hover:border-emerald-400 bg-gray-50'}`}>
                                {paymentProof ? (
                                  <>
                                     <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mb-4 text-white">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
                                     </div>
                                     <span className="font-black text-emerald-600 text-lg">{paymentProof.name}</span>
                                  </>
                                ) : (
                                  <>
                                     <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mb-4 text-gray-400 group-hover:scale-110 transition-transform">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
                                     </div>
                                     <p className="text-gray-400 font-black text-lg">Click to upload screenshot</p>
                                  </>
                                )}
                             </div>
                          </div>
                       </div>
                       
                       <button type="submit" disabled={uploading} className="w-full bg-gray-900 text-white py-7 rounded-[32px] font-black text-2xl hover:bg-black active:scale-[0.98] transition-all shadow-2xl disabled:opacity-50">
                          {uploading ? 'Processing Your Request...' : 'Finalize Selection'}
                       </button>
                    </form>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetail;
