import { apiFetch } from './axiosClient';

export const authApi = {
  async register({ name, username, email, password }) {
    const res = await apiFetch('/api/v1/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, username, email, password })
    });
    return await res.json();
  },

  async login({ username, password }) {
    const res = await apiFetch('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    return await res.json();
  },

  async googleAuth({ credential, googleUser }) {
    const res = await apiFetch('/api/v1/auth/google', {
      method: 'POST',
      body: JSON.stringify({ credential, googleUser })
    });
    return await res.json();
  },

  async guestLogin() {
    const res = await apiFetch('/api/v1/auth/guest', {
      method: 'POST'
    });
    return await res.json();
  },

  async refresh() {
    const res = await apiFetch('/api/v1/auth/refresh', {
      method: 'POST'
    });
    return await res.json();
  },

  async logout() {
    const res = await apiFetch('/api/v1/auth/logout', {
      method: 'POST'
    });
    return await res.json();
  },

  async logoutAll() {
    const res = await apiFetch('/api/v1/auth/logout-all', {
      method: 'POST'
    });
    return await res.json();
  },

  async getCurrentUser() {
    const res = await apiFetch('/api/v1/auth/me');
    return await res.json();
  },

  async updateProfile({ name, avatar }) {
    const res = await apiFetch('/api/v1/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({ name, avatar })
    });
    return await res.json();
  },

  async upgradeGuest({ name, username, email, password }) {
    const res = await apiFetch('/api/v1/auth/upgrade-guest', {
      method: 'POST',
      body: JSON.stringify({ name, username, email, password })
    });
    return await res.json();
  },

  async getSessions() {
    const res = await apiFetch('/api/v1/auth/sessions');
    return await res.json();
  },

  async revokeSession(sessionId) {
    const res = await apiFetch(`/api/v1/auth/sessions/${sessionId}`, {
      method: 'DELETE'
    });
    return await res.json();
  }
};
