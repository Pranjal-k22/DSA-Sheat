const mongoose = require('mongoose');

const companySheetSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  logo: { type: String, default: '' },
  description: { type: String, default: '' },
  tier: { type: String, enum: ['FAANG', 'MAANG', 'Unicorn', 'Tier1', 'General'], default: 'Tier1' },
  problemCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('CompanySheet', companySheetSchema);
