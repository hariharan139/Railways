import React, { useState } from 'react';
import { FaSearch, FaQuestionCircle, FaTicketAlt, FaCreditCard, FaUser, FaTrain, FaPhone, FaEnvelope, FaComments, FaBook, FaShieldAlt, FaClock } from 'react-icons/fa';

const HelpCenter = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('booking');

  const categories = [
    { id: 'booking', name: 'Booking', icon: FaTicketAlt },
    { id: 'payment', name: 'Payment', icon: FaCreditCard },
    { id: 'account', name: 'Account', icon: FaUser },
    { id: 'trains', name: 'Trains', icon: FaTrain },
    { id: 'general', name: 'General', icon: FaQuestionCircle }
  ];

  const faqs = {
    booking: [
      {
        question: "How do I book a train ticket?",
        answer: "To book a train ticket, go to the Search Trains page, enter your source and destination stations, select your travel date, and click Search. Choose your preferred train and seat class, then proceed to payment."
      },
      {
        question: "Can I cancel my booking?",
        answer: "Yes, you can cancel your booking up to 4 hours before departure. Go to My Bookings, find your booking, and click the Cancel button. Refunds will be processed according to our cancellation policy."
      },
      {
        question: "How do I check my PNR status?",
        answer: "Visit the PNR Check page and enter your 10-digit PNR number. You'll get real-time information about your booking status, seat allocation, and train details."
      },
      {
        question: "What documents do I need for booking?",
        answer: "For booking, you need a valid ID proof (Aadhaar, PAN, Driving License, etc.). For travel, carry the same ID proof along with your ticket or e-ticket."
      }
    ],
    payment: [
      {
        question: "What payment methods are accepted?",
        answer: "We accept all major credit/debit cards, UPI, net banking, and digital wallets like Paytm, Google Pay, and PhonePe. All transactions are secure and encrypted."
      },
      {
        question: "Is my payment information secure?",
        answer: "Yes, we use industry-standard SSL encryption and PCI DSS compliance to ensure your payment information is completely secure. We never store your card details."
      },
      {
        question: "When will I receive my refund?",
        answer: "Refunds are typically processed within 3-7 business days. The exact time depends on your bank and payment method. You'll receive an email confirmation once processed."
      },
      {
        question: "Can I pay in installments?",
        answer: "Currently, we don't offer installment payment options. You need to pay the full amount at the time of booking."
      }
    ],
    account: [
      {
        question: "How do I create an account?",
        answer: "Click on Sign Up in the navigation bar, fill in your details including name, email, and password, then verify your email to activate your account."
      },
      {
        question: "I forgot my password. How do I reset it?",
        answer: "Click on Forgot Password on the login page, enter your email address, and we'll send you a password reset link. Follow the instructions in the email."
      },
      {
        question: "How do I update my profile information?",
        answer: "Go to your Profile page, click Edit Profile, make your changes, and save. You can update your name, email, phone number, and address."
      },
      {
        question: "Can I delete my account?",
        answer: "Yes, you can delete your account from the Profile page. Note that this action is irreversible and will cancel all your active bookings."
      }
    ],
    trains: [
      {
        question: "How do I find train schedules?",
        answer: "Use the Search Trains feature to find train schedules. Enter your source and destination stations, and you'll see all available trains with their timings."
      },
      {
        question: "What are the different seat classes?",
        answer: "We offer 1AC (First AC), 2AC (Second AC), 3AC (Third AC), and Sleeper Class. Each class has different amenities and pricing."
      },
      {
        question: "How do I check seat availability?",
        answer: "After searching for trains, you'll see real-time seat availability for each class. The availability is updated continuously."
      },
      {
        question: "What if my train is delayed or cancelled?",
        answer: "In case of delays or cancellations, you'll receive SMS and email notifications. You can also check the status on our website or contact our support team."
      }
    ],
    general: [
      {
        question: "What is your customer support number?",
        answer: "Our 24/7 customer support number is 1800-123-4567. You can also reach us via email at support@railwaybooking.com or through live chat."
      },
      {
        question: "Do you have a mobile app?",
        answer: "Yes, our mobile app is available for both Android and iOS devices. You can download it from Google Play Store or Apple App Store."
      },
      {
        question: "What are your business hours?",
        answer: "Our customer support is available 24/7. You can book tickets anytime, and our support team is always ready to help you."
      },
      {
        question: "How do I report an issue?",
        answer: "You can report issues through our Contact Us page, email us at support@railwaybooking.com, or call our support number. We'll respond within 24 hours."
      }
    ]
  };

  const filteredFaqs = faqs[activeCategory]?.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
              <FaQuestionCircle className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gradient font-display mb-4">
            Help Center
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Find answers to your questions and get the support you need for a smooth railway booking experience
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for help articles, FAQs, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-6 py-4 pl-12 border-2 border-neutral-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-primary-500/30 focus:border-primary-500 transition-all duration-300 bg-white shadow-soft"
            />
            <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`p-6 rounded-2xl transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-primary-100 border-2 border-primary-300 shadow-medium'
                      : 'bg-white border-2 border-neutral-200 hover:border-primary-300 hover:shadow-soft'
                  }`}
                >
                  <div className="text-center">
                    <div className={`w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center ${
                      activeCategory === category.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-neutral-100 text-neutral-600'
                    }`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className={`font-semibold ${
                      activeCategory === category.id
                        ? 'text-primary-700'
                        : 'text-neutral-700'
                    }`}>
                      {category.name}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto">
            {filteredFaqs.length > 0 ? (
              <div className="space-y-4">
                {filteredFaqs.map((faq, index) => (
                  <div key={index} className="card-hover">
                    <details className="group">
                      <summary className="flex items-center justify-between cursor-pointer p-6">
                        <h3 className="text-lg font-semibold text-neutral-900 pr-4">
                          {faq.question}
                        </h3>
                        <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center group-open:rotate-180 transition-transform duration-300">
                          <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </summary>
                      <div className="px-6 pb-6">
                        <p className="text-neutral-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <FaSearch className="h-16 w-16 text-neutral-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">No results found</h3>
                <p className="text-neutral-600">
                  Try adjusting your search terms or browse by category above.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Support */}
        <div className="card-gradient">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">
              Still Need Help?
            </h2>
            <p className="text-lg text-neutral-600">
              Our support team is here to help you 24/7
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaPhone className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Call Us</h3>
              <p className="text-neutral-600 mb-3">24/7 Support</p>
              <a href="tel:1800-123-4567" className="text-primary-600 font-semibold hover:text-primary-700">
                1800-123-4567
              </a>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaEnvelope className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Email Us</h3>
              <p className="text-neutral-600 mb-3">Get a response within 24 hours</p>
              <a href="mailto:support@railwaybooking.com" className="text-accent-600 font-semibold hover:text-accent-700">
                support@railwaybooking.com
              </a>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaComments className="h-8 w-8 text-success-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Live Chat</h3>
              <p className="text-neutral-600 mb-3">Instant support</p>
              <button className="btn-primary">
                Start Chat
              </button>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">Quick Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a href="/contact" className="card-hover text-center p-6">
              <FaEnvelope className="h-8 w-8 text-primary-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Contact Us</h3>
              <p className="text-sm text-neutral-600">Get in touch with our team</p>
            </a>

            <a href="/faq" className="card-hover text-center p-6">
              <FaQuestionCircle className="h-8 w-8 text-accent-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">FAQ</h3>
              <p className="text-sm text-neutral-600">Common questions answered</p>
            </a>

            <a href="/terms" className="card-hover text-center p-6">
              <FaBook className="h-8 w-8 text-success-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Terms of Service</h3>
              <p className="text-sm text-neutral-600">Read our terms and conditions</p>
            </a>

            <a href="/privacy" className="card-hover text-center p-6">
              <FaShieldAlt className="h-8 w-8 text-warning-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Privacy Policy</h3>
              <p className="text-sm text-neutral-600">How we protect your data</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter; 