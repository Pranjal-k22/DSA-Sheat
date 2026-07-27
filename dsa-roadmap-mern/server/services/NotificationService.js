const NotificationRepository = require('../repositories/NotificationRepository');
const RevisionQueue = require('../models/RevisionQueue');
const UserStatistics = require('../models/UserStatistics');

class NotificationService {
  constructor() {
    this.io = null;
    this.schedulerTimer = null;
  }

  setSocketIO(io) {
    this.io = io;
  }

  async sendNotification(userId, { type, title, message, link = '', category = 'general', data = {} }) {
    try {
      // 1. Get user preferences
      const pref = await NotificationRepository.getPreferences(userId);
      
      // Category check
      if (pref.categories) {
        if (type === 'REVISION_DUE' && pref.categories.revisionReminders === false) return null;
        if ((type === 'STREAK_WARNING' || type === 'DAILY_STREAK') && pref.categories.streakReminders === false) return null;
        if ((type === 'GOAL_COMPLETED' || type === 'STUDY_GOAL_COMPLETE') && pref.categories.goalReminders === false) return null;
        if (type === 'ROOM_INVITATION' && pref.categories.roomInvitations === false) return null;
        if (type === 'ACHIEVEMENT' && pref.categories.achievements === false) return null;
        if (type === 'AI_MENTOR_GENERATED_PLAN' && pref.categories.aiPlanAlerts === false) return null;
      }

      // 2. Save Notification to DB
      const notification = await NotificationRepository.createNotification({
        userId,
        type,
        title,
        message,
        link,
        category,
        data
      });

      const payload = {
        _id: notification._id,
        id: notification._id,
        userId: notification.userId,
        type: notification.type,
        title: notification.title,
        message: notification.message,
        link: notification.link,
        read: notification.read,
        category: notification.category,
        data: notification.data,
        createdAt: notification.createdAt
      };

      // 3. Emit Real-time Socket Event to user room
      if (this.io) {
        const userRoom = `user_${userId}`;
        this.io.to(userRoom).emit('notification_created', payload);

        // Specific event types for direct handlers
        const eventMap = {
          ACHIEVEMENT: 'achievement_unlocked',
          ROOM_INVITATION: 'study_room_invite',
          GOAL_COMPLETED: 'goal_completed',
          REVISION_DUE: 'revision_due',
          STREAK_WARNING: 'streak_warning',
          AI_MENTOR_GENERATED_PLAN: 'ai_plan_ready'
        };
        if (eventMap[type]) {
          this.io.to(userRoom).emit(eventMap[type], payload);
        }
      }

      // 4. Mock Email delivery log if enabled
      if (pref.emailNotifications) {
        console.log(`📧 [Mock Email Dispatcher] To User ${userId}: ${title} - ${message}`);
      }

      // 5. Mock Browser Push Dispatcher if enabled
      if (pref.browserPushNotifications) {
        console.log(`📱 [Mock Push Dispatcher] To User ${userId}: ${title} - ${message}`);
      }

      return notification;
    } catch (err) {
      console.error('Error in sendNotification:', err);
      return null;
    }
  }

  // Event Helper Shortcuts
  async triggerAchievement(userId, achievementTitle, xp = 100) {
    return await this.sendNotification(userId, {
      type: 'ACHIEVEMENT',
      title: '🎉 Achievement Unlocked!',
      message: `You earned "${achievementTitle}" (+${xp} XP)`,
      category: 'achievements',
      data: { achievementTitle, xp }
    });
  }

  async triggerRevisionDue(userId, count = 1) {
    return await this.sendNotification(userId, {
      type: 'REVISION_DUE',
      title: '📚 Revision Due',
      message: `You have ${count} problem(s) scheduled for revision today.`,
      category: 'revision',
      data: { count }
    });
  }

  async triggerGoalCompleted(userId, goalTitle) {
    return await this.sendNotification(userId, {
      type: 'GOAL_COMPLETED',
      title: '🎯 Target Reached!',
      message: `Congratulations! You completed your study goal: "${goalTitle}"`,
      category: 'goals',
      data: { goalTitle }
    });
  }

  async triggerRoomInvite(userId, roomName, roomId, inviterName) {
    return await this.sendNotification(userId, {
      type: 'ROOM_INVITATION',
      title: '🤝 Study Room Invitation',
      message: `${inviterName} invited you to join "${roomName}"`,
      link: `/rooms?id=${roomId}`,
      category: 'social',
      data: { roomName, roomId, inviterName }
    });
  }

  async triggerStreakWarning(userId, currentStreak) {
    return await this.sendNotification(userId, {
      type: 'STREAK_WARNING',
      title: '🔥 Keep Your Streak Alive!',
      message: `Maintain your ${currentStreak}-day streak! Complete one problem today before midnight.`,
      category: 'streak',
      data: { currentStreak }
    });
  }

  async triggerAiPlanReady(userId, planTitle) {
    return await this.sendNotification(userId, {
      type: 'AI_MENTOR_GENERATED_PLAN',
      title: '🤖 AI Study Plan Ready',
      message: `Your customized plan "${planTitle}" has been generated by your AI mentor.`,
      category: 'ai',
      data: { planTitle }
    });
  }

  // Start background smart scheduler
  startSmartScheduler() {
    if (this.schedulerTimer) return;
    console.log('⏰ Starting Enterprise Notification Smart Scheduler...');

    // Run scheduler check every 60 seconds
    this.schedulerTimer = setInterval(async () => {
      try {
        await this.processScheduledReminders();
        await this.processRevisionReminders();
      } catch (err) {
        console.error('Error in Notification Smart Scheduler cycle:', err);
      }
    }, 60000);
  }

  async processScheduledReminders() {
    const pending = await NotificationRepository.getPendingDueReminders();
    for (const reminder of pending) {
      await this.sendNotification(reminder.userId, {
        type: reminder.type === 'REVISION' ? 'REVISION_DUE' : 'STREAK_WARNING',
        title: `⏰ Reminder: ${reminder.title}`,
        message: reminder.message,
        data: reminder.payload
      });
      await NotificationRepository.updateReminderStatus(reminder._id, 'SENT');
    }
  }

  async processRevisionReminders() {
    const today = new Date();
    // Find revision items due
    const dueItems = await RevisionQueue.aggregate([
      { $match: { nextReviewDate: { $lte: today } } },
      { $group: { _id: '$userId', count: { $sum: 1 } } }
    ]).exec().catch(() => []);

    for (const item of dueItems) {
      if (item._id && item.count > 0) {
        // Prevent duplicate spamming by checking if notification sent today
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        
        const existing = await NotificationRepository.getNotifications(item._id, { limit: 1, filter: 'ALL' });
        const alreadyNotified = existing.notifications.some(
          n => n.type === 'REVISION_DUE' && new Date(n.createdAt) >= startOfDay
        );

        if (!alreadyNotified) {
          await this.triggerRevisionDue(item._id, item.count);
        }
      }
    }
  }
}

module.exports = new NotificationService();
