const NotificationRepository = require('../repositories/NotificationRepository');
const NotificationService = require('../services/NotificationService');

class NotificationController {
  async getNotifications(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const { page = 1, limit = 20, filter = 'ALL' } = req.query;

      const result = await NotificationRepository.getNotifications(userId, {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        filter
      });

      return res.json({
        success: true,
        data: result
      });
    } catch (err) {
      next(err);
    }
  }

  async markAsRead(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const { ids } = req.body;

      const unreadCount = await NotificationRepository.markAsRead(userId, ids);
      return res.json({
        success: true,
        message: 'Notifications marked as read',
        data: { unreadCount }
      });
    } catch (err) {
      next(err);
    }
  }

  async markAllAsRead(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const unreadCount = await NotificationRepository.markAllAsRead(userId);
      return res.json({
        success: true,
        message: 'All notifications marked as read',
        data: { unreadCount: 0 }
      });
    } catch (err) {
      next(err);
    }
  }

  async deleteNotification(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const { id } = req.params;

      await NotificationRepository.deleteNotification(userId, id);
      const unreadCount = await NotificationRepository.getUnreadCount(userId);

      return res.json({
        success: true,
        message: 'Notification deleted successfully',
        data: { unreadCount }
      });
    } catch (err) {
      next(err);
    }
  }

  async getReminders(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const reminders = await NotificationRepository.getReminders(userId);

      return res.json({
        success: true,
        data: { reminders }
      });
    } catch (err) {
      next(err);
    }
  }

  async createReminder(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const { title, message, scheduledFor, type = 'CUSTOM', payload = {} } = req.body;

      if (!title || !message || !scheduledFor) {
        return res.status(400).json({ success: false, message: 'Missing required fields (title, message, scheduledFor)' });
      }

      const reminder = await NotificationRepository.createReminder(userId, {
        title,
        message,
        scheduledFor: new Date(scheduledFor),
        type,
        payload
      });

      return res.status(201).json({
        success: true,
        message: 'Reminder scheduled successfully',
        data: { reminder }
      });
    } catch (err) {
      next(err);
    }
  }

  async getPreferences(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const preferences = await NotificationRepository.getPreferences(userId);

      return res.json({
        success: true,
        data: { preferences }
      });
    } catch (err) {
      next(err);
    }
  }

  async updatePreferences(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const updateData = req.body;

      const preferences = await NotificationRepository.updatePreferences(userId, updateData);

      return res.json({
        success: true,
        message: 'Preferences updated successfully',
        data: { preferences }
      });
    } catch (err) {
      next(err);
    }
  }

  async registerPushToken(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const { endpoint, keys, deviceType } = req.body;

      if (!endpoint) {
        return res.status(400).json({ success: false, message: 'Device token endpoint required' });
      }

      const tokenDoc = await NotificationRepository.saveDeviceToken(userId, { endpoint, keys, deviceType });

      return res.json({
        success: true,
        message: 'Device push subscription registered',
        data: { tokenDoc }
      });
    } catch (err) {
      next(err);
    }
  }

  async triggerDemoNotification(req, res, next) {
    try {
      const userId = req.user.id || req.user.username;
      const { type = 'ACHIEVEMENT', title, message } = req.body;

      let notification;
      if (type === 'ACHIEVEMENT') {
        notification = await NotificationService.triggerAchievement(userId, title || 'Array Master', 250);
      } else if (type === 'REVISION_DUE') {
        notification = await NotificationService.triggerRevisionDue(userId, 5);
      } else if (type === 'ROOM_INVITATION') {
        notification = await NotificationService.triggerRoomInvite(userId, title || 'Amazon Prep Room', 'room_amazon_101', 'Alex');
      } else if (type === 'STREAK_WARNING') {
        notification = await NotificationService.triggerStreakWarning(userId, 15);
      } else {
        notification = await NotificationService.sendNotification(userId, {
          type,
          title: title || '🎉 Stage 12 Event System Active',
          message: message || 'Realtime enterprise notification pipeline running smoothly!',
          category: 'general'
        });
      }

      return res.json({
        success: true,
        message: 'Demo notification dispatched via Socket.IO & DB',
        data: { notification }
      });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new NotificationController();
