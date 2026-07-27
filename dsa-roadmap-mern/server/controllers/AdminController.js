const AdminRepository = require('../repositories/AdminRepository');
const AdminService = require('../services/AdminService');

class AdminController {
  async getDashboardOverview(req, res, next) {
    try {
      const stats = await AdminRepository.getDashboardStats();
      return res.json({
        success: true,
        data: {
          stats,
          serverHealth: {
            status: 'HEALTHY',
            uptimeSeconds: process.uptime(),
            memoryUsage: process.memoryUsage(),
            nodeVersion: process.version
          }
        }
      });
    } catch (err) {
      next(err);
    }
  }

  // Users Management
  async getUsers(req, res, next) {
    try {
      const { page = 1, limit = 20, search = '' } = req.query;
      const data = await AdminRepository.getUsers({
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        search
      });
      return res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  async updateUserRole(req, res, next) {
    try {
      const { id } = req.params;
      const { role } = req.body;
      const updatedUser = await AdminRepository.updateUserRole(id, role);
      await AdminService.logAdminAction(req.user, 'UPDATE_USER_ROLE', 'User', id, null, { role }, req.ip);

      return res.json({ success: true, message: 'User role updated', data: { user: updatedUser } });
    } catch (err) {
      next(err);
    }
  }

  async updateUserStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const updatedUser = await AdminRepository.updateUserStatus(id, status);
      await AdminService.logAdminAction(req.user, 'UPDATE_USER_STATUS', 'User', id, null, { status }, req.ip);

      return res.json({ success: true, message: `User status changed to ${status}`, data: { user: updatedUser } });
    } catch (err) {
      next(err);
    }
  }

  async deleteUser(req, res, next) {
    try {
      const { id } = req.params;
      await AdminRepository.deleteUser(id);
      await AdminService.logAdminAction(req.user, 'DELETE_USER', 'User', id, null, null, req.ip);

      return res.json({ success: true, message: 'User deleted' });
    } catch (err) {
      next(err);
    }
  }

  // Problems CRUD
  async getProblems(req, res, next) {
    try {
      const { page = 1, limit = 20, search = '', difficulty = '' } = req.query;
      const data = await AdminRepository.getProblems({
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        search,
        difficulty
      });
      return res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  async createProblem(req, res, next) {
    try {
      const problem = await AdminRepository.createProblem(req.body);
      await AdminService.logAdminAction(req.user, 'CREATE_PROBLEM', 'Problem', problem._id, null, req.body, req.ip);
      return res.status(201).json({ success: true, message: 'Problem created', data: { problem } });
    } catch (err) {
      next(err);
    }
  }

  async updateProblem(req, res, next) {
    try {
      const { id } = req.params;
      const problem = await AdminRepository.updateProblem(id, req.body);
      await AdminService.logAdminAction(req.user, 'UPDATE_PROBLEM', 'Problem', id, null, req.body, req.ip);
      return res.json({ success: true, message: 'Problem updated', data: { problem } });
    } catch (err) {
      next(err);
    }
  }

  async deleteProblem(req, res, next) {
    try {
      const { id } = req.params;
      await AdminRepository.deleteProblem(id);
      await AdminService.logAdminAction(req.user, 'DELETE_PROBLEM', 'Problem', id, null, null, req.ip);
      return res.json({ success: true, message: 'Problem deleted' });
    } catch (err) {
      next(err);
    }
  }

  // Roadmaps CRUD
  async getRoadmaps(req, res, next) {
    try {
      const roadmaps = await AdminRepository.getRoadmaps();
      return res.json({ success: true, data: { roadmaps } });
    } catch (err) {
      next(err);
    }
  }

  async createRoadmap(req, res, next) {
    try {
      const roadmap = await AdminRepository.createRoadmap(req.body);
      await AdminService.logAdminAction(req.user, 'CREATE_ROADMAP', 'Roadmap', roadmap._id, null, req.body, req.ip);
      return res.status(201).json({ success: true, message: 'Roadmap created', data: { roadmap } });
    } catch (err) {
      next(err);
    }
  }

  // Editorial CMS
  async getEditorials(req, res, next) {
    try {
      const { page = 1, limit = 20, search = '' } = req.query;
      const data = await AdminRepository.getEditorials({ page: parseInt(page, 10), limit: parseInt(limit, 10), search });
      return res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  async upsertEditorial(req, res, next) {
    try {
      const { problemSlug, ...editorialData } = req.body;
      const editorial = await AdminRepository.upsertEditorial(problemSlug, editorialData);
      await AdminService.logAdminAction(req.user, 'UPSERT_EDITORIAL', 'ProblemEditorial', problemSlug, null, req.body, req.ip);
      return res.json({ success: true, message: 'Editorial saved', data: { editorial } });
    } catch (err) {
      next(err);
    }
  }

  // Companies CMS
  async getCompanies(req, res, next) {
    try {
      const companies = await AdminRepository.getCompanies();
      return res.json({ success: true, data: { companies } });
    } catch (err) {
      next(err);
    }
  }

  async upsertCompany(req, res, next) {
    try {
      const { companySlug, ...data } = req.body;
      const company = await AdminRepository.upsertCompany(companySlug, data);
      await AdminService.logAdminAction(req.user, 'UPSERT_COMPANY', 'Company', companySlug, null, req.body, req.ip);
      return res.json({ success: true, message: 'Company saved', data: { company } });
    } catch (err) {
      next(err);
    }
  }

  // AI Prompt Templates
  async getPrompts(req, res, next) {
    try {
      const prompts = await AdminRepository.getPromptTemplates();
      return res.json({ success: true, data: { prompts } });
    } catch (err) {
      next(err);
    }
  }

  async updatePrompt(req, res, next) {
    try {
      const { id } = req.params;
      const adminName = req.user?.username || req.user?.name || 'admin';
      const prompt = await AdminRepository.updatePromptTemplate(id, req.body, adminName);
      await AdminService.logAdminAction(req.user, 'UPDATE_PROMPT_TEMPLATE', 'PromptTemplate', id, null, req.body, req.ip);
      return res.json({ success: true, message: 'Prompt template updated & snapshot saved', data: { prompt } });
    } catch (err) {
      next(err);
    }
  }

  async getPromptHistory(req, res, next) {
    try {
      const { id } = req.params;
      const history = await AdminRepository.getPromptHistory(id);
      return res.json({ success: true, data: { history } });
    } catch (err) {
      next(err);
    }
  }

  // Feature Flags & Settings
  async getFeatureFlags(req, res, next) {
    try {
      const flags = await AdminRepository.getFeatureFlags();
      return res.json({ success: true, data: { flags } });
    } catch (err) {
      next(err);
    }
  }

  async toggleFeatureFlag(req, res, next) {
    try {
      const { key } = req.params;
      const { enabled } = req.body;
      const flag = await AdminRepository.toggleFeatureFlag(key, enabled);
      await AdminService.logAdminAction(req.user, 'TOGGLE_FEATURE_FLAG', 'FeatureFlag', key, null, { enabled }, req.ip);
      return res.json({ success: true, message: `Feature flag '${key}' set to ${enabled}`, data: { flag } });
    } catch (err) {
      next(err);
    }
  }

  async getSiteSettings(req, res, next) {
    try {
      const settings = await AdminRepository.getSiteSettings();
      return res.json({ success: true, data: { settings } });
    } catch (err) {
      next(err);
    }
  }

  async updateSiteSetting(req, res, next) {
    try {
      const { key } = req.params;
      const { value } = req.body;
      const setting = await AdminRepository.updateSiteSetting(key, value);
      await AdminService.logAdminAction(req.user, 'UPDATE_SITE_SETTING', 'SiteSetting', key, null, { value }, req.ip);
      return res.json({ success: true, message: `Setting '${key}' updated`, data: { setting } });
    } catch (err) {
      next(err);
    }
  }

  // Audit Logs
  async getAuditLogs(req, res, next) {
    try {
      const { page = 1, limit = 50 } = req.query;
      const data = await AdminRepository.getAuditLogs({ page: parseInt(page, 10), limit: parseInt(limit, 10) });
      return res.json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  // Media Library
  async getMediaAssets(req, res, next) {
    try {
      const assets = await AdminRepository.getMediaAssets();
      return res.json({ success: true, data: { assets } });
    } catch (err) {
      next(err);
    }
  }

  async uploadMedia(req, res, next) {
    try {
      const { filename, originalName, mimeType, size, category = 'editorials', url } = req.body;
      const media = await AdminRepository.saveMediaAsset({
        filename: filename || 'asset_' + Date.now() + '.png',
        originalName: originalName || 'editorial_diagram.png',
        mimeType: mimeType || 'image/png',
        size: size || 102400,
        url: url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop',
        category,
        uploadedBy: req.user?.username || 'admin'
      });
      await AdminService.logAdminAction(req.user, 'UPLOAD_MEDIA', 'MediaAsset', media._id, null, { filename, category }, req.ip);

      return res.status(201).json({ success: true, message: 'Media asset saved to library', data: { media } });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new AdminController();
