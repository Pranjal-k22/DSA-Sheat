const mongoose = require('mongoose');

const platformStatisticsSchema = new mongoose.Schema(
  {
    date: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    activeUsers: {
      type: Number,
      default: 0
    },
    dailyUsers: {
      type: Number,
      default: 0
    },
    totalSolves: {
      type: Number,
      default: 0
    },
    aiUsageCount: {
      type: Number,
      default: 0
    },
    companyReadinessViews: {
      type: Number,
      default: 0
    },
    notificationDeliveredCount: {
      type: Number,
      default: 0
    },
    activeSocketConnections: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('PlatformStatistics', platformStatisticsSchema);
