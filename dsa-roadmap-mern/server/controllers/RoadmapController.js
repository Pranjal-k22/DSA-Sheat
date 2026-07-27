const roadmapService = require('../services/RoadmapService');
const { sendSuccess } = require('../utils/response');

class RoadmapController {
  async getRoadmaps(req, res, next) {
    try {
      const roadmaps = await roadmapService.getRoadmaps();
      sendSuccess(res, 200, 'Roadmaps retrieved successfully', { roadmaps });
    } catch (err) {
      next(err);
    }
  }

  async getRoadmapBySlug(req, res, next) {
    try {
      const { slug } = req.params;
      const roadmap = await roadmapService.getRoadmapBySlug(slug);
      sendSuccess(res, 200, 'Roadmap details retrieved', { roadmap });
    } catch (err) {
      next(err);
    }
  }

  async getProblems(req, res, next) {
    try {
      const { search, company, difficulty, tag, page, limit } = req.query;
      const result = await roadmapService.getProblems({
        search,
        company,
        difficulty,
        tag,
        page: parseInt(page) || 1,
        limit: parseInt(limit) || 100
      });
      sendSuccess(res, 200, 'Problems retrieved successfully', result);
    } catch (err) {
      next(err);
    }
  }

  async getProblemBySlug(req, res, next) {
    try {
      const { slug } = req.params;
      const problem = await roadmapService.getProblemBySlug(slug);
      sendSuccess(res, 200, 'Problem details retrieved', { problem });
    } catch (err) {
      next(err);
    }
  }

  async getCompanies(req, res, next) {
    try {
      const companies = await roadmapService.getCompanies();
      sendSuccess(res, 200, 'Company tags retrieved', { companies });
    } catch (err) {
      next(err);
    }
  }

  async getTags(req, res, next) {
    try {
      const tags = await roadmapService.getTags();
      sendSuccess(res, 200, 'Pattern tags retrieved', { tags });
    } catch (err) {
      next(err);
    }
  }

  async toggleBookmark(req, res, next) {
    try {
      const userId = req.user ? (req.user.id || req.user.username) : 'anonymous';
      const { problemSlug } = req.body;
      const result = await roadmapService.toggleBookmark({ userId, problemSlug });
      sendSuccess(res, 200, 'Bookmark state updated', result);
    } catch (err) {
      next(err);
    }
  }

  async toggleFavorite(req, res, next) {
    try {
      const userId = req.user ? (req.user.id || req.user.username) : 'anonymous';
      const { problemSlug } = req.body;
      const result = await roadmapService.toggleFavorite({ userId, problemSlug });
      sendSuccess(res, 200, 'Favorite state updated', result);
    } catch (err) {
      next(err);
    }
  }

  async getBookmarks(req, res, next) {
    try {
      const userId = req.user ? (req.user.id || req.user.username) : 'anonymous';
      const bookmarks = await roadmapService.getUserBookmarks(userId);
      sendSuccess(res, 200, 'User bookmarks retrieved', { bookmarks });
    } catch (err) {
      next(err);
    }
  }

  async getFavorites(req, res, next) {
    try {
      const userId = req.user ? (req.user.id || req.user.username) : 'anonymous';
      const favorites = await roadmapService.getUserFavorites(userId);
      sendSuccess(res, 200, 'User favorites retrieved', { favorites });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new RoadmapController();
