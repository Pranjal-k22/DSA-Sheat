const mongoose = require('mongoose');

const deviceTokenSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true
    },
    endpoint: {
      type: String,
      required: true
    },
    keys: {
      p256dh: String,
      auth: String
    },
    deviceType: {
      type: String,
      default: 'web'
    },
    lastUsedAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

deviceTokenSchema.index({ userId: 1, endpoint: 1 }, { unique: true });

module.exports = mongoose.model('DeviceToken', deviceTokenSchema);
