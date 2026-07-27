const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, index: true },
  legacyId: { type: String, index: true }, // Mapped from prob_sX_tY_pZ for 100% backward compatibility
  title: { type: String, required: true, trim: true, index: true },
  difficulty: { type: String, required: true, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy', index: true },
  url: { type: String, trim: true },
  link1: { type: String },
  link2: { type: String },
  link3: { type: String },
  companies: [{ type: String, index: true }],
  tags: [{ type: String, index: true }],
  pattern: { type: String, index: true },
  estimatedTime: { type: Number, default: 30 }, // Minutes
  acceptanceRate: { type: Number, default: 50.0 },
  frequency: { type: Number, default: 1 },
  premium: { type: Boolean, default: false },
  editorial: { type: String, default: '' },
  youtube: { type: String, default: '' },
  languages: [{ type: String, default: ['cpp', 'java', 'python', 'javascript'] }]
}, { timestamps: true });

// Text index for instant fuzzy keyword search across title, tags, pattern
problemSchema.index({ title: 'text', tags: 'text', pattern: 'text' });

module.exports = mongoose.model('Problem', problemSchema);
