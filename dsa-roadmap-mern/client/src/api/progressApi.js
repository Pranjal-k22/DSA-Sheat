import { apiFetch } from './axiosClient';

export const progressApi = {
  async getProgress() {
    const res = await apiFetch('/api/v1/progress');
    return await res.json();
  },

  async updateProgress(problemSlug, status) {
    const res = await apiFetch('/api/v1/progress/update', {
      method: 'POST',
      body: JSON.stringify({ problemId: problemSlug, problemSlug, status })
    });
    return await res.json();
  },

  async recordEvent(problemSlug, action, metadata = {}) {
    const res = await apiFetch(`/api/v1/progress/${problemSlug}/event`, {
      method: 'POST',
      body: JSON.stringify({ action, metadata })
    });
    return await res.json();
  },

  async getDueRevisions() {
    const res = await apiFetch('/api/v1/progress/revisions');
    return await res.json();
  }
};
