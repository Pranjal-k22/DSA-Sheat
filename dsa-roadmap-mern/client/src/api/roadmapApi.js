import { apiFetch } from './axiosClient';

export const roadmapApi = {
  async getRoadmaps() {
    const res = await apiFetch('/api/v1/roadmaps');
    return await res.json();
  },

  async getRoadmapBySlug(slug = 'tuf-a2z-sheet') {
    const res = await apiFetch(`/api/v1/roadmaps/${slug}`);
    return await res.json();
  },

  async getProblems({ search, company, difficulty, tag, page, limit } = {}) {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (company && company !== 'all') params.append('company', company);
    if (difficulty && difficulty !== 'all') params.append('difficulty', difficulty);
    if (tag && tag !== 'all') params.append('tag', tag);
    if (page) params.append('page', page);
    if (limit) params.append('limit', limit);

    const res = await apiFetch(`/api/v1/problems?${params.toString()}`);
    return await res.json();
  },

  async getCompanies() {
    const res = await apiFetch('/api/v1/companies');
    return await res.json();
  },

  async getTags() {
    const res = await apiFetch('/api/v1/tags');
    return await res.json();
  },

  async toggleBookmark(problemSlug) {
    const res = await apiFetch('/api/v1/bookmarks', {
      method: 'POST',
      body: JSON.stringify({ problemSlug })
    });
    return await res.json();
  },

  async toggleFavorite(problemSlug) {
    const res = await apiFetch('/api/v1/favorites', {
      method: 'POST',
      body: JSON.stringify({ problemSlug })
    });
    return await res.json();
  }
};
