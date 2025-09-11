import React, { useState, useEffect } from 'react';
import { FaTrain, FaCalendar, FaMapMarkerAlt, FaUser, FaTicketAlt, FaPrint, FaDownload, FaInfoCircle } from 'react-icons/fa';
import { format } from 'date-fns';
import RefundPolicyModal from './RefundPolicyModal';
import axios from 'axios';
import toast from 'react-hot-toast';

const Ticket = ({ booking, onPrint, onDownload }) => {
  const [showRefundPolicy, setShowRefundPolicy] = useState(false);
  const [localBooking, setLocalBooking] = useState(booking);
  const [isCancelling, setIsCancelling] = useState(false);
  const parseDate = (value) => {
    const d = value instanceof Date ? value : new Date(value);
    return isNaN(d.getTime()) ? null : d;
  };

  const formatDate = (value) => {
    const d = parseDate(value);
    return d ? format(d, 'EEEE, MMMM do, yyyy') : String(value || '');
  };

  const formatTime = (value) => {
    // If it's a simple time string like "09:30" just return as-is
    if (typeof value === 'string' && /^(\d{1,2}:\d{2})(\s?[APMapm]{2})?$/.test(value) && !value.includes('T')) {
      return value;
    }
    const d = parseDate(value);
    return d ? format(d, 'hh:mm a') : String(value || '');
  };

  useEffect(() => {
    setLocalBooking(booking);
  }, [booking]);

  const handleCancel = async () => {
    if (!localBooking || localBooking.bookingStatus !== 'Confirmed') return;

    const reason = window.prompt('Please provide a reason for cancellation (optional):') || 'Cancelled by user';
    setIsCancelling(true);
    try {
      const response = await axios.put(`/api/bookings/${localBooking._id}/cancel`, { reason });
      const { booking: updated, refundAmount } = response.data.data;
      setLocalBooking(updated);
      toast.success(refundAmount > 0 ? `Booking cancelled. Refund: ₹${refundAmount}` : 'Booking cancelled. No refund applicable.');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Cancellation failed');
    } finally {
      setIsCancelling(false);
    }
  };

  const goToPnr = () => {
    if (!localBooking) return;
    const pnr = localBooking.pnr;
    window.location.href = `/pnr?pnr=${encodeURIComponent(pnr)}`;
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Success Animation */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
          <FaTicketAlt className="h-8 w-8 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
        <p className="text-gray-600">Your ticket has been generated successfully</p>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4 mb-8">
        <button
          onClick={onPrint}
          className="btn-primary flex items-center gap-2"
        >
          <FaPrint className="h-4 w-4" />
          Print Ticket
        </button>
        <button
          onClick={onDownload}
          className="btn-secondary flex items-center gap-2"
        >
          <FaDownload className="h-4 w-4" />
          Download PDF
        </button>
      </div>

      {/* Main Ticket */}
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-primary-200">
        {/* Ticket Header */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FaTrain className="h-8 w-8" />
              <div>
                <h2 className="text-2xl font-bold">{localBooking.train.trainName}</h2>
                <p className="text-primary-100">Train #{localBooking.train.trainNumber}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-primary-100">PNR Number</div>
              <div className="text-xl font-mono font-bold">{localBooking.pnr}</div>
            </div>
          </div>
        </div>

        {/* Journey Details */}
        <div className="p-6 border-b border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <FaMapMarkerAlt className="h-5 w-5 text-green-600 mr-2" />
                <span className="font-semibold">From</span>
              </div>
              <div className="text-lg font-bold text-gray-900">{localBooking.train.source}</div>
              <div className="text-sm text-gray-600">
                {formatTime(localBooking.train.departureTime)}
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <FaCalendar className="h-5 w-5 text-blue-600 mr-2" />
                <span className="font-semibold">Date</span>
              </div>
              <div className="text-lg font-bold text-gray-900">
                {formatDate(localBooking.journeyDate)}
              </div>
              <div className="text-sm text-gray-600">
                {formatTime(localBooking.journeyDate)}
              </div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <FaMapMarkerAlt className="h-5 w-5 text-red-600 mr-2" />
                <span className="font-semibold">To</span>
              </div>
              <div className="text-lg font-bold text-gray-900">{localBooking.train.destination}</div>
              <div className="text-sm text-gray-600">
                {formatTime(localBooking.train.arrivalTime)}
              </div>
            </div>
          </div>
        </div>

        {/* Passenger Details */}
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <FaUser className="mr-2" />
            Passenger Details
          </h3>
          
          <div className="space-y-4">
            {localBooking.passengers.map((passenger, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-600">Name</label>
                    <div className="font-semibold">{passenger.name}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Age</label>
                    <div className="font-semibold">{passenger.age} years</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Gender</label>
                    <div className="font-semibold">{passenger.gender}</div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-600">Seat</label>
                    <div className="font-semibold text-primary-600">
                      {passenger.seatNumber} ({passenger.seatClass})
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-600">ID Proof</label>
                      <div className="font-semibold">{passenger.idProof.type}</div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">ID Number</label>
                      <div className="font-semibold font-mono">{passenger.idProof.number}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fare Details */}
        <div className="bg-gray-50 p-6 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Total Amount</h3>
              <p className="text-sm text-gray-600">Including all taxes</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-600">₹{localBooking.totalAmount}</div>
              <div className="text-sm text-gray-600">
                {localBooking.passengers.length} passenger(s)
              </div>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="p-6 bg-yellow-50 border-t border-yellow-200">
          <h4 className="font-semibold text-yellow-800 mb-2">Important Information</h4>
          <ul className="text-sm text-yellow-700 space-y-1">
            <li>• Please arrive at the station 30 minutes before departure</li>
            <li>• Carry a valid ID proof for verification</li>
            <li>• This is an e-ticket, no physical copy required</li>
            <li>• Cancellation available up to 24 hours before journey</li>
          </ul>
        </div>
      </div>

      {/* Actions: Refund Policy, Cancel, PNR */}
      <div className="text-center mt-8 space-y-3">
        <div>
          <p className="text-gray-600 mb-2">
            Need to cancel? Check our refund policy
          </p>
          <button 
            onClick={() => setShowRefundPolicy(true)}
            className="text-primary-600 hover:text-primary-800 font-medium underline inline-flex items-center justify-center"
          >
            <FaInfoCircle className="mr-1 h-4 w-4" />
            View Refund Policy
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          {localBooking.bookingStatus === 'Confirmed' ? (
            <button
              onClick={handleCancel}
              disabled={isCancelling}
              className="btn-danger"
            >
              {isCancelling ? 'Cancelling...' : 'Cancel Booking'}
            </button>
          ) : (
            <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-sm font-medium">
              {localBooking.bookingStatus}
            </span>
          )}

          <button
            onClick={goToPnr}
            className="btn-outline"
          >
            View PNR Status
          </button>
        </div>
      </div>

      {/* Refund Policy Modal */}
      <RefundPolicyModal 
        isOpen={showRefundPolicy} 
        onClose={() => setShowRefundPolicy(false)} 
      />
    </div>
  );
};

export default Ticket; 