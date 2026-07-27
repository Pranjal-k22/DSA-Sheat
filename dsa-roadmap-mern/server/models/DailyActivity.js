const mongoose = require('mongoose');

const dailyActivitySchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  date: { type: String, required: true, index: true }, // YYYY-MM-DD
  problemsSolved: { type: Number, default: 0 },
  studyMinutes: { type: Number, default: 0 },
  revisionCount: { type: Number, default: 0 },
  sessionsCount: { type: Number, default: 0 },
  xpEarned: { type: Number, default: 0 }
}, { timestamps: true });

dailyActivitySchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('DailyActivity', dailyActivitySchema);
