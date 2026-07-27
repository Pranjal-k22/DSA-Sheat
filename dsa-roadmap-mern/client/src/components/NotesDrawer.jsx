import React, { useState, useEffect, useRef } from 'react';
import { useRoadmap } from '../context/RoadmapContext';

export const NotesDrawer = ({ activeNote, onClose }) => {
  const { notes, updateNote } = useRoadmap();
  const [content, setContent] = useState('');
  const [timeComp, setTimeComp] = useState('O(N)');
  const [spaceComp, setSpaceComp] = useState('O(1)');
  const [saveStatus, setSaveStatus] = useState('');
  const debounceTimer = useRef(null);

  useEffect(() => {
    if (!activeNote) return;
    const existing = notes[activeNote.id];
    if (typeof existing === 'string') {
      setContent(existing);
      setTimeComp('O(N)');
      setSpaceComp('O(1)');
    } else if (existing) {
      setContent(existing.content || '');
      setTimeComp(existing.timeComp || 'O(N)');
      setSpaceComp(existing.spaceComp || 'O(1)');
    } else {
      setContent('');
      setTimeComp('O(N)');
      setSpaceComp('O(1)');
    }
    setSaveStatus('');
  }, [activeNote, notes]);

  if (!activeNote) return null;

  const handleInputChange = (newContent, newTime, newSpace) => {
    setContent(newContent);
    setTimeComp(newTime);
    setSpaceComp(newSpace);
    setSaveStatus('Typing...');

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(() => {
      updateNote(activeNote.id, { content: newContent, timeComp: newTime, spaceComp: newSpace });
      setSaveStatus('Saved ✓');
    }, 800);
  };

  return (
    <div class="modal-overlay active">
      <div class="modal-card">
        <div class="modal-header">
          <div class="modal-title">Problem Notes & Complexity</div>
          <button class="modal-close" onClick={onClose}>✕</button>
        </div>

        <div class="form-group">
          <label style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '1.05rem', marginBottom: '12px' }}>
            {activeNote.name}
          </label>
        </div>

        <div class="complexity-grid">
          <div class="form-group">
            <label>Time Complexity</label>
            <select value={timeComp} onChange={(e) => handleInputChange(content, e.target.value, spaceComp)}>
              <option value="O(1)">O(1) - Constant</option>
              <option value="O(log N)">O(log N) - Logarithmic</option>
              <option value="O(N)">O(N) - Linear</option>
              <option value="O(N log N)">O(N log N) - Linearithmic</option>
              <option value="O(N^2)">O(N²) - Quadratic</option>
              <option value="O(2^N)">O(2ⁿ) - Exponential</option>
            </select>
          </div>
          <div class="form-group">
            <label>Space Complexity</label>
            <select value={spaceComp} onChange={(e) => handleInputChange(content, timeComp, e.target.value)}>
              <option value="O(1)">O(1) - Auxiliary Constant</option>
              <option value="O(log N)">O(log N) - Call Stack</option>
              <option value="O(N)">O(N) - Dynamic Array/Hash</option>
              <option value="O(N^2)">O(N²) - Matrix</option>
            </select>
          </div>
        </div>

        <div class="form-group">
          <label>Intuition, Edge Cases & Code Snippet</label>
          <textarea
            rows="7"
            value={content}
            onChange={(e) => handleInputChange(e.target.value, timeComp, spaceComp)}
            placeholder="Write markdown notes, algorithm approach, edge cases, or code snippet..."
          ></textarea>
          {saveStatus && (
            <div class="auto-save-status" style={{ display: 'block', color: saveStatus.includes('Saved') ? '#10b981' : '#f59e0b' }}>
              {saveStatus}
            </div>
          )}
        </div>

        <button class="btn-submit" onClick={() => {
          updateNote(activeNote.id, { content, timeComp, spaceComp });
          onClose();
        }}>
          Save & Close
        </button>
      </div>
    </div>
  );
};
