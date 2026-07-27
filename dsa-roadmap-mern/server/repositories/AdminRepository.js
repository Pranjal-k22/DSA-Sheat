const User = require('../models/User');
const Problem = require('../models/Problem');
const Roadmap = require('../models/Roadmap');
const Section = require('../models/Section');
const ProblemEditorial = require('../models/ProblemEditorial');
const Company = require('../models/Company');
const CompanySheet = require('../models/CompanySheet');
const PromptTemplate = require('../models/PromptTemplate');
const PromptHistory = require('../models/PromptHistory');
const Announcement = require('../models/Announcement');
const MediaAsset = require('../models/MediaAsset');
const FeatureFlag = require('../models/FeatureFlag');
const SiteSetting = require('../models/SiteSetting');
const AdminAudit = require('../models/AdminAudit');

class AdminRepository {
  // Metrics & Dashboard Overview
  async getDashboardStats() {
    const [
      totalUsers,
      totalProblems,
      totalRoadmaps,
      totalCompanies,
      totalPromptTemplates,
      totalMediaAssets,
      activeFlags,
      recentAudits
    ] = await Promise.all([
      User.countDocuments(),
      Problem.countDocuments(),
      Roadmap.countDocuments(),
      Company.countDocuments(),
      PromptTemplate.countDocuments(),
      MediaAsset.countDocuments(),
      FeatureFlag.countDocuments({ enabled: true }),
      AdminAudit.find().sort({ createdAt: -1 }).limit(10).lean()
    ]);

    return {
      totalUsers,
      totalProblems,
      totalRoadmaps,
      totalCompanies,
      totalPromptTemplates,
      totalMediaAssets,
      activeFlags,
      recentAudits
    };
  }

  // Users Management
  async getUsers({ page = 1, limit = 20, search = '' }) {
    const query = {};
    if (search) {
      query.$or = [
        { name: new RegExp(search, 'i') },
        { username: new RegExp(search, 'i') },
        { email: new RegExp(search, 'i') }
      ];
    }
    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      User.find(query).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      User.countDocuments(query)
    ]);
    return { users, total, page, limit };
  }

  async updateUserRole(userId, role) {
    return await User.findByIdAndUpdate(userId, { role }, { new: true }).select('-password');
  }

  async updateUserStatus(userId, status) {
    return await User.findByIdAndUpdate(userId, { status }, { new: true }).select('-password');
  }

  async deleteUser(userId) {
    return await User.findByIdAndDelete(userId);
  }

  // Problems CRUD
  async getProblems({ page = 1, limit = 20, search = '', difficulty = '' }) {
    const query = {};
    if (search) {
      query.$or = [
        { title: new RegExp(search, 'i') },
        { problemSlug: new RegExp(search, 'i') }
      ];
    }
    if (difficulty) query.difficulty = difficulty;

    const skip = (page - 1) * limit;
    const [problems, total] = await Promise.all([
      Problem.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Problem.countDocuments(query)
    ]);
    return { problems, total, page, limit };
  }

  async createProblem(problemData) {
    return await Problem.create(problemData);
  }

  async updateProblem(id, updateData) {
    return await Problem.findByIdAndUpdate(id, updateData, { new: true });
  }

  async deleteProblem(id) {
    return await Problem.findByIdAndDelete(id);
  }

  // Roadmaps & Sections CRUD
  async getRoadmaps() {
    return await Roadmap.find().lean();
  }

  async createRoadmap(roadmapData) {
    return await Roadmap.create(roadmapData);
  }

  async updateRoadmap(id, updateData) {
    return await Roadmap.findByIdAndUpdate(id, updateData, { new: true });
  }

  // Editorials CMS
  async getEditorials({ page = 1, limit = 20, search = '' }) {
    const query = {};
    if (search) {
      query.$or = [
        { problemTitle: new RegExp(search, 'i') },
        { problemSlug: new RegExp(search, 'i') }
      ];
    }
    const skip = (page - 1) * limit;
    const [editorials, total] = await Promise.all([
      ProblemEditorial.find(query).sort({ updatedAt: -1 }).skip(skip).limit(limit).lean(),
      ProblemEditorial.countDocuments(query)
    ]);
    return { editorials, total, page, limit };
  }

  async upsertEditorial(problemSlug, editorialData) {
    return await ProblemEditorial.findOneAndUpdate(
      { problemSlug },
      { problemSlug, ...editorialData },
      { upsert: true, new: true }
    );
  }

  // Companies CMS
  async getCompanies() {
    return await Company.find().lean();
  }

  async upsertCompany(companySlug, data) {
    return await Company.findOneAndUpdate(
      { companySlug },
      { companySlug, ...data },
      { upsert: true, new: true }
    );
  }

  // AI Prompt Templates
  async getPromptTemplates() {
    return await PromptTemplate.find().sort({ category: 1, key: 1 }).lean();
  }

  async updatePromptTemplate(id, updateData, adminUser = 'admin') {
    const existing = await PromptTemplate.findById(id);
    if (!existing) return null;

    // Save snapshot in PromptHistory
    await PromptHistory.create({
      templateId: existing._id,
      key: existing.key,
      version: existing.version,
      systemPrompt: existing.systemPrompt,
      userPromptTemplate: existing.userPromptTemplate,
      editedBy: adminUser
    });

    existing.systemPrompt = updateData.systemPrompt || existing.systemPrompt;
    existing.userPromptTemplate = updateData.userPromptTemplate || existing.userPromptTemplate;
    if (updateData.temperature !== undefined) existing.temperature = updateData.temperature;
    if (updateData.maxTokens !== undefined) existing.maxTokens = updateData.maxTokens;
    existing.version += 1;

    return await existing.save();
  }

  async getPromptHistory(templateId) {
    return await PromptHistory.find({ templateId }).sort({ version: -1 }).lean();
  }

  // Feature Flags & Settings
  async getFeatureFlags() {
    return await FeatureFlag.find().lean();
  }

  async toggleFeatureFlag(key, enabled) {
    return await FeatureFlag.findOneAndUpdate({ key }, { enabled }, { upsert: true, new: true });
  }

  async getSiteSettings() {
    return await SiteSetting.find().lean();
  }

  async updateSiteSetting(key, value) {
    return await SiteSetting.findOneAndUpdate({ key }, { value }, { upsert: true, new: true });
  }

  // Audit Logs
  async createAuditLog(data) {
    return await AdminAudit.create(data);
  }

  async getAuditLogs({ limit = 50, page = 1 }) {
    const skip = (page - 1) * limit;
    const [logs, total] = await Promise.all([
      AdminAudit.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      AdminAudit.countDocuments()
    ]);
    return { logs, total, page, limit };
  }

  // Media Library
  async getMediaAssets() {
    return await MediaAsset.find().sort({ createdAt: -1 }).lean();
  }

  async saveMediaAsset(data) {
    return await MediaAsset.create(data);
  }
}

module.exports = new AdminRepository();
