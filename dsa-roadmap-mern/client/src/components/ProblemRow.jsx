import React from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import { progressApi } from '../api/progressApi';

function getPlatformInfo(url) {
  if (!url) return null;
  const lower = url.toLowerCase();
  if (lower.includes('leetcode.com')) return { label: '🟧 LeetCode ↗', cls: 'link-leetcode' };
  if (lower.includes('geeksforgeeks.org')) return { label: '🟢 GFG ↗', cls: 'link-gfg' };
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return { label: '🔴 YouTube ↗', cls: 'link-youtube' };
  if (lower.includes('codingninjas.com') || lower.includes('naukri.com')) return { label: '🥷 CodingNinjas ↗', cls: 'link-cn' };
  if (lower.includes('interviewbit.com')) return { label: '🎯 InterviewBit ↗', cls: 'link-ib' };
  return { label: '🌐 Practice ↗', cls: 'link-other' };
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export const ProblemRow = ({ problem, problemId, onOpenNote }) => {
  const { progress, notes, updateProgress, activeTimers, toggleSolveTimer, resetSolveTimer, getProblemSeconds } = useRoadmap();

  const currentStatus = progress[problemId] || progress[problem.legacyId] || problem.status || 'todo';
  const noteData = notes[problemId] || notes[problem.legacyId];
  const hasNote = !!(noteData && (typeof noteData === 'string' ? noteData.trim() : (noteData.content && noteData.content.trim())));
  const timerSeconds = getProblemSeconds ? getProblemSeconds(problemId) : 0;
  const isTimerRunning = !!(activeTimers[problemId] || activeTimers[problem.legacyId]);

  const rawLinks = [problem.link1 || problem.url, problem.link2, problem.link3].filter(Boolean);
  const primaryUrl = rawLinks[0] || '';

  const isSolved = currentStatus === 'completed' || currentStatus === 'SOLVED' || currentStatus === 'OPTIMIZED' || currentStatus === 'MASTERED';

  const handleCheckbox = (e) => {
    updateProgress(problemId, e.target.checked ? 'completed' : 'todo');
  };

  const handleLinkClick = (url) => {
    const isYoutube = url.includes('youtube.com') || url.includes('youtu.be');
    progressApi.recordEvent(problem.slug || problemId, isYoutube ? 'VIDEO_VIEWED' : 'SOLUTION_VIEWED', { url }).catch(() => {});
  };

  return (
    <tr className={`status-${currentStatus.toLowerCase()}-row`}>
      <td style={{ width: '48px', textAlign: 'center' }}>
        <input
          type="checkbox"
          checked={isSolved}
          onChange={handleCheckbox}
          style={{ width: '19px', height: '19px', cursor: 'pointer', accentColor: '#10b981' }}
          title={isSolved ? 'Mark as To Do' : 'Mark as Solved'}
        />
      </td>
      <td>
        <div>
          {primaryUrl ? (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="problem-title-link"
              title={primaryUrl}
              onClick={() => handleLinkClick(primaryUrl)}
            >
              {problem.name} 🔗
            </a>
          ) : (
            <strong>{problem.name}</strong>
          )}
          {Array.isArray(problem.companies) && problem.companies.length > 0 && (
            <div style={{ display: 'flex', gap: '4px', marginTop: '4px', flexWrap: 'wrap' }}>
              {problem.companies.slice(0, 3).map((comp, idx) => (
                <span key={idx} className="tech-tag" style={{ fontSize: '0.68rem', padding: '1px 6px' }}>🏢 {comp}</span>
              ))}
            </div>
          )}
        </div>
      </td>
      <td>
        <span className={`diff-badge diff-${problem.difficulty}`}>
          <span style={{ fontSize: '0.6rem' }}>●</span> {problem.difficulty}
        </span>
      </td>
      <td>
        <select
          className="status-select"
          value={currentStatus}
          onChange={(e) => updateProgress(problemId, e.target.value)}
        >
          <option value="todo">⏳ To Do</option>
          <option value="completed">✅ Solved</option>
          <option value="OPTIMIZED">🚀 Optimized</option>
          <option value="MASTERED">👑 Mastered</option>
          <option value="revision">🔄 Revision</option>
          <option value="starred">⭐ Starred</option>
        </select>
      </td>
      <td>
        <div className="timer-widget">
          {isTimerRunning && <span className="timer-active-dot" title="Timer is active"></span>}
          <span className="timer-display">{formatTime(timerSeconds)}</span>
          <button className="timer-btn" onClick={() => toggleSolveTimer(problemId)} title={isTimerRunning ? 'Pause Timer' : 'Start Timer'}>
            {isTimerRunning ? '⏸️' : '▶️'}
          </button>
          <button className="timer-btn" onClick={() => resetSolveTimer(problemId)} title="Reset Timer">🔄</button>
        </div>
      </td>
      <td>
        <button className={`btn-note ${hasNote ? 'has-note' : ''}`} onClick={() => onOpenNote(problemId, problem.name)}>
          {hasNote ? '📝 Note Saved' : '➕ Note'}
        </button>
      </td>
      <td>
        <div className="link-group">
          {rawLinks.map((url, i) => {
            const info = getPlatformInfo(url);
            return info ? (
              <a
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`link-btn ${info.cls}`}
                onClick={() => handleLinkClick(url)}
              >
                {info.label}
              </a>
            ) : null;
          })}
        </div>
      </td>
    </tr>
  );
};
