import { apiFetch } from './axiosClient';

export const companyApi = {
  async getCompanies() {
    const res = await apiFetch('/api/v1/companies');
    return await res.json();
  },

  async getCompanyDashboard(companySlug) {
    const res = await apiFetch(`/api/v1/companies/${companySlug}/dashboard`);
    return await res.json();
  },

  async submitInterviewExperience(experienceData) {
    const res = await apiFetch('/api/v1/companies/interview-experience', {
      method: 'POST',
      body: JSON.stringify(experienceData)
    });
    return await res.json();
  }
};
