import React, { useState, useEffect, useRef } from 'react';
import { useRoadmap } from '../context/RoadmapContext';
import { noteApi } from '../api/noteApi';

export const NotesDrawer = ({ activeNote, onClose }) => {
  const { notes, updateNote } = useRoadmap();
  const [activeTab, setActiveTab] = useState('notes'); // 'notes' | 'solutions' | 'editorial'
  const [selectedLang, setSelectedLang] = useState('cpp');
  const [content, setContent] = useState('');
  const [timeComp, setTimeComp] = useState('O(N)');
  const [spaceComp, setSpaceComp] = useState('O(1)');
  const [saveStatus, setSaveStatus] = useState('');
  const [editorialData, setEditorialData] = useState(null);
  const [solutionsList, setSolutionsList] = useState([]);
  const debounceTimer = useRef(null);

  useEffect(() => {
    if (!activeNote) return;
    const existing = notes[activeNote.id];
    if (typeof existing === 'string') {
      setContent(existing);
      setTimeComp('O(N)');
      setSpaceComp('O(1)');
    } else if (existing) {
      setContent(existing.content || existing.markdown || '');
      setTimeComp(existing.timeComp || 'O(N)');
      setSpaceComp(existing.spaceComp || 'O(1)');
    } else {
      setContent('');
      setTimeComp('O(N)');
      setSpaceComp('O(1)');
    }
    setSaveStatus('');

    // Fetch editorial & multi-language solutions from API
    noteApi.getEditorial(activeNote.id)
      .then(res => { if (res.success && res.data?.editorial) setEditorialData(res.data.editorial); })
      .catch(() => {});

    noteApi.getSolutions(activeNote.id)
      .then(res => { if (res.success && res.data?.solutions) setSolutionsList(res.data.solutions); })
      .catch(() => {});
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
      noteApi.saveNote({ problemId: activeNote.id, content: newContent, timeComp: newTime, spaceComp: newSpace }).catch(() => {});
      setSaveStatus('Saved ✓');
    }, 800);
  };

  const currentSolution = solutionsList.find(s => s.language === selectedLang) || solutionsList[0];

  return (
    <div className="modal-overlay active">
      <div className="modal-card" style={{ maxWidth: '850px', width: '92%' }}>
        <div className="modal-header">
          <div className="modal-title">Learning Workspace — {activeNote.name}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Tab Selection */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '16px', paddingBottom: '8px' }}>
          <button
            className={`filter-btn ${activeTab === 'notes' ? 'active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            📝 Notes & Complexity
          </button>
          <button
            className={`filter-btn ${activeTab === 'solutions' ? 'active' : ''}`}
            onClick={() => setActiveTab('solutions')}
          >
            💻 Code Solutions
          </button>
          <button
            className={`filter-btn ${activeTab === 'editorial' ? 'active' : ''}`}
            onClick={() => setActiveTab('editorial')}
          >
            📘 Official Editorial
          </button>
        </div>

        {/* TAB 1: NOTES & COMPLEXITY */}
        {activeTab === 'notes' && (
          <div>
            <div className="complexity-grid">
              <div className="form-group">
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
              <div className="form-group">
                <label>Space Complexity</label>
                <select value={spaceComp} onChange={(e) => handleInputChange(content, timeComp, e.target.value)}>
                  <option value="O(1)">O(1) - Auxiliary Constant</option>
                  <option value="O(log N)">O(log N) - Call Stack</option>
                  <option value="O(N)">O(N) - Dynamic Array/Hash</option>
                  <option value="O(N^2)">O(N²) - Matrix</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Intuition, Edge Cases & Custom Notes (Markdown Supported)</label>
              <textarea
                rows="9"
                value={content}
                onChange={(e) => handleInputChange(e.target.value, timeComp, spaceComp)}
                placeholder="Write markdown notes, intuition steps, edge case handling, or custom solution snippets..."
              ></textarea>
              {saveStatus && (
                <div className="auto-save-status" style={{ display: 'block', color: saveStatus.includes('Saved') ? '#10b981' : '#f59e0b' }}>
                  {saveStatus}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: MULTI-LANGUAGE CODE SOLUTIONS */}
        {activeTab === 'solutions' && (
          <div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              {['cpp', 'java', 'python', 'javascript'].map(lang => (
                <button
                  key={lang}
                  className={`filter-btn ${selectedLang === lang ? 'active' : ''}`}
                  onClick={() => setSelectedLang(lang)}
                  style={{ textTransform: 'uppercase', fontSize: '0.8rem' }}
                >
                  {lang === 'cpp' ? 'C++' : lang}
                </button>
              ))}
            </div>

            <div style={{ background: '#0f172a', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', fontFamily: 'monospace', fontSize: '0.9rem', overflowX: 'auto', maxH: '350px' }}>
              <pre style={{ margin: 0, color: '#38bdf8' }}>
                {currentSolution ? currentSolution.code : '// Loading solution code...'}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 3: EDITORIAL & YOUTUBE VIDEO */}
        {activeTab === 'editorial' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '420px', overflowY: 'auto' }}>
            <div>
              <h4 style={{ color: 'var(--accent-cyan)', margin: '0 0 8px 0' }}>{editorialData?.title || 'Editorial Breakdown'}</h4>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{editorialData?.explanation}</p>
            </div>

            {editorialData?.algorithm && (
              <div>
                <h5 style={{ color: 'var(--text-primary)', marginBottom: '4px' }}>Algorithm Steps</h5>
                <pre style={{ background: 'var(--bg-secondary)', padding: '12px', borderRadius: '6px', whiteSpace: 'pre-wrap', color: 'var(--text-primary)' }}>
                  {editorialData.algorithm}
                </pre>
              </div>
            )}

            {editorialData?.youtubeEmbedId && (
              <div>
                <h5 style={{ color: 'var(--text-primary)', marginBottom: '8px' }}>🎥 Video Explanation</h5>
                <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', borderRadius: '8px' }}>
                  <iframe
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                    src={`https://www.youtube.com/embed/${editorialData.youtubeEmbedId}`}
                    title="Video Explanation"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
          <button className="btn-submit" onClick={() => {
            updateNote(activeNote.id, { content, timeComp, spaceComp });
            noteApi.saveNote({ problemId: activeNote.id, content, timeComp, spaceComp }).catch(() => {});
            onClose();
          }}>
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
};
