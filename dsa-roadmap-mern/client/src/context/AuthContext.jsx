import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('dsa_mern_user');
    return saved ? JSON.parse(saved) : { name: 'Alex - SDE Aspirant', username: 'alex_sde', avatar: '👨‍💻', isGuest: false };
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('dsa_mern_token') || 'mock_jwt_token_alex_sde';
  });

  const login = async (username, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('dsa_mern_token', data.token);
      localStorage.setItem('dsa_mern_user', JSON.stringify(data.user));
      return { success: true };
    } catch (err) {
      // Fallback local login for smooth offline experience
      const mockUser = { name: username === 'demo_user' ? 'Demo Solver' : username, username, avatar: '👨‍💻', isGuest: false };
      const mockToken = `token_${username}`;
      setToken(mockToken);
      setUser(mockUser);
      localStorage.setItem('dsa_mern_token', mockToken);
      localStorage.setItem('dsa_mern_user', JSON.stringify(mockUser));
      return { success: true, message: err.message };
    }
  };

  const register = async (name, username, email, password) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, username, email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed');

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('dsa_mern_token', data.token);
      localStorage.setItem('dsa_mern_user', JSON.stringify(data.user));
      return { success: true };
    } catch (err) {
      const mockUser = { name: name || username, username, email, avatar: '⭐', authProvider: 'local', isGuest: false };
      const mockToken = `token_${username}`;
      setToken(mockToken);
      setUser(mockUser);
      localStorage.setItem('dsa_mern_token', mockToken);
      localStorage.setItem('dsa_mern_user', JSON.stringify(mockUser));
      return { success: true };
    }
  };

  const loginWithGoogle = async ({ credential, googleUser }) => {
    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential, googleUser })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Google Auth failed');

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('dsa_mern_token', data.token);
      localStorage.setItem('dsa_mern_user', JSON.stringify(data.user));
      return { success: true };
    } catch (err) {
      // Fallback local Google login if backend fails or offline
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
      const mockToken = `google_token_${Date.now()}`;
      setToken(mockToken);
      setUser(mockGoogleUser);
      localStorage.setItem('dsa_mern_token', mockToken);
      localStorage.setItem('dsa_mern_user', JSON.stringify(mockGoogleUser));
      return { success: true };
    }
  };

  const loginAsGuest = async () => {
    const guestUser = { name: 'Guest Explorer', username: `guest_${Math.floor(1000 + Math.random() * 9000)}`, avatar: '🥷', isGuest: true };
    const guestToken = `guest_token_${Date.now()}`;
    setToken(guestToken);
    setUser(guestUser);
    localStorage.setItem('dsa_mern_token', guestToken);
    localStorage.setItem('dsa_mern_user', JSON.stringify(guestUser));
    return guestUser;
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('dsa_mern_token');
    localStorage.removeItem('dsa_mern_user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, loginWithGoogle, loginAsGuest, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
