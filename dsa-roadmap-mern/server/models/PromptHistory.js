const mongoose = require('mongoose');

const promptHistorySchema = new mongoose.Schema(
  {
    templateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'PromptTemplate',
      required: true,
      index: true
    },
    key: {
      type: String,
      required: true
    },
    version: {
      type: Number,
      required: true
    },
    systemPrompt: {
      type: String,
      required: true
    },
    userPromptTemplate: {
      type: String,
      default: ''
    },
    editedBy: {
      type: String,
      default: 'admin'
    },
    changeReason: {
      type: String,
      default: 'Manual update via Admin CMS'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('PromptHistory', promptHistorySchema);
