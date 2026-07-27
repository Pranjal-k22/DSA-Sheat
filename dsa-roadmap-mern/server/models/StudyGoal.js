const mongoose = require('mongoose');

const studyGoalSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true, index: true },
  dailyProblemsGoal: { type: Number, default: 3 },
  weeklyProblemsGoal: { type: Number, default: 15 },
  dailyMinutesGoal: { type: Number, default: 60 },
  weeklyMinutesGoal: { type: Number, default: 300 }
}, { timestamps: true });

module.exports = mongoose.model('StudyGoal', studyGoalSchema);
