const Timer = require('../models/Timer');
const TimerSession = require('../models/TimerSession');
const TimerHistory = require('../models/TimerHistory');

class TimerRepository {
  async getTimerMap(userId) {
    const docs = await Timer.find({ userId }).lean();
    const map = {};
    docs.forEach(doc => {
      map[doc.problemId] = doc.totalTime || doc.seconds || 0;
      if (doc.problemSlug) {
        map[doc.problemSlug] = doc.totalTime || doc.seconds || 0;
      }
    });
    return map;
  }

  async getTimerByProblem(userId, problemId) {
    return await Timer.findOne({ userId, problemId });
  }

  async upsertTimer(userId, problemId, updateData) {
    return await Timer.findOneAndUpdate(
      { userId, problemId },
      { $set: updateData },
      { upsert: true, new: true, runValidators: true }
    );
  }

  async createSession(sessionData) {
    const session = new TimerSession(sessionData);
    return await session.save();
  }

  async recordHistoryEvent(historyData) {
    const history = new TimerHistory(historyData);
    return await history.save();
  }

  async getUserTimerHistory(userId, limit = 50) {
    return await TimerHistory.find({ userId })
      .sort({ timestamp: -1 })
      .limit(limit)
      .lean();
  }
}

module.exports = new TimerRepository();
