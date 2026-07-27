const mongoose = require('mongoose');

const adminAuditSchema = new mongoose.Schema(
  {
    adminId: {
      type: String,
      required: true,
      index: true
    },
    adminUsername: {
      type: String,
      required: true
    },
    action: {
      type: String,
      required: true,
      index: true
    },
    targetModel: {
      type: String,
      required: true,
      index: true
    },
    targetId: {
      type: String,
      default: ''
    },
    oldValue: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    },
    newValue: {
      type: mongoose.Schema.Types.Mixed,
      default: null
    },
    ipAddress: {
      type: String,
      default: '127.0.0.1'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('AdminAudit', adminAuditSchema);
