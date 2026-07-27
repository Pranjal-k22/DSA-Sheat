import { apiFetch } from './axiosClient';

export const noteApi = {
  async getNotes() {
    const res = await apiFetch('/api/v1/notes');
    return await res.json();
  },

  async saveNote(noteData) {
    const res = await apiFetch('/api/v1/notes/update', {
      method: 'POST',
      body: JSON.stringify(noteData)
    });
    return await res.json();
  },

  async getEditorial(problemSlug) {
    const res = await apiFetch(`/api/v1/notes/editorials/${problemSlug}`);
    return await res.json();
  },

  async getSolutions(problemSlug) {
    const res = await apiFetch(`/api/v1/notes/solutions/${problemSlug}`);
    return await res.json();
  }
};
