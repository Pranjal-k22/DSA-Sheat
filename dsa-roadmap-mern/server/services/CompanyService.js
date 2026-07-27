const companyRepository = require('../repositories/CompanyRepository');
const Progress = require('../models/Progress');
const { ValidationError, NotFoundError } = require('../errors/AppError');

class CompanyService {
  async getCompanies() {
    const list = await companyRepository.getAllCompanies();
    if (!list || list.length === 0) {
      // Default company list fallback
      return [
        { name: 'Google', slug: 'google', tier: 'FAANG', logo: '🌐', problemCount: 45 },
        { name: 'Amazon', slug: 'amazon', tier: 'FAANG', logo: '📦', problemCount: 60 },
        { name: 'Meta', slug: 'meta', tier: 'FAANG', logo: '♾️', problemCount: 50 },
        { name: 'Microsoft', slug: 'microsoft', tier: 'FAANG', logo: '🪟', problemCount: 55 },
        { name: 'Apple', slug: 'apple', tier: 'FAANG', logo: '🍏', problemCount: 35 },
        { name: 'Uber', slug: 'uber', tier: 'Unicorn', logo: '🚗', problemCount: 30 },
        { name: 'Netflix', slug: 'netflix', tier: 'FAANG', logo: '🍿', problemCount: 25 }
      ];
    }
    return list;
  }

  async getCompanyDashboard(userId, companySlug) {
    if (!companySlug) throw new ValidationError('Company slug is required');

    const { taggedProblems } = await companyRepository.getCompanyProblems(companySlug);
    const solvedDocs = await Progress.find({
      userId,
      status: { $in: ['SOLVED', 'completed', 'OPTIMIZED', 'MASTERED'] }
    }).select('problemId problemSlug').lean();

    const solvedSet = new Set(solvedDocs.map(d => d.problemId).concat(solvedDocs.map(d => d.problemSlug)));

    const totalCompanyProblems = taggedProblems.length || 20; // Fallback denominator
    const solvedCompanyProblems = taggedProblems.filter(p => solvedSet.has(p.slug) || solvedSet.has(p.legacyId)).length;

    const readinessScore = Math.min(100, Math.round((solvedCompanyProblems / totalCompanyProblems) * 100));

    const experiences = await companyRepository.getInterviewExperiences(companySlug);

    return {
      companySlug,
      metrics: {
        totalProblems: totalCompanyProblems,
        solvedProblems: solvedCompanyProblems,
        remainingProblems: Math.max(0, totalCompanyProblems - solvedCompanyProblems),
        readinessScore
      },
      problems: taggedProblems,
      experiences
    };
  }

  async submitInterviewExperience(data) {
    if (!data.companySlug) throw new ValidationError('Company slug is required');
    return await companyRepository.createInterviewExperience(data);
  }
}

module.exports = new CompanyService();
