import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Signup from './components/Signup';
import Hero from './components/Hero';
import HouseListing from './components/HouseListing';
import Features from './components/Features';
import Stats from './components/stats';
import Footer from './components/Footer';
import Hostelcard from './components/houses';

function App() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchPrice, setSearchPrice] = useState('');

  const properties = [
    {
      id: 1,
      title: "Modern Bedsitter - Town",
      location: "Karatina Town",
      price: "4,500",
      type: "Bedsitter",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500",
      amenities: ["WiFi", "Water", "Security"],
      distance: "5 min walk",
      available: true
    },
    {
      id: 2,
      title: "Spacious 1BR - Gititu",
      location: "Gititu",
      price: "6,000",
      type: "1 Bedroom",
      image: "https://images.unsplash.com/photo-1502672260066-6bc2614afd49?w=500",
      amenities: ["WiFi", "Parking", "Water", "Electricity"],
      distance: "10 min walk",
      available: true
    },
    {
      id: 3,
      title: "Affordable Single Room",
      location: "Kiamathaga",
      price: "3,000",
      type: "Single Room",
      image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500",
      amenities: ["Water", "Security"],
      distance: "15 min walk",
      available: true
    },
    {
      id: 4,
      title: "Shared 2BR Apartment",
      location: "Karatina Town",
      price: "8,000",
      type: "2 Bedroom",
      image: "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=500",
      amenities: ["WiFi", "Water", "Security", "Balcony"],
      distance: "8 min walk",
      available: true
    },
    {
      id: 5,
      title: "Cozy Bedsitter - Near Campus",
      location: "University Gate",
      price: "5,000",
      type: "Bedsitter",
      image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=500",
      amenities: ["WiFi", "Water", "24/7 Security"],
      distance: "3 min walk",
      available: true
    },
    {
      id: 6,
      title: "Spacious Studio",
      location: "Gititu",
      price: "7,500",
      type: "Studio",
      image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=500",
      amenities: ["WiFi", "Parking", "Water", "Kitchen"],
      distance: "12 min walk",
      available: true
    }
  ];

  const [filteredProperties, setFilteredProperties] = useState(properties);

  const handleSearch = () => {
    let filtered = properties;

    if (searchLocation) {
      filtered = filtered.filter(prop => 
        prop.location.toLowerCase().includes(searchLocation.toLowerCase())
      );
    }

    if (searchPrice) {
      const maxPrice = parseInt(searchPrice.replace(/,/g, ''));
      filtered = filtered.filter(prop => 
        parseInt(prop.price.replace(/,/g, '')) <= maxPrice
      );
    }

    setFilteredProperties(filtered);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        onLoginClick={() => setShowLogin(true)}
        onSignupClick={() => setShowSignup(true)}
      />

      <Login 
        show={showLogin}
        onClose={() => setShowLogin(false)}
        onSwitchToSignup={() => {
          setShowLogin(false);
          setShowSignup(true);
        }}
      />

      <Sign-up 
        show={showSignup}
        onClose={() => setShowSignup(false)}
        onSwitchToLogin={() => {
          setShowSignup(false);
          setShowLogin(true);
        }}
      />

      <Hero 
        searchLocation={searchLocation}
        setSearchLocation={setSearchLocation}
        searchPrice={searchPrice}
        setSearchPrice={setSearchPrice}
        onSearch={handleSearch}
      />

    <div>
      {properties.map((property) => (
        <Hostelcard key={property.id} property={property} />
      ))}
    </div>
      <Features />

      <Stats />

      <Footer />
    </div>
  );
}

export default App;