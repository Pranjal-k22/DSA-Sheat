const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema({
  slug: { type: String, required: true, index: true },
  step: { type: String, default: 'Step 1' },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  order: { type: Number, default: 0, index: true },
  roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'Roadmap', index: true },
  topics: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Topic' }]
}, { timestamps: true });

sectionSchema.index({ roadmapId: 1, order: 1 });

module.exports = mongoose.model('Section', sectionSchema);
