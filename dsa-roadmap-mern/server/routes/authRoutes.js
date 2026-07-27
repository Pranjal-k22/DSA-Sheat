const express = require('express');
const router = express.Router();
const v1AuthRoutes = require('./auth.routes');

// Delegate legacy /api/auth routes directly to /api/v1/auth routes
router.use('/', v1AuthRoutes);

module.exports = router;
