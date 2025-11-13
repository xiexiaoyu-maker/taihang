const mongoose = require('mongoose');

const CheckpointSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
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
    address: String
  },
  images: [{
    url: String,
    caption: String
  }],
  culturalTags: [String],
 打卡规则: {
    type: String
  },
  tips: [String],
  relatedCulture: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Culture'
  }],
  visitors: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    visitTime: {
      type: Date,
      default: Date.now
    },
    photos: [{
      url: String,
      uploadTime: {
        type: Date,
        default: Date.now
      }
    }]
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Checkpoint', CheckpointSchema);