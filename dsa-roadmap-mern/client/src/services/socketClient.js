import { io } from 'socket.io-client';

class SocketClient {
  constructor() {
    this.socket = null;
  }

  connect(token = null) {
    if (this.socket && this.socket.connected) return this.socket;

    this.socket = io('http://localhost:5000', {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 10,
      reconnectionDelay: 1000
    });

    this.socket.on('connect', () => {
      console.log('⚡ Connected to Real-time Socket.IO Server');
    });

    this.socket.on('connect_error', (err) => {
      console.warn('Socket Connection Warning:', err.message);
    });

    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  getSocket() {
    if (!this.socket) return this.connect();
    return this.socket;
  }
}

export const socketClient = new SocketClient();
