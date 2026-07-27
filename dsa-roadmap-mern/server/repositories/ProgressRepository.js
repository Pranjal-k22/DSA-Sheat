const Progress = require('../models/Progress');
const ProblemHistory = require('../models/ProblemHistory');
const RevisionQueue = require('../models/RevisionQueue');

class ProgressRepository {
  async getProgressMap(userId) {
    const docs = await Progress.find({ userId }).lean();
    const map = {};
    docs.forEach(doc => {
      map[doc.problemId] = doc.status;
      if (doc.problemSlug) {
        map[doc.problemSlug] = doc.status;
      }
    });
    return map;
  }

  async getProgressByProblem(userId, problemId) {
    return await Progress.findOne({ userId, problemId });
  }

  async upsertProgress(userId, problemId, updateData) {
    return await Progress.findOneAndUpdate(
      { userId, problemId },
      { $set: updateData },
      { upsert: true, new: true, runValidators: true }
    );
  }

  async recordHistoryEvent({ userId, problemId, problemSlug, action, metadata }) {
    const event = new ProblemHistory({
      userId,
      problemId,
      problemSlug: problemSlug || problemId,
      action,
      metadata
    });
    return await event.save();
  }

  async getHistoryForUser(userId, limit = 50) {
    return await ProblemHistory.find({ userId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .lean();
  }

  async scheduleRevision(userId, problemId, problemSlug, level = 1) {
    // Spaced repetition intervals: Level 1 (1d), Level 2 (3d), Level 3 (7d), Level 4 (14d), Level 5 (30d)
    const intervals = [1, 3, 7, 14, 30];
    const daysToAdd = intervals[Math.min(level - 1, intervals.length - 1)] || 1;
    const nextRevisionDate = new Date(Date.now() + daysToAdd * 24 * 60 * 60 * 1000);

    return await RevisionQueue.findOneAndUpdate(
      { userId, problemId },
      {
        userId,
        problemId,
        problemSlug: problemSlug || problemId,
        revisionLevel: level,
        nextRevisionDate,
        lastRevisedAt: new Date()
      },
      { upsert: true, new: true }
    );
  }

  async getDueRevisions(userId) {
    return await RevisionQueue.find({
      userId,
      nextRevisionDate: { $lte: new Date() }
    }).sort({ nextRevisionDate: 1 }).lean();
  }
}

module.exports = new ProgressRepository();
