import React, { useState } from 'react';
import { SubtopicCard } from './SubtopicCard';
import { useRoadmap } from '../context/RoadmapContext';

export const StepAccordion = ({ section, secIdx, defaultOpen, onOpenNote }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const { progress, activeFilter, searchQuery, selectedCompany, selectedTag } = useRoadmap();

  let secTotal = 0;
  let secDone = 0;

  section.topics.forEach((topic, topIdx) => {
    topic.problems.forEach((prob, probIdx) => {
      const id = prob.id || prob.legacyId || `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
      const status = progress[id] || progress[prob.legacyId] || prob.status || 'todo';
      secTotal++;
      if (status === 'completed') secDone++;
    });
  });

  const secPct = secTotal > 0 ? Math.round((secDone / secTotal) * 100) : 0;

  // Check if any problem matches current status, company, tag, and search query
  const hasVisibleContent = section.topics.some((topic, topIdx) => {
    return topic.problems.some((prob, probIdx) => {
      const id = prob.id || prob.legacyId || `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
      const status = progress[id] || progress[prob.legacyId] || prob.status || 'todo';
      if (activeFilter !== 'all' && status !== activeFilter) return false;
      if (selectedCompany !== 'all' && (!prob.companies || !prob.companies.includes(selectedCompany))) return false;
      if (selectedTag !== 'all' && (!prob.tags || !prob.tags.includes(selectedTag))) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const nameMatch = prob.name && prob.name.toLowerCase().includes(q);
        const topicMatch = topic.name && topic.name.toLowerCase().includes(q);
        const sectionMatch = section.sectionTitle && section.sectionTitle.toLowerCase().includes(q);
        const tagMatch = prob.tags && prob.tags.some(t => t.toLowerCase().includes(q));
        if (!nameMatch && !topicMatch && !sectionMatch && !tagMatch) return false;
      }
      return true;
    });
  });

  if (!hasVisibleContent) return null;

  return (
    <div className={`section-accordion ${isOpen ? 'open' : ''}`}>
      <div className="section-accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <div className="section-title-group">
          <span className="step-pill">{section.step}</span>
          <div>
            <div className="section-title">{section.sectionTitle}</div>
            <div className="section-desc">{section.description}</div>
          </div>
        </div>

        <div className="section-header-right">
          <div className="section-progress-ring-box">
            <span className="section-stat-text">{secDone} / {secTotal} Done ({secPct}%)</span>
          </div>
          <span className="accordion-arrow">▼</span>
        </div>
      </div>

      {isOpen && (
        <div className="section-accordion-body">
          {section.topics.map((topic, topIdx) => (
            <SubtopicCard
              key={topic.id}
              topic={topic}
              secIdx={secIdx}
              topIdx={topIdx}
              onOpenNote={onOpenNote}
            />
          ))}
        </div>
      )}
    </div>
  );
};
