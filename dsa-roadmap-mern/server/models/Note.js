const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  content: { type: String, default: '' },
  timeComp: { type: String, default: 'O(N)' },
  spaceComp: { type: String, default: 'O(1)' }
}, { timestamps: true });

noteSchema.index({ userId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model('Note', noteSchema);
