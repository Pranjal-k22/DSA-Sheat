const roomService = require('../services/RoomService');
const { sendSuccess } = require('../utils/response');

class RoomController {
  async getActiveRooms(req, res, next) {
    try {
      const rooms = await roomService.getActiveRooms();
      sendSuccess(res, 200, 'Active study rooms retrieved', { rooms });
    } catch (err) {
      next(err);
    }
  }

  async createRoom(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const username = req.user ? (req.user.name || req.user.username) : 'Guest User';
      const { name, targetCompany, problemSlug, isPrivate, passcode } = req.body;

      const result = await roomService.createRoom({
        userId,
        username,
        name,
        targetCompany,
        problemSlug,
        isPrivate,
        passcode
      });

      sendSuccess(res, 201, 'Study room created successfully', result);
    } catch (err) {
      next(err);
    }
  }

  async joinRoom(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const username = req.user ? (req.user.name || req.user.username) : 'Guest User';
      const { roomId } = req.params;
      const { passcode } = req.body;

      const result = await roomService.joinRoom({ userId, username, roomId, passcode });
      sendSuccess(res, 200, 'Joined study room successfully', result);
    } catch (err) {
      next(err);
    }
  }

  async getRoomDetails(req, res, next) {
    try {
      const { roomId } = req.params;
      const result = await roomService.getRoomDetails(roomId);
      sendSuccess(res, 200, 'Room details retrieved', result);
    } catch (err) {
      next(err);
    }
  }

  async postMessage(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const username = req.user ? (req.user.name || req.user.username) : 'Guest User';
      const { roomId } = req.params;
      const { content } = req.body;

      const result = await roomService.postMessage({ roomId, senderId: userId, senderName: username, content });
      sendSuccess(res, 201, 'Message posted', result);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new RoomController();
