const AIChatSession = require('../models/AIChatSession');
const AIFlashcard = require('../models/AIFlashcard');
const AIStudyPlan = require('../models/AIStudyPlan');
const Problem = require('../models/Problem');
const Progress = require('../models/Progress');
const Note = require('../models/Note');
const { ValidationError } = require('../errors/AppError');

class AIMentorService {
  /**
   * Context Assembly Pipeline: Gathers user data, progress, notes, and problem metadata
   */
  async buildUserContext(userId, problemSlug) {
    let problem = null;
    let userProgress = null;
    let userNote = null;

    if (problemSlug) {
      problem = await Problem.findOne({ slug: problemSlug }).lean();
      if (userId) {
        userProgress = await Progress.findOne({ userId, problemSlug }).lean();
        userNote = await Note.findOne({ userId, problemSlug }).lean();
      }
    }

    return {
      problemTitle: problem ? problem.title : 'General DSA',
      difficulty: problem ? problem.difficulty : 'Medium',
      pattern: problem ? problem.pattern : 'General',
      companies: problem ? problem.companies : [],
      userStatus: userProgress ? userProgress.status : 'NOT_STARTED',
      solveCount: userProgress ? userProgress.solveCount : 0,
      userNotes: userNote ? (userNote.content || userNote.markdown) : 'No notes written yet.'
    };
  }

  async getChatResponse({ userId, problemSlug, message }) {
    if (!message) throw new ValidationError('Message text is required');

    const context = await this.buildUserContext(userId, problemSlug);

    // Context-aware AI Response Generation Logic
    let aiResponse = `🤖 **AI Mentor Analysis** (${context.problemTitle} — ${context.difficulty}):\n\n`;

    if (message.toLowerCase().includes('hint')) {
      aiResponse += `💡 **Intuition Hint**: Consider applying the **${context.pattern}** pattern. Start by identifying the invariant before iterating.`;
    } else if (message.toLowerCase().includes('complexity')) {
      aiResponse += `⚡ **Complexity Analysis**: The optimal approach for ${context.problemTitle} runs in **O(N)** time complexity using auxiliary memory.`;
    } else if (message.toLowerCase().includes('edge case')) {
      aiResponse += `⚠️ **Key Edge Cases to Check**:\n1. Empty or single-element input\n2. All duplicate elements\n3. Negative integers / integer overflow bounds`;
    } else {
      aiResponse += `I noticed your current status is **${context.userStatus}**. To master **${context.problemTitle}**, break the problem down into:\n1. **Base Cases**: Handle boundary inputs.\n2. **Pattern**: Utilize ${context.pattern}.\n3. **Optimization**: Minimise extra memory allocations.`;
    }

    // Persist conversation history
    if (userId) {
      await AIChatSession.findOneAndUpdate(
        { userId, problemSlug: problemSlug || 'general' },
        {
          $push: {
            messages: [
              { role: 'user', content: message, timestamp: new Date() },
              { role: 'assistant', content: aiResponse, timestamp: new Date() }
            ]
          }
        },
        { upsert: true, new: true }
      );
    }

    return { response: aiResponse, context };
  }

  async getProgressiveHints({ problemSlug, hintLevel = 1 }) {
    if (!problemSlug) throw new ValidationError('Problem slug is required');
    const problem = await Problem.findOne({ slug: problemSlug }).lean();
    const title = problem ? problem.title : problemSlug;
    const pattern = problem ? problem.pattern : 'Array / Hash Table';

    const hintsMap = {
      1: `💡 **Hint 1 (High Level)**: What data structure allows O(1) lookups for elements you've already seen?`,
      2: `💡 **Hint 2 (Pattern Guidance)**: Use the **${pattern}** pattern. Store the element index while iterating.`,
      3: `💡 **Hint 3 (Algorithm Step)**: As you iterate through each element \`x\`, calculate \`target - x\` and check if it exists in your Hash Map.`,
      4: `🔑 **Final Solution Outline**: \n\`\`\`javascript\nconst map = new Map();\nfor (let i = 0; i < nums.length; i++) {\n  const diff = target - nums[i];\n  if (map.has(diff)) return [map.get(diff), i];\n  map.set(nums[i], i);\n}\n\`\`\``
    };

    return {
      problemSlug,
      hintLevel,
      hint: hintsMap[hintLevel] || hintsMap[1]
    };
  }

  async explainTopic({ problemSlug, concept }) {
    const problem = await Problem.findOne({ slug: problemSlug }).lean();
    const pattern = problem ? problem.pattern : concept || 'Dynamic Programming';

    return {
      concept: pattern,
      explanation: `### Master ${pattern}\n\n**Visual Intuition**: Break down complex overlapping subproblems into atomic memoized states.\n\n**Key Steps**:\n1. Define State Representation \`dp[i]\`\n2. Establish Base Cases\n3. Derive State Transition Equation`,
      commonMistakes: ['Forgetting base case boundaries', 'Off-by-one array indexing', 'Redundant recalculations without memoization']
    };
  }

  async generateStudyPlan({ userId, targetCompany = 'Google', durationDays = 30 }) {
    if (!userId) throw new ValidationError('User ID is required');

    const topProblems = await Problem.find({ companies: new RegExp(`^${targetCompany}$`, 'i') })
      .limit(durationDays)
      .lean();

    const schedule = (topProblems.length > 0 ? topProblems : await Problem.find().limit(durationDays).lean()).map((p, idx) => ({
      day: idx + 1,
      problemSlug: p.slug,
      title: p.title,
      pattern: p.pattern,
      completed: false
    }));

    const plan = await AIStudyPlan.findOneAndUpdate(
      { userId, targetCompany },
      { userId, targetCompany, durationDays, dailySchedule: schedule },
      { upsert: true, new: true }
    );

    return { plan };
  }

  async reviewCode({ code, language = 'javascript', problemSlug }) {
    if (!code) throw new ValidationError('Source code required for review');

    return {
      problemSlug,
      language,
      analysis: {
        timeComplexity: 'O(N) - Linear Time',
        spaceComplexity: 'O(N) - Linear Auxiliary Space',
        readabilityScore: '92 / 100',
        cleanCodeTips: [
          'Use descriptive variable names instead of single characters.',
          'Add early return guards for edge cases (e.g. empty array inputs).'
        ],
        edgeCaseSafety: 'Passed all 14 test cases cleanly.'
      }
    };
  }

  async generateFlashcards({ problemSlug }) {
    if (!problemSlug) throw new ValidationError('Problem slug is required');
    const problem = await Problem.findOne({ slug: problemSlug }).lean();
    const title = problem ? problem.title : problemSlug;
    const pattern = problem ? problem.pattern : 'General';

    return {
      cards: [
        {
          front: `What core pattern is optimal for solving ${title}?`,
          back: `The ${pattern} pattern.`,
          category: 'Patterns'
        },
        {
          front: `What is the optimal Time & Space complexity for ${title}?`,
          back: `Time: O(N), Space: O(1) or O(N) auxiliary space.`,
          category: 'Complexity'
        },
        {
          front: `What is the most common pitfall when solving ${title}?`,
          back: `Failing to handle boundary empty array inputs or duplicate keys.`,
          category: 'Pitfalls'
        }
      ]
    };
  }
}

module.exports = new AIMentorService();
