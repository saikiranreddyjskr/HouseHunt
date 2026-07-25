const Booking = require('../models/Booking');
const Property = require('../models/Property');
const { validationResult } = require('express-validator');

// @desc    Book an approved property
// @route   POST /api/bookings
// @access  Private (User/Renter, Owner, Admin)
const createBooking = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array().map(err => err.msg)
      });
    }

    const { propertyId, startDate, endDate, notes } = req.body;

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    if (property.status !== 'approved') {
      return res.status(400).json({
        success: false,
        message: 'Cannot book property that is not currently approved'
      });
    }

    // Owner cannot book their own property
    if (property.owner.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot book your own property listing'
      });
    }

    const reqStart = new Date(startDate);
    const reqEnd = new Date(endDate);

    if (isNaN(reqStart.getTime()) || isNaN(reqEnd.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid start or end date'
      });
    }

    if (reqStart >= reqEnd) {
      return res.status(400).json({
        success: false,
        message: 'End date must be strictly after start date'
      });
    }

    // Check for double booking / overlapping dates
    // Collision condition: existing.startDate <= reqEnd AND existing.endDate >= reqStart
    const overlappingBooking = await Booking.findOne({
      property: propertyId,
      status: 'confirmed',
      $and: [
        { startDate: { $lte: reqEnd } },
        { endDate: { $gte: reqStart } }
      ]
    });

    if (overlappingBooking) {
      return res.status(400).json({
        success: false,
        message: 'Property is already booked for the selected dates. Please choose different dates.'
      });
    }

    // Calculate total price: difference in days * (monthly price / 30)
    const diffTime = Math.abs(reqEnd - reqStart);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const dailyRate = property.price / 30;
    const totalPrice = Math.round(diffDays * dailyRate);

    const booking = await Booking.create({
      property: property._id,
      user: req.user._id,
      owner: property.owner,
      startDate: reqStart,
      endDate: reqEnd,
      totalPrice: totalPrice > 0 ? totalPrice : property.price,
      status: 'confirmed',
      notes: notes || ''
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate('property', 'title price location propertyType images')
      .populate('user', 'name email phone')
      .populate('owner', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Property booked successfully!',
      data: populatedBooking
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private
const getUserBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('property', 'title price location propertyType images status owner')
      .populate('owner', 'name email phone avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get bookings received for properties owned by logged in owner
// @route   GET /api/bookings/owner-bookings
// @access  Private (Owner, Admin)
const getOwnerBookings = async (req, res, next) => {
  try {
    const query = req.user.role === 'admin' ? {} : { owner: req.user._id };

    const bookings = await Booking.find(query)
      .populate('property', 'title price location propertyType images')
      .populate('user', 'name email phone avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Cancel a booking
// @route   PUT /api/bookings/:id/cancel
// @access  Private
const cancelBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Authorization check: User who booked, Owner of property, or Admin
    const isBookedUser = booking.user.toString() === req.user._id.toString();
    const isPropertyOwner = booking.owner.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isBookedUser && !isPropertyOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this booking'
      });
    }

    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking is already cancelled'
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  getOwnerBookings,
  cancelBooking
};
