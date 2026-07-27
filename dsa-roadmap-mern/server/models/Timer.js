const mongoose = require('mongoose');

const timerSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  seconds: { type: Number, default: 0 }
}, { timestamps: true });

timerSchema.index({ userId: 1, problemId: 1 }, { unique: true });

module.exports = mongoose.model('Timer', timerSchema);
