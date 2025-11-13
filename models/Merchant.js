const mongoose = require('mongoose');

const MerchantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['food', 'accommodation', 'shopping', 'entertainment']
  },
  location: {
    type: {
      type: String,
      enum: ['Point']
    },
    coordinates: {
      type: [Number],
      index: '2dsphere'
    },
    address: {
      type: String,
      required: true
    }
  },
  contact: {
    phone: String,
    email: String,
    website: String
  },
  images: [{
    url: String,
    caption: String
  }],
  specialties: [{
    name: String,
    description: String,
    price: Number,
    image: String
  }],
  coupons: [{
    code: String,
    discount: Number,
    expiryDate: Date,
    description: String
  }],
  rating: {
    average: {
      type: Number,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    rating: Number,
    comment: String,
    date: {
      type: Date,
      default: Date.now
    }
  }],
  openingHours: {
    monday: String,
    tuesday: String,
    wednesday: String,
    thursday: String,
    friday: String,
    saturday: String,
    sunday: String
  },
  facilities: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Merchant', MerchantSchema);