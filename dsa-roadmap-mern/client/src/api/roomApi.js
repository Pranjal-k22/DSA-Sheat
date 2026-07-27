import { apiFetch } from './axiosClient';

export const roomApi = {
  async getActiveRooms() {
    const res = await apiFetch('/api/v1/rooms');
    return await res.json();
  },

  async createRoom(roomData) {
    const res = await apiFetch('/api/v1/rooms/create', {
      method: 'POST',
      body: JSON.stringify(roomData)
    });
    return await res.json();
  },

  async joinRoom(roomId, passcode = '') {
    const res = await apiFetch(`/api/v1/rooms/${roomId}/join`, {
      method: 'POST',
      body: JSON.stringify({ passcode })
    });
    return await res.json();
  },

  async getRoomDetails(roomId) {
    const res = await apiFetch(`/api/v1/rooms/${roomId}`);
    return await res.json();
  },

  async postMessage(roomId, content) {
    const res = await apiFetch(`/api/v1/rooms/${roomId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ content })
    });
    return await res.json();
  }
};
