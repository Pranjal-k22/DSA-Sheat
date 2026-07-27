const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  version: { type: String, default: '1.0.0' },
  icon: { type: String, default: '⚡' },
  color: { type: String, default: '#6366f1' },
  visibility: { type: String, enum: ['public', 'private', 'unlisted'], default: 'public', index: true },
  estimatedHours: { type: Number, default: 120 },
  sections: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Section' }]
}, { timestamps: true });

module.exports = mongoose.model('Roadmap', roadmapSchema);
