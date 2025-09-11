const express = require('express');
const { body, validationResult } = require('express-validator');
const Train = require('../models/Train');
const { optionalAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/trains
// @desc    Search trains by source, destination, and date
// @access  Public
router.get('/', [
  body('source').optional().trim(),
  body('destination').optional().trim(),
  body('date').optional().isISO8601().withMessage('Invalid date format')
], async (req, res) => {
  try {
    const { source, destination, date } = req.query;

    // Build search query
    let query = { status: 'Active' };

    if (source) {
      query.source = { $regex: source, $options: 'i' };
    }

    if (destination) {
      query.destination = { $regex: destination, $options: 'i' };
    }

    // Get day of week if date is provided
    if (date) {
      const journeyDate = new Date(date);
      const dayOfWeek = journeyDate.toLocaleDateString('en-US', { weekday: 'long' });
      query.daysOfOperation = dayOfWeek;
    }

    const trains = await Train.find(query).sort({ departureTime: 1 });

    res.json({
      success: true,
      count: trains.length,
      data: trains
    });
  } catch (error) {
    console.error('Search trains error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/trains/stations
// @desc    Get all unique stations
// @access  Public
router.get('/stations/all', async (req, res) => {
  try {
    const trains = await Train.find({ status: 'Active' });
    
    const stations = new Set();
    trains.forEach(train => {
      stations.add(train.source);
      stations.add(train.destination);
    });

    res.json({
      success: true,
      data: Array.from(stations).sort()
    });
  } catch (error) {
    console.error('Get stations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/trains/popular-routes
// @desc    Get popular train routes
// @access  Public
router.get('/popular-routes', async (req, res) => {
  try {
    const trains = await Train.find({ status: 'Active' })
      .select('source destination trainNumber trainName')
      .limit(10);

    res.json({
      success: true,
      data: trains
    });
  } catch (error) {
    console.error('Get popular routes error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/trains/:id
// @desc    Get single train details
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const train = await Train.findById(req.params.id);

    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }

    res.json({
      success: true,
      data: train
    });
  } catch (error) {
    console.error('Get train error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/trains/:id/availability
// @desc    Check seat availability for a specific train and date
// @access  Public
router.get('/:id/availability', [
  body('date').isISO8601().withMessage('Invalid date format')
], async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: 'Date is required' });
    }

    const train = await Train.findById(req.params.id);

    if (!train) {
      return res.status(404).json({ message: 'Train not found' });
    }

    // Check if train operates on the given date
    const journeyDate = new Date(date);
    const dayOfWeek = journeyDate.toLocaleDateString('en-US', { weekday: 'long' });

    if (!train.daysOfOperation.includes(dayOfWeek)) {
      return res.status(400).json({ 
        message: `Train ${train.trainNumber} does not operate on ${dayOfWeek}` 
      });
    }

    // Get seat availability
    const availability = train.seats.map(seat => ({
      class: seat.class,
      totalSeats: seat.totalSeats,
      availableSeats: seat.availableSeats,
      fare: seat.fare,
      occupancy: Math.round(((seat.totalSeats - seat.availableSeats) / seat.totalSeats) * 100)
    }));

    res.json({
      success: true,
      train: {
        trainNumber: train.trainNumber,
        trainName: train.trainName,
        source: train.source,
        destination: train.destination,
        departureTime: train.departureTime,
        arrivalTime: train.arrivalTime,
        duration: train.duration
      },
      journeyDate: date,
      availability
    });
  } catch (error) {
    console.error('Check availability error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 