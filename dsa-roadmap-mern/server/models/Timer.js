const mongoose = require('mongoose');

const timerSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  problemSlug: { type: String, index: true },
  seconds: { type: Number, default: 0 }, // Kept for backward compatibility
  totalTime: { type: Number, default: 0 },
  activeTime: { type: Number, default: 0 },
  pausedTime: { type: Number, default: 0 },
  lastStartedAt: { type: Date },
  lastPausedAt: { type: Date },
  bestSolveTime: { type: Number, default: 0 },
  averageSolveTime: { type: Number, default: 0 },
  sessionCount: { type: Number, default: 0 },
  isRunning: { type: Boolean, default: false }
}, { timestamps: true });

timerSchema.index({ userId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model('Timer', timerSchema);
