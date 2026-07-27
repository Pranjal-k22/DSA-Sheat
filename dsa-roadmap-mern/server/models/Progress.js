const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  status: { 
    type: String, 
    enum: ['todo', 'completed', 'revision', 'starred'],
    default: 'todo'
  }
}, { timestamps: true });

progressSchema.index({ userId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
