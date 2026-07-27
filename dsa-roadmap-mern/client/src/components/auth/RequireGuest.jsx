import React from 'react';
import { useAuth } from '../../context/AuthContext';

export const RequireGuest = ({ children }) => {
  const { user, isGuest } = useAuth();

  if (!user || !isGuest) {
    return <div className="auth-error-notice">⚠️ Action restricted exclusively to Guest Explorer accounts.</div>;
  }

  return children;
};
