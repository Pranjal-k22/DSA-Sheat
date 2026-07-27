const express = require('express');
const router = express.Router();
const roadmapController = require('../controllers/RoadmapController');
const optionalAuth = require('../middleware/optionalAuth');

// Public Roadmap & Problem Search Endpoints
router.get('/roadmaps', (req, res, next) => roadmapController.getRoadmaps(req, res, next));
router.get('/roadmaps/:slug', (req, res, next) => roadmapController.getRoadmapBySlug(req, res, next));
router.get('/problems', (req, res, next) => roadmapController.getProblems(req, res, next));
router.get('/problems/:slug', (req, res, next) => roadmapController.getProblemBySlug(req, res, next));
router.get('/companies', (req, res, next) => roadmapController.getCompanies(req, res, next));
router.get('/tags', (req, res, next) => roadmapController.getTags(req, res, next));

// Bookmarks & Favorites (Support both logged-in users & guest sessions via optionalAuth)
router.use(optionalAuth);

router.post('/bookmarks', (req, res, next) => roadmapController.toggleBookmark(req, res, next));
router.get('/bookmarks', (req, res, next) => roadmapController.getBookmarks(req, res, next));
router.post('/favorites', (req, res, next) => roadmapController.toggleFavorite(req, res, next));
router.get('/favorites', (req, res, next) => roadmapController.getFavorites(req, res, next));

module.exports = router;
