const mongoose = require('mongoose');

const roomMessageSchema = new mongoose.Schema({
  roomId: { type: String, required: true, index: true },
  senderId: { type: String, required: true },
  senderName: { type: String, required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now, index: true }
}, { timestamps: true });

roomMessageSchema.index({ roomId: 1, timestamp: 1 });

module.exports = mongoose.model('RoomMessage', roomMessageSchema);
