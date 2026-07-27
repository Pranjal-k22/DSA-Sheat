const mongoose = require('mongoose');

const chatMessageSchema = new mongoose.Schema({
  role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
}, { _id: false });

const aiChatSessionSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  problemSlug: { type: String, index: true },
  topic: { type: String, default: 'General DSA Guidance' },
  messages: [chatMessageSchema]
}, { timestamps: true });

aiChatSessionSchema.index({ userId: 1, problemSlug: 1 });

module.exports = mongoose.model('AIChatSession', aiChatSessionSchema);
