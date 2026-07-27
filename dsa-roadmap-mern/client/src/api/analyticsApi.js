import { apiFetch } from './axiosClient';

export const analyticsApi = {
  async getDashboard() {
    const res = await apiFetch('/api/v1/analytics/dashboard');
    return await res.json();
  },

  async getRecommendations() {
    const res = await apiFetch('/api/v1/analytics/recommendations');
    return await res.json();
  },

  async updateGoals(goalsData) {
    const res = await apiFetch('/api/v1/analytics/goals', {
      method: 'POST',
      body: JSON.stringify(goalsData)
    });
    return await res.json();
  }
};
