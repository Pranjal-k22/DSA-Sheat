const AdminRepository = require('../repositories/AdminRepository');
const PromptTemplate = require('../models/PromptTemplate');
const FeatureFlag = require('../models/FeatureFlag');
const SiteSetting = require('../models/SiteSetting');

class AdminService {
  async logAdminAction(adminUser, action, targetModel, targetId, oldValue = null, newValue = null, ipAddress = '127.0.0.1') {
    try {
      const adminId = adminUser.id || adminUser.username || 'admin';
      const adminUsername = adminUser.username || adminUser.name || 'Admin';

      await AdminRepository.createAuditLog({
        adminId,
        adminUsername,
        action,
        targetModel,
        targetId: String(targetId || ''),
        oldValue,
        newValue,
        ipAddress
      });
    } catch (err) {
      console.error('Failed to log admin action:', err);
    }
  }

  // Seed default Prompt Templates in MongoDB if empty
  async seedDefaultPrompts() {
    try {
      const count = await PromptTemplate.countDocuments();
      if (count > 0) return;

      console.log('🌱 Seeding MongoDB AI Prompt Templates...');
      const defaultPrompts = [
        {
          key: 'AI_MENTOR_CODE_REVIEW',
          name: 'AI Code Reviewer & Complexity Analyzer',
          category: 'code_review',
          systemPrompt: `You are an elite Senior Staff Software Engineer and TakeUForward DSA Mentor. Analyze the candidate's code for Time Complexity, Space Complexity, Edge Cases, Code Cleanliness, and Optimal Pattern recommendations. Output formatted Markdown.`,
          userPromptTemplate: `Problem: {{problemTitle}}\nLanguage: {{language}}\nCode:\n\`\`\`\n{{code}}\n\`\`\``,
          temperature: 0.3,
          maxTokens: 1200
        },
        {
          key: 'AI_STUDY_PLAN_GENERATOR',
          name: 'AI Personalized Study Plan Generator',
          category: 'study_plan',
          systemPrompt: `You are an Expert Technical Recruiter & DSA Study Coach. Create a personalized daily/weekly study roadmap based on user target companies, weak topics, and daily available study hours.`,
          userPromptTemplate: `Target Company: {{targetCompany}}\nAvailable Hours/Day: {{dailyHours}}\nWeak Topics: {{weakTopics}}`,
          temperature: 0.6,
          maxTokens: 1500
        },
        {
          key: 'AI_HINT_GENERATOR',
          name: 'Socratic DSA Problem Hint Generator',
          category: 'hints',
          systemPrompt: `You are a Socratic DSA Tutor. Provide progressive, step-by-step hints without revealing the full solution code immediately. Guide the user to discover the pattern (e.g. Two Pointers, Monotonic Stack, Sliding Window).`,
          userPromptTemplate: `Problem: {{problemTitle}}\nCurrent Thought: {{userThought}}`,
          temperature: 0.5,
          maxTokens: 600
        }
      ];

      await PromptTemplate.insertMany(defaultPrompts);
      console.log('✅ Default AI Prompt Templates seeded in MongoDB.');
    } catch (err) {
      console.error('Error seeding default prompt templates:', err);
    }
  }

  // Seed default Feature Flags & Settings
  async seedDefaultSettings() {
    try {
      const flagCount = await FeatureFlag.countDocuments();
      if (flagCount === 0) {
        await FeatureFlag.insertMany([
          { key: 'REALTIME_STUDY_ROOMS', name: 'Live Collaborative Study Rooms', enabled: true, description: 'Enable multi-user real-time rooms and whiteboard sync' },
          { key: 'AI_MENTOR_CHAT', name: 'AI Mentor Chat & Code Reviewer', enabled: true, description: 'Enable Gemini AI code assistant drawer' },
          { key: 'SPACED_REPETITION', name: 'Spaced Repetition Revision Engine', enabled: true, description: 'Enable scheduled problem revision queueing' }
        ]);
      }

      const settingCount = await SiteSetting.countDocuments();
      if (settingCount === 0) {
        await SiteSetting.insertMany([
          { key: 'SITE_TITLE', value: 'TakeUForward Pattern DSA Roadmap MERN', group: 'general', description: 'Platform Title' },
          { key: 'MAINTENANCE_MODE', value: false, group: 'general', description: 'Enable site maintenance window' },
          { key: 'DEFAULT_REVISION_INTERVAL_DAYS', value: 3, group: 'general', description: 'Default revision cycle days' }
        ]);
      }
    } catch (err) {
      console.error('Error seeding settings:', err);
    }
  }
}

module.exports = new AdminService();
