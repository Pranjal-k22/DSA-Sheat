const express = require('express');
const router = express.Router();
const companyController = require('../controllers/CompanyController');
const optionalAuth = require('../middleware/optionalAuth');

router.use(optionalAuth);

router.get('/', (req, res, next) => companyController.getCompanies(req, res, next));
router.get('/:slug/dashboard', (req, res, next) => companyController.getCompanyDashboard(req, res, next));
router.post('/interview-experience', (req, res, next) => companyController.submitInterviewExperience(req, res, next));

module.exports = router;
