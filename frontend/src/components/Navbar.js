import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaTrain, FaUser, FaSignOutAlt, FaBars, FaTimes, FaCog, FaBell } from 'react-icons/fa';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/search', label: 'Search Trains' },
    { to: '/pnr-check', label: 'PNR Check' },
  ];

  const authLinks = [
    { to: '/bookings', label: 'My Bookings' },
    { to: '/profile', label: 'Profile' },
  ];

  const adminLinks = [
    { to: '/admin', label: 'Dashboard' },
    { to: '/admin/trains', label: 'Manage Trains' },
    { to: '/admin/bookings', label: 'All Bookings' },
    { to: '/admin/users', label: 'Users' },
  ];

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-white/20 shadow-soft sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo and main nav */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <FaTrain className="h-8 w-8 text-primary-600 group-hover:text-primary-700 transition-colors duration-300" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-500 rounded-full animate-pulse"></div>
              </div>
              <span className="text-xl font-bold text-gradient font-display">Railway Booking</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Main Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  isActive(link.to)
                    ? 'text-primary-700 bg-primary-100 ring-2 ring-primary-500/30 shadow-soft'
                    : 'text-neutral-700 hover:text-primary-700 hover:bg-primary-50 hover:shadow-soft'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Authentication Links */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                {/* User Links */}
                {authLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      isActive(link.to)
                        ? 'text-primary-700 bg-primary-100 ring-2 ring-primary-500/30 shadow-soft'
                        : 'text-neutral-700 hover:text-primary-700 hover:bg-primary-50 hover:shadow-soft'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Admin Links */}
                {user?.role === 'admin' && (
                  <div className="relative group">
                    <button className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold text-neutral-700 hover:text-primary-700 hover:bg-primary-50 hover:shadow-soft transition-all duration-300">
                      <FaCog className="h-4 w-4" />
                      <span>Admin</span>
                      <div className="w-2 h-2 bg-accent-500 rounded-full"></div>
                    </button>
                    <div className="absolute right-0 mt-2 w-56 bg-white/95 backdrop-blur-md rounded-2xl shadow-large border border-white/20 py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right scale-95 group-hover:scale-100">
                      {adminLinks.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          className="block px-4 py-3 text-sm text-neutral-700 hover:bg-primary-50 hover:text-primary-700 transition-colors duration-200"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* User Menu */}
                <div className="relative group">
                  <button className="flex items-center space-x-3 px-4 py-2 rounded-xl text-sm font-semibold text-neutral-700 hover:text-primary-700 hover:bg-primary-50 hover:shadow-soft transition-all duration-300">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                      {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                    <span className="hidden lg:block">{user?.name || 'User'}</span>
                    <FaUser className="h-4 w-4" />
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-md rounded-2xl shadow-large border border-white/20 py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right scale-95 group-hover:scale-100">
                    <div className="px-4 py-2 border-b border-neutral-100">
                      <p className="text-sm font-semibold text-neutral-900">{user?.name}</p>
                      <p className="text-xs text-neutral-500">{user?.email}</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-3 text-sm text-danger-600 hover:bg-danger-50 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <FaSignOutAlt className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="btn-ghost"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="btn-primary"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl text-neutral-700 hover:text-primary-700 hover:bg-primary-50 transition-all duration-300"
            >
              {isMenuOpen ? (
                <FaTimes className="h-6 w-6" />
              ) : (
                <FaBars className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-white/20 shadow-medium">
          <div className="px-4 py-6 space-y-4">
            {/* Main Navigation Links */}
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  isActive(link.to)
                    ? 'text-primary-700 bg-primary-100 ring-2 ring-primary-500/30'
                    : 'text-neutral-700 hover:text-primary-700 hover:bg-primary-50'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Authentication Links */}
            {isAuthenticated ? (
              <>
                {/* User Links */}
                {authLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                      isActive(link.to)
                        ? 'text-primary-700 bg-primary-100 ring-2 ring-primary-500/30'
                        : 'text-neutral-700 hover:text-primary-700 hover:bg-primary-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}

                {/* Admin Links */}
                {user?.role === 'admin' && (
                  <div className="space-y-2">
                    <p className="px-4 py-2 text-xs font-semibold text-neutral-500 uppercase tracking-wide">Admin</p>
                    {adminLinks.map((link) => (
                      <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => setIsMenuOpen(false)}
                        className="block px-4 py-3 rounded-xl text-sm font-semibold text-neutral-700 hover:text-primary-700 hover:bg-primary-50 transition-all duration-300"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}

                {/* User Info */}
                <div className="px-4 py-3 border-t border-neutral-100">
                  <p className="text-sm font-semibold text-neutral-900">{user?.name}</p>
                  <p className="text-xs text-neutral-500">{user?.email}</p>
                </div>

                {/* Logout */}
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 text-sm text-danger-600 hover:bg-danger-50 transition-colors duration-200 flex items-center space-x-2"
                >
                  <FaSignOutAlt className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <div className="space-y-3 pt-4 border-t border-neutral-100">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-ghost w-full justify-center"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar; 