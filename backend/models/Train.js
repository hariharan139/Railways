const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  class: {
    type: String,
    enum: ['Sleeper', '3AC', '2AC', '1AC'],
    required: true
  },
  totalSeats: {
    type: Number,
    required: true,
    min: 1
  },
  availableSeats: {
    type: Number,
    required: true,
    min: 0
  },
  fare: {
    type: Number,
    required: true,
    min: 0
  }
});

const trainSchema = new mongoose.Schema({
  trainNumber: {
    type: String,
    required: [true, 'Train number is required'],
    unique: true,
    trim: true
  },
  trainName: {
    type: String,
    required: [true, 'Train name is required'],
    trim: true
  },
  source: {
    type: String,
    required: [true, 'Source station is required'],
    trim: true
  },
  destination: {
    type: String,
    required: [true, 'Destination station is required'],
    trim: true
  },
  departureTime: {
    type: String,
    required: [true, 'Departure time is required'],
    match: [/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please enter a valid time in HH:MM format']
  },
  arrivalTime: {
    type: String,
    required: [true, 'Arrival time is required'],
    match: [/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Please enter a valid time in HH:MM format']
  },
  duration: {
    type: String,
    required: [true, 'Duration is required']
  },
  daysOfOperation: [{
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    required: true
  }],
  seats: [seatSchema],
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Cancelled'],
    default: 'Active'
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
trainSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Virtual for calculating total seats
trainSchema.virtual('totalCapacity').get(function() {
  return this.seats.reduce((total, seat) => total + seat.totalSeats, 0);
});

// Virtual for calculating available seats
trainSchema.virtual('totalAvailable').get(function() {
  return this.seats.reduce((total, seat) => total + seat.availableSeats, 0);
});

module.exports = mongoose.model('Train', trainSchema); 