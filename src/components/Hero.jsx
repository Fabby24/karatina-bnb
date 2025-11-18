import React from 'react';
import { MapPin, Search } from 'lucide-react';

function Hero({ searchLocation, setSearchLocation, searchPrice, setSearchPrice, onSearch }) {
  return (
    <section className="pt-24 pb-16 px-4 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Find Your Perfect Home Near <span className="text-blue-600">Karatina University</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover affordable and convenient housing options for students
          </p>
          
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 flex items-center border border-gray-300 rounded-lg px-4 py-3">
                <MapPin className="w-5 h-5 text-gray-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Location (e.g., Town, Gititu)" 
                  className="flex-1 outline-none"
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
              </div>
              <div className="flex-1 flex items-center border border-gray-300 rounded-lg px-4 py-3">
                <input 
                  type="text" 
                  placeholder="Max price (e.g., 5000)" 
                  className="flex-1 outline-none"
                  value={searchPrice}
                  onChange={(e) => setSearchPrice(e.target.value)}
                />
              </div>
              <button 
                onClick={onSearch}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition flex items-center justify-center"
              >
                <Search className="w-5 h-5 mr-2" />
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;