import React from 'react';
import { useRoadmap } from '../context/RoadmapContext';

export const ControlsBar = () => {
  const {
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

  return (
    <div className="controls-bar" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', width: '100%' }}>
        <div className="search-box" style={{ flex: 1, minWidth: '280px' }}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search patterns, steps, or problems (e.g. Sliding Window, Kadane, Binary Search)..."
          />
        </div>

        {/* Target Company Filter Dropdown */}
        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
          className="status-select"
          style={{ width: '180px', padding: '10px 14px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '8px' }}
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
          className="status-select"
          style={{ width: '180px', padding: '10px 14px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '8px' }}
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

      <div className="filter-buttons">
        {[
          { id: 'all', label: 'All Steps' },
          { id: 'completed', label: '✅ Solved' },
          { id: 'revision', label: '🔄 Revision' },
          { id: 'starred', label: '⭐ Starred' },
          { id: 'todo', label: '⏳ To Do' }
        ].map(filter => (
          <button
            key={filter.id}
            className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
};
