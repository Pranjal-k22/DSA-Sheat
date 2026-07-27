import { apiFetch } from './axiosClient';

export const notificationApi = {
  async getNotifications(page = 1, limit = 20, filter = 'ALL') {
    const res = await apiFetch(`/api/v1/notifications?page=${page}&limit=${limit}&filter=${filter}`);
    return res.json();
  },

  async markAsRead(ids = []) {
    const res = await apiFetch('/api/v1/notifications/read', {
      method: 'POST',
      body: JSON.stringify({ ids })
    });
    return res.json();
  },

  async markAllAsRead() {
    const res = await apiFetch('/api/v1/notifications/read-all', {
      method: 'POST'
    });
    return res.json();
  },

  async deleteNotification(id) {
    const res = await apiFetch(`/api/v1/notifications/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  async getReminders() {
    const res = await apiFetch('/api/v1/reminders');
    return res.json();
  },

  async createReminder(reminderData) {
    const res = await apiFetch('/api/v1/reminders', {
      method: 'POST',
      body: JSON.stringify(reminderData)
    });
    return res.json();
  },

  async getPreferences() {
    const res = await apiFetch('/api/v1/notifications/preferences');
    return res.json();
  },

  async updatePreferences(preferences) {
    const res = await apiFetch('/api/v1/notifications/preferences', {
      method: 'PUT',
      body: JSON.stringify(preferences)
    });
    return res.json();
  },

  async registerPushToken(subscription) {
    const res = await apiFetch('/api/v1/notifications/push-subscription', {
      method: 'POST',
      body: JSON.stringify(subscription)
    });
    return res.json();
  },

  async triggerDemoNotification(payload = {}) {
    const res = await apiFetch('/api/v1/notifications/demo', {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    return res.json();
  }
};
