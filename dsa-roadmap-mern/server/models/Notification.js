const mongoose = require('mongoose');

const NOTIFICATION_TYPES = [
  'ACHIEVEMENT',
  'REVISION_DUE',
  'STUDY_GOAL_COMPLETE',
  'FRIEND_JOINED_ROOM',
  'ROOM_INVITATION',
  'AI_MENTOR_GENERATED_PLAN',
  'FLASHCARD_READY',
  'DAILY_STREAK',
  'COMPANY_READINESS',
  'INTERVIEW_EXPERIENCE_ADDED',
  'NEW_EDITORIAL',
  'ADMIN_ANNOUNCEMENT',
  'STREAK_WARNING',
  'GOAL_COMPLETED'
];

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: NOTIFICATION_TYPES,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    message: {
      type: String,
      required: true
    },
    link: {
      type: String,
      default: ''
    },
    read: {
      type: Boolean,
      default: false,
      index: true
    },
    category: {
      type: String,
      default: 'general'
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    expiresAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

// Auto-expire documents if expiresAt is set
notificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

module.exports = mongoose.model('Notification', notificationSchema);
