const mongoose = require('mongoose');

const notificationPreferenceSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    emailNotifications: {
      type: Boolean,
      default: true
    },
    browserPushNotifications: {
      type: Boolean,
      default: true
    },
    categories: {
      revisionReminders: { type: Boolean, default: true },
      streakReminders: { type: Boolean, default: true },
      goalReminders: { type: Boolean, default: true },
      roomInvitations: { type: Boolean, default: true },
      achievements: { type: Boolean, default: true },
      aiPlanAlerts: { type: Boolean, default: true },
      announcements: { type: Boolean, default: true }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('NotificationPreference', notificationPreferenceSchema);
