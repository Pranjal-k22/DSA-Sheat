const mongoose = require('mongoose');

const aiFlashcardSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemSlug: { type: String, index: true },
  front: { type: String, required: true },
  back: { type: String, required: true },
  category: { type: String, enum: ['Definitions', 'Patterns', 'Complexity', 'Pitfalls'], default: 'Patterns' },
  mastered: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('AIFlashcard', aiFlashcardSchema);
