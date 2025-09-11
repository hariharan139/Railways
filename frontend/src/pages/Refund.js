import React from 'react';
import { FaMoneyBillWave, FaClock, FaCheckCircle, FaTimes, FaExclamationTriangle, FaCreditCard, FaShieldAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const Refund = () => {
  const refundScenarios = [
    {
      scenario: "Cancellation by Passenger",
      conditions: "Up to 4 hours before departure",
      refund: "Full refund minus cancellation charges",
      processing: "3-7 business days",
      icon: FaCheckCircle,
      color: "success"
    },
    {
      scenario: "Train Cancellation",
      conditions: "Cancelled by railway authorities",
      refund: "Full refund including convenience fee",
      processing: "5-10 business days",
      icon: FaCheckCircle,
      color: "success"
    },
    {
      scenario: "Train Delay",
      conditions: "Delay of more than 3 hours",
      refund: "Partial refund or rescheduling",
      processing: "7-14 business days",
      icon: FaExclamationTriangle,
      color: "warning"
    },
    {
      scenario: "Technical Issues",
      conditions: "Payment deducted but booking failed",
      refund: "Full refund including convenience fee",
      processing: "24-48 hours",
      icon: FaCheckCircle,
      color: "success"
    },
    {
      scenario: "Duplicate Payment",
      conditions: "Multiple payments for same booking",
      refund: "Full refund of duplicate amount",
      processing: "3-5 business days",
      icon: FaCheckCircle,
      color: "success"
    },
    {
      scenario: "No Show",
      conditions: "Passenger didn't board the train",
      refund: "No refund applicable",
      processing: "N/A",
      icon: FaTimes,
      color: "danger"
    }
  ];

  const cancellationCharges = [
    {
      timeBeforeDeparture: "More than 48 hours",
      charge: "₹60 per passenger",
      refund: "Full fare minus ₹60"
    },
    {
      timeBeforeDeparture: "24-48 hours",
      charge: "25% of fare",
      refund: "75% of fare"
    },
    {
      timeBeforeDeparture: "4-24 hours",
      charge: "50% of fare",
      refund: "50% of fare"
    },
    {
      timeBeforeDeparture: "Less than 4 hours",
      charge: "100% of fare",
      refund: "No refund"
    }
  ];

  const paymentMethods = [
    {
      method: "Credit/Debit Cards",
      time: "5-10 business days",
      note: "Depends on your bank's processing time"
    },
    {
      method: "UPI",
      time: "24-48 hours",
      note: "Usually processed within 1-2 days"
    },
    {
      method: "Net Banking",
      time: "3-7 business days",
      note: "Standard banking processing time"
    },
    {
      method: "Digital Wallets",
      time: "2-5 business days",
      note: "Paytm, Google Pay, PhonePe, etc."
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      success: 'bg-success-100 text-success-600',
      warning: 'bg-warning-100 text-warning-600',
      danger: 'bg-danger-100 text-danger-600'
    };
    return colors[color] || 'bg-neutral-100 text-neutral-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-success-500 to-success-600 rounded-2xl flex items-center justify-center">
              <FaMoneyBillWave className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gradient font-display mb-4">
            Refund Policy
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Understanding our refund terms and processing timelines
          </p>
          <div className="mt-6 text-sm text-neutral-500">
            Last updated: {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        {/* Quick Overview */}
        <div className="card-gradient mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              Refund Overview
            </h2>
            <p className="text-lg text-neutral-600">
              We process refunds according to railway guidelines and our policies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaClock className="h-8 w-8 text-success-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Processing Time</h3>
              <p className="text-neutral-600">
                3-10 business days depending on payment method
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Secure Process</h3>
              <p className="text-neutral-600">
                All refunds are processed securely through verified channels
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaCreditCard className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Original Payment</h3>
              <p className="text-neutral-600">
                Refunds are credited to the original payment method
              </p>
            </div>
          </div>
        </div>

        {/* Refund Scenarios */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Refund Scenarios
          </h2>
          <div className="space-y-4">
            {refundScenarios.map((scenario, index) => {
              const Icon = scenario.icon;
              return (
                <div key={index} className="card-hover">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${getColorClasses(scenario.color)}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                        {scenario.scenario}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="font-semibold text-neutral-700">Conditions:</span>
                          <p className="text-neutral-600">{scenario.conditions}</p>
                        </div>
                        <div>
                          <span className="font-semibold text-neutral-700">Refund:</span>
                          <p className="text-neutral-600">{scenario.refund}</p>
                        </div>
                        <div>
                          <span className="font-semibold text-neutral-700">Processing:</span>
                          <p className="text-neutral-600">{scenario.processing}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cancellation Charges */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Cancellation Charges
          </h2>
          <div className="card-hover">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-200">
                    <th className="text-left py-4 px-6 font-semibold text-neutral-900">Time Before Departure</th>
                    <th className="text-left py-4 px-6 font-semibold text-neutral-900">Cancellation Charge</th>
                    <th className="text-left py-4 px-6 font-semibold text-neutral-900">Refund Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {cancellationCharges.map((charge, index) => (
                    <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50">
                      <td className="py-4 px-6 text-neutral-700">{charge.timeBeforeDeparture}</td>
                      <td className="py-4 px-6 text-neutral-700">{charge.charge}</td>
                      <td className="py-4 px-6 text-neutral-700">{charge.refund}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Payment Method Processing Times */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Refund Processing by Payment Method
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {paymentMethods.map((method, index) => (
              <div key={index} className="card-hover">
                <div className="flex items-center mb-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                    <FaCreditCard className="h-5 w-5 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {method.method}
                  </h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-neutral-600">Processing Time:</span>
                    <span className="font-semibold text-neutral-900">{method.time}</span>
                  </div>
                  <p className="text-sm text-neutral-500">{method.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How to Request Refund */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            How to Request a Refund
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-hover text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-600 font-bold text-lg">1</span>
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">Go to My Bookings</h3>
              <p className="text-sm text-neutral-600">
                Navigate to your booking history and find the ticket you want to cancel
              </p>
            </div>

            <div className="card-hover text-center">
              <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-accent-600 font-bold text-lg">2</span>
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">Click Cancel</h3>
              <p className="text-sm text-neutral-600">
                Select the booking and click the cancel button to initiate refund
              </p>
            </div>

            <div className="card-hover text-center">
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-success-600 font-bold text-lg">3</span>
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">Confirm Cancellation</h3>
              <p className="text-sm text-neutral-600">
                Review the cancellation charges and confirm to process refund
              </p>
            </div>
          </div>
        </div>

        {/* Important Notes */}
        <div className="card-gradient mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Important Notes
          </h2>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <FaExclamationTriangle className="h-5 w-5 text-warning-600 mt-1 flex-shrink-0" />
              <p className="text-neutral-700">
                <strong>Partial Cancellation:</strong> Partial cancellation of tickets is not allowed. All passengers on the same PNR must be cancelled together.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <FaExclamationTriangle className="h-5 w-5 text-warning-600 mt-1 flex-shrink-0" />
              <p className="text-neutral-700">
                <strong>Convenience Fee:</strong> Convenience fee is non-refundable except in cases of train cancellation or technical issues.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <FaExclamationTriangle className="h-5 w-5 text-warning-600 mt-1 flex-shrink-0" />
              <p className="text-neutral-700">
                <strong>Bank Processing:</strong> Actual credit to your account may take additional time depending on your bank's processing.
              </p>
            </div>
            <div className="flex items-start space-x-3">
              <FaExclamationTriangle className="h-5 w-5 text-warning-600 mt-1 flex-shrink-0" />
              <p className="text-neutral-700">
                <strong>Refund Status:</strong> You can track your refund status in the My Bookings section or contact our support team.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Support */}
        <div className="card-hover">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-neutral-900 mb-2">
              Need Help with Refunds?
            </h2>
            <p className="text-neutral-600">
              Our support team is here to help you with any refund-related queries
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FaPhone className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">Call Support</h3>
              <p className="text-sm text-neutral-600">1800-123-4567</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FaEnvelope className="h-6 w-6 text-accent-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">Email Support</h3>
              <p className="text-sm text-neutral-600">refunds@railwaybooking.com</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FaShieldAlt className="h-6 w-6 text-success-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">Live Chat</h3>
              <p className="text-sm text-neutral-600">Available 24/7</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">Related Policies</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/cancellation" className="card-hover text-center p-6">
              <FaTimes className="h-8 w-8 text-danger-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Cancellation Policy</h3>
              <p className="text-sm text-neutral-600">Booking cancellation terms</p>
            </a>

            <a href="/terms" className="card-hover text-center p-6">
              <FaShieldAlt className="h-8 w-8 text-primary-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Terms of Service</h3>
              <p className="text-sm text-neutral-600">Our terms and conditions</p>
            </a>

            <a href="/contact" className="card-hover text-center p-6">
              <FaEnvelope className="h-8 w-8 text-accent-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Contact Us</h3>
              <p className="text-sm text-neutral-600">Get in touch with our team</p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Refund; 