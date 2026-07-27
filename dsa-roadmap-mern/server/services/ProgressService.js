const progressRepository = require('../repositories/ProgressRepository');
const { ValidationError } = require('../errors/AppError');

class ProgressService {
  async getUserProgress(userId) {
    if (!userId) throw new ValidationError('User ID is required');
    return await progressRepository.getProgressMap(userId);
  }

  async updateProblemStatus({ userId, problemId, problemSlug, status }) {
    if (!userId || !problemId) throw new ValidationError('User ID and Problem ID are required');

    let current = await progressRepository.getProgressByProblem(userId, problemId);

    const updateData = {
      status,
      problemSlug: problemSlug || problemId,
      lastOpenedAt: new Date()
    };

    if (status === 'SOLVED' || status === 'completed') {
      updateData.solveCount = (current?.solveCount || 0) + 1;
      updateData.lastSolvedAt = new Date();
      if (!current?.firstSolvedAt) {
        updateData.firstSolvedAt = new Date();
      }
      // Schedule initial Spaced Repetition Level 1
      await progressRepository.scheduleRevision(userId, problemId, problemSlug, 1);
      await progressRepository.recordHistoryEvent({ userId, problemId, problemSlug, action: 'SOLVED' });
    } else if (status === 'ATTEMPTED') {
      updateData.attemptCount = (current?.attemptCount || 0) + 1;
      updateData.lastAttemptAt = new Date();
      await progressRepository.recordHistoryEvent({ userId, problemId, problemSlug, action: 'ATTEMPT' });
    } else if (status === 'OPTIMIZED') {
      updateData.status = 'OPTIMIZED';
      await progressRepository.recordHistoryEvent({ userId, problemId, problemSlug, action: 'OPTIMIZED' });
    } else if (status === 'REVISED' || status === 'revision') {
      const nextLevel = Math.min((current?.revisionLevel || 1) + 1, 5);
      updateData.revisionLevel = nextLevel;
      await progressRepository.scheduleRevision(userId, problemId, problemSlug, nextLevel);
      await progressRepository.recordHistoryEvent({ userId, problemId, problemSlug, action: 'REVISED' });
    }

    const result = await progressRepository.upsertProgress(userId, problemId, updateData);

    return {
      success: true,
      problemId,
      status: result.status,
      solveCount: result.solveCount,
      attemptCount: result.attemptCount
    };
  }

  async recordEvent({ userId, problemId, problemSlug, action, metadata = {} }) {
    if (!userId || !problemId || !action) {
      throw new ValidationError('User ID, Problem ID, and Action are required');
    }
    return await progressRepository.recordHistoryEvent({ userId, problemId, problemSlug, action, metadata });
  }

  async getDueRevisions(userId) {
    if (!userId) throw new ValidationError('User ID is required');
    return await progressRepository.getDueRevisions(userId);
  }
}

module.exports = new ProgressService();
