import React from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import { useAuth } from '../context/AuthContext';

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
  const { user } = useAuth();
  const { progress, notes, timers, updateProgress, activeTimers, toggleSolveTimer, resetSolveTimer } = useRoadmap();

  const currentStatus = progress[problemId] || problem.status || 'todo';
  const noteData = notes[problemId];
  const hasNote = !!(noteData && (typeof noteData === 'string' ? noteData.trim() : (noteData.content && noteData.content.trim())));
  const timerSeconds = timers[problemId] || 0;
  const isTimerRunning = !!activeTimers[problemId];

  const rawLinks = [problem.link1, problem.link2, problem.link3].filter(Boolean);
  const primaryUrl = rawLinks[0] || '';

  const handleCheckbox = (e) => {
    updateProgress(problemId, e.target.checked ? 'completed' : 'todo');
  };

  return (
    <tr class={`status-${currentStatus}-row`}>
      <td style={{ width: '44px', textAlign: 'center' }}>
        <input
          type="checkbox"
          checked={currentStatus === 'completed'}
          onChange={handleCheckbox}
          style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: '#10b981' }}
        />
      </td>
      <td>
        {primaryUrl ? (
          <a href={primaryUrl} target="_blank" rel="noopener noreferrer" class="problem-title-link" title={primaryUrl}>
            {problem.name} 🔗
          </a>
        ) : (
          <strong>{problem.name}</strong>
        )}
      </td>
      <td>
        <span class={`diff-badge diff-${problem.difficulty}`}>{problem.difficulty}</span>
      </td>
      <td>
        <select
          class="status-select"
          value={currentStatus}
          onChange={(e) => updateProgress(problemId, e.target.value)}
        >
          <option value="todo">⏳ To Do</option>
          <option value="completed">✅ Solved</option>
          <option value="revision">🔄 Revision</option>
          <option value="starred">⭐ Starred</option>
        </select>
      </td>
      <td>
        <div class="timer-widget">
          <span class="timer-display">{formatTime(timerSeconds)}</span>
          <button class="timer-btn" onClick={() => toggleSolveTimer(problemId)} title={isTimerRunning ? 'Pause Timer' : 'Start Timer'}>
            {isTimerRunning ? '⏸️' : '▶️'}
          </button>
          <button class="timer-btn" onClick={() => resetSolveTimer(problemId)} title="Reset Timer">🔄</button>
        </div>
      </td>
      <td>
        <button class={`btn-note ${hasNote ? 'has-note' : ''}`} onClick={() => onOpenNote(problemId, problem.name)}>
          {hasNote ? '📝 Note Saved' : '➕ Note'}
        </button>
      </td>
      <td>
        <div class="link-group">
          {rawLinks.map((url, i) => {
            const info = getPlatformInfo(url);
            return info ? (
              <a key={i} href={url} target="_blank" rel="noopener noreferrer" class={`link-btn ${info.cls}`}>
                {info.label}
              </a>
            ) : null;
          })}
        </div>
      </td>
    </tr>
  );
};
