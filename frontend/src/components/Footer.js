import React from 'react';
import { Link } from 'react-router-dom';
import { FaTrain, FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    quickLinks: [
      { to: '/', label: 'Home' },
      { to: '/search', label: 'Search Trains' },
      { to: '/pnr-check', label: 'PNR Check' },
      { to: '/bookings', label: 'My Bookings' },
    ],
    support: [
      { to: '/help', label: 'Help Center' },
      { to: '/contact', label: 'Contact Us' },
      { to: '/faq', label: 'FAQ' },
      { to: '/support', label: '24/7 Support' },
    ],
    legal: [
      { to: '/terms', label: 'Terms of Service' },
      { to: '/privacy', label: 'Privacy Policy' },
      { to: '/refund', label: 'Refund Policy' },
      { to: '/cancellation', label: 'Cancellation Policy' },
    ],
  };

  const socialLinks = [
    { icon: FaFacebook, href: '#', label: 'Facebook' },
    { icon: FaTwitter, href: '#', label: 'Twitter' },
    { icon: FaInstagram, href: '#', label: 'Instagram' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-hero-pattern opacity-5"></div>
      
      <div className="relative">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <FaTrain className="h-8 w-8 text-primary-400" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-500 rounded-full animate-pulse"></div>
                </div>
                <span className="text-2xl font-bold text-gradient font-display">Railway Booking</span>
              </div>
              <p className="text-neutral-300 mb-6 leading-relaxed">
                Your trusted partner for seamless railway reservations. Experience the future of train booking with our advanced platform.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-neutral-300">
                  <FaPhone className="h-4 w-4 text-primary-400" />
                  <span>+91 1800-123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-neutral-300">
                  <FaEnvelope className="h-4 w-4 text-primary-400" />
                  <span>support@railwaybooking.com</span>
                </div>
                <div className="flex items-center space-x-3 text-neutral-300">
                  <FaMapMarkerAlt className="h-4 w-4 text-primary-400" />
                  <span>Mumbai, Maharashtra, India</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-white">Quick Links</h3>
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center space-x-2 group"
                    >
                      <div className="w-1 h-1 bg-primary-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-white">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center space-x-2 group"
                    >
                      <div className="w-1 h-1 bg-primary-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-lg font-semibold mb-6 text-white">Legal</h3>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-neutral-300 hover:text-primary-400 transition-colors duration-300 flex items-center space-x-2 group"
                    >
                      <div className="w-1 h-1 bg-primary-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="mt-16 pt-8 border-t border-neutral-700">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl font-bold mb-4 text-white">Stay Updated</h3>
              <p className="text-neutral-300 mb-6">
                Subscribe to our newsletter for the latest updates, offers, and travel tips.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-xl bg-neutral-800 border border-neutral-600 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-300"
                />
                <button className="btn-primary bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-neutral-700 bg-neutral-900/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Copyright */}
              <div className="flex items-center space-x-2 text-neutral-400">
                <span>&copy; {currentYear} Railway Booking System. All rights reserved.</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline">Made with</span>
                <FaHeart className="h-4 w-4 text-danger-500 animate-pulse" />
                <span className="hidden sm:inline">in India</span>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 bg-neutral-800 hover:bg-primary-600 rounded-xl flex items-center justify-center text-neutral-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-glow"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-2 h-2 bg-primary-400 rounded-full animate-pulse"></div>
      <div className="absolute top-20 right-20 w-1 h-1 bg-accent-500 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 left-20 w-1.5 h-1.5 bg-primary-300 rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-1 h-1 bg-accent-400 rounded-full animate-pulse"></div>
    </footer>
  );
};

export default Footer; 