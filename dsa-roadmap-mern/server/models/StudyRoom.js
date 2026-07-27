const mongoose = require('mongoose');

const roomMemberSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  username: { type: String, required: true },
  role: { type: String, enum: ['Host', 'Co-host', 'Participant', 'Observer'], default: 'Participant' },
  joinedAt: { type: Date, default: Date.now }
}, { _id: false });

const studyRoomSchema = new mongoose.Schema({
  roomId: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, trim: true },
  hostId: { type: String, required: true, index: true },
  targetCompany: { type: String, default: 'General Prep' },
  problemSlug: { type: String, default: 'two-sum' },
  members: [roomMemberSchema],
  sharedTimerSeconds: { type: Number, default: 0 },
  isTimerRunning: { type: Boolean, default: false },
  activeWhiteboardData: { type: String, default: '' }, // JSON stringified vector draw paths
  collaborativeNotes: { type: String, default: '' },
  isPrivate: { type: Boolean, default: false },
  passcode: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('StudyRoom', studyRoomSchema);
