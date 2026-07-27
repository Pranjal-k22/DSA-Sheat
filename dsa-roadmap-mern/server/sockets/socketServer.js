const { Server } = require('socket.io');
const socketAuth = require('./socketAuth');
const RoomRepository = require('../repositories/RoomRepository');

// In-memory active room presence state map: roomId -> Map(socketId -> userInfo)
const roomPresence = new Map();
// In-memory whiteboard strokes map: roomId -> Array of stroke objects
const roomWhiteboards = new Map();

function initSocketServer(httpServer) {
  const io = new Server(httpServer, {
    cors: {
      origin: true,
      credentials: true
    }
  });

  io.use(socketAuth);

  io.on('connection', (socket) => {
    const user = socket.user;
    const userChannel = `user_${user.id || user.username}`;
    socket.join(userChannel);
    console.log(`⚡ Realtime Socket Connected: ${user.username} (${socket.id}) [Room: ${userChannel}]`);

    // 1. JOIN ROOM
    socket.on('join_room', async ({ roomId, username }) => {
      socket.join(roomId);
      socket.currentRoom = roomId;
      socket.username = username || user.username;

      if (!roomPresence.has(roomId)) {
        roomPresence.set(roomId, new Map());
      }
      const membersMap = roomPresence.get(roomId);
      membersMap.set(socket.id, {
        userId: user.id || user.username,
        username: socket.username,
        socketId: socket.id,
        status: 'Online',
        joinedAt: new Date()
      });

      // Broadcast member roster update to all room members
      const activeMembers = Array.from(membersMap.values());
      io.to(roomId).emit('room_roster_update', { members: activeMembers, count: activeMembers.length });

      // Send existing whiteboard state to joining user
      if (roomWhiteboards.has(roomId)) {
        socket.emit('whiteboard_sync', { strokes: roomWhiteboards.get(roomId) });
      }

      // Notify room about member arrival
      socket.to(roomId).emit('room_notification', {
        type: 'MEMBER_JOINED',
        message: `${socket.username} joined the study room 👋`,
        timestamp: new Date()
      });
    });

    // 2. LIVE CHAT MESSAGE
    socket.on('chat_message', async ({ roomId, content }) => {
      if (!roomId || !content) return;
      const messageData = {
        roomId,
        senderId: user.id || user.username,
        senderName: socket.username || user.username,
        content,
        timestamp: new Date()
      };

      // Persist to database via repository
      await RoomRepository.saveMessage(messageData).catch(() => {});

      // Broadcast instantly to all clients in room
      io.to(roomId).emit('chat_message_received', messageData);
    });

    // 3. TYPING INDICATORS (Discord-Style)
    socket.on('typing_start', ({ roomId }) => {
      socket.to(roomId).emit('user_typing_update', {
        username: socket.username || user.username,
        isTyping: true
      });
    });

    socket.on('typing_stop', ({ roomId }) => {
      socket.to(roomId).emit('user_typing_update', {
        username: socket.username || user.username,
        isTyping: false
      });
    });

    // 4. SHARED TIMER CONTROLS (Host Wins Conflict Resolution)
    socket.on('timer_action', ({ roomId, action, seconds }) => {
      io.to(roomId).emit('shared_timer_update', {
        action,
        seconds,
        triggeredBy: socket.username || user.username,
        timestamp: Date.now()
      });
    });

    // 5. SHARED PROBLEM SELECTION
    socket.on('change_problem', ({ roomId, problemSlug, problemTitle }) => {
      io.to(roomId).emit('problem_changed', {
        problemSlug,
        problemTitle,
        changedBy: socket.username || user.username
      });
    });

    // 6. SHARED WHITEBOARD SYNCHRONIZATION
    socket.on('whiteboard_draw', ({ roomId, stroke }) => {
      if (!roomWhiteboards.has(roomId)) {
        roomWhiteboards.set(roomId, []);
      }
      roomWhiteboards.get(roomId).push(stroke);
      socket.to(roomId).emit('whiteboard_stroke_received', stroke);
    });

    socket.on('whiteboard_clear', ({ roomId }) => {
      roomWhiteboards.set(roomId, []);
      io.to(roomId).emit('whiteboard_cleared');
    });

    // 7. LEAVE / DISCONNECT
    socket.on('disconnect', () => {
      const roomId = socket.currentRoom;
      if (roomId && roomPresence.has(roomId)) {
        const membersMap = roomPresence.get(roomId);
        membersMap.delete(socket.id);
        const activeMembers = Array.from(membersMap.values());
        io.to(roomId).emit('room_roster_update', { members: activeMembers, count: activeMembers.length });

        socket.to(roomId).emit('room_notification', {
          type: 'MEMBER_LEFT',
          message: `${socket.username || 'A member'} left the room`,
          timestamp: new Date()
        });
      }
      console.log(`🔌 Socket Disconnected: ${socket.id}`);
    });
  });

  return io;
}

module.exports = initSocketServer;
