import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaComments, FaUser, FaPaperPlane, FaCheckCircle, FaTimes } from 'react-icons/fa';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      setLoading(false);
    }, 2000);
  };

  const contactMethods = [
    {
      icon: FaPhone,
      title: 'Call Us',
      description: '24/7 Customer Support',
      value: '1800-123-4567',
      color: 'primary',
      action: 'tel:1800-123-4567'
    },
    {
      icon: FaEnvelope,
      title: 'Email Us',
      description: 'Get a response within 24 hours',
      value: 'support@railwaybooking.com',
      color: 'accent',
      action: 'mailto:support@railwaybooking.com'
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Visit Us',
      description: 'Our office location',
      value: 'Mumbai, Maharashtra, India',
      color: 'success',
      action: '#'
    },
    {
      icon: FaClock,
      title: 'Business Hours',
      description: 'When we\'re available',
      value: '24/7 Support Available',
      color: 'warning',
      action: '#'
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
              <FaEnvelope className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gradient font-display mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Get in touch with our team. We're here to help you with any questions or concerns about your railway booking experience.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            return (
              <a
                key={index}
                href={method.action}
                className="card-hover text-center p-6 group"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center ${getColorClasses(method.color)} group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  {method.title}
                </h3>
                <p className="text-sm text-neutral-600 mb-3">
                  {method.description}
                </p>
                <p className="font-semibold text-neutral-700">
                  {method.value}
                </p>
              </a>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="card-gradient">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">
                Send us a Message
              </h2>
              <p className="text-neutral-600">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label">
                    <FaUser className="inline mr-2 text-primary-500" />
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <FaEnvelope className="inline mr-2 text-primary-500" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-group">
                  <label className="form-label">
                    <FaPhone className="inline mr-2 text-primary-500" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <FaComments className="inline mr-2 text-primary-500" />
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="input-field"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="booking-issue">Booking Issue</option>
                    <option value="payment-problem">Payment Problem</option>
                    <option value="refund-request">Refund Request</option>
                    <option value="technical-support">Technical Support</option>
                    <option value="general-inquiry">General Inquiry</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FaComments className="inline mr-2 text-primary-500" />
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className="input-field resize-none"
                  placeholder="Tell us how we can help you..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="h-5 w-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Office Location */}
            <div className="card-hover">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="h-6 w-6 text-success-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    Office Address
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    Railway Booking System<br />
                    123 Tech Park, Andheri East<br />
                    Mumbai, Maharashtra 400069<br />
                    India
                  </p>
                </div>
              </div>
            </div>

            {/* Support Hours */}
            <div className="card-hover">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-warning-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaClock className="h-6 w-6 text-warning-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    Support Hours
                  </h3>
                  <div className="space-y-2 text-neutral-600">
                    <div className="flex justify-between">
                      <span>Customer Support:</span>
                      <span className="font-semibold">24/7</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Email Response:</span>
                      <span className="font-semibold">Within 24 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Live Chat:</span>
                      <span className="font-semibold">9 AM - 9 PM IST</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact */}
            <div className="card-hover">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FaPhone className="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                    Quick Contact
                  </h3>
                  <div className="space-y-2 text-neutral-600">
                    <div className="flex justify-between">
                      <span>Support:</span>
                      <a href="tel:1800-123-4567" className="font-semibold text-primary-600 hover:text-primary-700">
                        1800-123-4567
                      </a>
                    </div>
                    <div className="flex justify-between">
                      <span>Sales:</span>
                      <a href="tel:1800-123-4568" className="font-semibold text-primary-600 hover:text-primary-700">
                        1800-123-4568
                      </a>
                    </div>
                    <div className="flex justify-between">
                      <span>Emergency:</span>
                      <a href="tel:1800-123-4569" className="font-semibold text-danger-600 hover:text-danger-700">
                        1800-123-4569
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="card-hover">
              <h3 className="text-lg font-semibold text-neutral-900 mb-4">
                Follow Us
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <a href="#" className="flex items-center space-x-3 p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors duration-200">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">f</span>
                  </div>
                  <span className="font-semibold text-blue-700">Facebook</span>
                </a>
                <a href="#" className="flex items-center space-x-3 p-3 bg-blue-400 rounded-xl hover:bg-blue-500 transition-colors duration-200">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <span className="text-blue-400 font-bold text-sm">t</span>
                  </div>
                  <span className="font-semibold text-white">Twitter</span>
                </a>
                <a href="#" className="flex items-center space-x-3 p-3 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors duration-200">
                  <div className="w-8 h-8 bg-pink-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">in</span>
                  </div>
                  <span className="font-semibold text-pink-700">Instagram</span>
                </a>
                <a href="#" className="flex items-center space-x-3 p-3 bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors duration-200">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">in</span>
                  </div>
                  <span className="font-semibold text-white">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-neutral-600">
              Quick answers to common questions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-hover">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                How quickly will I get a response?
              </h3>
              <p className="text-neutral-600">
                We typically respond to emails within 24 hours. For urgent matters, please call our support number for immediate assistance.
              </p>
            </div>

            <div className="card-hover">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Can I get help with my booking?
              </h3>
              <p className="text-neutral-600">
                Absolutely! Our support team can help you with booking issues, modifications, cancellations, and any other booking-related queries.
              </p>
            </div>

            <div className="card-hover">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                What information should I include in my message?
              </h3>
              <p className="text-neutral-600">
                Please include your booking reference number (if applicable), detailed description of the issue, and your contact information.
              </p>
            </div>

            <div className="card-hover">
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Is there a mobile app for support?
              </h3>
              <p className="text-neutral-600">
                Yes! Our mobile app includes in-app chat support and easy access to all our contact methods. Download it from your app store.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact; 