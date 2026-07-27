const mongoose = require('mongoose');

const companyProblemSchema = new mongoose.Schema({
  companySlug: { type: String, required: true, index: true },
  problemSlug: { type: String, required: true, index: true },
  frequency: { type: Number, default: 3 }, // 1 (rare) to 5 (extremely frequent)
  importance: { type: String, enum: ['Must Do', 'Frequent', 'Optional'], default: 'Frequent' },
  askedYears: [{ type: Number }], // e.g. [2024, 2025, 2026]
  roundType: { type: String, enum: ['OA', 'Phone Screen', 'Technical', 'Managerial'], default: 'Technical' }
}, { timestamps: true });

companyProblemSchema.index({ companySlug: 1, problemSlug: 1 }, { unique: true });

module.exports = mongoose.model('CompanyProblem', companyProblemSchema);
