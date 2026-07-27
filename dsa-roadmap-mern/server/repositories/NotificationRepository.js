const Notification = require('../models/Notification');
const NotificationPreference = require('../models/NotificationPreference');
const Reminder = require('../models/Reminder');
const Announcement = require('../models/Announcement');
const DeviceToken = require('../models/DeviceToken');

class NotificationRepository {
  // Notifications
  async getNotifications(userId, { limit = 20, page = 1, filter = 'ALL' }) {
    const query = { userId };
    if (filter === 'UNREAD') {
      query.read = false;
    }

    const skip = (page - 1) * limit;
    const [notifications, total, unreadCount] = await Promise.all([
      Notification.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Notification.countDocuments(query),
      Notification.countDocuments({ userId, read: false })
    ]);

    return { notifications, total, unreadCount, page, limit };
  }

  async createNotification(data) {
    return await Notification.create(data);
  }

  async markAsRead(userId, ids = []) {
    if (ids && ids.length > 0) {
      await Notification.updateMany({ userId, _id: { $in: ids } }, { $set: { read: true } });
    }
    return this.getUnreadCount(userId);
  }

  async markAllAsRead(userId) {
    await Notification.updateMany({ userId, read: false }, { $set: { read: true } });
    return 0;
  }

  async deleteNotification(userId, notificationId) {
    return await Notification.deleteOne({ userId, _id: notificationId });
  }

  async getUnreadCount(userId) {
    return await Notification.countDocuments({ userId, read: false });
  }

  // Preferences
  async getPreferences(userId) {
    let pref = await NotificationPreference.findOne({ userId }).lean();
    if (!pref) {
      pref = await NotificationPreference.create({ userId });
      pref = pref.toObject();
    }
    return pref;
  }

  async updatePreferences(userId, updateData) {
    let pref = await NotificationPreference.findOne({ userId });
    if (!pref) {
      pref = new NotificationPreference({ userId, ...updateData });
    } else {
      if (updateData.emailNotifications !== undefined) pref.emailNotifications = updateData.emailNotifications;
      if (updateData.browserPushNotifications !== undefined) pref.browserPushNotifications = updateData.browserPushNotifications;
      if (updateData.categories) {
        pref.categories = { ...pref.categories, ...updateData.categories };
      }
    }
    return await pref.save();
  }

  // Reminders
  async getReminders(userId) {
    return await Reminder.find({ userId, status: 'PENDING' }).sort({ scheduledFor: 1 }).lean();
  }

  async createReminder(userId, reminderData) {
    return await Reminder.create({ userId, ...reminderData });
  }

  async getPendingDueReminders() {
    return await Reminder.find({
      status: 'PENDING',
      scheduledFor: { $lte: new Date() }
    }).limit(50);
  }

  async updateReminderStatus(reminderId, status) {
    return await Reminder.findByIdAndUpdate(reminderId, { status }, { new: true });
  }

  // Device Tokens
  async saveDeviceToken(userId, { endpoint, keys, deviceType }) {
    return await DeviceToken.findOneAndUpdate(
      { userId, endpoint },
      { keys, deviceType, lastUsedAt: new Date() },
      { upsert: true, new: true }
    );
  }

  async getDeviceTokens(userId) {
    return await DeviceToken.find({ userId }).lean();
  }
}

module.exports = new NotificationRepository();
