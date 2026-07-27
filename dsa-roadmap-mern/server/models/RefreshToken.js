const mongoose = require('mongoose');

const refreshTokenSchema = new mongoose.Schema({
  tokenHash: { type: String, required: true, unique: true, index: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  expiresAt: { type: Date, required: true, index: true },
  revoked: { type: Boolean, default: false, index: true },
  replacedByToken: { type: String },
  createdByIP: { type: String, default: '127.0.0.1' },
  device: { type: String, default: 'Desktop' },
  browser: { type: String, default: 'Unknown' },
  location: { type: String, default: 'Unknown' },
  lastUsed: { type: Date, default: Date.now }
}, { timestamps: true });

// Compound index for active valid token queries
refreshTokenSchema.index({ userId: 1, revoked: 1, expiresAt: 1 });

module.exports = mongoose.model('RefreshToken', refreshTokenSchema);
