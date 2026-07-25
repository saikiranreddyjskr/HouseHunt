const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Property title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Property description is required'],
      maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    price: {
      type: Number,
      required: [true, 'Rent price per month is required'],
      min: [0, 'Price must be positive']
    },
    location: {
      city: {
        type: String,
        required: [true, 'City is required'],
        trim: true
      },
      address: {
        type: String,
        required: [true, 'Address is required'],
        trim: true
      }
    },
    propertyType: {
      type: String,
      required: [true, 'Property type is required'],
      enum: ['Apartment', 'House', 'Villa', 'Studio', 'Condo'],
      default: 'Apartment'
    },
    bedrooms: {
      type: Number,
      required: [true, 'Number of bedrooms is required'],
      min: [1, 'Must have at least 1 bedroom']
    },
    bathrooms: {
      type: Number,
      required: [true, 'Number of bathrooms is required'],
      min: [1, 'Must have at least 1 bathroom']
    },
    area: {
      type: Number,
      required: [true, 'Property area in sqft is required'],
      min: [1, 'Area must be positive']
    },
    amenities: [
      {
        type: String
      }
    ],
    images: [
      {
        type: String,
        required: true
      }
    ],
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending'
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  {
    timestamps: true
  }
);

// Text index for keyword search on title, description, and location
propertySchema.index({ title: 'text', description: 'text', 'location.city': 'text', 'location.address': 'text' });

module.exports = mongoose.model('Property', propertySchema);
