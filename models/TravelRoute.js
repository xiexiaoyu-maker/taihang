const mongoose = require('mongoose');

const TravelRouteSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  duration: {
    days: Number,
    nights: Number
  },
  difficulty: {
    type: String,
    enum: ['easy', 'moderate', 'challenging'],
    default: 'moderate'
  },
  season: {
    type: String,
    enum: ['spring', 'summer', 'autumn', 'winter', 'allYear']
  },
  highlights: [String],
  itinerary: [{
    day: Number,
    title: String,
    description: String,
    locations: [{
      name: String,
      type: {
        type: String,
        enum: ['culture', 'merchant', 'checkpoint', 'custom']
      },
      reference: {
        type: mongoose.Schema.Types.ObjectId,
        refPath: 'itinerary.locations.type'
      }
    }],
    accommodation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Merchant'
    },
    meals: {
      breakfast: String,
      lunch: String,
      dinner: String
    }
  }],
  price: {
    adult: Number,
    child: Number
  },
  included: [String],
  excluded: [String],
  images: [{
    url: String,
    caption: String
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  ratings: {
    average: {
      type: Number,
      default: 0
    },
    count: {
      type: Number,
      default: 0
    }
  },
  tags: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('TravelRoute', TravelRouteSchema);