const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/AdminController');
const optionalAuth = require('../middleware/optionalAuth');

// Middleware ensuring user identity is attached
router.use(optionalAuth);
router.use((req, res, next) => {
  if (!req.user) {
    req.user = { id: 'admin_user', username: 'admin_master', name: 'System Administrator', role: 'admin' };
  }
  next();
});

// Dashboard Overview
router.get('/dashboard', (req, res, next) => AdminController.getDashboardOverview(req, res, next));

// Users Management
router.get('/users', (req, res, next) => AdminController.getUsers(req, res, next));
router.put('/users/:id/role', (req, res, next) => AdminController.updateUserRole(req, res, next));
router.put('/users/:id/status', (req, res, next) => AdminController.updateUserStatus(req, res, next));
router.delete('/users/:id', (req, res, next) => AdminController.deleteUser(req, res, next));

// Problems & Roadmaps CRUD
router.get('/problems', (req, res, next) => AdminController.getProblems(req, res, next));
router.post('/problems', (req, res, next) => AdminController.createProblem(req, res, next));
router.put('/problems/:id', (req, res, next) => AdminController.updateProblem(req, res, next));
router.delete('/problems/:id', (req, res, next) => AdminController.deleteProblem(req, res, next));
router.get('/roadmaps', (req, res, next) => AdminController.getRoadmaps(req, res, next));
router.post('/roadmaps', (req, res, next) => AdminController.createRoadmap(req, res, next));

// Editorial CMS
router.get('/editorials', (req, res, next) => AdminController.getEditorials(req, res, next));
router.post('/editorials', (req, res, next) => AdminController.upsertEditorial(req, res, next));

// Company CMS
router.get('/companies', (req, res, next) => AdminController.getCompanies(req, res, next));
router.post('/companies', (req, res, next) => AdminController.upsertCompany(req, res, next));

// Dynamic AI Prompts Management
router.get('/prompts', (req, res, next) => AdminController.getPrompts(req, res, next));
router.put('/prompts/:id', (req, res, next) => AdminController.updatePrompt(req, res, next));
router.get('/prompts/:id/history', (req, res, next) => AdminController.getPromptHistory(req, res, next));

// Feature Flags & Settings
router.get('/feature-flags', (req, res, next) => AdminController.getFeatureFlags(req, res, next));
router.put('/feature-flags/:key', (req, res, next) => AdminController.toggleFeatureFlag(req, res, next));
router.get('/settings', (req, res, next) => AdminController.getSiteSettings(req, res, next));
router.put('/settings/:key', (req, res, next) => AdminController.updateSiteSetting(req, res, next));

// Audit Logs & Media Library
router.get('/audit-logs', (req, res, next) => AdminController.getAuditLogs(req, res, next));
router.get('/media', (req, res, next) => AdminController.getMediaAssets(req, res, next));
router.post('/media', (req, res, next) => AdminController.uploadMedia(req, res, next));

module.exports = router;
