import React from 'react';
import { ProblemRow } from './ProblemRow';
import { useRoadmap } from '../context/RoadmapContext';

export const SubtopicCard = ({ topic, secIdx, topIdx, onOpenNote }) => {
  const { progress, activeFilter, searchQuery, selectedCompany, selectedTag } = useRoadmap();

  const isProblemMatching = (prob, probIdx) => {
    const id = prob.id || prob.legacyId || `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
    const status = progress[id] || progress[prob.legacyId] || prob.status || 'todo';

    if (activeFilter !== 'all' && status !== activeFilter) return false;
    if (selectedCompany !== 'all' && (!prob.companies || !prob.companies.includes(selectedCompany))) return false;
    if (selectedTag !== 'all' && (!prob.tags || !prob.tags.includes(selectedTag))) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const nameMatch = prob.name && prob.name.toLowerCase().includes(q);
      const topicMatch = topic.name && topic.name.toLowerCase().includes(q);
      const tagMatch = prob.tags && prob.tags.some(t => t.toLowerCase().includes(q));
      if (!nameMatch && !topicMatch && !tagMatch) return false;
    }
    return true;
  };

  const filteredProblems = topic.problems.filter((prob, probIdx) => isProblemMatching(prob, probIdx));

  if (filteredProblems.length === 0) return null;

  return (
    <div className="subtopic-card">
      <div className="subtopic-header">
        <div className="subtopic-name">
          📂 <span>{topic.name}</span>
        </div>
        <span className="subtopic-badge">{topic.problems.length} Problems</span>
      </div>
      <div className="table-container">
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
              if (!isProblemMatching(prob, probIdx)) return null;
              const id = prob.id || prob.legacyId || `prob_s${secIdx}_t${topIdx}_p${probIdx}`;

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
