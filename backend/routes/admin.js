const express = require('express');
const { body, validationResult } = require('express-validator');
const Train = require('../models/Train');
const Booking = require('../models/Booking');
const User = require('../models/User');
const { protect, admin } = require('../middleware/auth');

const router = express.Router();

// Apply admin middleware to all routes
router.use(protect, admin);

// @route   POST /api/admin/trains
// @desc    Add a new train
// @access  Private/Admin
router.post('/trains', [
  body('trainNumber').notEmpty().withMessage('Train number is required'),
  body('trainName').notEmpty().withMessage('Train name is required'),
  body('source').notEmpty().withMessage('Source station is required'),
  body('destination').notEmpty().withMessage('Destination station is required'),
  body('departureTime').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid departure time is required'),
  body('arrivalTime').matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid arrival time is required'),
  body('duration').notEmpty().withMessage('Duration is required'),
  body('daysOfOperation').isArray({ min: 1 }).withMessage('At least one day of operation is required'),
  body('daysOfOperation.*').isIn(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']),
  body('seats').isArray({ min: 1 }).withMessage('At least one seat class is required'),
  body('seats.*.class').isIn(['Sleeper', '3AC', '2AC', '1AC']).withMessage('Valid seat class is required'),
  body('seats.*.totalSeats').isInt({ min: 1 }).withMessage('Valid total seats is required'),
  body('seats.*.fare').isFloat({ min: 0 }).withMessage('Valid fare is required')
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

    const trainData = req.body;

    // Check if train number already exists
    const existingTrain = await Train.findOne({ trainNumber: trainData.trainNumber });
    if (existingTrain) {
      return res.status(400).json({ message: 'Train number already exists' });
    }

    // Set available seats equal to total seats initially
    trainData.seats = trainData.seats.map(seat => ({
      ...seat,
      availableSeats: seat.totalSeats
    }));

    const train = await Train.create(trainData);

    res.status(201).json({
      success: true,
      message: 'Train added successfully',
      data: train
    });
  } catch (error) {
    console.error('Add train error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/admin/trains/:id
// @desc    Update train details
// @access  Private/Admin
router.put('/trains/:id', [
  body('trainName').optional().notEmpty().withMessage('Train name cannot be empty'),
  body('source').optional().notEmpty().withMessage('Source station cannot be empty'),
  body('destination').optional().notEmpty().withMessage('Destination station cannot be empty'),
  body('departureTime').optional().matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid departure time is required'),
  body('arrivalTime').optional().matches(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/).withMessage('Valid arrival time is required'),
  body('duration').optional().notEmpty().withMessage('Duration cannot be empty'),
  body('status').optional().isIn(['Active', 'Inactive', 'Cancelled']).withMessage('Valid status is required')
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

    const train = await Train.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }

    res.json({
      success: true,
      message: 'Train updated successfully',
      data: train
    });
  } catch (error) {
    console.error('Update train error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/admin/trains/:id
// @desc    Delete a train
// @access  Private/Admin
router.delete('/trains/:id', async (req, res) => {
  try {
    const train = await Train.findById(req.params.id);

    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }

    // Check if there are any active bookings for this train
    const activeBookings = await Booking.find({
      train: req.params.id,
      bookingStatus: 'Confirmed',
      journeyDate: { $gte: new Date() }
    });

    if (activeBookings.length > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete train with active bookings' 
      });
    }

    await Train.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Train deleted successfully'
    });
  } catch (error) {
    console.error('Delete train error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/bookings
// @desc    Get all bookings (admin view)
// @access  Private/Admin
router.get('/bookings', async (req, res) => {
  try {
    const { status, trainId, userId, page = 1, limit = 20 } = req.query;

    let query = {};

    if (status) {
      query.bookingStatus = status;
    }

    if (trainId) {
      query.train = trainId;
    }

    if (userId) {
      query.user = userId;
    }

    const bookings = await Booking.find(query)
      .populate('train')
      .populate('user', 'username email phone')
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
    console.error('Get all bookings error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/dashboard
// @desc    Get admin dashboard statistics
// @access  Private/Admin
router.get('/dashboard', async (req, res) => {
  try {
    const totalTrains = await Train.countDocuments();
    const activeTrains = await Train.countDocuments({ status: 'Active' });
    const totalBookings = await Booking.countDocuments();
    const confirmedBookings = await Booking.countDocuments({ bookingStatus: 'Confirmed' });
    const cancelledBookings = await Booking.countDocuments({ bookingStatus: 'Cancelled' });
    const totalUsers = await User.countDocuments({ role: 'user' });

    // Revenue statistics
    const totalRevenue = await Booking.aggregate([
      { $match: { paymentStatus: 'Completed' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    const monthlyRevenue = await Booking.aggregate([
      { 
        $match: { 
          paymentStatus: 'Completed',
          createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
        } 
      },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    // Recent bookings
    const recentBookings = await Booking.find()
      .populate('train', 'trainNumber trainName')
      .populate('user', 'username email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        statistics: {
          totalTrains,
          activeTrains,
          totalBookings,
          confirmedBookings,
          cancelledBookings,
          totalUsers,
          totalRevenue: totalRevenue[0]?.total || 0,
          monthlyRevenue: monthlyRevenue[0]?.total || 0
        },
        recentBookings
      }
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private/Admin
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;

    const users = await User.find({ role: 'user' })
      .select('-password')
      .populate('bookings')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await User.countDocuments({ role: 'user' });

    res.json({
      success: true,
      data: users,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalUsers: total
      }
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 