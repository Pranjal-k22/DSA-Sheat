const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/AnalyticsController');
const optionalAuth = require('../middleware/optionalAuth');

router.use(optionalAuth);

router.get('/dashboard', (req, res, next) => analyticsController.getDashboard(req, res, next));
router.get('/recommendations', (req, res, next) => analyticsController.getRecommendations(req, res, next));
router.post('/goals', (req, res, next) => analyticsController.updateGoals(req, res, next));

module.exports = router;
