const express = require('express');
const router = express.Router();
const noteController = require('../controllers/NoteController');
const optionalAuth = require('../middleware/optionalAuth');

router.use(optionalAuth);

router.get('/', (req, res, next) => noteController.getNotes(req, res, next));
router.post('/update', (req, res, next) => noteController.saveNote(req, res, next));
router.put('/update', (req, res, next) => noteController.saveNote(req, res, next));
router.get('/editorials/:problemSlug', (req, res, next) => noteController.getEditorial(req, res, next));
router.get('/solutions/:problemSlug', (req, res, next) => noteController.getSolutions(req, res, next));

module.exports = router;
