import React, { useState } from 'react';
import { Header } from './components/Header';
import { ControlsBar } from './components/ControlsBar';
import { StepAccordion } from './components/StepAccordion';
import { NotesDrawer } from './components/NotesDrawer';
import { AuthModal } from './components/AuthModal';
import { SessionExpiredModal } from './components/auth/SessionExpiredModal';
import { useRoadmap } from './context/RoadmapContext';

export function AppContent() {
  const { roadmapData } = useRoadmap();
  const [activeNote, setActiveNote] = useState(null); // { id, name }
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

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

      <NotesDrawer activeNote={activeNote} onClose={() => setActiveNote(null)} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <SessionExpiredModal />
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
