import React, { useState } from 'react';
import { Home } from 'lucide-react';

function Navbar({ onLoginClick, onSignupClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Home className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-800">Karatina BnB</span>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a href="#home" className="text-gray-700 hover:text-blue-600 px-3 py-2">Home</a>
            <a href="#listings" className="text-gray-700 hover:text-blue-600 px-3 py-2">Listings</a>
            <a href="#about" className="text-gray-700 hover:text-blue-600 px-3 py-2">About</a>
            <button 
              onClick={onLoginClick}
              className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition cursor-pointer"
            >
              Login
            </button>
            <button 
              onClick={onSignupClick}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-gray-700 transition cursor-pointer"
            >
              Sign Up
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-6 h-0.5 bg-gray-600 mb-1"></div>
            <div className="w-6 h-0.5 bg-gray-600 mb-1"></div>
            <div className="w-6 h-0.5 bg-gray-600"></div>
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <a href="#home" className="block text-gray-700 hover:text-blue-600 px-3 py-2">Home</a>
            <a href="#listings" className="block text-gray-700 hover:text-blue-600 px-3 py-2">Listings</a>
            <a href="#about" className="block text-gray-700 hover:text-blue-600 px-3 py-2">About</a>
            <div className="flex flex-col space-y-2 mt-3 px-3">
              <button 
                onClick={onLoginClick}
                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition"
              >
                Login
              </button>
              <button 
                onClick={onSignupClick}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;