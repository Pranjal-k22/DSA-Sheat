const mongoose = require('mongoose');

const revisionQueueSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  problemSlug: { type: String, index: true },
  revisionLevel: { type: Number, default: 1 }, // Level 1 (1 day), 2 (3 days), 3 (7 days), 4 (14 days), 5 (30 days)
  nextRevisionDate: { type: Date, required: true, index: true },
  priorityScore: { type: Number, default: 1.0 },
  lastRevisedAt: { type: Date, default: Date.now }
}, { timestamps: true });

revisionQueueSchema.index({ userId: 1, nextRevisionDate: 1 });
revisionQueueSchema.index({ userId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model('RevisionQueue', revisionQueueSchema);
