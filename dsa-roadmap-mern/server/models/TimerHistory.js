const mongoose = require('mongoose');

const timerHistorySchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemId: { type: String, required: true, index: true },
  problemSlug: { type: String, index: true },
  action: {
    type: String,
    required: true,
    enum: ['START', 'PAUSE', 'RESUME', 'STOP', 'RESET', 'AUTO_PAUSE', 'SYNC'],
    index: true
  },
  duration: { type: Number, default: 0 },
  timestamp: { type: Date, default: Date.now, index: true }
}, { timestamps: true });

timerHistorySchema.index({ userId: 1, timestamp: -1 });

module.exports = mongoose.model('TimerHistory', timerHistorySchema);
