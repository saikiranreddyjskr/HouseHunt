const express = require('express');
const {
  getPendingProperties,
  approveRejectProperty,
  getAllUsers,
  updateUserRole,
  deleteUser,
  getAllBookings,
  getAdminStats
} = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Apply protect and admin authorization to all admin routes
router.use(protect, authorizeRoles('admin'));

router.get('/stats', getAdminStats);
router.get('/properties/pending', getPendingProperties);
router.put('/properties/:id/status', approveRejectProperty);
router.get('/users', getAllUsers);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);
router.get('/bookings', getAllBookings);

module.exports = router;
