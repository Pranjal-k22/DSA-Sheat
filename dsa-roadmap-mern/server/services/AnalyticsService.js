const analyticsRepository = require('../repositories/AnalyticsRepository');
const Problem = require('../models/Problem');
const Progress = require('../models/Progress');
const { ValidationError } = require('../errors/AppError');

class AnalyticsService {
  async getDashboard(userId) {
    if (!userId) throw new ValidationError('User ID is required');

    const stats = await analyticsRepository.getUserStats(userId);
    const heatmap = await analyticsRepository.getHeatmap(userId);
    const categoryBreakdown = await analyticsRepository.getCategoryBreakdown(userId);
    const difficultyBreakdown = await analyticsRepository.getDifficultyBreakdown(userId);
    const achievements = await analyticsRepository.getUnlockedAchievements(userId);
    const goals = await analyticsRepository.getStudyGoal(userId);

    return {
      stats: {
        totalSolved: stats.totalSolved,
        totalAttempted: stats.totalAttempted,
        totalMastered: stats.totalMastered,
        totalTimeSpent: stats.totalTimeSpent,
        currentStreak: stats.currentStreak,
        longestStreak: stats.longestStreak,
        totalXP: stats.totalXP,
        level: stats.level,
        rankTitle: stats.rankTitle
      },
      heatmap,
      categoryBreakdown,
      difficultyBreakdown,
      achievements,
      goals
    };
  }

  async recordActivity({ userId, problemsSolved = 0, studyMinutes = 0, xpGained = 0 }) {
    if (!userId) return;

    const todayStr = new Date().toISOString().split('T')[0];
    const existingStats = await analyticsRepository.getUserStats(userId);

    // Evaluate Streak
    let currentStreak = existingStats.currentStreak || 0;
    let lastActive = existingStats.lastActiveDate;

    if (lastActive !== todayStr) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (lastActive === yesterdayStr) {
        currentStreak += 1;
      } else {
        currentStreak = 1; // Reset streak if missed day
      }
    }

    const longestStreak = Math.max(existingStats.longestStreak || 0, currentStreak);
    const newXP = (existingStats.totalXP || 0) + xpGained;
    const newLevel = Math.floor(Math.sqrt(newXP / 25)) + 1;
    const rankTitle = this._getRankTitle(newLevel);

    await analyticsRepository.upsertUserStats(userId, {
      totalXP: newXP,
      level: newLevel,
      rankTitle,
      currentStreak,
      longestStreak,
      lastActiveDate: todayStr,
      totalSolved: (existingStats.totalSolved || 0) + problemsSolved,
      totalTimeSpent: (existingStats.totalTimeSpent || 0) + studyMinutes * 60
    });

    await analyticsRepository.upsertDailyActivity(userId, todayStr, {
      problemsSolved,
      studyMinutes,
      sessionsCount: 1,
      xpEarned: xpGained
    });

    // Check & Unlock Achievements
    await this._evaluateAchievements(userId, existingStats.totalSolved + problemsSolved, currentStreak);
  }

  async getRecommendations(userId) {
    if (!userId) throw new ValidationError('User ID is required');

    const solvedDocs = await Progress.find({ userId, status: { $in: ['SOLVED', 'completed', 'OPTIMIZED', 'MASTERED'] } }).select('problemId problemSlug').lean();
    const solvedIds = new Set(solvedDocs.map(d => d.problemId).concat(solvedDocs.map(d => d.problemSlug)));

    // Recommend top 5 un-solved problems ordered by frequency & difficulty
    const recommendedProblems = await Problem.find({ slug: { $nin: Array.from(solvedIds) } })
      .sort({ frequency: -1, difficulty: 1 })
      .limit(5)
      .lean();

    return {
      recommendedProblems,
      message: 'Top recommended patterns based on your current preparation level'
    };
  }

  async updateStudyGoal(userId, goalData) {
    if (!userId) throw new ValidationError('User ID is required');
    return await analyticsRepository.updateStudyGoal(userId, goalData);
  }

  _getRankTitle(level) {
    if (level <= 5) return 'Beginner';
    if (level <= 15) return 'Explorer';
    if (level <= 30) return 'Solver';
    if (level <= 50) return 'Specialist';
    if (level <= 75) return 'Master';
    return 'Grandmaster';
  }

  async _evaluateAchievements(userId, totalSolved, streak) {
    if (totalSolved >= 1) await analyticsRepository.unlockAchievement(userId, 'first_solve');
    if (totalSolved >= 10) await analyticsRepository.unlockAchievement(userId, '10_solves');
    if (totalSolved >= 50) await analyticsRepository.unlockAchievement(userId, '50_solves');
    if (totalSolved >= 100) await analyticsRepository.unlockAchievement(userId, '100_solves');
    if (streak >= 7) await analyticsRepository.unlockAchievement(userId, '7_day_streak');
    if (streak >= 30) await analyticsRepository.unlockAchievement(userId, '30_day_streak');
  }
}

module.exports = new AnalyticsService();
