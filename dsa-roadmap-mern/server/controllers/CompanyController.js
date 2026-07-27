const companyService = require('../services/CompanyService');
const { sendSuccess } = require('../utils/response');

class CompanyController {
  async getCompanies(req, res, next) {
    try {
      const companies = await companyService.getCompanies();
      sendSuccess(res, 200, 'Company catalog retrieved', { companies });
    } catch (err) {
      next(err);
    }
  }

  async getCompanyDashboard(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { slug } = req.params;
      const dashboard = await companyService.getCompanyDashboard(userId, slug);
      sendSuccess(res, 200, 'Company readiness dashboard retrieved', dashboard);
    } catch (err) {
      next(err);
    }
  }

  async submitInterviewExperience(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const experience = await companyService.submitInterviewExperience({ ...req.body, userId });
      sendSuccess(res, 201, 'Interview experience submitted successfully', { experience });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new CompanyController();
