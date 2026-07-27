const express = require('express');
const router = express.Router();
const Timer = require('../models/Timer');
const { protect } = require('../middleware/authMiddleware');

const mockTimerStore = {}; // { username: { problemId: seconds } }

// @route GET /api/timers
router.get('/', protect, async (req, res) => {
  const username = req.user.username;
  try {
    const docs = await Timer.find({ userId: username });
    const timerMap = {};
    docs.forEach(doc => { timerMap[doc.problemId] = doc.seconds; });
    res.json(timerMap);
  } catch (err) {
    res.json(mockTimerStore[username] || {});
  }
});

// @route POST /api/timers/update
router.post('/update', protect, async (req, res) => {
  const username = req.user.username;
  const { problemId, seconds } = req.body;

  if (!problemId) {
    return res.status(400).json({ message: 'problemId is required' });
  }

  try {
    await Timer.findOneAndUpdate(
      { userId: username, problemId },
      { seconds: seconds || 0 },
      { upsert: true, new: true }
    );
  } catch (err) {
    if (!mockTimerStore[username]) mockTimerStore[username] = {};
    mockTimerStore[username][problemId] = seconds;
  }

  res.json({ success: true, problemId, seconds });
});

module.exports = router;
