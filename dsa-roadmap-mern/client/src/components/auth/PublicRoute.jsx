import React from 'react';
import { useAuth } from '../../context/AuthContext';

export const PublicRoute = ({ children, fallback }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="auth-loader">⚡ Checking auth state...</div>;
  }

  if (user && !user.isGuest) {
    return fallback || null;
  }

  return children;
};
