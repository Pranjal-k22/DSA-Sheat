const mongoose = require('mongoose');

const STATUS_ENUM = [
  'NOT_STARTED', 'READING', 'ATTEMPTED', 'PARTIALLY_SOLVED', 
  'SOLVED', 'OPTIMIZED', 'REVISED', 'MASTERED', 'SKIPPED',
  // Backward compatibility legacy status strings
  'todo', 'completed', 'revision', 'starred'
];

const progressSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  problemSlug: { type: String, index: true },
  roadmapId: { type: String, default: 'tuf-a2z-sheet' },
  sectionId: { type: String },
  topicId: { type: String },
  status: { 
    type: String, 
    enum: STATUS_ENUM,
    default: 'NOT_STARTED',
    index: true
  },
  attemptCount: { type: Number, default: 0 },
  solveCount: { type: Number, default: 0 },
  firstSolvedAt: { type: Date },
  lastSolvedAt: { type: Date },
  lastOpenedAt: { type: Date, default: Date.now },
  lastAttemptAt: { type: Date },
  totalTimeSpent: { type: Number, default: 0 }, // Total seconds
  bestSolveTime: { type: Number, default: 0 },  // Seconds
  notesCount: { type: Number, default: 0 },
  bookmark: { type: Boolean, default: false },
  favorite: { type: Boolean, default: false },
  revisionLevel: { type: Number, default: 0 }, // 0 to 5 (Spaced repetition)
  confidence: { type: Number, default: 3 },    // 1 to 5
  difficultyRating: { type: String, default: 'Medium' }
}, { timestamps: true });

progressSchema.index({ userId: 1, problemId: 1 }, { unique: true });
progressSchema.index({ userId: 1, status: 1 });

module.exports = mongoose.model('Progress', progressSchema);
