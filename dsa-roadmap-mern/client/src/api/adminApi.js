import { apiFetch } from './axiosClient';

export const adminApi = {
  // Metrics & Dashboard Overview
  async getDashboardOverview() {
    const res = await apiFetch('/api/v1/admin/dashboard');
    return res.json();
  },

  // Users Management
  async getUsers(page = 1, limit = 20, search = '') {
    const res = await apiFetch(`/api/v1/admin/users?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`);
    return res.json();
  },

  async updateUserRole(id, role) {
    const res = await apiFetch(`/api/v1/admin/users/${id}/role`, {
      method: 'PUT',
      body: JSON.stringify({ role })
    });
    return res.json();
  },

  async updateUserStatus(id, status) {
    const res = await apiFetch(`/api/v1/admin/users/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  async deleteUser(id) {
    const res = await apiFetch(`/api/v1/admin/users/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  // Problems & Roadmaps
  async getProblems(page = 1, limit = 20, search = '', difficulty = '') {
    const res = await apiFetch(`/api/v1/admin/problems?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&difficulty=${difficulty}`);
    return res.json();
  },

  async createProblem(problemData) {
    const res = await apiFetch('/api/v1/admin/problems', {
      method: 'POST',
      body: JSON.stringify(problemData)
    });
    return res.json();
  },

  async updateProblem(id, problemData) {
    const res = await apiFetch(`/api/v1/admin/problems/${id}`, {
      method: 'PUT',
      body: JSON.stringify(problemData)
    });
    return res.json();
  },

  async deleteProblem(id) {
    const res = await apiFetch(`/api/v1/admin/problems/${id}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  // Editorial CMS
  async getEditorials(page = 1, limit = 20, search = '') {
    const res = await apiFetch(`/api/v1/admin/editorials?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}`);
    return res.json();
  },

  async upsertEditorial(editorialData) {
    const res = await apiFetch('/api/v1/admin/editorials', {
      method: 'POST',
      body: JSON.stringify(editorialData)
    });
    return res.json();
  },

  // Company CMS
  async getCompanies() {
    const res = await apiFetch('/api/v1/admin/companies');
    return res.json();
  },

  async upsertCompany(companyData) {
    const res = await apiFetch('/api/v1/admin/companies', {
      method: 'POST',
      body: JSON.stringify(companyData)
    });
    return res.json();
  },

  // AI Prompt Templates
  async getPrompts() {
    const res = await apiFetch('/api/v1/admin/prompts');
    return res.json();
  },

  async updatePrompt(id, promptData) {
    const res = await apiFetch(`/api/v1/admin/prompts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(promptData)
    });
    return res.json();
  },

  async getPromptHistory(id) {
    const res = await apiFetch(`/api/v1/admin/prompts/${id}/history`);
    return res.json();
  },

  // Feature Flags & Settings
  async getFeatureFlags() {
    const res = await apiFetch('/api/v1/admin/feature-flags');
    return res.json();
  },

  async toggleFeatureFlag(key, enabled) {
    const res = await apiFetch(`/api/v1/admin/feature-flags/${key}`, {
      method: 'PUT',
      body: JSON.stringify({ enabled })
    });
    return res.json();
  },

  async getSiteSettings() {
    const res = await apiFetch('/api/v1/admin/settings');
    return res.json();
  },

  async updateSiteSetting(key, value) {
    const res = await apiFetch(`/api/v1/admin/settings/${key}`, {
      method: 'PUT',
      body: JSON.stringify({ value })
    });
    return res.json();
  },

  // Audit Logs & Media
  async getAuditLogs(page = 1, limit = 50) {
    const res = await apiFetch(`/api/v1/admin/audit-logs?page=${page}&limit=${limit}`);
    return res.json();
  },

  async getMediaAssets() {
    const res = await apiFetch('/api/v1/admin/media');
    return res.json();
  },

  async uploadMedia(mediaData) {
    const res = await apiFetch('/api/v1/admin/media', {
      method: 'POST',
      body: JSON.stringify(mediaData)
    });
    return res.json();
  }
};
