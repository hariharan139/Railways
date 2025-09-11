import React from 'react';
import { FaTrain, FaTicketAlt } from 'react-icons/fa';

const LoadingAnimation = ({ message = "Processing your booking..." }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center shadow-2xl">
        {/* Animated Train */}
        <div className="relative mb-6">
          <div className="animate-bounce">
            <FaTrain className="h-12 w-12 text-primary-600 mx-auto" />
          </div>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <div className="w-16 h-1 bg-primary-300 rounded-full animate-pulse"></div>
          </div>
        </div>

        {/* Loading Spinner */}
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin">
            <FaTicketAlt className="h-6 w-6 text-primary-600" />
          </div>
        </div>

        {/* Message */}
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Booking in Progress
        </h3>
        <p className="text-gray-600 mb-4">{message}</p>

        {/* Progress Steps */}
        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-center justify-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            <span>Validating passenger details...</span>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></div>
            <span>Checking seat availability...</span>
          </div>
          <div className="flex items-center justify-center">
            <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2 animate-pulse"></div>
            <span>Generating ticket...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingAnimation; 