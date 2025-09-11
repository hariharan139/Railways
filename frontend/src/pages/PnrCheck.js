import React, { useState } from 'react';
import { FaSearch, FaTicketAlt, FaTrain, FaCalendar, FaMapMarkerAlt, FaUser } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const PnrCheck = () => {
  const [pnr, setPnr] = useState('');
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!pnr.trim()) {
      toast.error('Please enter a PNR number');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(`/api/bookings/pnr/${pnr}`);
      setBooking(response.data.data);
    } catch (error) {
      console.error('Error fetching booking:', error);
      toast.error('Booking not found or invalid PNR');
      setBooking(null);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'Confirmed': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800',
      'Completed': 'bg-blue-100 text-blue-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      'Completed': 'bg-green-100 text-green-800',
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Failed': 'bg-red-100 text-red-800',
      'Refunded': 'bg-purple-100 text-purple-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <FaTicketAlt className="h-12 w-12 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">PNR Status Check</h1>
          <p className="text-gray-600">Enter your PNR number to check booking status</p>
        </div>

        {/* Search Form */}
        <div className="card mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label htmlFor="pnr" className="block text-sm font-medium text-gray-700 mb-2">
                PNR Number
              </label>
              <input
                id="pnr"
                type="text"
                value={pnr}
                onChange={(e) => setPnr(e.target.value.toUpperCase())}
                className="input-field"
                placeholder="Enter PNR number (e.g., PNR123456789)"
                maxLength="12"
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex items-center justify-center min-w-[120px]"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <FaSearch className="mr-2" />
                    Search
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results */}
        {booking && (
          <div className="card">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Booking Details</h2>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.bookingStatus)}`}>
                    {booking.bookingStatus}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPaymentStatusColor(booking.paymentStatus)}`}>
                    {booking.paymentStatus}
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-600">PNR Number</p>
                    <p className="text-xl font-bold text-blue-900 font-mono">{booking.pnr}</p>
                  </div>
                  <FaTicketAlt className="h-8 w-8 text-blue-600" />
                </div>
              </div>
            </div>

            {/* Train Information */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <FaTrain className="mr-2" />
                Train Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center">
                  <FaTrain className="h-5 w-5 text-primary-600 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Train</p>
                    <p className="font-semibold">{booking.train.trainName}</p>
                    <p className="text-sm text-gray-500">({booking.train.trainNumber})</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <FaCalendar className="h-5 w-5 text-blue-500 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Journey Date</p>
                    <p className="font-semibold">{new Date(booking.journeyDate).toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <FaMapMarkerAlt className="h-5 w-5 text-green-500 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">From</p>
                    <p className="font-semibold">{booking.train.source}</p>
                    <p className="text-sm text-gray-500">{booking.train.departureTime}</p>
                  </div>
                </div>

                <div className="flex items-center">
                  <FaMapMarkerAlt className="h-5 w-5 text-red-500 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">To</p>
                    <p className="font-semibold">{booking.train.destination}</p>
                    <p className="text-sm text-gray-500">{booking.train.arrivalTime}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Passenger Details */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <FaUser className="mr-2" />
                Passenger Details
              </h3>
              
              <div className="space-y-4">
                {booking.passengers.map((passenger, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Passenger {index + 1}</h4>
                      <span className="px-2 py-1 bg-primary-100 text-primary-800 rounded text-sm">
                        {passenger.seatClass}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Name:</span>
                        <p className="font-medium">{passenger.name}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Age:</span>
                        <p className="font-medium">{passenger.age} years</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Gender:</span>
                        <p className="font-medium">{passenger.gender}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Seat Number:</span>
                        <p className="font-medium">{passenger.seatNumber}</p>
                      </div>
                      <div className="md:col-span-2">
                        <span className="text-gray-600">ID Proof:</span>
                        <p className="font-medium">{passenger.idProof.type} - {passenger.idProof.number}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Information */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">Payment Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600">Payment Method</p>
                  <p className="font-semibold">{booking.paymentMethod}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="font-semibold text-lg">₹{booking.totalAmount}</p>
                </div>
                
                {booking.refundAmount > 0 && (
                  <div className="md:col-span-2">
                    <p className="text-sm text-gray-600">Refund Amount</p>
                    <p className="font-semibold text-green-600">₹{booking.refundAmount}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Cancellation Information */}
            {booking.cancellationReason && (
              <div className="p-4 bg-red-50 rounded-lg">
                <h3 className="font-semibold text-red-900 mb-2">Cancellation Details</h3>
                <p className="text-red-800">
                  <span className="font-medium">Reason:</span> {booking.cancellationReason}
                </p>
                <p className="text-red-800 mt-1">
                  <span className="font-medium">Cancelled on:</span> {new Date(booking.updatedAt).toLocaleDateString()}
                </p>
              </div>
            )}

            {/* Booking Timeline */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-4">Booking Timeline</h3>
              
              <div className="space-y-3">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                  <div>
                    <p className="font-medium">Booking Created</p>
                    <p className="text-sm text-gray-600">{new Date(booking.createdAt).toLocaleString()}</p>
                  </div>
                </div>
                
                {booking.updatedAt !== booking.createdAt && (
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
                    <div>
                      <p className="font-medium">Last Updated</p>
                      <p className="text-sm text-gray-600">{new Date(booking.updatedAt).toLocaleString()}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Help Section */}
        <div className="card mt-8">
          <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-medium mb-2">What is PNR?</h4>
              <p className="text-gray-600">
                PNR (Passenger Name Record) is a unique 10-digit number assigned to your booking. 
                You can find it in your booking confirmation email or SMS.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Can't find your PNR?</h4>
              <p className="text-gray-600">
                If you can't locate your PNR, please check your email inbox or contact our 
                customer support for assistance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PnrCheck; 