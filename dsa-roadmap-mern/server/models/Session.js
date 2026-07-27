const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  refreshTokenId: { type: mongoose.Schema.Types.ObjectId, ref: 'RefreshToken' },
  ip: { type: String, default: '127.0.0.1' },
  userAgent: { type: String, default: '' },
  deviceName: { type: String, default: 'Desktop' },
  browser: { type: String, default: 'Unknown' },
  os: { type: String, default: 'Unknown' },
  lastActive: { type: Date, default: Date.now }
}, { timestamps: true });

sessionSchema.index({ userId: 1, lastActive: -1 });

module.exports = mongoose.model('Session', sessionSchema);
