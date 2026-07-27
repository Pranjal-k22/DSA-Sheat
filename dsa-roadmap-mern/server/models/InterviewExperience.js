const mongoose = require('mongoose');

const interviewExperienceSchema = new mongoose.Schema({
  companySlug: { type: String, required: true, index: true },
  userId: { type: String, default: 'anonymous' },
  role: { type: String, default: 'Software Engineer' },
  location: { type: String, default: 'Global / Remote' },
  year: { type: Number, default: 2026 },
  rounds: { type: Number, default: 4 },
  questions: [{ type: String }],
  outcome: { type: String, enum: ['Offer', 'Rejected', 'Pending', 'Withdrawn'], default: 'Offer' },
  tips: { type: String, default: '' },
  isAnonymous: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('InterviewExperience', interviewExperienceSchema);
