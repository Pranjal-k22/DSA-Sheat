const roomRepository = require('../repositories/RoomRepository');
const { ValidationError, NotFoundError, AuthenticationError } = require('../errors/AppError');
const crypto = require('crypto');

class RoomService {
  async getActiveRooms() {
    return await roomRepository.getActiveRooms();
  }

  async createRoom({ userId, username, name, targetCompany = 'Amazon OA Practice', problemSlug = 'two-sum', isPrivate = false, passcode = '' }) {
    if (!userId || !username || !name) {
      throw new ValidationError('User ID, username, and room name are required');
    }

    const roomId = 'room_' + crypto.randomBytes(4).toString('hex');
    const room = await roomRepository.createRoom({
      roomId,
      name,
      hostId: userId,
      targetCompany,
      problemSlug,
      members: [{ userId, username, role: 'Host', joinedAt: new Date() }],
      isPrivate,
      passcode
    });

    return { success: true, room };
  }

  async joinRoom({ userId, username, roomId, passcode = '' }) {
    if (!userId || !username || !roomId) {
      throw new ValidationError('User ID, username, and room ID are required');
    }

    const room = await roomRepository.getRoomById(roomId);
    if (!room) throw new NotFoundError(`Study Room '${roomId}' not found`);

    if (room.isPrivate && room.passcode && room.passcode !== passcode) {
      throw new AuthenticationError('Invalid room passcode');
    }

    const isHost = room.hostId === userId;
    const member = {
      userId,
      username,
      role: isHost ? 'Host' : 'Participant',
      joinedAt: new Date()
    };

    const updatedRoom = await roomRepository.addMember(roomId, member);
    const messages = await roomRepository.getRoomMessages(roomId);

    return { success: true, room: updatedRoom, messages };
  }

  async getRoomDetails(roomId) {
    if (!roomId) throw new ValidationError('Room ID is required');
    const room = await roomRepository.getRoomById(roomId);
    if (!room) throw new NotFoundError('Study Room not found');
    const messages = await roomRepository.getRoomMessages(roomId);
    return { room, messages };
  }

  async postMessage({ roomId, senderId, senderName, content }) {
    if (!roomId || !senderId || !content) {
      throw new ValidationError('Room ID, sender ID, and content required');
    }
    const message = await roomRepository.saveMessage({ roomId, senderId, senderName, content });
    return { success: true, message };
  }
}

module.exports = new RoomService();
