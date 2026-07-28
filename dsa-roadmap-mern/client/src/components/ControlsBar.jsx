import React from 'react';
import { useRoadmap } from '../context/RoadmapContext';

export const ControlsBar = () => {
  const {
    roadmapData,
    progress,
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    selectedCompany,
    setSelectedCompany,
    selectedTag,
    setSelectedTag,
    companiesList,
    tagsList
  } = useRoadmap();

  let counts = { all: 0, completed: 0, revision: 0, starred: 0, todo: 0 };
  if (Array.isArray(roadmapData)) {
    roadmapData.forEach((sec, secIdx) => {
      if (!sec.topics) return;
      sec.topics.forEach((topic, topIdx) => {
        if (!topic.problems) return;
        topic.problems.forEach((prob, probIdx) => {
          const id = prob.id || prob.legacyId || `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
          const currentStatus = progress[id] || progress[prob.legacyId] || prob.status || 'todo';
          counts.all++;
          if (currentStatus === 'completed' || currentStatus === 'SOLVED' || currentStatus === 'OPTIMIZED' || currentStatus === 'MASTERED') {
            counts.completed++;
          } else if (currentStatus === 'revision') {
            counts.revision++;
          } else if (currentStatus === 'starred') {
            counts.starred++;
          } else {
            counts.todo++;
          }
        });
      });
    });
  }

  return (
    <div className="controls-bar-wrapper">
      <div className="controls-top-row">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            id="search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patterns, steps, topics or problems (e.g. Sliding Window, Kadane, Binary Search)..."
          />
          {searchQuery && (
            <button className="search-clear-btn" onClick={() => setSearchQuery('')} title="Clear search">
              ✕
            </button>
          )}
          <span className="search-shortcut-badge">Ctrl+K</span>
        </div>

        {/* Target Company Filter Dropdown */}
        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          className="custom-select"
        >
          <option value="all">🏢 All Companies</option>
          {companiesList.length > 0 ? (
            companiesList.map(c => <option key={c.slug} value={c.name}>{c.name}</option>)
          ) : (
            ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Adobe', 'Uber', 'Netflix', 'Flipkart', 'Goldman Sachs', 'LinkedIn'].map(name => (
              <option key={name} value={name}>{name}</option>
            ))
          )}
        </select>

        {/* Pattern Tag Filter Dropdown */}
        <select
          value={selectedTag}
          onChange={(e) => setSelectedTag(e.target.value)}
          className="custom-select"
        >
          <option value="all">🏷️ All Pattern Tags</option>
          {tagsList.length > 0 ? (
            tagsList.map(t => <option key={t.slug} value={t.name}>{t.name}</option>)
          ) : (
            ['Array', 'LinkedList', 'Stack', 'Queue', 'Heap', 'Greedy', 'DP', 'Graph', 'Tree', 'Binary Search', 'Sliding Window'].map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))
          )}
        </select>
      </div>

      <div className="filter-buttons-row">
        {[
          { id: 'all', label: 'All Steps', count: counts.all },
          { id: 'completed', label: '✅ Solved', count: counts.completed },
          { id: 'revision', label: '🔄 Revision', count: counts.revision },
          { id: 'starred', label: '⭐ Starred', count: counts.starred },
          { id: 'todo', label: '⏳ To Do', count: counts.todo }
        ].map(filter => (
          <button
            key={filter.id}
            className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            <span>{filter.label}</span>
            <span className="filter-count-badge">{filter.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
