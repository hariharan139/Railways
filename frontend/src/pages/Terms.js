import React from 'react';
import { FaShieldAlt, FaGavel, FaUserCheck, FaExclamationTriangle, FaCheckCircle, FaTimes } from 'react-icons/fa';

const Terms = () => {
  const sections = [
    {
      title: "Acceptance of Terms",
      content: "By accessing and using the Railway Booking System website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service."
    },
    {
      title: "Description of Service",
      content: "The Railway Booking System provides online railway ticket booking services, including but not limited to train search, seat reservation, payment processing, and booking management. We reserve the right to modify or discontinue any part of our service at any time."
    },
    {
      title: "User Registration and Account",
      content: "To use certain features of our service, you must register for an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate, current, and complete. You are responsible for safeguarding your account credentials."
    },
    {
      title: "Booking and Payment Terms",
      content: "All bookings are subject to availability and confirmation. Payment must be made in full at the time of booking. We accept various payment methods as listed on our website. Prices are subject to change without notice. Cancellation and refund policies apply as per our cancellation policy."
    },
    {
      title: "User Conduct",
      content: "You agree not to use the service for any unlawful purpose or to solicit others to perform unlawful acts. You must not violate any international, federal, provincial, or state regulations, rules, laws, or local ordinances. You must not harass, abuse, insult, harm, defame, slander, disparage, intimidate, or discriminate."
    },
    {
      title: "Intellectual Property Rights",
      content: "The service and its original content, features, and functionality are and will remain the exclusive property of Railway Booking System and its licensors. The service is protected by copyright, trademark, and other laws. Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent."
    },
    {
      title: "Privacy Policy",
      content: "Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the service, to understand our practices regarding the collection and use of your personal information."
    },
    {
      title: "Limitation of Liability",
      content: "In no event shall Railway Booking System, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the service."
    },
    {
      title: "Indemnification",
      content: "You agree to defend, indemnify, and hold harmless Railway Booking System and its licensees and service providers from any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees arising out of or relating to your violation of these Terms of Service or your use of the service."
    },
    {
      title: "Termination",
      content: "We may terminate or suspend your account and bar access to the service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms."
    },
    {
      title: "Governing Law",
      content: "These Terms shall be interpreted and governed by the laws of India, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights."
    },
    {
      title: "Changes to Terms",
      content: "We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will try to provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion."
    }
  ];

  const keyPoints = [
    {
      icon: FaCheckCircle,
      title: "What You Can Do",
      points: [
        "Book train tickets for yourself and others",
        "Cancel bookings within the allowed timeframe",
        "Modify booking details when permitted",
        "Access your booking history",
        "Contact our support team for assistance"
      ]
    },
    {
      icon: FaTimes,
      title: "What You Cannot Do",
      points: [
        "Use the service for illegal purposes",
        "Share your account credentials with others",
        "Attempt to hack or disrupt our systems",
        "Book tickets using false information",
        "Resell tickets for commercial purposes"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
              <FaGavel className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gradient font-display mb-4">
            Terms of Service
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Please read these terms carefully before using our Railway Booking System
          </p>
          <div className="mt-6 text-sm text-neutral-500">
            Last updated: {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        {/* Key Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {keyPoints.map((section, index) => {
            const Icon = section.icon;
            return (
              <div key={index} className="card-hover">
                <div className="flex items-center mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${
                    section.icon === FaCheckCircle 
                      ? 'bg-success-100 text-success-600' 
                      : 'bg-danger-100 text-danger-600'
                  }`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-bold text-neutral-900">
                    {section.title}
                  </h2>
                </div>
                <ul className="space-y-3">
                  {section.points.map((point, pointIndex) => (
                    <li key={pointIndex} className="flex items-start">
                      <div className={`w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0 ${
                        section.icon === FaCheckCircle 
                          ? 'bg-success-500' 
                          : 'bg-danger-500'
                      }`}></div>
                      <span className="text-neutral-700">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Terms Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="card-hover">
              <h2 className="text-xl font-bold text-neutral-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mr-3 text-primary-600 font-bold text-sm">
                  {index + 1}
                </span>
                {section.title}
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Information */}
        <div className="card-gradient mt-12">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-neutral-900 mb-2">
              Questions About These Terms?
            </h2>
            <p className="text-neutral-600">
              If you have any questions about these Terms of Service, please contact us
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FaShieldAlt className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">Legal Team</h3>
              <p className="text-sm text-neutral-600">legal@railwaybooking.com</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FaUserCheck className="h-6 w-6 text-accent-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">Customer Support</h3>
              <p className="text-sm text-neutral-600">support@railwaybooking.com</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-warning-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FaExclamationTriangle className="h-6 w-6 text-warning-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">Report Issues</h3>
              <p className="text-sm text-neutral-600">1800-123-4567</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">Related Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/privacy" className="card-hover text-center p-6">
              <FaShieldAlt className="h-8 w-8 text-primary-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Privacy Policy</h3>
              <p className="text-sm text-neutral-600">How we protect your data</p>
            </a>

            <a href="/refund" className="card-hover text-center p-6">
              <FaCheckCircle className="h-8 w-8 text-success-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Refund Policy</h3>
              <p className="text-sm text-neutral-600">Our refund terms and conditions</p>
            </a>

            <a href="/cancellation" className="card-hover text-center p-6">
              <FaTimes className="h-8 w-8 text-danger-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Cancellation Policy</h3>
              <p className="text-sm text-neutral-600">Booking cancellation terms</p>
            </a>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <div className="card-hover p-6">
            <p className="text-neutral-600 mb-4">
              By using our Railway Booking System, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
            </p>
            <p className="text-sm text-neutral-500">
              These terms constitute the entire agreement between you and Railway Booking System regarding the use of our service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms; 