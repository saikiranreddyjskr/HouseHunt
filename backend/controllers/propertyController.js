const Property = require('../models/Property');
const Booking = require('../models/Booking');
const { validationResult } = require('express-validator');

// @desc    Create a new property listing
// @route   POST /api/properties
// @access  Private (Owner, Admin)
const createProperty = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array().map(err => err.msg)
      });
    }

    const {
      title,
      description,
      price,
      city,
      address,
      propertyType,
      bedrooms,
      bathrooms,
      area,
      amenities,
      images
    } = req.body;

    // Default images if empty array provided
    const propertyImages = Array.isArray(images) && images.length > 0
      ? images
      : ['https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=80'];

    // Amenities array parsing
    const propertyAmenities = Array.isArray(amenities)
      ? amenities
      : (typeof amenities === 'string' ? amenities.split(',').map(a => a.trim()) : []);

    // Admin properties are automatically approved, owner listings start as pending
    const status = req.user.role === 'admin' ? 'approved' : 'pending';

    const property = await Property.create({
      title,
      description,
      price,
      location: {
        city,
        address
      },
      propertyType,
      bedrooms,
      bathrooms,
      area,
      amenities: propertyAmenities,
      images: propertyImages,
      status,
      owner: req.user._id
    });

    res.status(201).json({
      success: true,
      message: status === 'approved' ? 'Property created and published!' : 'Property listing created! Pending admin approval.',
      data: property
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all approved properties with search, filtering and pagination
// @route   GET /api/properties
// @access  Public
const getApprovedProperties = async (req, res, next) => {
  try {
    const {
      search,
      city,
      minPrice,
      maxPrice,
      propertyType,
      bedrooms,
      amenities,
      sort,
      page = 1,
      limit = 9
    } = req.query;

    const query = { status: 'approved' };

    // Search query
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'location.city': { $regex: search, $options: 'i' } },
        { 'location.address': { $regex: search, $options: 'i' } }
      ];
    }

    // City filter
    if (city) {
      query['location.city'] = { $regex: city, $options: 'i' };
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Property Type filter
    if (propertyType && propertyType !== 'All') {
      query.propertyType = propertyType;
    }

    // Bedrooms filter
    if (bedrooms && bedrooms !== 'All') {
      query.bedrooms = { $gte: Number(bedrooms) };
    }

    // Amenities filter (comma-separated or array)
    if (amenities) {
      const amenitiesList = Array.isArray(amenities) ? amenities : amenities.split(',').map(a => a.trim());
      if (amenitiesList.length > 0) {
        query.amenities = { $all: amenitiesList };
      }
    }

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };

    // Pagination
    const pageNum = parseInt(page, 10) || 1;
    const limitNum = parseInt(limit, 10) || 9;
    const startIndex = (pageNum - 1) * limitNum;

    const total = await Property.countDocuments(query);
    const properties = await Property.find(query)
      .populate('owner', 'name email phone avatar')
      .sort(sortOption)
      .skip(startIndex)
      .limit(limitNum);

    const pagination = {
      currentPage: pageNum,
      totalPages: Math.ceil(total / limitNum),
      totalProperties: total,
      limit: limitNum
    };

    res.json({
      success: true,
      data: properties,
      pagination
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single property by ID
// @route   GET /api/properties/:id
// @access  Public
const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id).populate('owner', 'name email phone avatar');

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Normal users can only see approved properties
    if (
      property.status !== 'approved' &&
      (!req.user || (req.user.role !== 'admin' && req.user._id.toString() !== property.owner._id.toString()))
    ) {
      return res.status(403).json({
        success: false,
        message: 'This property listing is currently under review or not available'
      });
    }

    res.json({
      success: true,
      data: property
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get owner's properties
// @route   GET /api/properties/owner/my-listings
// @access  Private (Owner, Admin)
const getOwnerProperties = async (req, res, next) => {
  try {
    const query = req.user.role === 'admin' ? {} : { owner: req.user._id };

    const properties = await Property.find(query)
      .populate('owner', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: properties
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private (Owner, Admin)
const updateProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Check ownership or admin
    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this property listing'
      });
    }

    const {
      title,
      description,
      price,
      city,
      address,
      propertyType,
      bedrooms,
      bathrooms,
      area,
      amenities,
      images,
      status
    } = req.body;

    if (title) property.title = title;
    if (description) property.description = description;
    if (price) property.price = price;
    if (city || address) {
      property.location = {
        city: city || property.location.city,
        address: address || property.location.address
      };
    }
    if (propertyType) property.propertyType = propertyType;
    if (bedrooms) property.bedrooms = bedrooms;
    if (bathrooms) property.bathrooms = bathrooms;
    if (area) property.area = area;
    if (amenities !== undefined) {
      property.amenities = Array.isArray(amenities)
        ? amenities
        : (typeof amenities === 'string' ? amenities.split(',').map(a => a.trim()) : property.amenities);
    }
    if (images !== undefined) {
      property.images = Array.isArray(images) && images.length > 0 ? images : property.images;
    }

    // If owner updates, re-set status to pending for re-approval unless admin updates it
    if (req.user.role !== 'admin' && status === undefined) {
      property.status = 'pending';
    } else if (req.user.role === 'admin' && status) {
      property.status = status;
    }

    const updatedProperty = await property.save();

    res.json({
      success: true,
      message: 'Property listing updated successfully',
      data: updatedProperty
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (Owner, Admin)
const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found'
      });
    }

    // Check ownership or admin
    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this property listing'
      });
    }

    // Delete associated bookings
    await Booking.deleteMany({ property: property._id });

    await Property.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Property listing and associated bookings deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProperty,
  getApprovedProperties,
  getPropertyById,
  getOwnerProperties,
  updateProperty,
  deleteProperty
};
