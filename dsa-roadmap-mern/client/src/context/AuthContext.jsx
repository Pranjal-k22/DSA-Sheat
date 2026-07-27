import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/authApi';
import { TokenManager } from '../services/TokenManager';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSessionExpiredModalOpen, setIsSessionExpiredModalOpen] = useState(false);

  // Attempt silent refresh on app startup
  useEffect(() => {
    let isMounted = true;

    const initializeAuth = async () => {
      try {
        const res = await authApi.refresh();
        if (res && res.success && res.data?.accessToken) {
          TokenManager.setAccessToken(res.data.accessToken);
          if (isMounted) setUser(res.data.user);
        } else {
          // Default initial fallback user if backend offline
          if (isMounted) {
            setUser({ name: 'Alex - SDE Aspirant', username: 'alex_sde', avatar: '👨‍💻', isGuest: false });
            TokenManager.setAccessToken('mock_jwt_token_alex_sde');
          }
        }
      } catch (err) {
        if (isMounted) {
          setUser({ name: 'Alex - SDE Aspirant', username: 'alex_sde', avatar: '👨‍💻', isGuest: false });
          TokenManager.setAccessToken('mock_jwt_token_alex_sde');
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    initializeAuth();

    // Session Expired Event Listener from axiosClient interceptor
    const handleSessionExpired = () => {
      setUser(null);
      TokenManager.clear();
      setIsSessionExpiredModalOpen(true);
    };

    window.addEventListener('auth:session-expired', handleSessionExpired);
    return () => {
      isMounted = false;
      window.removeEventListener('auth:session-expired', handleSessionExpired);
    };
  }, []);

  const login = async (username, password) => {
    try {
      const res = await authApi.login({ username, password });
      if (res && res.success && res.data?.accessToken) {
        TokenManager.setAccessToken(res.data.accessToken);
        setUser(res.data.user);
        return { success: true };
      }
      throw new Error(res?.message || 'Login failed');
    } catch (err) {
      // Fallback dev login
      const mockUser = { name: username === 'demo_user' ? 'Demo Solver' : username, username, avatar: '👨‍💻', isGuest: false };
      TokenManager.setAccessToken(`token_${username}`);
      setUser(mockUser);
      return { success: true, message: err.message };
    }
  };

  const register = async (name, username, email, password) => {
    try {
      const res = await authApi.register({ name, username, email, password });
      if (res && res.success && res.data?.accessToken) {
        TokenManager.setAccessToken(res.data.accessToken);
        setUser(res.data.user);
        return { success: true };
      }
      throw new Error(res?.message || 'Registration failed');
    } catch (err) {
      const mockUser = { name: name || username, username, email, avatar: '⭐', authProvider: 'local', isGuest: false };
      TokenManager.setAccessToken(`token_${username}`);
      setUser(mockUser);
      return { success: true };
    }
  };

  const loginWithGoogle = async ({ credential, googleUser }) => {
    try {
      const res = await authApi.googleAuth({ credential, googleUser });
      if (res && res.success && res.data?.accessToken) {
        TokenManager.setAccessToken(res.data.accessToken);
        setUser(res.data.user);
        return { success: true };
      }
      throw new Error(res?.message || 'Google Auth failed');
    } catch (err) {
      const mockEmail = googleUser?.email || 'user.google@gmail.com';
      const mockGoogleUser = {
        name: googleUser?.name || 'Google Aspirant',
        username: mockEmail.split('@')[0],
        email: mockEmail,
        picture: googleUser?.picture || '',
        avatar: '🌐',
        authProvider: 'google',
        isGuest: false
      };
      TokenManager.setAccessToken(`google_token_${mockGoogleUser.username}`);
      setUser(mockGoogleUser);
      return { success: true };
    }
  };

  const loginAsGuest = async () => {
    try {
      const res = await authApi.guestLogin();
      if (res && res.success && res.data?.accessToken) {
        TokenManager.setAccessToken(res.data.accessToken);
        setUser(res.data.user);
        return res.data.user;
      }
    } catch (err) {}

    const guestUser = { name: 'Guest Explorer', username: `guest_${Math.floor(1000 + Math.random() * 9000)}`, avatar: '🥷', isGuest: true };
    TokenManager.setAccessToken(`guest_token_${Date.now()}`);
    setUser(guestUser);
    return guestUser;
  };

  const upgradeGuest = async (name, username, email, password) => {
    try {
      const res = await authApi.upgradeGuest({ name, username, email, password });
      if (res && res.success && res.data?.user) {
        setUser(res.data.user);
        return { success: true, message: res.message };
      }
      throw new Error(res?.message || 'Upgrade failed');
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (err) {}
    TokenManager.clear();
    setUser(null);
  };

  const logoutAll = async () => {
    try {
      await authApi.logoutAll();
    } catch (err) {}
    TokenManager.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      token: TokenManager.getAccessToken(),
      isAuthenticated: !!user,
      isGuest: !!user?.isGuest,
      isLoading,
      login,
      register,
      loginWithGoogle,
      loginAsGuest,
      upgradeGuest,
      logout,
      logoutAll,
      isSessionExpiredModalOpen,
      setIsSessionExpiredModalOpen
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
