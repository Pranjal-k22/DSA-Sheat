const timerRepository = require('../repositories/TimerRepository');
const { ValidationError, NotFoundError } = require('../errors/AppError');

class TimerService {
  async getUserTimers(userId) {
    if (!userId) throw new ValidationError('User ID is required');
    return await timerRepository.getTimerMap(userId);
  }

  async startTimer({ userId, problemId, problemSlug }) {
    if (!userId || !problemId) throw new ValidationError('User ID and Problem ID required');

    const updateData = {
      problemSlug: problemSlug || problemId,
      isRunning: true,
      lastStartedAt: new Date()
    };

    const timer = await timerRepository.upsertTimer(userId, problemId, updateData);
    await timerRepository.recordHistoryEvent({ userId, problemId, problemSlug, action: 'START' });
    await timerRepository.createSession({ userId, problemId, problemSlug, status: 'ACTIVE', startTime: new Date() });

    return { success: true, isRunning: true, timer };
  }

  async pauseTimer({ userId, problemId, problemSlug, seconds = 0 }) {
    if (!userId || !problemId) throw new ValidationError('User ID and Problem ID required');

    const timer = await timerRepository.getTimerByProblem(userId, problemId);
    const newTotal = Math.max(seconds, timer?.totalTime || 0);

    const updateData = {
      seconds: newTotal,
      totalTime: newTotal,
      isRunning: false,
      lastPausedAt: new Date()
    };

    const updated = await timerRepository.upsertTimer(userId, problemId, updateData);
    await timerRepository.recordHistoryEvent({ userId, problemId, problemSlug, action: 'PAUSE', duration: newTotal });

    return { success: true, isRunning: false, seconds: newTotal, timer: updated };
  }

  async stopTimer({ userId, problemId, problemSlug, seconds = 0 }) {
    if (!userId || !problemId) throw new ValidationError('User ID and Problem ID required');

    const timer = await timerRepository.getTimerByProblem(userId, problemId);
    const finalSeconds = Math.max(seconds, timer?.totalTime || 0);
    const currentBest = timer?.bestSolveTime || 0;
    const bestSolveTime = currentBest === 0 ? finalSeconds : Math.min(currentBest, finalSeconds);

    const updateData = {
      seconds: finalSeconds,
      totalTime: finalSeconds,
      isRunning: false,
      bestSolveTime,
      sessionCount: (timer?.sessionCount || 0) + 1
    };

    const updated = await timerRepository.upsertTimer(userId, problemId, updateData);
    await timerRepository.recordHistoryEvent({ userId, problemId, problemSlug, action: 'STOP', duration: finalSeconds });

    return { success: true, seconds: finalSeconds, bestSolveTime, timer: updated };
  }

  async resetTimer({ userId, problemId, problemSlug }) {
    if (!userId || !problemId) throw new ValidationError('User ID and Problem ID required');

    const updateData = {
      seconds: 0,
      totalTime: 0,
      activeTime: 0,
      pausedTime: 0,
      isRunning: false
    };

    const updated = await timerRepository.upsertTimer(userId, problemId, updateData);
    await timerRepository.recordHistoryEvent({ userId, problemId, problemSlug, action: 'RESET' });

    return { success: true, seconds: 0, timer: updated };
  }

  async syncTimer({ userId, problemId, problemSlug, seconds = 0 }) {
    if (!userId || !problemId) throw new ValidationError('User ID and Problem ID required');

    const timer = await timerRepository.getTimerByProblem(userId, problemId);
    // Conflict resolution: keep longest session
    const resolvedSeconds = Math.max(seconds, timer?.totalTime || 0);

    const updated = await timerRepository.upsertTimer(userId, problemId, {
      seconds: resolvedSeconds,
      totalTime: resolvedSeconds
    });

    return { success: true, seconds: resolvedSeconds, timer: updated };
  }

  async getHistory(userId) {
    return await timerRepository.getUserTimerHistory(userId);
  }
}

module.exports = new TimerService();
