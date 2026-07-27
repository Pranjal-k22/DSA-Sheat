const mongoose = require('mongoose');

const siteSettingSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    },
    group: {
      type: String,
      default: 'general',
      enum: ['general', 'ai', 'notifications', 'auth', 'security']
    },
    description: {
      type: String,
      default: ''
    },
    isPublic: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('SiteSetting', siteSettingSchema);
