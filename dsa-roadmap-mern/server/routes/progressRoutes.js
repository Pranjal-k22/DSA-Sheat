const express = require('express');
const router = express.Router();
const progressController = require('../controllers/ProgressController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', (req, res, next) => progressController.getProgress(req, res, next));
router.post('/update', (req, res, next) => progressController.updateProgress(req, res, next));

module.exports = router;
