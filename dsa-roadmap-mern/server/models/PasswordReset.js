const mongoose = require('mongoose');

const passwordResetSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  tokenHash: { type: String, required: true, unique: true, index: true },
  expiresAt: { type: Date, required: true, index: true },
  used: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('PasswordReset', passwordResetSchema);
