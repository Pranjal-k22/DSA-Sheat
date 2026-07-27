const mongoose = require('mongoose');

const versionSchema = new mongoose.Schema({
  content: { type: String, default: '' },
  markdown: { type: String, default: '' },
  timeComp: { type: String, default: 'O(N)' },
  spaceComp: { type: String, default: 'O(1)' },
  savedAt: { type: Date, default: Date.now }
}, { _id: false });

const noteSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  problemSlug: { type: String, index: true },
  title: { type: String, default: '' },
  content: { type: String, default: '' },
  markdown: { type: String, default: '' },
  plainText: { type: String, default: '' },
  timeComp: { type: String, default: 'O(N)' },
  spaceComp: { type: String, default: 'O(1)' },
  codeSnippet: { type: String, default: '' },
  codeLanguage: { type: String, default: 'cpp' },
  tags: [{ type: String }],
  version: { type: Number, default: 1 },
  versionHistory: [versionSchema]
}, { timestamps: true });

noteSchema.index({ userId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model('Note', noteSchema);
