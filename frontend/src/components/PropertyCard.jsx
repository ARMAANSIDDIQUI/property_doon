import React from 'react';

const PropertyCard = ({ property, onClick }) => {
  // Use placeholder if no media
  const imageUrl = property.media && property.media.length > 0 
    ? property.media[0] 
    : 'https://placehold.co/600x400/png?text=Property+Image';

  // Obfuscate location: "Near [CollegeName] (X km)"
  const distanceInfo = property.collegeDistances && property.collegeDistances.length > 0
    ? `Near ${property.collegeDistances[0].college} (${property.collegeDistances[0].distance} km)`
    : 'Dehradun region';

  return (
    <div className="glass-card overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer relative" onClick={() => onClick(property._id)}>
      {property.isPromoted && (
        <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10">
          Featured
        </div>
      )}
      <img src={imageUrl} alt={property.title} className="w-full h-48 object-cover" />
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg">{property.title}</h3>
          <span className="bg-primary/20 text-primary font-semibold px-3 py-1 rounded-full text-sm">
            ₹{property.rent}/mo
          </span>
        </div>
        <p className="text-gray-500 text-sm mb-3">📍 {distanceInfo}</p>
        
        <div className="flex gap-2 flex-wrap mb-4">
          <span className="bg-gray-100 text-xs px-2 py-1 rounded-md">{property.category}</span>
          <span className="bg-gray-100 text-xs px-2 py-1 rounded-md">{property.sharingType} sharing</span>
          <span className="bg-gray-100 text-xs px-2 py-1 rounded-md">{property.furnishing}</span>
        </div>

        <button className="w-full btn-secondary py-2 text-sm">Request Details / Book</button>
      </div>
    </div>
  );
};

export default PropertyCard;
