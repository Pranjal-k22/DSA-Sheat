const mongoose = require('mongoose');

const problemEditorialSchema = new mongoose.Schema({
  problemSlug: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true },
  explanation: { type: String, default: '' },
  algorithm: { type: String, default: '' },
  timeComplexity: { type: String, default: 'O(N)' },
  spaceComplexity: { type: String, default: 'O(1)' },
  commonMistakes: [{ type: String }],
  dryRun: { type: String, default: '' },
  edgeCases: [{ type: String }],
  youtubeEmbedId: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('ProblemEditorial', problemEditorialSchema);
