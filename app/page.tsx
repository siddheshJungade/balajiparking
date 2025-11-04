"use client"
import Image from "next/image";
import { Car, Clock, MapPin, Phone, Mail, Shield, CreditCard, Calendar, CheckCircle } from 'lucide-react';
import { useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState('home');
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    vehicleNumber: '',
    vehicleType: 'car',
    date: '',
    duration: '1',
    location: ''
  });

  const services = [
    { icon: Car, title: 'Secure Parking', desc: 'CCTV monitored parking spaces' },
    { icon: Clock, title: '24/7 Access', desc: 'Round the clock availability' },
    { icon: Shield, title: 'Safety First', desc: 'Professional security personnel' },
    { icon: CreditCard, title: 'Easy Payment', desc: 'Multiple payment options' }
  ];

  const locations = [
    { name: 'MG Road', slots: 45, rate: '₹50/hr' },
    { name: 'Koramangala', slots: 32, rate: '₹40/hr' },
    { name: 'Whitefield', slots: 28, rate: '₹35/hr' },
    { name: 'Indiranagar', slots: 38, rate: '₹45/hr' }
  ];

  const handleInputChange = (e: any) => {
    setBookingForm({
      ...bookingForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (!bookingForm.name || !bookingForm.phone || !bookingForm.vehicleNumber || !bookingForm.location || !bookingForm.date) {
      alert('Please fill all required fields');
      return;
    }
    alert('Booking request submitted! We will contact you shortly.');
    setBookingForm({
      name: '',
      phone: '',
      vehicleNumber: '',
      vehicleType: 'car',
      date: '',
      duration: '1',
      location: ''
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation */}
      <nav className="bg-black/50 backdrop-blur-md fixed w-full z-50 border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img 
                src="./logo.png" 
                alt="BMS Logo" 
                className="h-12"
              />
            </div>
            <div className="hidden md:flex space-x-8">
              {['home', 'services', 'contact'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`capitalize transition-colors ${
                    activeTab === tab
                      ? 'text-cyan-400'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {activeTab === 'home' && (
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=1200&h=500&fit=crop" 
                alt="Modern parking facility"
                className="w-full h-96 object-cover"
              />
            </div>
            
            <div className="text-center">
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Smart Parking Solutions
              </h1>
              <p className="text-xl md:text-2xl text-blue-200 mb-8 max-w-3xl mx-auto">
                Secure, convenient, and affordable parking spaces across the city
              </p>
            </div>
            
            <div className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8">
              {services.map((service, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-blue-400/30 hover:border-cyan-400 transition-all transform hover:scale-105">
                  <service.icon className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                  <h3 className="text-white font-semibold text-lg mb-2">{service.title}</h3>
                  <p className="text-blue-200 text-sm">{service.desc}</p>
                </div>
              ))}
            </div>

            {/* Contact Info on Home Page */}
            <div className="mt-16 bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-blue-400/30 max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-white mb-6 text-center">Get In Touch</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center space-x-4">
                  <Phone className="w-10 h-10 text-cyan-400" />
                  <div>
                    <p className="text-blue-200 text-sm">Call Us</p>
                    <p className="text-white font-semibold text-lg">+91 7020962896</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className="w-10 h-10 text-cyan-400" />
                  <div>
                    <p className="text-blue-200 text-sm">Email Us</p>
                    <p className="text-white font-semibold text-lg">om.patange1997@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Services */}
      {activeTab === 'services' && (
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-8 text-center">Our Services</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=300&fit=crop" 
                  alt="Secure parking facility"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=400&h=300&fit=crop" 
                  alt="Luxury car parking"
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop" 
                  alt="EV charging station"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-blue-400/30">
                <CheckCircle className="w-12 h-12 text-green-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">Hourly Parking</h3>
                <p className="text-blue-200 mb-4">Flexible hourly rates. Perfect for short visits and shopping trips.</p>
                <ul className="text-blue-200 space-y-2">
                  <li>• No minimum duration</li>
                  <li>• Pay only for the time used</li>
                  <li>• Digital payment options</li>
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-blue-400/30">
                <Calendar className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">Monthly Pass</h3>
                <p className="text-blue-200 mb-4">Save up to 40% with our monthly parking subscriptions. Ideal for regular commuters.</p>
                <ul className="text-blue-200 space-y-2">
                  <li>• Guaranteed parking spot</li>
                  <li>• Priority access</li>
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-blue-400/30">
                <Shield className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">Valet Service</h3>
                <p className="text-blue-200 mb-4">Premium valet parking service at select locations for maximum convenience.</p>
                <ul className="text-blue-200 space-y-2">
                  <li>• Professional attendants</li>
                  <li>• Car wash comming soon..</li>
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-blue-400/30">
                <Car className="w-12 h-12 text-yellow-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-4">EV Charging</h3>
                <p className="text-blue-200 mb-4">Electric vehicle charging stations available at all major locations.</p>
                <ul className="text-blue-200 space-y-2">
                  <li>• Fast charging available</li>
                  <li>• Multiple connector types</li>
                  <li>• Eco-friendly initiative</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Locations */}
      {activeTab === 'locations' && (
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-8 text-center">Parking Locations</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600&h=400&fit=crop" 
                  alt="Underground parking"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=600&h=400&fit=crop" 
                  alt="Multi-level parking"
                  className="w-full h-64 object-cover"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {locations.map((location, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-blue-400/30 hover:border-cyan-400 transition-all">
                  <MapPin className="w-10 h-10 text-cyan-400 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">{location.name}</h3>
                  <p className="text-blue-200 mb-2">Available Slots: <span className="text-green-400 font-bold">{location.slots}</span></p>
                  <p className="text-cyan-400 font-semibold text-lg">{location.rate}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Booking Form */}
      {activeTab === 'booking' && (
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-8 text-center">Book Your Parking</h2>
            
            <div className="mb-8 rounded-xl overflow-hidden shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1000&h=300&fit=crop" 
                alt="Reserved parking spots"
                className="w-full h-64 object-cover"
              />
            </div>
            
            <div className="max-w-2xl mx-auto">
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-blue-400/30">
                <div className="space-y-6">
                  <div>
                    <label className="block text-white mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={bookingForm.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-blue-400/30 text-white placeholder-blue-200 focus:outline-none focus:border-cyan-400"
                      placeholder="Enter your name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white mb-2">Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={bookingForm.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-blue-400/30 text-white placeholder-blue-200 focus:outline-none focus:border-cyan-400"
                      placeholder="Enter phone number"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white mb-2">Vehicle Number</label>
                    <input
                      type="text"
                      name="vehicleNumber"
                      value={bookingForm.vehicleNumber}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-blue-400/30 text-white placeholder-blue-200 focus:outline-none focus:border-cyan-400"
                      placeholder="e.g., KA01AB1234"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white mb-2">Vehicle Type</label>
                    <select
                      name="vehicleType"
                      value={bookingForm.vehicleType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-blue-400/30 text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="car">Car</option>
                      <option value="bike">Bike</option>
                      <option value="suv">SUV</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-white mb-2">Location</label>
                    <select
                      name="location"
                      value={bookingForm.location}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-blue-400/30 text-white focus:outline-none focus:border-cyan-400"
                    >
                      <option value="">Select location</option>
                      {locations.map((loc, idx) => (
                        <option key={idx} value={loc.name}>{loc.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white mb-2">Date</label>
                      <input
                        type="date"
                        name="date"
                        value={bookingForm.date}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg bg-white/20 border border-blue-400/30 text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-white mb-2">Duration (hours)</label>
                      <input
                        type="number"
                        name="duration"
                        value={bookingForm.duration}
                        onChange={handleInputChange}
                        min="1"
                        className="w-full px-4 py-3 rounded-lg bg-white/20 border border-blue-400/30 text-white focus:outline-none focus:border-cyan-400"
                      />
                    </div>
                  </div>
                  
                  <button
                    onClick={handleSubmit}
                    className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all transform hover:scale-105"
                  >
                    Submit Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact */}
      {activeTab === 'contact' && (
        <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-12 text-center">Contact Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-blue-400/30">
                { /* <Phone className="w-12 h-12 text-cyan-400 mb-4" /> */}
                <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                <p className="text-blue-200">+91 7020962896</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-blue-400/30">
                {/* <Mail className="w-12 h-12 text-cyan-400 mb-4" /> */}
                <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                <p className="text-blue-200">om.patange1997@gmail.com</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-lg p-8 rounded-xl border border-blue-400/30 md:col-span-2">
                <MapPin className="w-12 h-12 text-cyan-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Head Office</h3>
                <p className="text-blue-200">123, Business Park, MG Road</p>
                <p className="text-blue-200">Bangalore, Karnataka 560001</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-md border-t border-blue-500/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-blue-200">© 2025 Balaji Management Solution. All rights reserved.</p>
          <p className="text-blue-300 mt-2">Making parking hassle-free across the city</p>
        </div>
      </footer>
    </div>
  );
}
