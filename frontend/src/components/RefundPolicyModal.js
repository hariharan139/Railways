import React from 'react';
import { FaTimes, FaInfoCircle, FaClock, FaPercentage } from 'react-icons/fa';

const RefundPolicyModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <FaInfoCircle className="mr-2 text-primary-600" />
            Refund Policy
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <FaTimes className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Overview */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Overview</h3>
            <p className="text-gray-600 leading-relaxed">
              We understand that travel plans can change. Our refund policy is designed to be fair and transparent, 
              providing refunds based on the time of cancellation relative to your journey date.
            </p>
          </div>

          {/* Refund Rules */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Refund Rules</h3>
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start">
                  <FaPercentage className="h-5 w-5 text-green-600 mt-0.5 mr-3" />
                  <div>
                    <h4 className="font-semibold text-green-800 mb-1">80% Refund</h4>
                    <p className="text-green-700 text-sm">
                      Cancellation made more than 24 hours before the scheduled departure time
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                  <FaPercentage className="h-5 w-5 text-yellow-600 mt-0.5 mr-3" />
                  <div>
                    <h4 className="font-semibold text-yellow-800 mb-1">50% Refund</h4>
                    <p className="text-yellow-700 text-sm">
                      Cancellation made between 2 hours and 24 hours before the scheduled departure time
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start">
                  <FaTimes className="h-5 w-5 text-red-600 mt-0.5 mr-3" />
                  <div>
                    <h4 className="font-semibold text-red-800 mb-1">No Refund</h4>
                    <p className="text-red-700 text-sm">
                      Cancellation made less than 2 hours before the scheduled departure time
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Important Notes */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Important Notes</h3>
            <ul className="space-y-2 text-gray-600">
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                Refunds are processed within 5-7 business days
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                Refund amount will be credited to the original payment method
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                Partial cancellations are not allowed - all passengers must be cancelled together
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                In case of train cancellation by railways, full refund will be provided
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                Force majeure events may affect refund eligibility
              </li>
            </ul>
          </div>

          {/* How to Cancel */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">How to Cancel</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <ol className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="font-semibold text-primary-600 mr-2">1.</span>
                  Go to "My Bookings" in your account
                </li>
                <li className="flex items-start">
                  <span className="font-semibold text-primary-600 mr-2">2.</span>
                  Find the booking you want to cancel
                </li>
                <li className="flex items-start">
                  <span className="font-semibold text-primary-600 mr-2">3.</span>
                  Click on "Cancel Booking" button
                </li>
                <li className="flex items-start">
                  <span className="font-semibold text-primary-600 mr-2">4.</span>
                  Confirm the cancellation
                </li>
                <li className="flex items-start">
                  <span className="font-semibold text-primary-600 mr-2">5.</span>
                  Receive confirmation and refund details
                </li>
              </ol>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-800 mb-2">Need Help?</h3>
            <p className="text-blue-700 text-sm mb-2">
              If you have any questions about our refund policy or need assistance with cancellation, 
              please contact our support team.
            </p>
            <div className="text-blue-700 text-sm">
              <p>📞 Support: +91-1800-123-4567</p>
              <p>📧 Email: support@railwaybooking.com</p>
              <p>🕒 Available: 24/7</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="btn-primary px-6 py-2"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicyModal; 