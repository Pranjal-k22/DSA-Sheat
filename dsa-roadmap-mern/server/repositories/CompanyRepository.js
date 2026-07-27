const CompanySheet = require('../models/CompanySheet');
const CompanyProblem = require('../models/CompanyProblem');
const InterviewExperience = require('../models/InterviewExperience');
const Problem = require('../models/Problem');
const Progress = require('../models/Progress');

class CompanyRepository {
  async getAllCompanies() {
    return await CompanySheet.find().sort({ name: 1 }).lean();
  }

  async getCompanyBySlug(slug) {
    return await CompanySheet.findOne({ slug }).lean();
  }

  async getCompanyProblems(companySlug) {
    // Find problem references for company or matching company tag in Problem model
    const taggedProblems = await Problem.find({
      companies: { $regex: new RegExp(`^${companySlug}$`, 'i') }
    }).lean();

    const companyProblems = await CompanyProblem.find({ companySlug }).lean();
    return { taggedProblems, companyProblems };
  }

  async getInterviewExperiences(companySlug) {
    return await InterviewExperience.find({ companySlug })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();
  }

  async createInterviewExperience(data) {
    const exp = new InterviewExperience(data);
    return await exp.save();
  }
}

module.exports = new CompanyRepository();
