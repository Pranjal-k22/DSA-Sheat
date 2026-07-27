const mongoose = require('mongoose');

const scheduleItemSchema = new mongoose.Schema({
  day: { type: Number, required: true },
  problemSlug: { type: String, required: true },
  title: { type: String, required: true },
  pattern: { type: String, default: '' },
  completed: { type: Boolean, default: false }
}, { _id: false });

const aiStudyPlanSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  targetCompany: { type: String, default: 'Google' },
  durationDays: { type: Number, default: 30 },
  dailySchedule: [scheduleItemSchema]
}, { timestamps: true });

module.exports = mongoose.model('AIStudyPlan', aiStudyPlanSchema);
