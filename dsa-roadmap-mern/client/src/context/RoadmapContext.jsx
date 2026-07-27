import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { tufRoadmapData } from '../data/roadmapData';

const RoadmapContext = createContext();

export const RoadmapProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [progress, setProgress] = useState({});
  const [notes, setNotes] = useState({});
  const [timers, setTimers] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('dsa_theme_mode') || 'dark');
  const [activeTimers, setActiveTimers] = useState({});

  // Sync theme mode on document body
  useEffect(() => {
    if (themeMode === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('dsa_theme_mode', themeMode);
  }, [themeMode]);

  const toggleTheme = () => {
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Fetch user data from Express REST API
  useEffect(() => {
    if (!user) return;
    const authHeader = { 'Authorization': `Bearer ${token}` };

    fetch('/api/progress', { headers: authHeader })
      .then(res => res.ok ? res.json() : {})
      .then(data => setProgress(data))
      .catch(() => {});

    fetch('/api/notes', { headers: authHeader })
      .then(res => res.ok ? res.json() : {})
      .then(data => setNotes(data))
      .catch(() => {});

    fetch('/api/timers', { headers: authHeader })
      .then(res => res.ok ? res.json() : {})
      .then(data => setTimers(data))
      .catch(() => {});
  }, [user, token]);

  const updateProgress = (problemId, status) => {
    setProgress(prev => ({ ...prev, [problemId]: status }));

    fetch('/api/progress/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ problemId, status })
    }).catch(() => {});
  };

  const updateNote = (problemId, noteObj) => {
    setNotes(prev => ({ ...prev, [problemId]: noteObj }));

    fetch('/api/notes/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ problemId, ...noteObj })
    }).catch(() => {});
  };

  const updateTimer = (problemId, seconds) => {
    setTimers(prev => ({ ...prev, [problemId]: seconds }));

    fetch('/api/timers/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ problemId, seconds })
    }).catch(() => {});
  };

  const toggleSolveTimer = (problemId) => {
    if (activeTimers[problemId]) {
      clearInterval(activeTimers[problemId]);
      setActiveTimers(prev => {
        const next = { ...prev };
        delete next[problemId];
        return next;
      });
    } else {
      const intervalId = setInterval(() => {
        setTimers(prev => {
          const current = (prev[problemId] || 0) + 1;
          updateTimer(problemId, current);
          return { ...prev, [problemId]: current };
        });
      }, 1000);

      setActiveTimers(prev => ({ ...prev, [problemId]: intervalId }));
    }
  };

  const resetSolveTimer = (problemId) => {
    if (activeTimers[problemId]) {
      clearInterval(activeTimers[problemId]);
      setActiveTimers(prev => {
        const next = { ...prev };
        delete next[problemId];
        return next;
      });
    }
    updateTimer(problemId, 0);
  };

  return (
    <RoadmapContext.Provider value={{
      roadmapData: tufRoadmapData,
      progress,
      notes,
      timers,
      searchQuery,
      setSearchQuery,
      activeFilter,
      setActiveFilter,
      themeMode,
      toggleTheme,
      updateProgress,
      updateNote,
      updateTimer,
      activeTimers,
      toggleSolveTimer,
      resetSolveTimer
    }}>
      {children}
    </RoadmapContext.Provider>
  );
};

export const useRoadmap = () => useContext(RoadmapContext);
