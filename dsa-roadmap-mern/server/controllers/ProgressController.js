const progressService = require('../services/ProgressService');
const { sendSuccess } = require('../utils/response');

class ProgressController {
  async getProgress(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const progressMap = await progressService.getUserProgress(userId);
      res.json(progressMap); // Simple key-value map format for seamless frontend compatibility
    } catch (err) {
      next(err);
    }
  }

  async getProgressDetails(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const progressMap = await progressService.getUserProgress(userId);
      sendSuccess(res, 200, 'User progress details retrieved', { progress: progressMap });
    } catch (err) {
      next(err);
    }
  }

  async updateProgress(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { problemId, status, problemSlug } = req.body;

      const result = await progressService.updateProblemStatus({
        userId,
        problemId: problemId || req.params.problemSlug,
        problemSlug: problemSlug || req.params.problemSlug,
        status
      });

      sendSuccess(res, 200, 'Progress updated successfully', result);
    } catch (err) {
      next(err);
    }
  }

  async recordEvent(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { problemSlug } = req.params;
      const { action, metadata } = req.body;

      const event = await progressService.recordEvent({
        userId,
        problemId: problemSlug,
        problemSlug,
        action,
        metadata
      });

      sendSuccess(res, 201, 'History event recorded successfully', { event });
    } catch (err) {
      next(err);
    }
  }

  async getDueRevisions(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const revisions = await progressService.getDueRevisions(userId);
      sendSuccess(res, 200, 'Due revisions retrieved', { revisions });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ProgressController();
