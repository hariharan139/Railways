import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { FaTrain, FaUser, FaCalendar, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import LoadingAnimation from '../components/LoadingAnimation';
import Ticket from '../components/Ticket';
import { useAuth } from '../contexts/AuthContext';

const BookingForm = () => {
  const { trainId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [train, setTrain] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState({
    journeyDate: searchParams.get('date') || '',
    seatClass: searchParams.get('class') || '',
    passengers: [
      {
        name: '',
        age: '',
        gender: '',
        idProof: {
          type: '',
          number: ''
        }
      }
    ]
  });
  const [totalAmount, setTotalAmount] = useState(0);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [completedBooking, setCompletedBooking] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Please login to book tickets');
      navigate('/login');
      return;
    }
    fetchTrainDetails();
  }, [trainId, isAuthenticated, navigate]);

  useEffect(() => {
    calculateTotal();
  }, [bookingData.passengers, bookingData.seatClass]);

  const fetchTrainDetails = async () => {
    try {
      const response = await axios.get(`/api/trains/${trainId}`);
      setTrain(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching train details:', error);
      toast.error('Error loading train details');
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    if (!train || !bookingData.seatClass) return;
    
    const seatClass = train.seats.find(s => s.class === bookingData.seatClass);
    if (seatClass) {
      const total = seatClass.fare * bookingData.passengers.length;
      setTotalAmount(total);
    }
  };

  const handlePassengerChange = (index, field, value) => {
    const updatedPassengers = [...bookingData.passengers];
    
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      updatedPassengers[index][parent][child] = value;
    } else {
      updatedPassengers[index][field] = value;
    }
    
    setBookingData(prev => ({
      ...prev,
      passengers: updatedPassengers
    }));
  };

  const addPassenger = () => {
    setBookingData(prev => ({
      ...prev,
      passengers: [
        ...prev.passengers,
        {
          name: '',
          age: '',
          gender: '',
          idProof: {
            type: '',
            number: ''
          }
        }
      ]
    }));
  };

  const removePassenger = (index) => {
    if (bookingData.passengers.length > 1) {
      const updatedPassengers = bookingData.passengers.filter((_, i) => i !== index);
      setBookingData(prev => ({
        ...prev,
        passengers: updatedPassengers
      }));
    }
  };

  const validateForm = () => {
    for (const passenger of bookingData.passengers) {
      if (!passenger.name || !passenger.age || !passenger.gender || 
          !passenger.idProof.type || !passenger.idProof.number) {
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toast.error('Please login to book tickets');
      navigate('/login');
      return;
    }
    
    if (!validateForm()) {
      toast.error('Please fill in all passenger details');
      return;
    }

    if (!bookingData.journeyDate || !bookingData.seatClass) {
      toast.error('Please select journey date and seat class');
      return;
    }

    setIsBooking(true);

    try {
      const bookingPayload = {
        trainId,
        journeyDate: bookingData.journeyDate,
        passengers: bookingData.passengers.map(p => ({
          ...p,
          seatClass: bookingData.seatClass,
          age: parseInt(p.age)
        }))
      };

      const response = await axios.post('/api/bookings', bookingPayload);
      
      // Simulate a small delay for better UX
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setCompletedBooking(response.data.data);
      setBookingComplete(true);
      toast.success('Booking confirmed successfully!');
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error(error.response?.data?.message || 'Error creating booking');
    } finally {
      setIsBooking(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // This would typically generate a PDF
    // For now, we'll just show a toast message
    toast.success('Download feature coming soon!');
  };

  // Show loading animation during booking process
  if (isBooking) {
    return <LoadingAnimation />;
  }

  // Show ticket after booking is complete
  if (bookingComplete && completedBooking) {
    return <Ticket booking={completedBooking} onPrint={handlePrint} onDownload={handleDownload} />;
  }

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
        </div>
      </div>
    );
  }

  const selectedSeatClass = train.seats.find(s => s.class === bookingData.seatClass);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Book Your Tickets</h1>
          <p className="text-gray-600">Complete your booking details</p>
          {user && (
            <div className="mt-2 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-green-800">
                <FaUser className="inline mr-2" />
                Booking for: <span className="font-semibold">{user.name}</span>
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Journey Details */}
              <div className="card">
                <h2 className="text-lg font-semibold mb-4 flex items-center">
                  <FaCalendar className="mr-2" />
                  Journey Details
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Journey Date
                    </label>
                    <input
                      type="date"
                      value={bookingData.journeyDate}
                      onChange={(e) => setBookingData(prev => ({ ...prev, journeyDate: e.target.value }))}
                      className="input-field"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Seat Class
                    </label>
                    <select
                      value={bookingData.seatClass}
                      onChange={(e) => setBookingData(prev => ({ ...prev, seatClass: e.target.value }))}
                      className="input-field"
                      required
                    >
                      <option value="">Select Class</option>
                      {train.seats.map((seat) => (
                        <option key={seat.class} value={seat.class}>
                          {seat.class} - ₹{seat.fare}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Passenger Details */}
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold flex items-center">
                    <FaUser className="mr-2" />
                    Passenger Details
                  </h2>
                  <button
                    type="button"
                    onClick={addPassenger}
                    className="btn-secondary text-sm"
                  >
                    Add Passenger
                  </button>
                </div>

                {bookingData.passengers.map((passenger, index) => (
                  <div key={index} className="border rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-medium">Passenger {index + 1}</h3>
                      {bookingData.passengers.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePassenger(index)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={passenger.name}
                          onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                          className="input-field"
                          placeholder="Enter full name"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Age
                        </label>
                        <input
                          type="number"
                          value={passenger.age}
                          onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                          className="input-field"
                          placeholder="Age"
                          min="1"
                          max="120"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Gender
                        </label>
                        <select
                          value={passenger.gender}
                          onChange={(e) => handlePassengerChange(index, 'gender', e.target.value)}
                          className="input-field"
                          required
                        >
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          ID Proof Type
                        </label>
                        <select
                          value={passenger.idProof.type}
                          onChange={(e) => handlePassengerChange(index, 'idProof.type', e.target.value)}
                          className="input-field"
                          required
                        >
                          <option value="">Select ID Proof</option>
                          <option value="Aadhar">Aadhar</option>
                          <option value="PAN">PAN</option>
                          <option value="Passport">Passport</option>
                          <option value="Driving License">Driving License</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          ID Proof Number
                        </label>
                        <input
                          type="text"
                          value={passenger.idProof.number}
                          onChange={(e) => handlePassengerChange(index, 'idProof.number', e.target.value)}
                          className="input-field"
                          placeholder="Enter ID number"
                          required
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>



              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center text-lg py-4"
              >
                <FaCheckCircle className="mr-2 h-5 w-5" />
                Book Seat
              </button>
            </form>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="card sticky top-8">
              <h2 className="text-lg font-semibold mb-4">Booking Summary</h2>
              
              {/* Train Info */}
              <div className="mb-6">
                <div className="flex items-center mb-3">
                  <FaTrain className="h-5 w-5 text-primary-600 mr-2" />
                  <h3 className="font-medium">{train.trainName}</h3>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <FaMapMarkerAlt className="h-4 w-4 text-green-500 mr-2" />
                    <span>{train.source} → {train.destination}</span>
                  </div>
                  <div className="flex items-center">
                    <FaCalendar className="h-4 w-4 text-blue-500 mr-2" />
                    <span>{bookingData.journeyDate ? new Date(bookingData.journeyDate).toLocaleDateString() : 'Select date'}</span>
                  </div>
                </div>
              </div>

              {/* Passenger Summary */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Passengers</h3>
                <div className="space-y-2">
                  {bookingData.passengers.map((passenger, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>Passenger {index + 1}</span>
                      <span>{passenger.name || 'Not filled'}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fare Breakdown */}
              <div className="border-t pt-4">
                <h3 className="font-medium mb-3">Fare Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Seat Class:</span>
                    <span>{bookingData.seatClass || 'Not selected'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Passengers:</span>
                    <span>{bookingData.passengers.length}</span>
                  </div>
                  {selectedSeatClass && (
                    <div className="flex justify-between">
                      <span>Fare per person:</span>
                      <span>₹{selectedSeatClass.fare}</span>
                    </div>
                  )}
                  <div className="border-t pt-2 flex justify-between font-semibold">
                    <span>Total Amount:</span>
                    <span>₹{totalAmount}</span>
                  </div>
                </div>
              </div>


            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingForm; 