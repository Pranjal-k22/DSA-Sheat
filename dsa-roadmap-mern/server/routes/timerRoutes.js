const express = require('express');
const router = express.Router();
const timerController = require('../controllers/TimerController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', (req, res, next) => timerController.getTimers(req, res, next));
router.post('/update', (req, res, next) => timerController.updateTimer(req, res, next));

module.exports = router;
