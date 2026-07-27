const analyticsService = require('../services/AnalyticsService');
const { sendSuccess } = require('../utils/response');

class AnalyticsController {
  async getDashboard(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const dashboard = await analyticsService.getDashboard(userId);
      sendSuccess(res, 200, 'Dashboard analytics retrieved', dashboard);
    } catch (err) {
      next(err);
    }
  }

  async getRecommendations(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const result = await analyticsService.getRecommendations(userId);
      sendSuccess(res, 200, 'Smart recommendations retrieved', result);
    } catch (err) {
      next(err);
    }
  }

  async updateGoals(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const goals = await analyticsService.updateStudyGoal(userId, req.body);
      sendSuccess(res, 200, 'Study goals updated successfully', { goals });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AnalyticsController();
