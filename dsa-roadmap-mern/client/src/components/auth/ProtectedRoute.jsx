import React from 'react';
import { useAuth } from '../../context/AuthContext';

export const ProtectedRoute = ({ children, fallback }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="auth-loader">⚡ Loading session...</div>;
  }

  if (!user) {
    return fallback || <div className="auth-error-notice">🔒 Access restricted. Please sign in to view this section.</div>;
  }

  return children;
};
