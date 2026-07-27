import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { tufRoadmapData } from '../data/roadmapData';
import { roadmapApi } from '../api/roadmapApi';

const RoadmapContext = createContext();

export const RoadmapProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [roadmapData, setRoadmapData] = useState(tufRoadmapData);
  const [activeRoadmapSlug, setActiveRoadmapSlug] = useState('tuf-a2z-sheet');
  const [progress, setProgress] = useState({});
  const [notes, setNotes] = useState({});
  const [timers, setTimers] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCompany, setSelectedCompany] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');
  const [themeMode, setThemeMode] = useState(() => localStorage.getItem('dsa_theme_mode') || 'dark');
  const [activeTimers, setActiveTimers] = useState({});
  const [companiesList, setCompaniesList] = useState([]);
  const [tagsList, setTagsList] = useState([]);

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

  // Fetch dynamic roadmap & metadata from REST API
  useEffect(() => {
    let isMounted = true;

    roadmapApi.getRoadmapBySlug(activeRoadmapSlug)
      .then(res => {
        if (isMounted && res.success && res.data?.roadmap?.sections) {
          const formattedSections = res.data.roadmap.sections.map((sec, secIdx) => ({
            step: sec.step || `Step ${secIdx + 1}`,
            sectionTitle: sec.title,
            description: sec.description,
            sectionId: sec.slug || `sec_${secIdx}`,
            topics: (sec.topics || []).map((top, topIdx) => ({
              id: top.slug || `top_${topIdx}`,
              name: top.title,
              problems: (top.problems || []).map((prob, probIdx) => ({
                id: prob.slug || prob.legacyId || `prob_s${secIdx}_t${topIdx}_p${probIdx}`,
                legacyId: prob.legacyId || `prob_s${secIdx}_t${topIdx}_p${probIdx}`,
                name: prob.title,
                difficulty: prob.difficulty,
                status: 'todo',
                link1: prob.url || prob.link1 || '',
                link2: prob.link2 || '',
                link3: prob.link3 || '',
                companies: prob.companies || [],
                tags: prob.tags || []
              }))
            }))
          }));
          setRoadmapData(formattedSections);
        }
      })
      .catch(() => {});

    roadmapApi.getCompanies()
      .then(res => {
        if (isMounted && res.success && res.data?.companies) {
          setCompaniesList(res.data.companies);
        }
      })
      .catch(() => {});

    roadmapApi.getTags()
      .then(res => {
        if (isMounted && res.success && res.data?.tags) {
          setTagsList(res.data.tags);
        }
      })
      .catch(() => {});

    return () => { isMounted = false; };
  }, [activeRoadmapSlug]);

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
      updateTimer(problemId, timers[problemId] || 0);
    } else {
      const intervalId = setInterval(() => {
        setTimers(prev => {
          const current = (prev[problemId] || 0) + 1;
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
      roadmapData,
      activeRoadmapSlug,
      setActiveRoadmapSlug,
      progress,
      notes,
      timers,
      searchQuery,
      setSearchQuery,
      activeFilter,
      setActiveFilter,
      selectedCompany,
      setSelectedCompany,
      selectedTag,
      setSelectedTag,
      companiesList,
      tagsList,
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
