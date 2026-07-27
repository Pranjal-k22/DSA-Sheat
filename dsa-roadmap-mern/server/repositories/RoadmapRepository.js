const Roadmap = require('../models/Roadmap');
const Section = require('../models/Section');
const Topic = require('../models/Topic');
const Problem = require('../models/Problem');
const Company = require('../models/Company');
const Tag = require('../models/Tag');
const Bookmark = require('../models/Bookmark');
const Favorite = require('../models/Favorite');

class RoadmapRepository {
  async getAllRoadmaps() {
    return await Roadmap.find({ visibility: 'public' })
      .select('slug title description version icon color estimatedHours')
      .lean();
  }

  async getRoadmapBySlug(slug) {
    return await Roadmap.findOne({ slug })
      .populate({
        path: 'sections',
        options: { sort: { order: 1 } },
        populate: {
          path: 'topics',
          options: { sort: { order: 1 } },
          populate: {
            path: 'problems'
          }
        }
      })
      .lean();
  }

  async getAllProblems({ search, company, difficulty, tag, page = 1, limit = 100 }) {
    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { pattern: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    if (company && company !== 'all') {
      filter.companies = { $regex: new RegExp(`^${company}$`, 'i') };
    }

    if (difficulty && difficulty !== 'all') {
      filter.difficulty = new RegExp(`^${difficulty}$`, 'i');
    }

    if (tag && tag !== 'all') {
      filter.tags = { $regex: new RegExp(`^${tag}$`, 'i') };
    }

    const skip = (page - 1) * limit;

    const problems = await Problem.find(filter)
      .sort({ difficulty: 1, title: 1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Problem.countDocuments(filter);

    return { problems, total, page, pages: Math.ceil(total / limit) };
  }

  async getProblemBySlug(slug) {
    return await Problem.findOne({ slug }).lean();
  }

  async getCompanies() {
    return await Company.find().sort({ name: 1 }).lean();
  }

  async getTags() {
    return await Tag.find().sort({ name: 1 }).lean();
  }

  async addBookmark(userId, problemId, problemSlug) {
    return await Bookmark.findOneAndUpdate(
      { userId, problemId },
      { userId, problemId, problemSlug },
      { upsert: true, new: true }
    );
  }

  async removeBookmark(userId, problemSlug) {
    return await Bookmark.findOneAndDelete({ userId, problemSlug });
  }

  async getUserBookmarks(userId) {
    return await Bookmark.find({ userId }).populate('problemId').lean();
  }

  async addFavorite(userId, problemId, problemSlug) {
    return await Favorite.findOneAndUpdate(
      { userId, problemId },
      { userId, problemId, problemSlug },
      { upsert: true, new: true }
    );
  }

  async removeFavorite(userId, problemSlug) {
    return await Favorite.findOneAndDelete({ userId, problemSlug });
  }

  async getUserFavorites(userId) {
    return await Favorite.find({ userId }).populate('problemId').lean();
  }
}

module.exports = new RoadmapRepository();
