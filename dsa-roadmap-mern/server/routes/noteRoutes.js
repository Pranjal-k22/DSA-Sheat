const express = require('express');
const router = express.Router();
const noteController = require('../controllers/NoteController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', (req, res, next) => noteController.getNotes(req, res, next));
router.post('/update', (req, res, next) => noteController.saveNote(req, res, next));

module.exports = router;
