const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ['REVISION', 'STREAK', 'STUDY_GOAL', 'AI_STUDY_PLAN', 'INTERVIEW_SCHEDULE', 'CUSTOM'],
      default: 'CUSTOM'
    },
    title: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    scheduledFor: {
      type: Date,
      required: true,
      index: true
    },
    status: {
      type: String,
      enum: ['PENDING', 'SENT', 'CANCELLED'],
      default: 'PENDING',
      index: true
    },
    payload: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Reminder', reminderSchema);
