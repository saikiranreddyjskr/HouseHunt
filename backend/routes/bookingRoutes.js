const express = require('express');
const { check } = require('express-validator');
const {
  createBooking,
  getUserBookings,
  getOwnerBookings,
  cancelBooking
} = require('../controllers/bookingController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.post(
  '/',
  protect,
  [
    check('propertyId', 'Property ID is required').not().isEmpty(),
    check('startDate', 'Start Date is required').isISO8601(),
    check('endDate', 'End Date is required').isISO8601()
  ],
  createBooking
);

router.get('/my-bookings', protect, getUserBookings);
router.get('/owner-bookings', protect, authorizeRoles('owner', 'admin'), getOwnerBookings);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
