import React from 'react';
import { Heart, Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-green-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src="/PraniMitra_logo1.png" alt="Prani Mitra Logo" className="h-8 w-8 object-contain rounded-full bg-white p-1" />
              <h3 className="text-2xl font-bold text-white">Prani Mitra</h3>
            </div>
            <p className="mb-4 max-w-md">
              Empowering farmers and villagers with expert veterinary care and agricultural advice through AI-driven technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-green-400 transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-green-400 transition-colors">Our Services</Link></li>
              <li><Link to="/how-it-works" className="hover:text-green-400 transition-colors">How It Works</Link></li>
              <li><Link to="/contact" className="hover:text-green-400 transition-colors">Contact Support</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-2">
              <li>Toll Free: 1800-123-4567</li>
              <li>Email: help@pranimitra.org</li>
              <li>Address: 123 Village Road, District Hub</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-green-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} Prani Mitra. All rights reserved.</p>
          <div className="flex items-center gap-1 mt-2 md:mt-0">
            <span>Made with</span>
            <Heart size={16} className="text-red-500 fill-current" />
            <span>for our farmers.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
