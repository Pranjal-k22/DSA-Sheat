const timerService = require('../services/TimerService');
const { sendSuccess } = require('../utils/response');

class TimerController {
  async getTimers(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const timerMap = await timerService.getUserTimers(userId);
      res.json(timerMap); // Key-value map format for seamless frontend compatibility
    } catch (err) {
      next(err);
    }
  }

  async startTimer(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { problemId, problemSlug } = req.body;
      const result = await timerService.startTimer({ userId, problemId, problemSlug });
      sendSuccess(res, 200, 'Timer started', result);
    } catch (err) {
      next(err);
    }
  }

  async pauseTimer(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { problemId, problemSlug, seconds } = req.body;
      const result = await timerService.pauseTimer({ userId, problemId, problemSlug, seconds });
      sendSuccess(res, 200, 'Timer paused', result);
    } catch (err) {
      next(err);
    }
  }

  async stopTimer(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { problemId, problemSlug, seconds } = req.body;
      const result = await timerService.stopTimer({ userId, problemId, problemSlug, seconds });
      sendSuccess(res, 200, 'Timer stopped', result);
    } catch (err) {
      next(err);
    }
  }

  async resetTimer(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { problemId, problemSlug } = req.body;
      const result = await timerService.resetTimer({ userId, problemId, problemSlug });
      sendSuccess(res, 200, 'Timer reset', result);
    } catch (err) {
      next(err);
    }
  }

  async updateTimer(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { problemId, seconds, problemSlug } = req.body;
      const result = await timerService.syncTimer({ userId, problemId, problemSlug, seconds });
      sendSuccess(res, 200, 'Timer synced', result);
    } catch (err) {
      next(err);
    }
  }

  async getHistory(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const history = await timerService.getHistory(userId);
      sendSuccess(res, 200, 'Timer history retrieved', { history });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new TimerController();
