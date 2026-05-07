import React from 'react';

const PropertyCard = React.memo(({ property, onClick }) => {
  const UPLOAD_URL = import.meta.env.VITE_UPLOAD_URL || 'http://localhost:5000/uploads';
  
  const imageUrl = property.media?.[0] 
    ? (property.media[0].startsWith('http') ? property.media[0] : `${UPLOAD_URL}/${property.media[0]}`) 
    : '/images/property_placeholder.png';

  // Extract region from collegeDistances if available
  const region = property.collegeDistances?.[0]?.college || 'Dehradun';
  const minDistance = property.collegeDistances?.[0]?.distance || null;

  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-[48px] overflow-hidden shadow-sm hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] transition-all duration-500 cursor-pointer border border-gray-100 flex flex-col h-full active:scale-[0.98]"
    >
      <div className="relative aspect-[4/3] overflow-hidden m-4 rounded-[36px]">
        <img 
          src={imageUrl} 
          alt={property.title} 
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        <div className="absolute top-4 left-4 flex gap-2">
           <span className="bg-white/90 backdrop-blur-md text-gray-900 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm">
             {property.category}
           </span>
           {property.isPromoted && (
             <span className="bg-emerald-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/30">
               Featured
             </span>
           )}
        </div>
        <div className="absolute bottom-4 left-4 right-4">
           <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-[24px] text-white">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 mb-1">Starting from</p>
              <p className="text-2xl font-black">₹{property.rent}<span className="text-sm font-medium opacity-60"> /mo</span></p>
           </div>
        </div>
      </div>

      <div className="p-8 pt-2 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-2xl font-black text-gray-900 leading-tight group-hover:text-primary transition-colors">{property.title}</h3>
            <p className="text-gray-400 font-bold text-sm mt-1">📍 {region}</p>
          </div>
        </div>

        <div className="space-y-3 mb-8">
           {minDistance !== null && (
             <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                   <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>
                </div>
                <span className="font-black text-gray-700">Just {minDistance} KM from campus</span>
             </div>
           )}
           <div className="flex items-center gap-3 text-sm">
              <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/></svg>
              </div>
              <span className="font-black text-gray-700">{property.sharingType} Sharing available</span>
           </div>
        </div>

        <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
           <span className="text-primary font-black text-sm uppercase tracking-widest">View Details</span>
           <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
           </div>
        </div>
      </div>
    </div>
  );
});

PropertyCard.displayName = 'PropertyCard';

export default PropertyCard;
