const Note = require('../models/Note');
const ProblemEditorial = require('../models/ProblemEditorial');
const ProblemSolution = require('../models/ProblemSolution');

class NoteRepository {
  async getNoteMap(userId) {
    const docs = await Note.find({ userId }).lean();
    const map = {};
    docs.forEach(doc => {
      map[doc.problemId] = {
        content: doc.content || doc.markdown || '',
        markdown: doc.markdown || doc.content || '',
        timeComp: doc.timeComp || 'O(N)',
        spaceComp: doc.spaceComp || 'O(1)',
        codeSnippet: doc.codeSnippet || '',
        codeLanguage: doc.codeLanguage || 'cpp',
        version: doc.version || 1
      };
      if (doc.problemSlug) {
        map[doc.problemSlug] = map[doc.problemId];
      }
    });
    return map;
  }

  async getNoteByProblem(userId, problemId) {
    return await Note.findOne({ userId, problemId });
  }

  async upsertNote(userId, problemId, updateData) {
    const existing = await Note.findOne({ userId, problemId });
    if (existing) {
      // Add version snapshot if content changed significantly
      if (existing.content !== updateData.content || existing.markdown !== updateData.markdown) {
        existing.versionHistory.push({
          content: existing.content,
          markdown: existing.markdown,
          timeComp: existing.timeComp,
          spaceComp: existing.spaceComp,
          savedAt: new Date()
        });
        existing.version += 1;
      }
      Object.assign(existing, updateData);
      return await existing.save();
    } else {
      return await Note.create({ userId, problemId, ...updateData });
    }
  }

  async getEditorial(problemSlug) {
    return await ProblemEditorial.findOne({ problemSlug }).lean();
  }

  async getSolutions(problemSlug) {
    return await ProblemSolution.find({ problemSlug }).lean();
  }
}

module.exports = new NoteRepository();
