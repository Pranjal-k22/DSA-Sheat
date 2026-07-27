const UserStatistics = require('../models/UserStatistics');
const DailyActivity = require('../models/DailyActivity');
const Achievement = require('../models/Achievement');
const UserAchievement = require('../models/UserAchievement');
const StudyGoal = require('../models/StudyGoal');
const Progress = require('../models/Progress');
const Problem = require('../models/Problem');

class AnalyticsRepository {
  async getUserStats(userId) {
    let stats = await UserStatistics.findOne({ userId });
    if (!stats) {
      stats = await UserStatistics.create({ userId });
    }
    return stats;
  }

  async upsertUserStats(userId, updateData) {
    return await UserStatistics.findOneAndUpdate(
      { userId },
      { $set: updateData },
      { upsert: true, new: true }
    );
  }

  async getDailyActivity(userId, dateStr) {
    return await DailyActivity.findOne({ userId, date: dateStr });
  }

  async getHeatmap(userId) {
    // Returns last 365 days of activity
    const oneYearAgo = new Date();
    oneYearAgo.setDate(oneYearAgo.getDate() - 365);
    const startDateStr = oneYearAgo.toISOString().split('T')[0];

    return await DailyActivity.find({
      userId,
      date: { $gte: startDateStr }
    }).sort({ date: 1 }).lean();
  }

  async upsertDailyActivity(userId, dateStr, data) {
    return await DailyActivity.findOneAndUpdate(
      { userId, date: dateStr },
      { $inc: data },
      { upsert: true, new: true }
    );
  }

  async getCategoryBreakdown(userId) {
    return await Progress.aggregate([
      { $match: { userId, status: { $in: ['SOLVED', 'OPTIMIZED', 'MASTERED', 'completed'] } } },
      {
        $group: {
          _id: '$topicId',
          solvedCount: { $sum: 1 }
        }
      }
    ]);
  }

  async getDifficultyBreakdown(userId) {
    return await Progress.aggregate([
      { $match: { userId, status: { $in: ['SOLVED', 'OPTIMIZED', 'MASTERED', 'completed'] } } },
      {
        $group: {
          _id: '$difficultyRating',
          count: { $sum: 1 }
        }
      }
    ]);
  }

  async getUnlockedAchievements(userId) {
    return await UserAchievement.find({ userId }).lean();
  }

  async unlockAchievement(userId, achievementKey) {
    return await UserAchievement.findOneAndUpdate(
      { userId, achievementKey },
      { userId, achievementKey, unlockedAt: new Date() },
      { upsert: true, new: true }
    );
  }

  async getStudyGoal(userId) {
    let goal = await StudyGoal.findOne({ userId });
    if (!goal) {
      goal = await StudyGoal.create({ userId });
    }
    return goal;
  }

  async updateStudyGoal(userId, goalData) {
    return await StudyGoal.findOneAndUpdate(
      { userId },
      { $set: goalData },
      { upsert: true, new: true }
    );
  }
}

module.exports = new AnalyticsRepository();
