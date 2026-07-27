const mongoose = require('mongoose');

const userStatisticsSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true, index: true },
  totalSolved: { type: Number, default: 0 },
  totalAttempted: { type: Number, default: 0 },
  totalMastered: { type: Number, default: 0 },
  totalRevised: { type: Number, default: 0 },
  totalTimeSpent: { type: Number, default: 0 }, // Seconds
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  lastActiveDate: { type: String }, // YYYY-MM-DD format
  totalXP: { type: Number, default: 0, index: true },
  level: { type: Number, default: 1 },
  rankTitle: { type: String, default: 'Beginner' }
}, { timestamps: true });

module.exports = mongoose.model('UserStatistics', userStatisticsSchema);
