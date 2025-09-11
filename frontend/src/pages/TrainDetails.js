import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaTrain, FaClock, FaMapMarkerAlt, FaUsers, FaCalendar, FaTicketAlt } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const TrainDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [train, setTrain] = useState(null);
  const [availability, setAvailability] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('');

  useEffect(() => {
    fetchTrainDetails();
  }, [id]);

  const fetchTrainDetails = async () => {
    try {
      const response = await axios.get(`/api/trains/${id}`);
      setTrain(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching train details:', error);
      toast.error('Error loading train details');
      setLoading(false);
    }
  };

  const checkAvailability = async () => {
    if (!selectedDate) {
      toast.error('Please select a journey date');
      return;
    }

    try {
      const response = await axios.get(`/api/trains/${id}/availability?date=${selectedDate}`);
      setAvailability(response.data);
    } catch (error) {
      console.error('Error checking availability:', error);
      toast.error('Error checking seat availability');
    }
  };

  const handleBookNow = (seatClass) => {
    if (!selectedDate) {
      toast.error('Please select a journey date first');
      return;
    }
    navigate(`/booking/${id}?date=${selectedDate}&class=${seatClass}`);
  };

  const getSeatClassColor = (seatClass) => {
    const colors = {
      '1AC': 'bg-purple-100 text-purple-800 border-purple-200',
      '2AC': 'bg-blue-100 text-blue-800 border-blue-200',
      '3AC': 'bg-green-100 text-green-800 border-green-200',
      'Sleeper': 'bg-orange-100 text-orange-800 border-orange-200'
    };
    return colors[seatClass] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getAvailabilityStatus = (availableSeats, totalSeats) => {
    const percentage = (availableSeats / totalSeats) * 100;
    if (availableSeats === 0) return { text: 'Waitlist', color: 'text-red-600', bg: 'bg-red-50' };
    if (percentage <= 20) return { text: 'Few Seats', color: 'text-orange-600', bg: 'bg-orange-50' };
    return { text: 'Available', color: 'text-green-600', bg: 'bg-green-50' };
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!train) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FaTrain className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Train not found</h2>
          <p className="text-gray-600 mb-4">The train you're looking for doesn't exist.</p>
          <Link to="/search" className="btn-primary">
            Search Trains
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li><Link to="/" className="hover:text-primary-600">Home</Link></li>
            <li>/</li>
            <li><Link to="/search" className="hover:text-primary-600">Search</Link></li>
            <li>/</li>
            <li className="text-gray-900">{train.trainName}</li>
          </ol>
        </nav>

        {/* Train Header */}
        <div className="card mb-8">
          <div className="flex items-center mb-6">
            <FaTrain className="h-8 w-8 text-primary-600 mr-3" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{train.trainName}</h1>
              <p className="text-gray-600">Train Number: {train.trainNumber}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="flex items-center">
              <FaMapMarkerAlt className="h-5 w-5 text-green-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600">From</p>
                <p className="font-semibold text-lg">{train.source}</p>
                <p className="text-sm text-gray-500">Departure: {train.departureTime}</p>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="text-center">
                <FaClock className="h-5 w-5 text-blue-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Duration</p>
                <p className="font-semibold">{train.duration}</p>
              </div>
            </div>

            <div className="flex items-center">
              <FaMapMarkerAlt className="h-5 w-5 text-red-500 mr-3" />
              <div>
                <p className="text-sm text-gray-600">To</p>
                <p className="font-semibold text-lg">{train.destination}</p>
                <p className="text-sm text-gray-500">Arrival: {train.arrivalTime}</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex items-center mb-2">
              <FaCalendar className="h-4 w-4 text-gray-500 mr-2" />
              <span className="text-sm font-medium text-gray-700">Days of Operation</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {train.daysOfOperation.map((day) => (
                <span key={day} className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm">
                  {day}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Date Selection */}
        <div className="card mb-8">
          <h2 className="text-lg font-semibold mb-4">Select Journey Date</h2>
          <div className="flex items-center space-x-4">
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="input-field flex-1"
              min={new Date().toISOString().split('T')[0]}
            />
            <button
              onClick={checkAvailability}
              disabled={!selectedDate}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Check Availability
            </button>
          </div>
        </div>

        {/* Seat Availability */}
        {availability && (
          <div className="card">
            <div className="flex items-center mb-6">
              <FaTicketAlt className="h-5 w-5 text-primary-600 mr-2" />
              <h2 className="text-lg font-semibold">Seat Availability</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {availability.availability.map((seat) => {
                const status = getAvailabilityStatus(seat.availableSeats, seat.totalSeats);
                return (
                  <div key={seat.class} className={`border rounded-lg p-4 ${status.bg}`}>
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getSeatClassColor(seat.class)}`}>
                      {seat.class}
                    </div>
                    
                    <div className="mt-3 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Fare:</span>
                        <span className="font-semibold">₹{seat.fare}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Available:</span>
                        <span className="font-semibold">{seat.availableSeats}/{seat.totalSeats}</span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Status:</span>
                        <span className={`font-semibold ${status.color}`}>{status.text}</span>
                      </div>
                      
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                        <div
                          className={`h-2 rounded-full ${
                            seat.availableSeats === 0 ? 'bg-red-500' :
                            seat.availableSeats <= seat.totalSeats * 0.2 ? 'bg-orange-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${(seat.availableSeats / seat.totalSeats) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleBookNow(seat.class)}
                      disabled={seat.availableSeats === 0}
                      className={`w-full mt-4 py-2 px-4 rounded-lg font-medium transition-colors ${
                        seat.availableSeats === 0
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-primary-600 hover:bg-primary-700 text-white'
                      }`}
                    >
                      {seat.availableSeats === 0 ? 'Waitlist' : 'Book Now'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Journey Information</h3>
              <div className="text-sm text-blue-800 space-y-1">
                <p><strong>Date:</strong> {new Date(availability.journeyDate).toLocaleDateString()}</p>
                <p><strong>Route:</strong> {availability.train.source} → {availability.train.destination}</p>
                <p><strong>Duration:</strong> {availability.train.duration}</p>
              </div>
            </div>
          </div>
        )}

        {/* Train Information */}
        <div className="card mt-8">
          <h2 className="text-lg font-semibold mb-4">Train Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Schedule</h3>
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-600">Departure:</span> {train.departureTime} from {train.source}</p>
                <p><span className="text-gray-600">Arrival:</span> {train.arrivalTime} at {train.destination}</p>
                <p><span className="text-gray-600">Duration:</span> {train.duration}</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Seat Classes</h3>
              <div className="space-y-2 text-sm">
                {train.seats.map((seat) => (
                  <div key={seat.class} className="flex justify-between">
                    <span className="text-gray-600">{seat.class}:</span>
                    <span>₹{seat.fare}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainDetails; 