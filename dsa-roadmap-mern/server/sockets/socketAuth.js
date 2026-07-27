const { verifyAccessToken } = require('../utils/jwt');

function socketAuth(socket, next) {
  try {
    const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.replace('Bearer ', '');

    if (token) {
      const decoded = verifyAccessToken(token);
      if (decoded) {
        socket.user = decoded;
        return next();
      }
    }

    // Allow guest connection with guest identifier if unauthenticated
    const guestId = socket.handshake.auth?.guestId || 'guest_' + Math.random().toString(36).substring(2, 9);
    socket.user = { id: guestId, username: guestId, isGuest: true };
    return next();
  } catch (err) {
    return next(new Error('Authentication failed'));
  }
}

module.exports = socketAuth;
