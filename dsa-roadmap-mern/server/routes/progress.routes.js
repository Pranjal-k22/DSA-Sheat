const express = require('express');
const router = express.Router();
const progressController = require('../controllers/ProgressController');
const optionalAuth = require('../middleware/optionalAuth');

router.use(optionalAuth);

router.get('/', (req, res, next) => progressController.getProgressDetails(req, res, next));
router.post('/update', (req, res, next) => progressController.updateProgress(req, res, next));
router.put('/update', (req, res, next) => progressController.updateProgress(req, res, next));
router.post('/:problemSlug/event', (req, res, next) => progressController.recordEvent(req, res, next));
router.get('/revisions', (req, res, next) => progressController.getDueRevisions(req, res, next));

module.exports = router;
