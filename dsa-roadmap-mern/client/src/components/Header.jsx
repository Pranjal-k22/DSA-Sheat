import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRoadmap } from '../context/RoadmapContext';
import { analyticsApi } from '../api/analyticsApi';
import { NotificationBell } from './NotificationBell';

export const Header = ({ onOpenAuthModal, onOpenNotificationCenter, onOpenAdminConsole }) => {
  const { user, logout } = useAuth();
  const { roadmapData, progress, themeMode, toggleTheme } = useRoadmap();
  const [statsData, setStatsData] = useState(null);

  useEffect(() => {
    let isMounted = true;
    if (user) {
      analyticsApi.getDashboard()
        .then(res => {
          if (isMounted && res.success && res.data?.stats) {
            setStatsData(res.data.stats);
          }
        })
        .catch(() => {});
    }
    return () => { isMounted = false; };
  }, [user, progress]);

  let totalProblems = 0;
  let completedProblems = 0;
  let revisionProblems = 0;
  let starredProblems = 0;

  if (Array.isArray(roadmapData)) {
    roadmapData.forEach((sec, secIdx) => {
      if (!sec.topics) return;
      sec.topics.forEach((topic, topIdx) => {
        if (!topic.problems) return;
        topic.problems.forEach((prob, probIdx) => {
          const id = prob.id || prob.legacyId || `prob_s${secIdx}_t${topIdx}_p${probIdx}`;
          const currentStatus = progress[id] || progress[prob.legacyId] || prob.status || 'todo';
          totalProblems++;
          if (currentStatus === 'completed' || currentStatus === 'SOLVED' || currentStatus === 'OPTIMIZED' || currentStatus === 'MASTERED') {
            completedProblems++;
          } else if (currentStatus === 'revision') {
            revisionProblems++;
          } else if (currentStatus === 'starred') {
            starredProblems++;
          }
        });
      });
    });
  }

  const pct = totalProblems > 0 ? Math.round((completedProblems / totalProblems) * 100) : 0;

  return (
    <header>
      <div className="header-top">
        <div>
          <h1>
            ⚡ Pattern DSA Roadmap MERN
            <span className="badge-tag">TakeUForward Spec</span>
            {statsData?.rankTitle && (
              <span className="badge-tag badge-level">
                👑 Level {statsData.level} • {statsData.rankTitle}
              </span>
            )}
          </h1>
          <div className="header-subtitle">
            <span>Enterprise Problem Solving Platform</span>
            <span className="tech-tag">MongoDB</span>
            <span className="tech-tag">Express</span>
            <span className="tech-tag">React</span>
            <span className="tech-tag">Node.js</span>
            <span className="tech-tag">XP Engine</span>
          </div>
        </div>

        <div className="header-actions">
          <button className="btn-theme-toggle" onClick={toggleTheme} title="Toggle Dark/Light Mode">
            {themeMode === 'light' ? '☀️ Light' : '🌙 Dark'}
          </button>

          <NotificationBell user={user} onOpenNotificationCenter={onOpenNotificationCenter} />

          <button className="btn-admin-console" onClick={onOpenAdminConsole}>
            🛡️ Admin Console
          </button>

          <div className="stats-row">
            <div className="stat-box solved" title="Total Solved Problems">
              <div className="stat-num">{completedProblems}</div>
              <div className="stat-label">Solved</div>
            </div>
            <div className="stat-box revision" title="Problems set for Revision">
              <div className="stat-num">{revisionProblems}</div>
              <div className="stat-label">Revision</div>
            </div>
            <div className="stat-box starred" title="Starred Problems">
              <div className="stat-num">{starredProblems}</div>
              <div className="stat-label">Starred</div>
            </div>
            {statsData && (
              <div className="stat-box streak" title="Current Daily Streak">
                <div className="stat-num" style={{ color: '#f59e0b' }}>🔥 {statsData.currentStreak}d</div>
                <div className="stat-label" style={{ color: '#f59e0b' }}>Streak</div>
              </div>
            )}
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
                  {statsData?.totalXP !== undefined && ` • ${statsData.totalXP} XP`}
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
          <span>{completedProblems} / {totalProblems} Solved ({pct}%)</span>
        </div>
        <div className="progress-bar-bg">
          <div className="progress-bar-fill" style={{ width: `${pct}%` }}></div>
        </div>
      </div>
    </header>
  );
};
