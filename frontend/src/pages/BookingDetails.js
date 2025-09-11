import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaPrint, FaDownload } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const BookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookingDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchBookingDetails = async () => {
    try {
      const response = await axios.get(`/api/bookings/${id}`);
      setBooking(response.data?.data || null);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch booking details');
      setBooking(null);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    toast.success('Download feature coming soon!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Booking Not Found</h2>
          <button
            onClick={() => navigate('/bookings')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Bookings
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/bookings')}
            className="flex items-center text-blue-600 hover:text-blue-700"
          >
            <FaArrowLeft className="mr-2" />
            Back to Bookings
          </button>
          <div className="flex space-x-4">
            <button
              onClick={handlePrint}
              className="flex items-center bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
            >
              <FaPrint className="mr-2" />
              Print
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              <FaDownload className="mr-2" />
              Download
            </button>
          </div>
        </div>

        {/* Booking Card */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Booking Details</h1>
            <p className="text-gray-600">Booking ID: {booking._id}</p>
            <p className="text-gray-600">PNR: <span className="font-mono font-semibold">{booking.pnr}</span></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Journey Details */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Journey Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">From:</span>
                  <span className="font-medium">{booking.train?.source}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">To:</span>
                  <span className="font-medium">{booking.train?.destination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Journey Date:</span>
                  <span className="font-medium">{new Date(booking.journeyDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Train:</span>
                  <span className="font-medium">{booking.train?.trainName} ({booking.train?.trainNumber})</span>
                </div>
              </div>
            </div>

            {/* Payment & Status */}
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Payment & Status</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Amount:</span>
                  <span className="font-medium">₹{booking.totalAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="font-medium">{booking.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Status:</span>
                  <span className="font-medium">{booking.paymentStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Booking Status:</span>
                  <span className="font-medium">{booking.bookingStatus}</span>
                </div>
                {booking.refundAmount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Refund Amount:</span>
                    <span className="font-medium text-green-600">₹{booking.refundAmount}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Passengers */}
          <div className="mt-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Passengers</h2>
            <div className="space-y-4">
              {booking.passengers.map((p, idx) => (
                <div key={idx} className="border rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <div className="font-medium">{p.name}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Age:</span>
                      <div className="font-medium">{p.age}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Gender:</span>
                      <div className="font-medium">{p.gender}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Seat:</span>
                      <div className="font-medium">{p.seatNumber} ({p.seatClass})</div>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-gray-600">ID Proof:</span>
                      <div className="font-medium">{p.idProof?.type}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">ID Number:</span>
                      <div className="font-medium font-mono">{p.idProof?.number}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="font-semibold text-yellow-800 mb-2">Important Notes:</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• Please arrive at the station 30 minutes before departure</li>
              <li>• Carry a valid ID proof along with this booking</li>
              <li>• Cancellation available up to 24 hours before journey</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails; 