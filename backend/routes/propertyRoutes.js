const express = require('express');
const { check } = require('express-validator');
const {
  createProperty,
  getApprovedProperties,
  getPropertyById,
  getOwnerProperties,
  updateProperty,
  deleteProperty
} = require('../controllers/propertyController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Public routes
router.get('/', getApprovedProperties);

// Owner routes (Must be defined before :id route)
router.get('/owner/my-listings', protect, authorizeRoles('owner', 'admin'), getOwnerProperties);

router.get('/:id', getPropertyById);

// Protected create/update/delete routes
router.post(
  '/',
  protect,
  authorizeRoles('owner', 'admin'),
  [
    check('title', 'Title is required').not().isEmpty(),
    check('description', 'Description is required').not().isEmpty(),
    check('price', 'Valid numeric price is required').isNumeric(),
    check('city', 'City is required').not().isEmpty(),
    check('address', 'Address is required').not().isEmpty(),
    check('propertyType', 'Valid property type is required').isIn(['Apartment', 'House', 'Villa', 'Studio', 'Condo']),
    check('bedrooms', 'Valid number of bedrooms is required').isNumeric(),
    check('bathrooms', 'Valid number of bathrooms is required').isNumeric(),
    check('area', 'Valid area in sqft is required').isNumeric()
  ],
  createProperty
);

router.put('/:id', protect, authorizeRoles('owner', 'admin'), updateProperty);
router.delete('/:id', protect, authorizeRoles('owner', 'admin'), deleteProperty);

module.exports = router;
