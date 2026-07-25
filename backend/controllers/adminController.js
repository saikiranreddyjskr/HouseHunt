const User = require('../models/User');
const Property = require('../models/Property');
const Booking = require('../models/Booking');

// @desc    Get all pending property listings
// @route   GET /api/admin/properties/pending
// @access  Private (Admin)
const getPendingProperties = async (req, res, next) => {
  try {
    const pendingProperties = await Property.find({ status: 'pending' })
      .populate('owner', 'name email phone avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: pendingProperties
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Approve or reject a property listing
// @route   PUT /api/admin/properties/:id/status
// @access  Private (Admin)
const approveRejectProperty = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['approved', 'rejected', 'pending'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be approved, rejected, or pending'
      });
    }

    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    property.status = status;
    await property.save();

    res.json({
      success: true,
      message: `Property listing status updated to '${status}'`,
      data: property
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private (Admin)
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).sort({ createdAt: -1 });
    res.json({
      success: true,
      data: users
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private (Admin)
const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;

    if (!['user', 'owner', 'admin'].includes(role)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid role'
      });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.role = role;
    await user.save();

    res.json({
      success: true,
      message: `User role updated to ${role}`,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete user and their associated data
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin)
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Prevent admin from deleting themselves
    if (user._id.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: 'You cannot delete your own admin account'
      });
    }

    // Delete user's properties & associated bookings
    const userProperties = await Property.find({ owner: user._id });
    const propertyIds = userProperties.map(p => p._id);

    await Booking.deleteMany({
      $or: [
        { user: user._id },
        { property: { $in: propertyIds } }
      ]
    });

    await Property.deleteMany({ owner: user._id });
    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'User and all associated data deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all bookings in system
// @route   GET /api/admin/bookings
// @access  Private (Admin)
const getAllBookings = async (req, res, next) => {
  try {
    const bookings = await Booking.find({})
      .populate('property', 'title price location propertyType images')
      .populate('user', 'name email phone')
      .populate('owner', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: bookings
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics for Admin
// @route   GET /api/admin/stats
// @access  Private (Admin)
const getAdminStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments({});
    const totalOwners = await User.countDocuments({ role: 'owner' });
    const totalRenters = await User.countDocuments({ role: 'user' });
    const totalProperties = await Property.countDocuments({});
    const approvedProperties = await Property.countDocuments({ status: 'approved' });
    const pendingProperties = await Property.countDocuments({ status: 'pending' });
    const rejectedProperties = await Property.countDocuments({ status: 'rejected' });
    const totalBookings = await Booking.countDocuments({});
    const confirmedBookings = await Booking.countDocuments({ status: 'confirmed' });

    // Calculate total revenue from confirmed bookings
    const revenueAggregation = await Booking.aggregate([
      { $match: { status: 'confirmed' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    const totalRevenue = revenueAggregation.length > 0 ? revenueAggregation[0].total : 0;

    res.json({
      success: true,
      data: {
        totalUsers,
        totalOwners,
        totalRenters,
        totalProperties,
        approvedProperties,
        pendingProperties,
        rejectedProperties,
        totalBookings,
        confirmedBookings,
        totalRevenue
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPendingProperties,
  approveRejectProperty,
  getAllUsers,
  updateUserRole,
  deleteUser,
  getAllBookings,
  getAdminStats
};
