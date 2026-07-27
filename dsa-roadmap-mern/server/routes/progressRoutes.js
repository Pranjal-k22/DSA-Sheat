const express = require('express');
const router = express.Router();
const Progress = require('../models/Progress');
const { protect } = require('../middleware/authMiddleware');

const mockProgressStore = {}; // { username: { problemId: status } }

// @route GET /api/progress
router.get('/', protect, async (req, res) => {
  const username = req.user.username;
  try {
    const docs = await Progress.find({ userId: username });
    const progressMap = {};
    docs.forEach(doc => { progressMap[doc.problemId] = doc.status; });
    res.json(progressMap);
  } catch (err) {
    res.json(mockProgressStore[username] || {});
  }
});

// @route POST /api/progress/update
router.post('/update', protect, async (req, res) => {
  const username = req.user.username;
  const { problemId, status } = req.body;

  if (!problemId || !status) {
    return res.status(400).json({ message: 'problemId and status are required' });
  }

  try {
    await Progress.findOneAndUpdate(
      { userId: username, problemId },
      { status },
      { upsert: true, new: true }
    );
  } catch (err) {
    if (!mockProgressStore[username]) mockProgressStore[username] = {};
    mockProgressStore[username][problemId] = status;
  }

  res.json({ success: true, problemId, status });
});

module.exports = router;
