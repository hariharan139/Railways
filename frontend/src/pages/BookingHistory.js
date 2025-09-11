import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaTrain, FaCalendar, FaMapMarkerAlt, FaTicketAlt, FaEye, FaTimes } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchBookings();
  }, [filter, currentPage]);

  const fetchBookings = async () => {
    try {
      const params = new URLSearchParams({
        page: currentPage,
        limit: 10
      });
      
      if (filter !== 'all') {
        params.append('status', filter);
      }

      const response = await axios.get(`/api/bookings?${params.toString()}`);
      setBookings(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Error loading bookings');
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

  const isUpcoming = (journeyDate) => {
    return new Date(journeyDate) > new Date();
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) {
      return;
    }

    try {
      await axios.put(`/api/bookings/${bookingId}/cancel`, {
        reason: 'Cancelled by user'
      });
      toast.success('Booking cancelled successfully');
      fetchBookings();
    } catch (error) {
      console.error('Error cancelling booking:', error);
      toast.error(error.response?.data?.message || 'Error cancelling booking');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
          <p className="text-gray-600">View and manage your train bookings</p>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Filter by:</span>
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="input-field"
            >
              <option value="all">All Bookings</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <div key={booking._id} className="card-hover">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  {/* Booking Info */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center">
                        <FaTrain className="h-5 w-5 text-primary-600 mr-2" />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {booking.train.trainName} ({booking.train.trainNumber})
                        </h3>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.bookingStatus)}`}>
                          {booking.bookingStatus}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(booking.paymentStatus)}`}>
                          {booking.paymentStatus}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-3">
                      <div className="flex items-center">
                        <FaMapMarkerAlt className="h-4 w-4 text-green-500 mr-2" />
                        <div>
                          <p className="text-sm text-gray-600">Route</p>
                          <p className="font-medium">{booking.train.source} → {booking.train.destination}</p>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <FaCalendar className="h-4 w-4 text-blue-500 mr-2" />
                        <div>
                          <p className="text-sm text-gray-600">Journey Date</p>
                          <p className="font-medium">{new Date(booking.journeyDate).toLocaleDateString()}</p>
                        </div>
                      </div>

                      <div className="flex items-center">
                        <FaTicketAlt className="h-4 w-4 text-purple-500 mr-2" />
                        <div>
                          <p className="text-sm text-gray-600">PNR</p>
                          <p className="font-medium font-mono">{booking.pnr}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div>
                        <span className="font-medium">Passengers:</span> {booking.passengers.length}
                        {booking.passengers.map((passenger, index) => (
                          <span key={index} className="ml-2">
                            {passenger.name} ({passenger.seatClass})
                          </span>
                        ))}
                      </div>
                      <div className="text-right">
                        <p><span className="font-medium">Total Amount:</span> ₹{booking.totalAmount}</p>
                        {booking.refundAmount > 0 && (
                          <p className="text-green-600">
                            <span className="font-medium">Refund:</span> ₹{booking.refundAmount}
                          </p>
                        )}
                      </div>
                    </div>

                    {booking.cancellationReason && (
                      <div className="mt-3 p-3 bg-red-50 rounded-lg">
                        <p className="text-sm text-red-800">
                          <span className="font-medium">Cancellation Reason:</span> {booking.cancellationReason}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-4 lg:mt-0 lg:ml-6 flex flex-col space-y-2">
                    <Link
                      to={`/bookings/${booking._id}`}
                      className="btn-primary flex items-center justify-center"
                    >
                      <FaEye className="mr-2" />
                      View Details
                    </Link>
                    
                    {booking.bookingStatus === 'Confirmed' && isUpcoming(booking.journeyDate) && (
                      <button
                        onClick={() => handleCancelBooking(booking._id)}
                        className="btn-danger flex items-center justify-center"
                      >
                        <FaTimes className="mr-2" />
                        Cancel Booking
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <FaTicketAlt className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No bookings found</h3>
              <p className="text-gray-600 mb-4">
                {filter === 'all' 
                  ? "You haven't made any bookings yet."
                  : `No ${filter.toLowerCase()} bookings found.`
                }
              </p>
              <Link to="/search" className="btn-primary">
                Search Trains
              </Link>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center">
            <nav className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 text-sm font-medium rounded-md ${
                    currentPage === page
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
              
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingHistory; 