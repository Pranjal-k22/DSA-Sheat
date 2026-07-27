import React from 'react';
import { useRoadmap } from '../context/RoadmapContext';

export const ControlsBar = () => {
  const { searchQuery, setSearchQuery, activeFilter, setActiveFilter } = useRoadmap();

  return (
    <div class="controls-bar">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search patterns, steps, or problems (e.g. Sliding Window, Kadane, Binary Search)..."
        />
      </div>

      <div class="filter-buttons">
        {[
          { id: 'all', label: 'All Steps' },
          { id: 'completed', label: '✅ Solved' },
          { id: 'revision', label: '🔄 Revision' },
          { id: 'starred', label: '⭐ Starred' },
          { id: 'todo', label: '⏳ To Do' }
        ].map(filter => (
          <button
            key={filter.id}
            class={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
};
