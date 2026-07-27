import { apiFetch } from './axiosClient';

export const timerApi = {
  async getTimers() {
    const res = await apiFetch('/api/v1/timer');
    return await res.json();
  },

  async startTimer(problemSlug) {
    const res = await apiFetch('/api/v1/timer/start', {
      method: 'POST',
      body: JSON.stringify({ problemId: problemSlug, problemSlug })
    });
    return await res.json();
  },

  async pauseTimer(problemSlug, seconds) {
    const res = await apiFetch('/api/v1/timer/pause', {
      method: 'POST',
      body: JSON.stringify({ problemId: problemSlug, problemSlug, seconds })
    });
    return await res.json();
  },

  async stopTimer(problemSlug, seconds) {
    const res = await apiFetch('/api/v1/timer/stop', {
      method: 'POST',
      body: JSON.stringify({ problemId: problemSlug, problemSlug, seconds })
    });
    return await res.json();
  },

  async resetTimer(problemSlug) {
    const res = await apiFetch('/api/v1/timer/reset', {
      method: 'POST',
      body: JSON.stringify({ problemId: problemSlug, problemSlug })
    });
    return await res.json();
  },

  async syncTimer(problemSlug, seconds) {
    const res = await apiFetch('/api/v1/timer/sync', {
      method: 'POST',
      body: JSON.stringify({ problemId: problemSlug, problemSlug, seconds })
    });
    return await res.json();
  },

  async getHistory() {
    const res = await apiFetch('/api/v1/timer/history');
    return await res.json();
  }
};
