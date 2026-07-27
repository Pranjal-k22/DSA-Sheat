import React from 'react';
import { ProblemRow } from './ProblemRow';
import { useRoadmap } from '../context/RoadmapContext';

export const SubtopicCard = ({ topic, secIdx, topIdx, onOpenNote }) => {
  const { progress, activeFilter, searchQuery } = useRoadmap();

  const filteredProblems = topic.problems.filter((prob, probIdx) => {
    const id = `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
    const status = progress[id] || prob.status || 'todo';

    if (activeFilter !== 'all' && status !== activeFilter) return false;
    if (searchQuery && !prob.name.toLowerCase().includes(searchQuery) && !topic.name.toLowerCase().includes(searchQuery)) return false;
    return true;
  });

  if (filteredProblems.length === 0) return null;

  return (
    <div class="subtopic-card">
      <div class="subtopic-header">
        <div class="subtopic-name">
          📂 <span>{topic.name}</span>
        </div>
        <span class="subtopic-badge">{topic.problems.length} Problems</span>
      </div>
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th style={{ width: '44px' }}>Done</th>
              <th>Problem Name</th>
              <th>Difficulty</th>
              <th>Status</th>
              <th>Timer</th>
              <th>Notes</th>
              <th>Platform Links</th>
            </tr>
          </thead>
          <tbody>
            {topic.problems.map((prob, probIdx) => {
              const id = `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
              const status = progress[id] || prob.status || 'todo';
              if (activeFilter !== 'all' && status !== activeFilter) return null;
              if (searchQuery && !prob.name.toLowerCase().includes(searchQuery) && !topic.name.toLowerCase().includes(searchQuery)) return null;

              return (
                <ProblemRow
                  key={id}
                  problem={prob}
                  problemId={id}
                  onOpenNote={onOpenNote}
                />
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
