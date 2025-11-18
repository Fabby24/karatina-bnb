import React from 'react';
import { MapPin, Shield, Clock } from 'lucide-react';

function Features() {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Why Choose Karatina BnB?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-lg hover:shadow-lg transition bg-white">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Convenient Locations</h3>
            <p className="text-gray-600">
              Find houses within walking distance or a short ride from campus
            </p>
          </div>

          <div className="text-center p-6 rounded-lg hover:shadow-lg transition bg-white">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Verified Listings</h3>
            <p className="text-gray-600">
              All properties are verified to ensure safety and authenticity
            </p>
          </div>

          <div className="text-center p-6 rounded-lg hover:shadow-lg transition bg-white">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Quick & Easy</h3>
            <p className="text-gray-600">
              Browse, contact landlords, and secure your home in minutes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Features;
