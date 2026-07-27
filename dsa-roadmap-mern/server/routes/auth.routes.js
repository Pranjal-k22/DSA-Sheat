const express = require('express');
const router = express.Router();
const authController = require('../controllers/AuthController');
const authenticate = require('../middleware/authenticate');
const guestAuth = require('../middleware/guestAuth');

// Public Authentication Endpoints
router.post('/register', (req, res, next) => authController.register(req, res, next));
router.post('/login', (req, res, next) => authController.login(req, res, next));
router.post('/google', (req, res, next) => authController.googleLogin(req, res, next));
router.post('/guest', (req, res, next) => authController.guestLogin(req, res, next));
router.post('/refresh', (req, res, next) => authController.refresh(req, res, next));
router.post('/logout', (req, res, next) => authController.logout(req, res, next));

// Password & Email Verification Endpoints
router.post('/verify-email', (req, res, next) => authController.verifyEmail(req, res, next));
router.post('/resend-verification', (req, res, next) => authController.resendVerification(req, res, next));
router.post('/forgot-password', (req, res, next) => authController.forgotPassword(req, res, next));
router.post('/reset-password', (req, res, next) => authController.resetPassword(req, res, next));

// Protected Endpoints (Require valid Access Token)
router.use(authenticate);

router.get('/me', (req, res, next) => authController.getCurrentUser(req, res, next));
router.put('/profile', (req, res, next) => authController.updateProfile(req, res, next));
router.post('/logout-all', (req, res, next) => authController.logoutAll(req, res, next));
router.get('/sessions', (req, res, next) => authController.getSessions(req, res, next));
router.delete('/sessions/:sessionId', (req, res, next) => authController.revokeSession(req, res, next));
router.delete('/account', (req, res, next) => authController.deleteAccount(req, res, next));

// Guest-only Upgrade Endpoint
router.post('/upgrade-guest', guestAuth, (req, res, next) => authController.upgradeGuest(req, res, next));

module.exports = router;
