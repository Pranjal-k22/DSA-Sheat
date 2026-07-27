const mongoose = require('mongoose');

const timerSessionSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  problemSlug: { type: String, index: true },
  startTime: { type: Date, required: true, default: Date.now },
  endTime: { type: Date },
  duration: { type: Number, default: 0 }, // Seconds
  status: { type: String, enum: ['ACTIVE', 'PAUSED', 'COMPLETED', 'DISCARDED'], default: 'ACTIVE' },
  device: { type: String, default: 'Desktop' },
  browser: { type: String, default: 'Unknown' },
  offline: { type: Boolean, default: false }
}, { timestamps: true });

timerSessionSchema.index({ userId: 1, startTime: -1 });

module.exports = mongoose.model('TimerSession', timerSessionSchema);
