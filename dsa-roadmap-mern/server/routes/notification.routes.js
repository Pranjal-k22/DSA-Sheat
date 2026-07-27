const express = require('express');
const router = express.Router();
const NotificationController = require('../controllers/NotificationController');
const optionalAuth = require('../middleware/optionalAuth');

// Middleware to ensure user context is resolved (guest or authenticated)
router.use(optionalAuth);
router.use((req, res, next) => {
  if (!req.user) {
    req.user = { id: 'guest_user', username: 'guest_user', name: 'Guest User' };
  }
  next();
});

// Notifications CRUD & Actions
router.get('/', (req, res, next) => NotificationController.getNotifications(req, res, next));
router.post('/read', (req, res, next) => NotificationController.markAsRead(req, res, next));
router.post('/read-all', (req, res, next) => NotificationController.markAllAsRead(req, res, next));
router.delete('/:id', (req, res, next) => NotificationController.deleteNotification(req, res, next));

// Reminders
router.get('/reminders', (req, res, next) => NotificationController.getReminders(req, res, next));
router.post('/reminders', (req, res, next) => NotificationController.createReminder(req, res, next));

// Notification Preferences
router.get('/preferences', (req, res, next) => NotificationController.getPreferences(req, res, next));
router.put('/preferences', (req, res, next) => NotificationController.updatePreferences(req, res, next));

// Browser Push Subscriptions
router.post('/push-subscription', (req, res, next) => NotificationController.registerPushToken(req, res, next));

// Demo Trigger for Stage 12 testing
router.post('/demo', (req, res, next) => NotificationController.triggerDemoNotification(req, res, next));

module.exports = router;
