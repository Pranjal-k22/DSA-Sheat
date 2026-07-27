const express = require('express');
const router = express.Router();
const NotificationController = require('../controllers/NotificationController');
const authMiddleware = require('../middleware/authMiddleware');

// All notification routes are protected by authMiddleware
router.use(authMiddleware);

// Notifications CRUD & Actions
router.get('/', NotificationController.getNotifications);
router.post('/read', NotificationController.markAsRead);
router.post('/read-all', NotificationController.markAllAsRead);
router.delete('/:id', NotificationController.deleteNotification);

// Reminders
router.get('/reminders', NotificationController.getReminders);
router.post('/reminders', NotificationController.createReminder);

// Notification Preferences
router.get('/preferences', NotificationController.getPreferences);
router.put('/preferences', NotificationController.updatePreferences);

// Browser Push Subscriptions
router.post('/push-subscription', NotificationController.registerPushToken);

// Demo Trigger for Stage 12 testing
router.post('/demo', NotificationController.triggerDemoNotification);

module.exports = router;
