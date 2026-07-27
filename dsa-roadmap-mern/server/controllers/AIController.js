const aiMentorService = require('../services/AIMentorService');
const { sendSuccess } = require('../utils/response');

class AIController {
  async chat(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { problemSlug, message } = req.body;
      const result = await aiMentorService.getChatResponse({ userId, problemSlug, message });
      sendSuccess(res, 200, 'AI Mentor response generated', result);
    } catch (err) {
      next(err);
    }
  }

  async getHints(req, res, next) {
    try {
      const { problemSlug, hintLevel } = req.body;
      const result = await aiMentorService.getProgressiveHints({ problemSlug, hintLevel: parseInt(hintLevel) || 1 });
      sendSuccess(res, 200, 'AI progressive hint generated', result);
    } catch (err) {
      next(err);
    }
  }

  async explainTopic(req, res, next) {
    try {
      const { problemSlug, concept } = req.body;
      const result = await aiMentorService.explainTopic({ problemSlug, concept });
      sendSuccess(res, 200, 'Concept explanation generated', result);
    } catch (err) {
      next(err);
    }
  }

  async generateStudyPlan(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { targetCompany, durationDays } = req.body;
      const result = await aiMentorService.generateStudyPlan({ userId, targetCompany, durationDays });
      sendSuccess(res, 200, 'AI study plan generated', result);
    } catch (err) {
      next(err);
    }
  }

  async reviewCode(req, res, next) {
    try {
      const { code, language, problemSlug } = req.body;
      const result = await aiMentorService.reviewCode({ code, language, problemSlug });
      sendSuccess(res, 200, 'AI code review complete', result);
    } catch (err) {
      next(err);
    }
  }

  async generateFlashcards(req, res, next) {
    try {
      const { problemSlug } = req.body;
      const result = await aiMentorService.generateFlashcards({ problemSlug });
      sendSuccess(res, 200, 'AI flashcards generated', result);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AIController();
