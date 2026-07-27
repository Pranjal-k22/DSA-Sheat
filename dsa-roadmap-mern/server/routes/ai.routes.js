const express = require('express');
const router = express.Router();
const aiController = require('../controllers/AIController');
const optionalAuth = require('../middleware/optionalAuth');

router.use(optionalAuth);

router.post('/chat', (req, res, next) => aiController.chat(req, res, next));
router.post('/hints', (req, res, next) => aiController.getHints(req, res, next));
router.post('/explain', (req, res, next) => aiController.explainTopic(req, res, next));
router.post('/study-plan', (req, res, next) => aiController.generateStudyPlan(req, res, next));
router.post('/review-code', (req, res, next) => aiController.reviewCode(req, res, next));
router.post('/flashcards', (req, res, next) => aiController.generateFlashcards(req, res, next));

module.exports = router;
