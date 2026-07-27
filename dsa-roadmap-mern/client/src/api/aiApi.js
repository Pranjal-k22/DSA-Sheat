import { apiFetch } from './axiosClient';

export const aiApi = {
  async chat(message, problemSlug) {
    const res = await apiFetch('/api/v1/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message, problemSlug })
    });
    return await res.json();
  },

  async getHints(problemSlug, hintLevel) {
    const res = await apiFetch('/api/v1/ai/hints', {
      method: 'POST',
      body: JSON.stringify({ problemSlug, hintLevel })
    });
    return await res.json();
  },

  async explainTopic(problemSlug, concept) {
    const res = await apiFetch('/api/v1/ai/explain', {
      method: 'POST',
      body: JSON.stringify({ problemSlug, concept })
    });
    return await res.json();
  },

  async generateStudyPlan(targetCompany, durationDays) {
    const res = await apiFetch('/api/v1/ai/study-plan', {
      method: 'POST',
      body: JSON.stringify({ targetCompany, durationDays })
    });
    return await res.json();
  },

  async reviewCode(code, language, problemSlug) {
    const res = await apiFetch('/api/v1/ai/review-code', {
      method: 'POST',
      body: JSON.stringify({ code, language, problemSlug })
    });
    return await res.json();
  },

  async generateFlashcards(problemSlug) {
    const res = await apiFetch('/api/v1/ai/flashcards', {
      method: 'POST',
      body: JSON.stringify({ problemSlug })
    });
    return await res.json();
  }
};
