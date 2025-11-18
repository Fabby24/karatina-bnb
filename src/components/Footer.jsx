import React from 'react';
import { Home } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Home className="w-6 h-6" />
          <span className="text-lg font-bold">Karatina BnB</span>
        </div>
        <p className="text-gray-400 mb-4">
          Connecting Karatina University students with quality accommodation
        </p>
        <p className="text-gray-500 text-sm">
          © 2024 Karatina BnB. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;