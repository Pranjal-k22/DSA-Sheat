import React from 'react';
import { useAuth } from '../../context/AuthContext';

export const SessionExpiredModal = () => {
  const { isSessionExpiredModalOpen, setIsSessionExpiredModalOpen } = useAuth();

  if (!isSessionExpiredModalOpen) return null;

  return (
    <div className="modal-overlay active" style={{ zIndex: 1100 }}>
      <div className="modal-card" style={{ maxWidth: '440px', textAlign: 'center' }}>
        <div className="modal-header">
          <div className="modal-title">⏰ Session Expired</div>
          <button className="modal-close" onClick={() => setIsSessionExpiredModalOpen(false)}>✕</button>
        </div>

        <div style={{ padding: '20px 0', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
          Your security session has expired or was revoked from another device. Please sign in again to continue tracking your progress.
        </div>

        <button
          className="btn-submit"
          onClick={() => {
            setIsSessionExpiredModalOpen(false);
            window.location.reload();
          }}
        >
          🔑 Re-authenticate / Sign In
        </button>
      </div>
    </div>
  );
};
