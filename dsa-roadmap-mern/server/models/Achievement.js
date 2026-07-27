const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, default: '🏆' },
  xpReward: { type: Number, default: 50 },
  category: { type: String, default: 'Milestones' }
}, { timestamps: true });

module.exports = mongoose.model('Achievement', achievementSchema);
