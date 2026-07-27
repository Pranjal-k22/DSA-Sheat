import React, { useState } from 'react';
import { Header } from './components/Header';
import { ControlsBar } from './components/ControlsBar';
import { StepAccordion } from './components/StepAccordion';
import { NotesDrawer } from './components/NotesDrawer';
import { AuthModal } from './components/AuthModal';
import { SessionExpiredModal } from './components/auth/SessionExpiredModal';
import { AIAssistantDrawer } from './components/AIAssistantDrawer';
import { StudyRoomModal } from './components/StudyRoomModal';
import { NotificationCenter } from './components/NotificationCenter';
import { AdminDashboard } from './components/AdminDashboard';
import { useRoadmap } from './context/RoadmapContext';
import { useAuth } from './context/AuthContext';

export function AppContent() {
  const { roadmapData } = useRoadmap();
  const { user } = useAuth();
  const [activeNote, setActiveNote] = useState(null); // { id, name }
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
  const [isNotificationCenterOpen, setIsNotificationCenterOpen] = useState(false);
  const [isAdminDashboardOpen, setIsAdminDashboardOpen] = useState(false);

  const handleOpenNote = (id, name) => {
    setActiveNote({ id, name });
  };

  return (
    <div className="container">
      <Header
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenNotificationCenter={() => setIsNotificationCenterOpen(true)}
        onOpenAdminConsole={() => setIsAdminDashboardOpen(true)}
      />
      <ControlsBar />

      <div id="sheet-content">
        {Array.isArray(roadmapData) && roadmapData.map((sec, secIdx) => (
          <StepAccordion
            key={sec.sectionId || secIdx}
            section={sec}
            secIdx={secIdx}
            defaultOpen={secIdx === 0}
            onOpenNote={handleOpenNote}
          />
        ))}
      </div>

      {/* Floating Action Buttons */}
      <div style={{ position: 'fixed', bottom: '24px', right: '24px', display: 'flex', flexDirection: 'column', gap: '12px', zIndex: 99 }}>
        <button
          onClick={() => setIsRoomModalOpen(true)}
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '30px',
            padding: '12px 20px',
            fontWeight: 700,
            fontSize: '0.92rem',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(16, 185, 129, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          👥 Live Study Rooms
        </button>

        <button
          onClick={() => setIsAiDrawerOpen(true)}
          style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '30px',
            padding: '12px 20px',
            fontWeight: 700,
            fontSize: '0.92rem',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          🤖 AI Mentor & Code Reviewer
        </button>
      </div>

      <NotesDrawer activeNote={activeNote} onClose={() => setActiveNote(null)} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <AIAssistantDrawer isOpen={isAiDrawerOpen} onClose={() => setIsAiDrawerOpen(false)} />
      <StudyRoomModal isOpen={isRoomModalOpen} onClose={() => setIsRoomModalOpen(false)} />
      <NotificationCenter user={user} isOpen={isNotificationCenterOpen} onClose={() => setIsNotificationCenterOpen(false)} />
      <AdminDashboard user={user} isOpen={isAdminDashboardOpen} onClose={() => setIsAdminDashboardOpen(false)} />
      <SessionExpiredModal />
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
