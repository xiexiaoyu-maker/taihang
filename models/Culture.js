const mongoose = require('mongoose');

const CultureSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['geological', 'redHistory', 'folkIntangible']
  },
  description: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  images: [{
    url: String,
    caption: String
  }],
  audio: {
    url: String,
    title: String
  },
  videos: [{
    url: String,
    title: String
  }],
  location: {
    type: {
      type: String,
      enum: ['Point']
    },
    coordinates: {
      type: [Number],
      index: '2dsphere'
    },
    address: String
  },
  tags: [String],
  likes: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Culture', CultureSchema);