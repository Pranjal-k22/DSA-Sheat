import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';

export const AuthModal = ({ isOpen, onClose }) => {
  const { user, isGuest, login, register, loginWithGoogle, loginAsGuest, upgradeGuest } = useAuth();
  const [activeTab, setActiveTab] = useState('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [googleModalEmail, setGoogleModalEmail] = useState('');
  const [showFastGooglePrompt, setShowFastGooglePrompt] = useState(false);

  const rawClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
  const isPlaceholderClientId = !rawClientId || rawClientId.includes('YOUR_GOOGLE_CLIENT_ID');

  if (!isOpen) return null;

  const calculatePasswordStrength = (pass) => {
    if (!pass) return { label: 'None', color: '#6b7280', pct: 0 };
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/\d/.test(pass)) score++;
    if (/[@$!%*?&_\-#^()+=~`<>,.:;/{}\\|]/.test(pass)) score++;

    if (score <= 2) return { label: 'Weak ⚠️', color: '#ef4444', pct: 33 };
    if (score === 3 || score === 4) return { label: 'Good 👍', color: '#f59e0b', pct: 66 };
    return { label: 'Strong 💪 (Enterprise Grade)', color: '#10b981', pct: 100 };
  };

  const strength = calculatePasswordStrength(password);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    const res = await login(username, password);
    if (res.success) {
      onClose();
    } else {
      setErrorMsg(res.message || 'Invalid username or password');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isGuest) {
      // Upgrade guest account without losing transient data
      const res = await upgradeGuest(name, username, email, password);
      if (res.success) {
        setSuccessMsg('Guest account successfully upgraded to permanent account! 🎉');
        setTimeout(() => onClose(), 1500);
      } else {
        setErrorMsg(res.message || 'Guest account upgrade failed');
      }
      return;
    }

    const res = await register(name, username, email, password);
    if (res.success) {
      onClose();
    } else {
      setErrorMsg(res.message || 'Registration failed');
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setErrorMsg('');
    const res = await loginWithGoogle({ credential: credentialResponse.credential });
    if (res.success) {
      onClose();
    } else {
      setErrorMsg('Google Sign-In failed');
    }
  };

  const handleFastGoogleLogin = async (customEmail) => {
    setErrorMsg('');
    const targetEmail = customEmail || googleModalEmail || 'alex.developer@gmail.com';
    const googleUser = {
      email: targetEmail,
      name: targetEmail.split('@')[0].replace('.', ' ').toUpperCase(),
      picture: `https://api.dicebear.com/7.x/avataaars/svg?seed=${targetEmail}`,
      googleId: `google_${Date.now()}`
    };
    const res = await loginWithGoogle({ googleUser });
    if (res.success) {
      onClose();
    } else {
      setErrorMsg('Google login failed');
    }
  };

  const handleQuickDemo = async (u, p) => {
    await login(u, p);
    onClose();
  };

  const handleGuest = async () => {
    await loginAsGuest();
    onClose();
  };

  return (
    <div className="modal-overlay active">
      <div className="modal-card">
        <div className="modal-header">
          <div className="modal-title">
            {isGuest ? '🥷 Upgrade Guest Account to Permanent' : 'Sign In / Register - DSA Tracker'}
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {isGuest && (
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '8px', padding: '10px', fontSize: '0.82rem', color: '#10b981', marginBottom: '14px' }}>
            💡 You are currently using a <strong>Guest Session</strong>. Upgrading will preserve all your solved problems, timers, and notes seamlessly!
          </div>
        )}

        {/* Google Authentication Section */}
        <div className="google-auth-container">
          <div className="google-auth-title">✨ Google OAuth 2.0 & 1-Click Sign-In</div>
          
          {isPlaceholderClientId && (
            <div style={{
              background: 'rgba(234, 179, 8, 0.12)',
              border: '1px solid rgba(234, 179, 8, 0.3)',
              borderRadius: '8px',
              padding: '10px 12px',
              marginBottom: '12px',
              fontSize: '0.78rem',
              color: '#facc15',
              textAlign: 'left',
              lineHeight: '1.4'
            }}>
              💡 <strong>Note on Google OAuth Key:</strong> To test popup OAuth login, set <code>VITE_GOOGLE_CLIENT_ID</code> in <code>client/.env</code>. <br/>
              👉 <strong>Or click 1-Click Instant Gmail Sign-In below:</strong>
            </div>
          )}

          {!isPlaceholderClientId && (
            <div className="google-btn-wrapper">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => {
                  setErrorMsg('Google Auth Popup failed. Use 1-Click Gmail Sign-In below.');
                }}
                useOneTap
                theme="filled_blue"
                shape="pill"
                text="continue_with"
              />
            </div>
          )}

          <button
            type="button"
            className="btn-google-custom"
            style={{ marginTop: '6px' }}
            onClick={() => handleFastGoogleLogin()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>⚡ 1-Click Instant Gmail Sign-In</span>
          </button>

          <button
            type="button"
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '0.75rem',
              marginTop: '8px',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
            onClick={() => setShowFastGooglePrompt(!showFastGooglePrompt)}
          >
            {showFastGooglePrompt ? '▲ Hide Custom Gmail Input' : '▼ Enter Specific Gmail Address...'}
          </button>

          {showFastGooglePrompt && (
            <div className="fast-google-box">
              <input
                type="email"
                placeholder="Enter your Gmail (e.g. user@gmail.com)..."
                value={googleModalEmail}
                onChange={(e) => setGoogleModalEmail(e.target.value)}
                className="fast-google-input"
              />
              <button
                type="button"
                className="fast-google-submit-btn"
                onClick={() => handleFastGoogleLogin()}
              >
                Sign In
              </button>
            </div>
          )}
        </div>

        <div className="auth-divider">
          <span>OR WITH CREDENTIALS</span>
        </div>

        <div className="auth-tabs">
          <button
            className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => { setActiveTab('login'); setErrorMsg(''); setSuccessMsg(''); }}
          >
            Login
          </button>
          <button
            className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => { setActiveTab('register'); setErrorMsg(''); setSuccessMsg(''); }}
          >
            {isGuest ? 'Upgrade Account' : 'Register with Email'}
          </button>
        </div>

        {errorMsg && (
          <div className="auth-error-badge">
            ⚠️ {errorMsg}
          </div>
        )}

        {successMsg && (
          <div style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '10px', borderRadius: '8px', marginBottom: '12px', fontSize: '0.85rem' }}>
            {successMsg}
          </div>
        )}

        {activeTab === 'login' ? (
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username or Email</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username or email..."
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
              />
            </div>
            <button type="submit" className="btn-submit">Sign In</button>
          </form>
        ) : (
          <form onSubmit={handleRegister}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name (e.g. Alex SDE)"
              />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@gmail.com"
              />
            </div>
            <div className="form-group">
              <label>Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Choose username (e.g. alex_coder)..."
              />
            </div>
            <div className="form-group">
              <label>Password (Min 8 chars, 1 uppercase, 1 number, 1 special char)</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Choose password..."
              />
              {password && (
                <div style={{ marginTop: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: strength.color }}>
                    <span>Password Strength:</span>
                    <strong>{strength.label}</strong>
                  </div>
                  <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '3px' }}>
                    <div style={{ width: `${strength.pct}%`, height: '100%', background: strength.color, borderRadius: '2px', transition: 'width 0.3s' }}></div>
                  </div>
                </div>
              )}
            </div>
            <button type="submit" className="btn-submit">
              {isGuest ? 'Save & Upgrade Account' : 'Create Enterprise Account'}
            </button>
          </form>
        )}

        <div className="demo-users-box">
          <div className="demo-title">⚡ Instant Quick Access</div>
          <div className="demo-btn-group">
            <button className="demo-btn" onClick={() => handleQuickDemo('alex_sde', 'password123')}>👨‍💻 Alex (SDE)</button>
            <button className="demo-btn" onClick={() => handleFastGoogleLogin('google.aspirant@gmail.com')}>🌐 Google User</button>
            <button className="demo-btn" style={{ borderColor: 'var(--accent-cyan)' }} onClick={handleGuest}>🥷 Guest Session</button>
          </div>
        </div>
      </div>
    </div>
  );
};
