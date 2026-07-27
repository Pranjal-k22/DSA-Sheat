const mongoose = require('mongoose');

const mediaAssetSchema = new mongoose.Schema(
  {
    filename: {
      type: String,
      required: true
    },
    originalName: {
      type: String,
      required: true
    },
    mimeType: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: 'editorials',
      enum: ['editorials', 'thumbnails', 'pdfs', 'avatars', 'general']
    },
    uploadedBy: {
      type: String,
      default: 'admin'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('MediaAsset', mediaAssetSchema);
