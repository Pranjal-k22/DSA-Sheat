const noteService = require('../services/NoteService');
const { sendSuccess } = require('../utils/response');

class NoteController {
  async getNotes(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const notesMap = await noteService.getUserNotes(userId);
      res.json(notesMap); // Simple key-value map for seamless frontend compatibility
    } catch (err) {
      next(err);
    }
  }

  async saveNote(req, res, next) {
    try {
      const userId = req.user ? (req.user.username || req.user.id || req.user._id) : 'anonymous';
      const { problemId, content, markdown, timeComp, spaceComp, codeSnippet, codeLanguage, problemSlug } = req.body;

      const result = await noteService.saveNote({
        userId,
        problemId: problemId || req.params.problemSlug,
        problemSlug: problemSlug || req.params.problemSlug,
        content,
        markdown,
        timeComp,
        spaceComp,
        codeSnippet,
        codeLanguage
      });

      sendSuccess(res, 200, 'Note saved successfully', result);
    } catch (err) {
      next(err);
    }
  }

  async getEditorial(req, res, next) {
    try {
      const { problemSlug } = req.params;
      const editorial = await noteService.getEditorial(problemSlug);
      sendSuccess(res, 200, 'Editorial retrieved', { editorial });
    } catch (err) {
      next(err);
    }
  }

  async getSolutions(req, res, next) {
    try {
      const { problemSlug } = req.params;
      const solutions = await noteService.getSolutions(problemSlug);
      sendSuccess(res, 200, 'Code solutions retrieved', { solutions });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new NoteController();
