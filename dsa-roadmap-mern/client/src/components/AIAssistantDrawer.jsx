import React, { useState } from 'react';
import { aiApi } from '../api/aiApi';

export const AIAssistantDrawer = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' | 'hints' | 'review' | 'flashcards'
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '👋 Hi! I am your **DSA AI Mentor**. Ask me for problem hints, code reviews, pattern breakdowns, or interview guidance!' }
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentHintLevel, setCurrentHintLevel] = useState(1);
  const [hintText, setHintText] = useState('');
  const [codeToReview, setCodeToReview] = useState('');
  const [reviewResult, setReviewResult] = useState(null);
  const [flashcards, setFlashcards] = useState([]);

  if (!isOpen) return null;

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMsg.trim() || loading) return;

    const userText = inputMsg;
    setInputMsg('');
    setMessages(prev => [...prev, { role: 'user', content: userText }]);
    setLoading(true);

    try {
      const res = await aiApi.chat(userText);
      if (res.success && res.data?.response) {
        setMessages(prev => [...prev, { role: 'assistant', content: res.data.response }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: '❌ Failed to connect to AI Mentor service.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchHint = async (level) => {
    setLoading(true);
    setCurrentHintLevel(level);
    try {
      const res = await aiApi.getHints('two-sum', level);
      if (res.success && res.data?.hint) {
        setHintText(res.data.hint);
      }
    } catch (e) {
      setHintText('❌ Failed to fetch hint.');
    } finally {
      setLoading(false);
    }
  };

  const handleReviewCode = async () => {
    if (!codeToReview.trim()) return;
    setLoading(true);
    try {
      const res = await aiApi.reviewCode(codeToReview, 'javascript', 'two-sum');
      if (res.success && res.data?.analysis) {
        setReviewResult(res.data.analysis);
      }
    } catch (e) {
      setReviewResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateFlashcards = async () => {
    setLoading(true);
    try {
      const res = await aiApi.generateFlashcards('two-sum');
      if (res.success && res.data?.cards) {
        setFlashcards(res.data.cards);
      }
    } catch (e) {
      setFlashcards([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay active">
      <div className="modal-card" style={{ maxWidth: '800px', width: '92%', height: '80vh', display: 'flex', flexDirection: 'column' }}>
        <div className="modal-header">
          <div className="modal-title">🤖 AI Learning Mentor & Code Reviewer</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Tab Header */}
        <div style={{ display: 'flex', gap: '8px', borderBottom: '1px solid var(--border-color)', marginBottom: '12px', paddingBottom: '8px' }}>
          <button className={`filter-btn ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')}>💬 Context Chat</button>
          <button className={`filter-btn ${activeTab === 'hints' ? 'active' : ''}`} onClick={() => setActiveTab('hints')}>💡 Progressive Hints</button>
          <button className={`filter-btn ${activeTab === 'review' ? 'active' : ''}`} onClick={() => setActiveTab('review')}>⚡ Code Review</button>
          <button className={`filter-btn ${activeTab === 'flashcards' ? 'active' : ''}`} onClick={() => { setActiveTab('flashcards'); handleGenerateFlashcards(); }}>🎴 Flashcards</button>
        </div>

        {/* TAB 1: CONTEXT CHAT */}
        {activeTab === 'chat' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '8px' }}>
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    background: msg.role === 'user' ? '#6366f1' : 'var(--bg-secondary)',
                    color: '#fff',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    fontSize: '0.92rem',
                    lineHeight: 1.5,
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {msg.content}
                </div>
              ))}
              {loading && <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>🤖 AI is analyzing...</div>}
            </div>

            <form onSubmit={handleSendMessage} style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Ask AI for problem hints, pattern intuition, or edge cases..."
                style={{ flex: 1, padding: '12px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '8px' }}
              />
              <button type="submit" className="btn-submit" style={{ width: 'auto', padding: '0 20px' }}>Send</button>
            </form>
          </div>
        )}

        {/* TAB 2: PROGRESSIVE HINTS */}
        {activeTab === 'hints' && (
          <div>
            <p style={{ color: 'var(--text-secondary)' }}>Get progressive hints without spoiling the entire solution:</p>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              {[1, 2, 3, 4].map(lvl => (
                <button
                  key={lvl}
                  className={`filter-btn ${currentHintLevel === lvl ? 'active' : ''}`}
                  onClick={() => handleFetchHint(lvl)}
                >
                  {lvl === 4 ? '🔑 Full Solution Outline' : `Hint ${lvl}`}
                </button>
              ))}
            </div>

            {hintText && (
              <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)', color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
                {hintText}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CODE REVIEW */}
        {activeTab === 'review' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, overflowY: 'auto' }}>
            <textarea
              rows="6"
              value={codeToReview}
              onChange={(e) => setCodeToReview(e.target.value)}
              placeholder="Paste your solution code here for instant AI code review, complexity verification & edge case check..."
              style={{ width: '100%', padding: '12px', background: '#0f172a', border: '1px solid var(--border-color)', color: '#38bdf8', fontFamily: 'monospace', borderRadius: '8px' }}
            ></textarea>
            <button className="btn-submit" onClick={handleReviewCode}>Analyze Code Quality</button>

            {reviewResult && (
              <div style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: '#10b981', margin: '0 0 8px 0' }}>Score: {reviewResult.readinessScore}</h4>
                <p><strong>Time Complexity:</strong> {reviewResult.timeComplexity}</p>
                <p><strong>Space Complexity:</strong> {reviewResult.spaceComplexity}</p>
                <h5>Clean Code Recommendations:</h5>
                <ul>
                  {reviewResult.cleanCodeTips.map((tip, i) => <li key={i}>{tip}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: FLASHCARDS */}
        {activeTab === 'flashcards' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', overflowY: 'auto' }}>
            {flashcards.map((card, i) => (
              <div key={i} style={{ background: 'var(--bg-secondary)', padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <span className="badge-tag" style={{ marginBottom: '8px', display: 'inline-block' }}>{card.category}</span>
                <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>{card.front}</p>
                <p style={{ color: 'var(--accent-cyan)', fontSize: '0.9rem' }}>{card.back}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
