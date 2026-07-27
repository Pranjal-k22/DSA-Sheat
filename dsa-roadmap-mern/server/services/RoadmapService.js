const roadmapRepository = require('../repositories/RoadmapRepository');
const { NotFoundError, ValidationError } = require('../errors/AppError');

class RoadmapService {
  async getRoadmaps() {
    return await roadmapRepository.getAllRoadmaps();
  }

  async getRoadmapBySlug(slug) {
    if (!slug) throw new ValidationError('Roadmap slug is required');
    const roadmap = await roadmapRepository.getRoadmapBySlug(slug);
    if (!roadmap) throw new NotFoundError(`Roadmap with slug '${slug}' not found`);
    return roadmap;
  }

  async getProblems(params) {
    return await roadmapRepository.getAllProblems(params);
  }

  async getProblemBySlug(slug) {
    if (!slug) throw new ValidationError('Problem slug is required');
    const problem = await roadmapRepository.getProblemBySlug(slug);
    if (!problem) throw new NotFoundError(`Problem with slug '${slug}' not found`);
    return problem;
  }

  async getCompanies() {
    return await roadmapRepository.getCompanies();
  }

  async getTags() {
    return await roadmapRepository.getTags();
  }

  async toggleBookmark({ userId, problemSlug }) {
    if (!userId || !problemSlug) throw new ValidationError('User ID and problem slug required');
    const problem = await roadmapRepository.getProblemBySlug(problemSlug);
    if (!problem) throw new NotFoundError('Problem not found');

    const existing = (await roadmapRepository.getUserBookmarks(userId)).find(b => b.problemSlug === problemSlug);
    if (existing) {
      await roadmapRepository.removeBookmark(userId, problemSlug);
      return { bookmarked: false, problemSlug };
    } else {
      await roadmapRepository.addBookmark(userId, problem._id, problemSlug);
      return { bookmarked: true, problemSlug };
    }
  }

  async toggleFavorite({ userId, problemSlug }) {
    if (!userId || !problemSlug) throw new ValidationError('User ID and problem slug required');
    const problem = await roadmapRepository.getProblemBySlug(problemSlug);
    if (!problem) throw new NotFoundError('Problem not found');

    const existing = (await roadmapRepository.getUserFavorites(userId)).find(f => f.problemSlug === problemSlug);
    if (existing) {
      await roadmapRepository.removeFavorite(userId, problemSlug);
      return { favorite: false, problemSlug };
    } else {
      await roadmapRepository.addFavorite(userId, problem._id, problemSlug);
      return { favorite: true, problemSlug };
    }
  }

  async getUserBookmarks(userId) {
    return await roadmapRepository.getUserBookmarks(userId);
  }

  async getUserFavorites(userId) {
    return await roadmapRepository.getUserFavorites(userId);
  }
}

module.exports = new RoadmapService();
