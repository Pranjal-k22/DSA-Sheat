const express = require('express');
const router = express.Router();
const Note = require('../models/Note');
const { protect } = require('../middleware/authMiddleware');

const mockNotesStore = {}; // { username: { problemId: noteObj } }

// @route GET /api/notes
router.get('/', protect, async (req, res) => {
  const username = req.user.username;
  try {
    const docs = await Note.find({ userId: username });
    const notesMap = {};
    docs.forEach(doc => {
      notesMap[doc.problemId] = { content: doc.content, timeComp: doc.timeComp, spaceComp: doc.spaceComp };
    });
    res.json(notesMap);
  } catch (err) {
    res.json(mockNotesStore[username] || {});
  }
});

// @route POST /api/notes/update
router.post('/update', protect, async (req, res) => {
  const username = req.user.username;
  const { problemId, content, timeComp, spaceComp } = req.body;

  if (!problemId) {
    return res.status(400).json({ message: 'problemId is required' });
  }

  try {
    await Note.findOneAndUpdate(
      { userId: username, problemId },
      { content: content || '', timeComp: timeComp || 'O(N)', spaceComp: spaceComp || 'O(1)' },
      { upsert: true, new: true }
    );
  } catch (err) {
    if (!mockNotesStore[username]) mockNotesStore[username] = {};
    mockNotesStore[username][problemId] = { content, timeComp, spaceComp };
  }

  res.json({ success: true, problemId, content, timeComp, spaceComp });
});

module.exports = router;
