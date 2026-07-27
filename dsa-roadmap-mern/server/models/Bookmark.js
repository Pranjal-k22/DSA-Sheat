const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true, index: true },
  problemSlug: { type: String, required: true, index: true }
}, { timestamps: true });

bookmarkSchema.index({ userId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model('Bookmark', bookmarkSchema);
