const mongoose = require('mongoose');

const problemSolutionSchema = new mongoose.Schema({
  problemSlug: { type: String, required: true, index: true },
  language: {
    type: String,
    required: true,
    enum: ['cpp', 'java', 'python', 'javascript', 'go', 'rust', 'typescript', 'csharp'],
    index: true
  },
  code: { type: String, required: true },
  explanation: { type: String, default: '' }
}, { timestamps: true });

problemSolutionSchema.index({ problemSlug: 1, language: 1 }, { unique: true });

module.exports = mongoose.model('ProblemSolution', problemSolutionSchema);
