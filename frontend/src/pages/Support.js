import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaComments, FaClock, FaMapMarkerAlt, FaHeadset, FaShieldAlt, FaCheckCircle, FaWhatsapp } from 'react-icons/fa';

const Support = () => {
  const [activeTab, setActiveTab] = useState('phone');

  const supportMethods = [
    {
      id: 'phone',
      title: 'Phone Support',
      description: 'Call us anytime for immediate assistance',
      icon: FaPhone,
      color: 'primary',
      details: {
        number: '1800-123-4567',
        hours: '24/7 Available',
        response: 'Immediate',
        features: ['Direct conversation', 'Quick resolution', 'Multi-language support', 'Emergency assistance']
      }
    },
    {
      id: 'chat',
      title: 'Live Chat',
      description: 'Real-time chat with our support team',
      icon: FaComments,
      color: 'accent',
      details: {
        availability: '9 AM - 9 PM IST',
        response: 'Within 2 minutes',
        features: ['Instant messaging', 'File sharing', 'Screen sharing', 'Chat history']
      }
    },
    {
      id: 'email',
      title: 'Email Support',
      description: 'Send us detailed queries via email',
      icon: FaEnvelope,
      color: 'success',
      details: {
        email: 'support@railwaybooking.com',
        response: 'Within 24 hours',
        features: ['Detailed responses', 'Documentation', 'Follow-up tracking', 'Priority handling']
      }
    },
    {
      id: 'whatsapp',
      title: 'WhatsApp Support',
      description: 'Get help through WhatsApp messaging',
      icon: FaWhatsapp,
      color: 'success',
      details: {
        number: '+91 98765-43210',
        hours: '9 AM - 9 PM IST',
        response: 'Within 30 minutes',
        features: ['Voice messages', 'Photo sharing', 'Quick queries', 'Mobile friendly']
      }
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      primary: 'bg-primary-100 text-primary-600',
      accent: 'bg-accent-100 text-accent-600',
      success: 'bg-success-100 text-success-600',
      warning: 'bg-warning-100 text-warning-600'
    };
    return colors[color] || 'bg-neutral-100 text-neutral-600';
  };

  const supportFeatures = [
    {
      icon: FaHeadset,
      title: '24/7 Availability',
      description: 'Round-the-clock support for all your needs'
    },
    {
      icon: FaShieldAlt,
      title: 'Secure Communication',
      description: 'All conversations are encrypted and secure'
    },
    {
      icon: FaCheckCircle,
      title: 'Expert Team',
      description: 'Trained professionals ready to help you'
    },
    {
      icon: FaClock,
      title: 'Quick Response',
      description: 'Fast resolution times for all queries'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
              <FaHeadset className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gradient font-display mb-4">
            24/7 Support
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            We're here to help you anytime, anywhere. Choose your preferred way to get support.
          </p>
        </div>

        {/* Support Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {supportFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="card-hover text-center p-6">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-neutral-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Support Methods */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Choose Your Support Method
          </h2>
          
          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {supportMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setActiveTab(method.id)}
                  className={`flex items-center space-x-3 px-6 py-3 rounded-xl transition-all duration-300 ${
                    activeTab === method.id
                      ? 'bg-primary-100 border-2 border-primary-300 shadow-medium'
                      : 'bg-white border-2 border-neutral-200 hover:border-primary-300 hover:shadow-soft'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${getColorClasses(method.color)}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className={`font-semibold ${
                    activeTab === method.id ? 'text-primary-700' : 'text-neutral-700'
                  }`}>
                    {method.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="card-gradient">
            {supportMethods.map((method) => {
              const Icon = method.icon;
              if (activeTab !== method.id) return null;
              
              return (
                <div key={method.id} className="p-8">
                  <div className="flex items-center mb-6">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mr-6 ${getColorClasses(method.color)}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                        {method.title}
                      </h3>
                      <p className="text-lg text-neutral-600">
                        {method.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Contact Details */}
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-900 mb-4">Contact Details</h4>
                      <div className="space-y-4">
                        {method.details.number && (
                          <div className="flex items-center space-x-3">
                            <FaPhone className="h-5 w-5 text-primary-600" />
                            <div>
                              <p className="font-semibold text-neutral-900">{method.details.number}</p>
                              <p className="text-sm text-neutral-600">Primary Support Line</p>
                            </div>
                          </div>
                        )}
                        {method.details.email && (
                          <div className="flex items-center space-x-3">
                            <FaEnvelope className="h-5 w-5 text-primary-600" />
                            <div>
                              <p className="font-semibold text-neutral-900">{method.details.email}</p>
                              <p className="text-sm text-neutral-600">Email Support</p>
                            </div>
                          </div>
                        )}
                        <div className="flex items-center space-x-3">
                          <FaClock className="h-5 w-5 text-primary-600" />
                          <div>
                            <p className="font-semibold text-neutral-900">
                              {method.details.hours || method.details.availability}
                            </p>
                            <p className="text-sm text-neutral-600">Available Hours</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <FaShieldAlt className="h-5 w-5 text-primary-600" />
                          <div>
                            <p className="font-semibold text-neutral-900">{method.details.response}</p>
                            <p className="text-sm text-neutral-600">Response Time</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Features */}
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-900 mb-4">Features</h4>
                      <ul className="space-y-3">
                        {method.details.features.map((feature, index) => (
                          <li key={index} className="flex items-center space-x-3">
                            <FaCheckCircle className="h-4 w-4 text-success-600 flex-shrink-0" />
                            <span className="text-neutral-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="mt-8 text-center">
                    {method.id === 'phone' && (
                      <a
                        href={`tel:${method.details.number}`}
                        className="btn-primary inline-flex items-center space-x-2"
                      >
                        <FaPhone className="h-5 w-5" />
                        <span>Call Now</span>
                      </a>
                    )}
                    {method.id === 'chat' && (
                      <button className="btn-primary inline-flex items-center space-x-2">
                        <FaComments className="h-5 w-5" />
                        <span>Start Chat</span>
                      </button>
                    )}
                    {method.id === 'email' && (
                      <a
                        href={`mailto:${method.details.email}`}
                        className="btn-primary inline-flex items-center space-x-2"
                      >
                        <FaEnvelope className="h-5 w-5" />
                        <span>Send Email</span>
                      </a>
                    )}
                    {method.id === 'whatsapp' && (
                      <a
                        href={`https://wa.me/${method.details.number.replace(/\D/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary inline-flex items-center space-x-2"
                      >
                        <FaWhatsapp className="h-5 w-5" />
                        <span>Open WhatsApp</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Office Information */}
        <div className="card-hover mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              Visit Our Office
            </h2>
            <p className="text-lg text-neutral-600">
              Drop by our office for in-person assistance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaMapMarkerAlt className="h-8 w-8 text-success-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Address</h3>
              <p className="text-neutral-600">
                Railway Booking System<br />
                123 Tech Park, Andheri East<br />
                Mumbai, Maharashtra 400069<br />
                India
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-warning-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaClock className="h-8 w-8 text-warning-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Office Hours</h3>
              <p className="text-neutral-600">
                Monday - Friday: 9:00 AM - 6:00 PM<br />
                Saturday: 9:00 AM - 4:00 PM<br />
                Sunday: Closed<br />
                <span className="font-semibold text-primary-600">24/7 Online Support Available</span>
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaHeadset className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Languages</h3>
              <p className="text-neutral-600">
                English<br />
                Hindi<br />
                Marathi<br />
                Gujarati<br />
                <span className="font-semibold text-primary-600">And more...</span>
              </p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6">
            Other Support Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/help" className="card-hover text-center p-6">
              <FaHeadset className="h-8 w-8 text-primary-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Help Center</h3>
              <p className="text-sm text-neutral-600">Browse help articles and guides</p>
            </a>

            <a href="/faq" className="card-hover text-center p-6">
              <FaCheckCircle className="h-8 w-8 text-accent-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">FAQ</h3>
              <p className="text-sm text-neutral-600">Find answers to common questions</p>
            </a>

            <a href="/contact" className="card-hover text-center p-6">
              <FaEnvelope className="h-8 w-8 text-success-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Contact Us</h3>
              <p className="text-sm text-neutral-600">Send us a detailed message</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support; 