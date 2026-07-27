const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
  slug: { type: String, required: true, index: true },
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  order: { type: Number, default: 0, index: true },
  sectionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Section', index: true },
  problems: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Problem' }]
}, { timestamps: true });

topicSchema.index({ sectionId: 1, order: 1 });

module.exports = mongoose.model('Topic', topicSchema);
