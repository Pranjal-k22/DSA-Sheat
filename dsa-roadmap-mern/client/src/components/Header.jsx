import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useRoadmap } from '../context/RoadmapContext';

export const Header = ({ onOpenAuthModal }) => {
  const { user, logout } = useAuth();
  const { roadmapData, progress, themeMode, toggleTheme } = useRoadmap();

  let totalProblems = 0;
  let completedProblems = 0;
  let revisionProblems = 0;
  let starredProblems = 0;

  roadmapData.forEach((sec, secIdx) => {
    sec.topics.forEach((topic, topIdx) => {
      topic.problems.forEach((prob, probIdx) => {
        const id = `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
        const currentStatus = progress[id] || prob.status || 'todo';
        totalProblems++;
        if (currentStatus === 'completed') completedProblems++;
        else if (currentStatus === 'revision') revisionProblems++;
        else if (currentStatus === 'starred') starredProblems++;
      });
    });
  });

  const pct = totalProblems > 0 ? Math.round((completedProblems / totalProblems) * 100) : 0;

  return (
    <header>
      <div className="header-top">
        <div>
          <h1>
            ⚡ Pattern DSA Roadmap MERN
            <span className="badge-tag">TakeUForward Spec</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '4px', fontSize: '0.92rem' }}>
            MongoDB • Express • React • Node.js • Stopwatch Solve Timers • JWT Isolation
          </p>
        </div>

        <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button className="btn-theme-toggle" onClick={toggleTheme}>
            {themeMode === 'light' ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>

          <div className="stats-row">
            <div className="stat-box solved">
              <div className="stat-num">{completedProblems}</div>
              <div className="stat-label">Solved</div>
            </div>
            <div className="stat-box revision">
              <div className="stat-num">{revisionProblems}</div>
              <div className="stat-label">Revision</div>
            </div>
            <div className="stat-box starred">
              <div className="stat-num">{starredProblems}</div>
              <div className="stat-label">Starred</div>
            </div>
          </div>

          {user ? (
            <div className="user-profile-card">
              {user.picture ? (
                <img src={user.picture} alt={user.name} className="user-picture-avatar" />
              ) : (
                <span className="user-avatar">{user.avatar || '👨‍💻'}</span>
              )}
              <div className="user-info">
                <span className="user-name">
                  {user.name}
                  {user.authProvider === 'google' && <span className="google-badge-inline" title="Authenticated via Google">Google</span>}
                </span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                  {user.isGuest ? 'Guest Session' : (user.email || '@' + user.username)}
                </span>
              </div>
              <button className="btn-auth-action" onClick={logout}>Logout</button>
            </div>
          ) : (
            <button className="btn-login-modal-open" onClick={onOpenAuthModal}>🔑 Sign In / Google</button>
          )}
        </div>
      </div>

      <div className="progress-container">
        <div className="progress-header">
          <span>Overall Roadmap Completion</span>
          <span>{completedProblems} of {totalProblems} Solved ({pct}%)</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${pct}%` }}></div>
        </div>
      </div>
    </header>
  );
};
