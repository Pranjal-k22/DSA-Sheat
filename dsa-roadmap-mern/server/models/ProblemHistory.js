const mongoose = require('mongoose');

const ACTIONS_ENUM = [
  'OPENED', 'TIMER_STARTED', 'TIMER_STOPPED', 'ATTEMPT',
  'SOLUTION_VIEWED', 'VIDEO_VIEWED', 'NOTES_ADDED',
  'BOOKMARKED', 'FAVORITED', 'SOLVED', 'OPTIMIZED', 'REVISED', 'REOPENED'
];

const problemHistorySchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  problemSlug: { type: String, index: true },
  action: { type: String, required: true, enum: ACTIONS_ENUM, index: true },
  metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  timestamp: { type: Date, default: Date.now, index: true }
}, { timestamps: true });

problemHistorySchema.index({ userId: 1, timestamp: -1 });

module.exports = mongoose.model('ProblemHistory', problemHistorySchema);
