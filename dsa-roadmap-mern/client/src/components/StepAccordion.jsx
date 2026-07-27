import React, { useState } from 'react';
import { SubtopicCard } from './SubtopicCard';
import { useRoadmap } from '../context/RoadmapContext';

export const StepAccordion = ({ section, secIdx, defaultOpen, onOpenNote }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const { progress, activeFilter, searchQuery } = useRoadmap();

  let secTotal = 0;
  let secDone = 0;

  section.topics.forEach((topic, topIdx) => {
    topic.problems.forEach((prob, probIdx) => {
      const id = `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
      const status = progress[id] || prob.status || 'todo';
      secTotal++;
      if (status === 'completed') secDone++;
    });
  });

  const secPct = secTotal > 0 ? Math.round((secDone / secTotal) * 100) : 0;

  // Check if any subtopic matches current filters
  const hasVisibleContent = section.topics.some((topic, topIdx) => {
    return topic.problems.some((prob, probIdx) => {
      const id = `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
      const status = progress[id] || prob.status || 'todo';
      if (activeFilter !== 'all' && status !== activeFilter) return false;
      if (searchQuery && !prob.name.toLowerCase().includes(searchQuery) && !topic.name.toLowerCase().includes(searchQuery) && !section.sectionTitle.toLowerCase().includes(searchQuery)) return false;
      return true;
    });
  });

  if (!hasVisibleContent) return null;

  return (
    <div class={`section-accordion ${isOpen ? 'open' : ''}`}>
      <div class="section-accordion-header" onClick={() => setIsOpen(!isOpen)}>
        <div class="section-title-group">
          <span class="step-pill">{section.step}</span>
          <div>
            <div class="section-title">{section.sectionTitle}</div>
            <div class="section-desc">{section.description}</div>
          </div>
        </div>

        <div class="section-header-right">
          <div class="section-progress-ring-box">
            <span class="section-stat-text">{secDone} / {secTotal} Done ({secPct}%)</span>
          </div>
          <span class="accordion-arrow">▼</span>
        </div>
      </div>

      {isOpen && (
        <div class="section-accordion-body">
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
