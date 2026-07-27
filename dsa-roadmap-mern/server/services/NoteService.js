const noteRepository = require('../repositories/NoteRepository');
const { ValidationError } = require('../errors/AppError');

class NoteService {
  async getUserNotes(userId) {
    if (!userId) throw new ValidationError('User ID is required');
    return await noteRepository.getNoteMap(userId);
  }

  async saveNote({ userId, problemId, problemSlug, content, markdown, timeComp, spaceComp, codeSnippet, codeLanguage }) {
    if (!userId || !problemId) throw new ValidationError('User ID and Problem ID are required');

    const updateData = {
      problemSlug: problemSlug || problemId,
      content: content || markdown || '',
      markdown: markdown || content || '',
      timeComp: timeComp || 'O(N)',
      spaceComp: spaceComp || 'O(1)',
      codeSnippet: codeSnippet || '',
      codeLanguage: codeLanguage || 'cpp'
    };

    const note = await noteRepository.upsertNote(userId, problemId, updateData);
    return { success: true, note };
  }

  async getEditorial(problemSlug) {
    if (!problemSlug) throw new ValidationError('Problem slug is required');
    const editorial = await noteRepository.getEditorial(problemSlug);

    if (!editorial) {
      // Fallback default editorial structure if not yet seeded
      return {
        problemSlug,
        title: 'Editorial Breakdown',
        explanation: 'Follow step-by-step pattern analysis to solve this problem efficiently.',
        algorithm: '1. Identify pattern constraints.\n2. Apply optimal data structure.\n3. Verify edge cases.',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        youtubeEmbedId: 'dQw4w9WgXcQ'
      };
    }
    return editorial;
  }

  async getSolutions(problemSlug) {
    if (!problemSlug) throw new ValidationError('Problem slug is required');
    const solutions = await noteRepository.getSolutions(problemSlug);

    if (!solutions || solutions.length === 0) {
      // Fallback code templates for multi-language display
      return [
        {
          language: 'cpp',
          code: `// Optimal C++ Solution\n#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    void solve(vector<int>& nums) {\n        // Optimal implementation\n    }\n};`
        },
        {
          language: 'java',
          code: `// Optimal Java Solution\nclass Solution {\n    public void solve(int[] nums) {\n        // Optimal implementation\n    }\n}`
        },
        {
          language: 'python',
          code: `# Optimal Python Solution\nclass Solution:\n    def solve(self, nums: list[int]) -> None:\n        pass`
        },
        {
          language: 'javascript',
          code: `// Optimal JavaScript Solution\nfunction solve(nums) {\n    // Optimal implementation\n}`
        }
      ];
    }
    return solutions;
  }
}

module.exports = new NoteService();
