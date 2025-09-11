const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Passenger name is required'],
    trim: true
  },
  age: {
    type: Number,
    required: [true, 'Passenger age is required'],
    min: [1, 'Age must be at least 1'],
    max: [120, 'Age cannot exceed 120']
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: [true, 'Gender is required']
  },
  seatNumber: {
    type: String,
    required: [true, 'Seat number is required']
  },
  seatClass: {
    type: String,
    enum: ['Sleeper', '3AC', '2AC', '1AC'],
    required: [true, 'Seat class is required']
  },
  idProof: {
    type: {
      type: String,
      enum: ['Aadhar', 'PAN', 'Passport', 'Driving License'],
      required: [true, 'ID proof type is required']
    },
    number: {
      type: String,
      required: [true, 'ID proof number is required'],
      trim: true
    }
  }
});

const bookingSchema = new mongoose.Schema({
  pnr: {
    type: String,
    unique: true,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  train: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Train',
    required: true
  },
  journeyDate: {
    type: Date,
    required: [true, 'Journey date is required']
  },
  passengers: [passengerSchema],
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required'],
    min: 0
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Completed', 'Failed', 'Refunded'],
    default: 'Pending'
  },
  paymentMethod: {
    type: String,
    enum: ['Stripe', 'Razorpay', 'Cash'],
    default: 'Cash'
  },
  paymentId: {
    type: String,
    trim: true
  },
  bookingStatus: {
    type: String,
    enum: ['Confirmed', 'Cancelled', 'Completed'],
    default: 'Confirmed'
  },
  cancellationReason: {
    type: String,
    trim: true
  },
  refundAmount: {
    type: Number,
    default: 0,
    min: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
bookingSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Generate PNR before validation so required check passes
bookingSchema.pre('validate', function(next) {
  if (!this.pnr) {
    const timestamp = Date.now().toString();
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    this.pnr = `PNR${timestamp.slice(-6)}${random}`;
  }
  next();
});

// Virtual for calculating number of passengers
bookingSchema.virtual('passengerCount').get(function() {
  return this.passengers.length;
});

// Virtual for checking if booking is active
bookingSchema.virtual('isActive').get(function() {
  return this.bookingStatus === 'Confirmed' && this.journeyDate > new Date();
});

module.exports = mongoose.model('Booking', bookingSchema); 