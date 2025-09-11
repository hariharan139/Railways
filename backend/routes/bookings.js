const express = require('express');
const { body, validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Train = require('../models/Train');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post('/', protect, [
  body('trainId').isMongoId().withMessage('Valid train ID is required'),
  body('journeyDate').isISO8601().withMessage('Valid journey date is required'),
  body('passengers').isArray({ min: 1 }).withMessage('At least one passenger is required'),
  body('passengers.*.name').notEmpty().withMessage('Passenger name is required'),
  body('passengers.*.age').isInt({ min: 1, max: 120 }).withMessage('Valid age is required'),
  body('passengers.*.gender').isIn(['Male', 'Female', 'Other']).withMessage('Valid gender is required'),
  body('passengers.*.seatClass').isIn(['Sleeper', '3AC', '2AC', '1AC']).withMessage('Valid seat class is required'),
  body('passengers.*.idProof.type').isIn(['Aadhar', 'PAN', 'Passport', 'Driving License']).withMessage('Valid ID proof type is required'),
  body('passengers.*.idProof.number').notEmpty().withMessage('ID proof number is required')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: errors.array() 
      });
    }

    const { trainId, journeyDate, passengers } = req.body;

    // Check if train exists
    const train = await Train.findById(trainId);
    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }

    // Check if train operates on the journey date
    const journeyDateObj = new Date(journeyDate);
    const dayOfWeek = journeyDateObj.toLocaleDateString('en-US', { weekday: 'long' });
    
    if (!train.daysOfOperation.includes(dayOfWeek)) {
      return res.status(400).json({ 
        message: `Train ${train.trainNumber} does not operate on ${dayOfWeek}` 
      });
    }

    // Check seat availability and calculate total amount
    let totalAmount = 0;
    const updatedPassengers = [];

    for (const passenger of passengers) {
      const seatClass = train.seats.find(s => s.class === passenger.seatClass);
      
      if (!seatClass) {
        return res.status(400).json({ message: `Seat class ${passenger.seatClass} not available` });
      }

      if (seatClass.availableSeats <= 0) {
        return res.status(400).json({ message: `No seats available in ${passenger.seatClass} class` });
      }

      // Generate seat number
      const seatNumber = `${passenger.seatClass}${Math.floor(Math.random() * 100) + 1}`;
      
      updatedPassengers.push({
        ...passenger,
        seatNumber
      });

      totalAmount += seatClass.fare;
    }

    // Create booking
    const booking = new Booking({
      user: req.user._id,
      train: trainId,
      journeyDate: journeyDateObj,
      passengers: updatedPassengers,
      totalAmount,
      paymentMethod: 'Cash', // Default payment method
      paymentStatus: 'Completed' // Set payment as completed
    });

    await booking.save();

    // Update train seat availability
    for (const passenger of passengers) {
      const seatClass = train.seats.find(s => s.class === passenger.seatClass);
      seatClass.availableSeats -= 1;
    }
    await train.save();

    // Update user's bookings array
    await User.findByIdAndUpdate(req.user._id, {
      $push: { bookings: booking._id }
    });

    // Populate train details for response
    await booking.populate('train');

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      data: booking
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/bookings
// @desc    Get user's booking history
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;

    let query = { user: req.user._id };

    if (status) {
      query.bookingStatus = status;
    }

    const bookings = await Booking.find(query)
      .populate('train')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      data: bookings,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalBookings: total
      }
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/bookings/:id
// @desc    Get single booking details
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('train')
      .populate('user', 'username email phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking or is admin
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view this booking' });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/bookings/pnr/:pnr
// @desc    Get booking by PNR number
// @access  Public
router.get('/pnr/:pnr', async (req, res) => {
  try {
    const booking = await Booking.findOne({ pnr: req.params.pnr })
      .populate('train')
      .populate('user', 'username email phone');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    console.error('Get booking by PNR error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/bookings/:id/cancel
// @desc    Cancel a booking
// @access  Private
router.put('/:id/cancel', protect, [
  body('reason').optional().trim()
], async (req, res) => {
  try {
    const { reason } = req.body;

    const booking = await Booking.findById(req.params.id)
      .populate('train');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Check if user owns this booking or is admin
    if (booking.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to cancel this booking' });
    }

    // Check if booking can be cancelled
    if (booking.bookingStatus === 'Cancelled') {
      return res.status(400).json({ message: 'Booking is already cancelled' });
    }

    if (booking.bookingStatus === 'Completed') {
      return res.status(400).json({ message: 'Cannot cancel completed journey' });
    }

    // Calculate refund amount (80% refund if cancelled more than 24 hours before journey)
    const journeyDate = new Date(booking.journeyDate);
    const now = new Date();
    const hoursDifference = (journeyDate - now) / (1000 * 60 * 60);

    let refundAmount = 0;
    if (hoursDifference > 24) {
      refundAmount = booking.totalAmount * 0.8; // 80% refund
    } else if (hoursDifference > 2) {
      refundAmount = booking.totalAmount * 0.5; // 50% refund
    }

    // Update booking status
    booking.bookingStatus = 'Cancelled';
    booking.cancellationReason = reason || 'Cancelled by user';
    booking.refundAmount = refundAmount;
    booking.paymentStatus = refundAmount > 0 ? 'Refunded' : 'Completed';

    await booking.save();

    // Update train seat availability
    const train = booking.train;
    for (const passenger of booking.passengers) {
      const seatClass = train.seats.find(s => s.class === passenger.seatClass);
      if (seatClass) {
        seatClass.availableSeats += 1;
      }
    }
    await train.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: {
        booking,
        refundAmount
      }
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 