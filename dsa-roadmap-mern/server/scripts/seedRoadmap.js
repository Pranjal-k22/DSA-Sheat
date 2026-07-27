require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');

const Roadmap = require('../models/Roadmap');
const Section = require('../models/Section');
const Topic = require('../models/Topic');
const Problem = require('../models/Problem');
const Company = require('../models/Company');
const Tag = require('../models/Tag');

const { tufRoadmapData } = require('../../client/src/data/roadmapData.js');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/dsa_roadmap';

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')        // Replace spaces with -
    .replace(/[^\w\-]+/g, '')   // Remove non-word chars
    .replace(/\-\-+/g, '-');     // Replace multiple - with single -
}

const DEFAULT_COMPANIES = [
  'Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Adobe', 'Uber', 'Netflix',
  'Atlassian', 'Flipkart', 'Goldman Sachs', 'LinkedIn'
];

const DEFAULT_TAGS = [
  'Array', 'LinkedList', 'Stack', 'Queue', 'Heap', 'Greedy', 'DP', 'Graph',
  'Tree', 'Trie', 'Backtracking', 'Binary Search', 'Sliding Window', 'Bit Manipulation'
];

async function seed() {
  try {
    console.log('🍃 Connecting to MongoDB for Roadmap Seeding...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB.');

    // Seed Companies
    console.log('🏢 Seeding target companies...');
    for (const companyName of DEFAULT_COMPANIES) {
      await Company.findOneAndUpdate(
        { slug: slugify(companyName) },
        { name: companyName, slug: slugify(companyName) },
        { upsert: true, new: true }
      );
    }

    // Seed Tags
    console.log('🏷️ Seeding pattern tags...');
    for (const tagName of DEFAULT_TAGS) {
      await Tag.findOneAndUpdate(
        { slug: slugify(tagName) },
        { name: tagName, slug: slugify(tagName) },
        { upsert: true, new: true }
      );
    }

    // Clear existing roadmap data for clean re-seed
    await Roadmap.deleteMany({});
    await Section.deleteMany({});
    await Topic.deleteMany({});
    await Problem.deleteMany({});

    console.log('⚡ Seeding Primary Roadmap: TakeUForward A2Z DSA Sheet...');

    const roadmapDoc = await Roadmap.create({
      slug: 'tuf-a2z-sheet',
      title: 'Pattern DSA Roadmap MERN - TakeUForward Spec',
      description: 'Master Data Structures & Algorithms with structured pattern tracking, stopwatch timers, and complexity notes.',
      version: '2.0.0',
      icon: '⚡',
      color: '#10b981',
      visibility: 'public',
      estimatedHours: 180,
      sections: []
    });

    const sectionIds = [];

    for (let secIdx = 0; secIdx < tufRoadmapData.length; secIdx++) {
      const secData = tufRoadmapData[secIdx];
      const secSlug = slugify(`${secData.step}-${secData.sectionTitle}`);

      const sectionDoc = new Section({
        slug: secSlug,
        step: secData.step,
        title: secData.sectionTitle,
        description: secData.description || '',
        order: secIdx,
        roadmapId: roadmapDoc._id,
        topics: []
      });

      const topicIds = [];

      for (let topIdx = 0; topIdx < secData.topics.length; topIdx++) {
        const topData = secData.topics[topIdx];
        const topSlug = slugify(topData.name);

        const topicDoc = new Topic({
          slug: topSlug,
          title: topData.name,
          description: '',
          order: topIdx,
          sectionId: sectionDoc._id,
          problems: []
        });

        const problemIds = [];

        for (let probIdx = 0; probIdx < topData.problems.length; probIdx++) {
          const probData = topData.problems[probIdx];
          const legacyId = `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
          let baseSlug = slugify(probData.name);
          
          if (!baseSlug) baseSlug = `prob-${secIdx}-${topIdx}-${probIdx}`;

          // Assign companies randomly for demonstration of company filter
          const assignedCompanies = [
            DEFAULT_COMPANIES[probIdx % DEFAULT_COMPANIES.length],
            DEFAULT_COMPANIES[(probIdx + 3) % DEFAULT_COMPANIES.length]
          ];

          const assignedTags = [
            DEFAULT_TAGS[probIdx % DEFAULT_TAGS.length]
          ];

          const problemDoc = await Problem.create({
            slug: baseSlug,
            legacyId,
            title: probData.name,
            difficulty: probData.difficulty || 'Easy',
            url: probData.link1 || probData.link2 || probData.link3 || '',
            link1: probData.link1 || '',
            link2: probData.link2 || '',
            link3: probData.link3 || '',
            companies: assignedCompanies,
            tags: assignedTags,
            pattern: topData.name,
            estimatedTime: probData.difficulty === 'Hard' ? 45 : (probData.difficulty === 'Medium' ? 30 : 15),
            acceptanceRate: Math.floor(40 + Math.random() * 45),
            frequency: Math.floor(1 + Math.random() * 5)
          });

          problemIds.push(problemDoc._id);
        }

        topicDoc.problems = problemIds;
        await topicDoc.save();
        topicIds.push(topicDoc._id);
      }

      sectionDoc.topics = topicIds;
      await sectionDoc.save();
      sectionIds.push(sectionDoc._id);
    }

    roadmapDoc.sections = sectionIds;
    await roadmapDoc.save();

    console.log(`🎉 Seeding complete! Database successfully populated with Roadmap, Sections, Topics, and ${await Problem.countDocuments()} Problems.`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
}

seed();
