const express = require('express');
const router = express.Router();
const timerController = require('../controllers/TimerController');
const optionalAuth = require('../middleware/optionalAuth');

router.use(optionalAuth);

router.get('/', (req, res, next) => timerController.getTimers(req, res, next));
router.post('/start', (req, res, next) => timerController.startTimer(req, res, next));
router.post('/pause', (req, res, next) => timerController.pauseTimer(req, res, next));
router.post('/stop', (req, res, next) => timerController.stopTimer(req, res, next));
router.post('/reset', (req, res, next) => timerController.resetTimer(req, res, next));
router.post('/sync', (req, res, next) => timerController.updateTimer(req, res, next));
router.post('/update', (req, res, next) => timerController.updateTimer(req, res, next));
router.get('/history', (req, res, next) => timerController.getHistory(req, res, next));

module.exports = router;
