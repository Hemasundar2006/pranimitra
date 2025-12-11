import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'How it Works', path: '/how-it-works' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-green-800 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold tracking-wider flex items-center gap-2">
              <img src="/PraniMitra_logo1.png" alt="Prani Mitra Logo" className="h-10 w-10 object-contain rounded-lg bg-white p-1" />
              Prani Mitra
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-200 hover:text-green-300 ${
                  isActive(link.path) ? 'text-green-300 border-b-2 border-green-300' : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:1800-123-4567"
              className="bg-yellow-500 hover:bg-yellow-400 text-green-900 font-bold py-2 px-6 rounded-full flex items-center gap-2 transition-all transform hover:scale-105 shadow-md"
            >
              <Phone size={18} />
              <span>1800-123-4567</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-green-300 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-green-900 pb-4">
          <div className="px-4 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-center hover:bg-green-800 ${
                  isActive(link.path) ? 'text-yellow-400 bg-green-800' : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:1800-123-4567"
              className="mt-4 bg-yellow-500 text-green-900 font-bold py-3 px-8 rounded-full flex items-center gap-2 justify-center w-3/4 mx-auto"
            >
              <Phone size={20} />
              Call Toll-Free
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
