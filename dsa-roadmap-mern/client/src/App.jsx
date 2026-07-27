import React, { useState } from 'react';
import { Header } from './components/Header';
import { ControlsBar } from './components/ControlsBar';
import { StepAccordion } from './components/StepAccordion';
import { NotesDrawer } from './components/NotesDrawer';
import { AuthModal } from './components/AuthModal';
import { SessionExpiredModal } from './components/auth/SessionExpiredModal';
import { AIAssistantDrawer } from './components/AIAssistantDrawer';
import { useRoadmap } from './context/RoadmapContext';

export function AppContent() {
  const { roadmapData } = useRoadmap();
  const [activeNote, setActiveNote] = useState(null); // { id, name }
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);

  const handleOpenNote = (id, name) => {
    setActiveNote({ id, name });
  };

  return (
    <div className="container">
      <Header onOpenAuthModal={() => setIsAuthModalOpen(true)} />
      <ControlsBar />

      <div id="sheet-content">
        {roadmapData.map((sec, secIdx) => (
          <StepAccordion
            key={sec.sectionId}
            section={sec}
            secIdx={secIdx}
            defaultOpen={secIdx === 0}
            onOpenNote={handleOpenNote}
          />
        ))}
      </div>

      {/* Floating AI Mentor Launch Button */}
      <button
        onClick={() => setIsAiDrawerOpen(true)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
          color: '#fff',
          border: 'none',
          borderRadius: '30px',
          padding: '14px 22px',
          fontWeight: 700,
          fontSize: '0.95rem',
          cursor: 'pointer',
          boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)',
          zIndex: 99,
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        🤖 AI Mentor & Code Reviewer
      </button>

      <NotesDrawer activeNote={activeNote} onClose={() => setActiveNote(null)} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <AIAssistantDrawer isOpen={isAiDrawerOpen} onClose={() => setIsAiDrawerOpen(false)} />
      <SessionExpiredModal />
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
