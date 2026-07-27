const StudyRoom = require('../models/StudyRoom');
const RoomMessage = require('../models/RoomMessage');

class RoomRepository {
  async getActiveRooms() {
    return await StudyRoom.find({ isPrivate: false })
      .select('roomId name hostId targetCompany problemSlug members sharedTimerSeconds isTimerRunning createdAt')
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();
  }

  async getRoomById(roomId) {
    return await StudyRoom.findOne({ roomId });
  }

  async createRoom(roomData) {
    const room = new StudyRoom(roomData);
    return await room.save();
  }

  async addMember(roomId, member) {
    return await StudyRoom.findOneAndUpdate(
      { roomId },
      { $addToSet: { members: member } },
      { new: true }
    );
  }

  async removeMember(roomId, userId) {
    return await StudyRoom.findOneAndUpdate(
      { roomId },
      { $pull: { members: { userId } } },
      { new: true }
    );
  }

  async saveMessage(msgData) {
    const msg = new RoomMessage(msgData);
    return await msg.save();
  }

  async getRoomMessages(roomId, limit = 50) {
    return await RoomMessage.find({ roomId })
      .sort({ timestamp: 1 })
      .limit(limit)
      .lean();
  }
}

module.exports = new RoomRepository();
