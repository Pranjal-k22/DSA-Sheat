const mongoose = require('mongoose');

const promptTemplateSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    name: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: 'ai_mentor',
      enum: ['ai_mentor', 'code_review', 'flashcards', 'hints', 'study_plan', 'chat'],
      index: true
    },
    systemPrompt: {
      type: String,
      required: true
    },
    userPromptTemplate: {
      type: String,
      default: '{{input}}'
    },
    temperature: {
      type: Number,
      default: 0.7
    },
    maxTokens: {
      type: Number,
      default: 1000
    },
    version: {
      type: Number,
      default: 1
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('PromptTemplate', promptTemplateSchema);
