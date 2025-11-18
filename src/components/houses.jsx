import React from 'react';
import { MapPin } from 'lucide-react';

function Hostelcard({ property }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition">
      <img 
        src={property.image} 
        alt={property.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full">
            {property.type}
          </span>
          <span className="text-green-600 text-xs font-semibold">Available</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">{property.title}</h3>
        
        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.location} • {property.distance}</span>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {property.amenities.map((amenity, index) => (
            <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              {amenity}
            </span>
          ))}
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div>
            <span className="text-2xl font-bold text-blue-600">KSh {property.price}</span>
            <span className="text-gray-500 text-sm">/month</span>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm font-semibold">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hostelcard;