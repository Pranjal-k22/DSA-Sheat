const mongoose = require('mongoose');

const favoriteSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Problem', required: true, index: true },
  problemSlug: { type: String, required: true, index: true }
}, { timestamps: true });

favoriteSchema.index({ userId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model('Favorite', favoriteSchema);
