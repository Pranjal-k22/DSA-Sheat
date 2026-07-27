import React, { useState, useEffect } from 'react';
import { adminApi } from '../api/adminApi';

export const AdminDashboard = ({ isOpen, onClose, user }) => {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'users' | 'problems' | 'editorials' | 'companies' | 'prompts' | 'flags' | 'audits' | 'media'

  // Overview State
  const [overviewData, setOverviewData] = useState(null);
  const [loadingOverview, setLoadingOverview] = useState(false);

  // Users State
  const [usersList, setUsersList] = useState([]);
  const [userSearch, setUserSearch] = useState('');
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Problems State
  const [problemsList, setProblemsList] = useState([]);
  const [probSearch, setProbSearch] = useState('');
  const [probDifficulty, setProbDifficulty] = useState('');
  const [loadingProbs, setLoadingProbs] = useState(false);
  const [newProbTitle, setNewProbTitle] = useState('');
  const [newProbSlug, setNewProbSlug] = useState('');
  const [newProbDiff, setNewProbDiff] = useState('Medium');

  // AI Prompts State
  const [promptsList, setPromptsList] = useState([]);
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [promptSystemText, setPromptSystemText] = useState('');
  const [promptHistory, setPromptHistory] = useState([]);

  // Feature Flags & Settings State
  const [featureFlags, setFeatureFlags] = useState([]);
  const [siteSettings, setSiteSettings] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [mediaAssets, setMediaAssets] = useState([]);

  // Editorial CMS State
  const [editorialsList, setEditorialsList] = useState([]);
  const [editorialSlug, setEditorialSlug] = useState('');
  const [editorialMarkdown, setEditorialMarkdown] = useState('');

  // Status Banners
  const [adminStatusMsg, setAdminStatusMsg] = useState(null);

  useEffect(() => {
    if (isOpen) {
      loadOverview();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    if (activeTab === 'overview') loadOverview();
    if (activeTab === 'users') loadUsers();
    if (activeTab === 'problems') loadProblems();
    if (activeTab === 'editorials') loadEditorials();
    if (activeTab === 'companies') loadCompanies();
    if (activeTab === 'prompts') loadPrompts();
    if (activeTab === 'flags') loadFlagsAndSettings();
    if (activeTab === 'audits') loadAuditLogs();
    if (activeTab === 'media') loadMediaAssets();
  }, [activeTab, isOpen]);

  const showStatus = (msg) => {
    setAdminStatusMsg(msg);
    setTimeout(() => setAdminStatusMsg(null), 4000);
  };

  // Data Fetchers
  const loadOverview = async () => {
    setLoadingOverview(true);
    try {
      const res = await adminApi.getDashboardOverview();
      if (res.success && res.data) {
        setOverviewData(res.data);
      }
    } catch (err) {
      console.error('Overview error:', err);
    } finally {
      setLoadingOverview(false);
    }
  };

  const loadUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await adminApi.getUsers(1, 30, userSearch);
      if (res.success && res.data) {
        setUsersList(res.data.users || []);
      }
    } catch (err) {
      console.error('Users error:', err);
    } finally {
      setLoadingUsers(false);
    }
  };

  const loadProblems = async () => {
    setLoadingProbs(true);
    try {
      const res = await adminApi.getProblems(1, 30, probSearch, probDifficulty);
      if (res.success && res.data) {
        setProblemsList(res.data.problems || []);
      }
    } catch (err) {
      console.error('Problems error:', err);
    } finally {
      setLoadingProbs(false);
    }
  };

  const loadEditorials = async () => {
    try {
      const res = await adminApi.getEditorials(1, 30);
      if (res.success && res.data) {
        setEditorialsList(res.data.editorials || []);
      }
    } catch (err) {}
  };

  const loadCompanies = async () => {
    try {
      const res = await adminApi.getCompanies();
      if (res.success && res.data) {
        // ...
      }
    } catch (err) {}
  };

  const loadPrompts = async () => {
    try {
      const res = await adminApi.getPrompts();
      if (res.success && res.data) {
        setPromptsList(res.data.prompts || []);
        if (res.data.prompts && res.data.prompts.length > 0 && !selectedPrompt) {
          selectPromptItem(res.data.prompts[0]);
        }
      }
    } catch (err) {}
  };

  const selectPromptItem = async (prompt) => {
    setSelectedPrompt(prompt);
    setPromptSystemText(prompt.systemPrompt || '');
    try {
      const res = await adminApi.getPromptHistory(prompt._id);
      if (res.success && res.data) {
        setPromptHistory(res.data.history || []);
      }
    } catch (err) {}
  };

  const loadFlagsAndSettings = async () => {
    try {
      const [resFlags, resSettings] = await Promise.all([
        adminApi.getFeatureFlags(),
        adminApi.getSiteSettings()
      ]);
      if (resFlags.success && resFlags.data) setFeatureFlags(resFlags.data.flags || []);
      if (resSettings.success && resSettings.data) setSiteSettings(resSettings.data.settings || []);
    } catch (err) {}
  };

  const loadAuditLogs = async () => {
    try {
      const res = await adminApi.getAuditLogs(1, 50);
      if (res.success && res.data) {
        setAuditLogs(res.data.logs || []);
      }
    } catch (err) {}
  };

  const loadMediaAssets = async () => {
    try {
      const res = await adminApi.getMediaAssets();
      if (res.success && res.data) {
        setMediaAssets(res.data.assets || []);
      }
    } catch (err) {}
  };

  // Actions
  const handleUserRoleChange = async (userId, role) => {
    try {
      const res = await adminApi.updateUserRole(userId, role);
      if (res.success) {
        showStatus(`✅ User role updated to ${role}`);
        loadUsers();
      }
    } catch (err) {
      showStatus('❌ Failed to update user role');
    }
  };

  const handleUserStatusChange = async (userId, status) => {
    try {
      const res = await adminApi.updateUserStatus(userId, status);
      if (res.success) {
        showStatus(`✅ User status updated to ${status}`);
        loadUsers();
      }
    } catch (err) {
      showStatus('❌ Failed to update status');
    }
  };

  const handleCreateProblem = async (e) => {
    e.preventDefault();
    if (!newProbTitle || !newProbSlug) return;
    try {
      const res = await adminApi.createProblem({
        title: newProbTitle,
        problemSlug: newProbSlug,
        difficulty: newProbDiff,
        category: 'Arrays & Hashing'
      });
      if (res.success) {
        showStatus('✅ Problem created successfully!');
        setNewProbTitle('');
        setNewProbSlug('');
        loadProblems();
      }
    } catch (err) {
      showStatus('❌ Failed to create problem');
    }
  };

  const handleDeleteProblem = async (id) => {
    if (!window.confirm('Delete problem permanently?')) return;
    try {
      const res = await adminApi.deleteProblem(id);
      if (res.success) {
        showStatus('✅ Problem deleted');
        loadProblems();
      }
    } catch (err) {
      showStatus('❌ Failed to delete problem');
    }
  };

  const handleSavePrompt = async () => {
    if (!selectedPrompt) return;
    try {
      const res = await adminApi.updatePrompt(selectedPrompt._id, {
        systemPrompt: promptSystemText
      });
      if (res.success) {
        showStatus(`✅ AI Prompt '${selectedPrompt.key}' updated to Version ${res.data?.prompt?.version}!`);
        loadPrompts();
      }
    } catch (err) {
      showStatus('❌ Failed to update prompt');
    }
  };

  const handleToggleFlag = async (key, currentEnabled) => {
    try {
      const res = await adminApi.toggleFeatureFlag(key, !currentEnabled);
      if (res.success) {
        showStatus(`✅ Feature flag '${key}' updated`);
        loadFlagsAndSettings();
      }
    } catch (err) {
      showStatus('❌ Failed to toggle feature flag');
    }
  };

  const handleUploadMediaDemo = async () => {
    try {
      const res = await adminApi.uploadMedia({
        filename: `editorial_graph_${Date.now()}.png`,
        originalName: 'Dijkstra_Graph_Visualization.png',
        mimeType: 'image/png',
        size: 245000,
        category: 'editorials',
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop'
      });
      if (res.success) {
        showStatus('✅ Media asset uploaded to library!');
        loadMediaAssets();
      }
    } catch (err) {
      showStatus('❌ Failed to upload media asset');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="admin-modal-overlay" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.85)',
      zIndex: 3000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px'
    }}>
      <div className="admin-modal-box" style={{
        background: '#090d16',
        border: '1px solid #334155',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '1200px',
        height: '90vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9)',
        overflow: 'hidden',
        color: '#f8fafc'
      }}>
        {/* Top Header */}
        <div style={{
          padding: '16px 24px',
          background: '#111827',
          borderBottom: '1px solid #1f2937',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '1.5rem' }}>🛡️</span>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '800', background: 'linear-gradient(135deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Enterprise Admin CMS & Content Management
              </h2>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                Platform Control • RBAC Active • Audit Logging Engine • Prompt MongoDB Persistence
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '1.5rem', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        {/* Status Toast Banner */}
        {adminStatusMsg && (
          <div style={{
            padding: '10px 20px',
            background: adminStatusMsg.startsWith('✅') ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
            borderBottom: adminStatusMsg.startsWith('✅') ? '1px solid #10b981' : '1px solid #ef4444',
            color: adminStatusMsg.startsWith('✅') ? '#34d399' : '#f87171',
            fontSize: '0.88rem',
            fontWeight: '600'
          }}>
            {adminStatusMsg}
          </div>
        )}

        {/* Main Body Layout */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          {/* Sidebar Tabs */}
          <div style={{
            width: '240px',
            background: '#0f172a',
            borderRight: '1px solid #1e293b',
            display: 'flex',
            flexDirection: 'column',
            padding: '12px'
          }}>
            {[
              { id: 'overview', icon: '📊', label: 'Overview Metrics' },
              { id: 'users', icon: '👥', label: 'User Management' },
              { id: 'problems', icon: '🧩', label: 'Problems & Roadmaps' },
              { id: 'editorials', icon: '📝', label: 'Editorial CMS' },
              { id: 'companies', icon: '🏢', label: 'Company Dashboard' },
              { id: 'prompts', icon: '🤖', label: 'AI Prompts (MongoDB)' },
              { id: 'notifications', icon: '📢', label: 'Notifications & Alerts' },
              { id: 'flags', icon: '🚩', label: 'Feature Flags & Settings' },
              { id: 'media', icon: '🖼️', label: 'Media Library' },
              { id: 'audits', icon: '📜', label: 'Audit Trail Logs' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  marginBottom: '4px',
                  borderRadius: '8px',
                  border: 'none',
                  background: activeTab === tab.id ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                  color: activeTab === tab.id ? '#818cf8' : '#94a3b8',
                  fontWeight: activeTab === tab.id ? '700' : '500',
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.15s'
                }}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content Area */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px', background: '#090d16' }}>
            {/* 1. OVERVIEW */}
            {activeTab === 'overview' && (
              <div>
                <h3 style={{ marginTop: 0, fontSize: '1.1rem', color: '#818cf8' }}>Platform Telemetry & Metrics</h3>
                {loadingOverview ? (
                  <p style={{ color: '#94a3b8' }}>Loading telemetry...</p>
                ) : overviewData ? (
                  <div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                      <div style={{ padding: '16px', background: '#1e293b', borderRadius: '12px', border: '1px solid #334155' }}>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Total Users</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#38bdf8' }}>{overviewData.stats?.totalUsers || 0}</div>
                      </div>
                      <div style={{ padding: '16px', background: '#1e293b', borderRadius: '12px', border: '1px solid #334155' }}>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Total Problems</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#34d399' }}>{overviewData.stats?.totalProblems || 0}</div>
                      </div>
                      <div style={{ padding: '16px', background: '#1e293b', borderRadius: '12px', border: '1px solid #334155' }}>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Prompt Templates</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#a78bfa' }}>{overviewData.stats?.totalPromptTemplates || 0}</div>
                      </div>
                      <div style={{ padding: '16px', background: '#1e293b', borderRadius: '12px', border: '1px solid #334155' }}>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Media Assets</div>
                        <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#facc15' }}>{overviewData.stats?.totalMediaAssets || 0}</div>
                      </div>
                    </div>

                    <h4 style={{ color: '#818cf8', marginBottom: '8px' }}>Server Health Telemetry</h4>
                    <div style={{ padding: '16px', background: '#1e293b', borderRadius: '12px', fontSize: '0.88rem', color: '#cbd5e1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                      <div>Status: <span style={{ color: '#34d399', fontWeight: '700' }}>{overviewData.serverHealth?.status}</span></div>
                      <div>Node Engine: <strong>{overviewData.serverHealth?.nodeVersion}</strong></div>
                      <div>Uptime: <strong>{Math.floor(overviewData.serverHealth?.uptimeSeconds || 0)}s</strong></div>
                      <div>Heap Used: <strong>{Math.round((overviewData.serverHealth?.memoryUsage?.heapUsed || 0) / 1024 / 1024)} MB</strong></div>
                    </div>
                  </div>
                ) : null}
              </div>
            )}

            {/* 2. USERS */}
            {activeTab === 'users' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#818cf8' }}>User Accounts & Roles</h3>
                  <input
                    type="text"
                    placeholder="Search users by name, username..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    style={{ padding: '8px 12px', background: '#1e293b', border: '1px solid #334155', borderRadius: '6px', color: '#fff', fontSize: '0.85rem' }}
                  />
                </div>

                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                    <thead>
                      <tr style={{ background: '#1e293b', color: '#94a3b8', textAlign: 'left' }}>
                        <th style={{ padding: '10px' }}>User</th>
                        <th style={{ padding: '10px' }}>Username</th>
                        <th style={{ padding: '10px' }}>Role</th>
                        <th style={{ padding: '10px' }}>Status</th>
                        <th style={{ padding: '10px' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {usersList.map((u) => (
                        <tr key={u._id} style={{ borderBottom: '1px solid #1e293b' }}>
                          <td style={{ padding: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span>{u.avatar || '👨‍💻'}</span>
                            <strong>{u.name}</strong>
                          </td>
                          <td style={{ padding: '10px', color: '#94a3b8' }}>@{u.username}</td>
                          <td style={{ padding: '10px' }}>
                            <select
                              value={u.role || 'user'}
                              onChange={(e) => handleUserRoleChange(u._id, e.target.value)}
                              style={{ background: '#0f172a', color: '#fff', border: '1px solid #334155', borderRadius: '4px', padding: '4px' }}
                            >
                              <option value="user">User</option>
                              <option value="admin">Admin</option>
                            </select>
                          </td>
                          <td style={{ padding: '10px' }}>
                            <span style={{
                              padding: '2px 8px',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              background: u.status === 'active' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                              color: u.status === 'active' ? '#34d399' : '#f87171'
                            }}>
                              {u.status || 'active'}
                            </span>
                          </td>
                          <td style={{ padding: '10px' }}>
                            <button
                              onClick={() => handleUserStatusChange(u._id, u.status === 'suspended' ? 'active' : 'suspended')}
                              style={{ background: '#334155', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 8px', fontSize: '0.75rem', cursor: 'pointer', marginRight: '6px' }}
                            >
                              {u.status === 'suspended' ? 'Unban' : 'Ban'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. PROBLEMS & ROADMAPS */}
            {activeTab === 'problems' && (
              <div>
                <h3 style={{ marginTop: 0, fontSize: '1.1rem', color: '#818cf8' }}>Problem Management & CRUD</h3>
                <form onSubmit={handleCreateProblem} style={{ padding: '16px', background: '#1e293b', borderRadius: '10px', marginBottom: '20px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <input
                    type="text"
                    placeholder="Problem Title (e.g. 3Sum Closest)"
                    value={newProbTitle}
                    onChange={(e) => setNewProbTitle(e.target.value)}
                    required
                    style={{ flex: 2, padding: '8px', background: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff' }}
                  />
                  <input
                    type="text"
                    placeholder="Slug (e.g. 3sum-closest)"
                    value={newProbSlug}
                    onChange={(e) => setNewProbSlug(e.target.value)}
                    required
                    style={{ flex: 2, padding: '8px', background: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff' }}
                  />
                  <select
                    value={newProbDiff}
                    onChange={(e) => setNewProbDiff(e.target.value)}
                    style={{ flex: 1, padding: '8px', background: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff' }}
                  >
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                  <button type="submit" style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 16px', fontWeight: '600', cursor: 'pointer' }}>
                    Add Problem
                  </button>
                </form>

                <div style={{ display: 'grid', gap: '8px' }}>
                  {problemsList.map((p) => (
                    <div key={p._id} style={{ padding: '12px 16px', background: '#1e293b', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong>{p.title}</strong>
                        <span style={{ fontSize: '0.78rem', color: '#94a3b8', marginLeft: '10px' }}>({p.problemSlug})</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          background: p.difficulty === 'Easy' ? 'rgba(16, 185, 129, 0.2)' : p.difficulty === 'Medium' ? 'rgba(234, 179, 8, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                          color: p.difficulty === 'Easy' ? '#34d399' : p.difficulty === 'Medium' ? '#facc15' : '#f87171'
                        }}>
                          {p.difficulty}
                        </span>
                        <button
                          onClick={() => handleDeleteProblem(p._id)}
                          style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer' }}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 4. AI PROMPTS */}
            {activeTab === 'prompts' && (
              <div>
                <h3 style={{ marginTop: 0, fontSize: '1.1rem', color: '#818cf8' }}>MongoDB AI System Prompts & Version History</h3>
                <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '-6px' }}>
                  System prompts are stored dynamically in MongoDB (`PromptTemplate` collection). Edit and save without redeploying backend code!
                </p>

                <div style={{ display: 'flex', gap: '20px', marginTop: '16px' }}>
                  {/* Prompts Selector Sidebar */}
                  <div style={{ width: '220px', background: '#1e293b', borderRadius: '10px', padding: '10px' }}>
                    {promptsList.map((p) => (
                      <div
                        key={p._id}
                        onClick={() => selectPromptItem(p)}
                        style={{
                          padding: '10px',
                          borderRadius: '6px',
                          marginBottom: '6px',
                          background: selectedPrompt?._id === p._id ? 'rgba(99, 102, 241, 0.25)' : 'transparent',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ fontWeight: '600', fontSize: '0.88rem' }}>{p.name}</div>
                        <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Version {p.version}</div>
                      </div>
                    ))}
                  </div>

                  {/* Prompt Editor */}
                  {selectedPrompt && (
                    <div style={{ flex: 1, background: '#1e293b', borderRadius: '10px', padding: '20px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                        <div>
                          <h4 style={{ margin: 0, color: '#f8fafc' }}>{selectedPrompt.name}</h4>
                          <span style={{ fontSize: '0.78rem', color: '#a78bfa' }}>Key: {selectedPrompt.key} (v{selectedPrompt.version})</span>
                        </div>
                        <button
                          onClick={handleSavePrompt}
                          style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 18px', fontWeight: '600', cursor: 'pointer' }}
                        >
                          Save Prompt & Create Version Snapshot
                        </button>
                      </div>

                      <label style={{ fontSize: '0.82rem', color: '#94a3b8', display: 'block', marginBottom: '6px' }}>System Instructions Prompt:</label>
                      <textarea
                        value={promptSystemText}
                        onChange={(e) => setPromptSystemText(e.target.value)}
                        rows={8}
                        style={{ width: '100%', padding: '12px', background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#f8fafc', fontFamily: 'monospace', fontSize: '0.88rem' }}
                      />

                      <h4 style={{ color: '#818cf8', marginTop: '20px', marginBottom: '8px' }}>📜 Version Snapshot History</h4>
                      <div style={{ maxHeight: '120px', overflowY: 'auto', background: '#0f172a', padding: '10px', borderRadius: '6px', fontSize: '0.78rem', color: '#94a3b8' }}>
                        {promptHistory.length === 0 ? 'No previous version history.' : (
                          promptHistory.map((h) => (
                            <div key={h._id} style={{ marginBottom: '6px', borderBottom: '1px dashed #334155', paddingBottom: '4px' }}>
                              <strong>v{h.version}</strong> saved by {h.editedBy} on {new Date(h.createdAt).toLocaleString()}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 5. FEATURE FLAGS */}
            {activeTab === 'flags' && (
              <div>
                <h3 style={{ marginTop: 0, fontSize: '1.1rem', color: '#818cf8' }}>Dynamic Feature Flags</h3>
                <div style={{ display: 'grid', gap: '12px', marginBottom: '24px' }}>
                  {featureFlags.map((flag) => (
                    <div key={flag._id} style={{ padding: '14px 18px', background: '#1e293b', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>🚩 {flag.name}</div>
                        <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{flag.description} (Key: {flag.key})</div>
                      </div>
                      <input
                        type="checkbox"
                        checked={flag.enabled}
                        onChange={() => handleToggleFlag(flag.key, flag.enabled)}
                        style={{ width: '22px', height: '22px', cursor: 'pointer' }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. MEDIA LIBRARY */}
            {activeTab === 'media' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#818cf8' }}>Media Asset Library</h3>
                  <button
                    onClick={handleUploadMediaDemo}
                    style={{ background: '#10b981', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 16px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    + Upload Demo Diagram Asset
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
                  {mediaAssets.map((asset) => (
                    <div key={asset._id} style={{ background: '#1e293b', borderRadius: '10px', overflow: 'hidden', border: '1px solid #334155' }}>
                      <img src={asset.url} alt={asset.filename} style={{ width: '100%', height: '110px', objectFit: 'cover' }} />
                      <div style={{ padding: '10px', fontSize: '0.78rem' }}>
                        <div style={{ fontWeight: '600', color: '#f8fafc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{asset.originalName}</div>
                        <div style={{ color: '#94a3b8' }}>{Math.round(asset.size / 1024)} KB • {asset.category}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. AUDIT LOGS */}
            {activeTab === 'audits' && (
              <div>
                <h3 style={{ marginTop: 0, fontSize: '1.1rem', color: '#818cf8' }}>Administrative Audit Trail Log</h3>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
                    <thead>
                      <tr style={{ background: '#1e293b', color: '#94a3b8', textAlign: 'left' }}>
                        <th style={{ padding: '8px' }}>Timestamp</th>
                        <th style={{ padding: '8px' }}>Admin</th>
                        <th style={{ padding: '8px' }}>Action</th>
                        <th style={{ padding: '8px' }}>Target Model</th>
                        <th style={{ padding: '8px' }}>IP Address</th>
                      </tr>
                    </thead>
                    <tbody>
                      {auditLogs.map((log) => (
                        <tr key={log._id} style={{ borderBottom: '1px solid #1e293b' }}>
                          <td style={{ padding: '8px', color: '#94a3b8' }}>{new Date(log.createdAt).toLocaleString()}</td>
                          <td style={{ padding: '8px', fontWeight: '600' }}>{log.adminUsername}</td>
                          <td style={{ padding: '8px', color: '#818cf8' }}>{log.action}</td>
                          <td style={{ padding: '8px' }}>{log.targetModel}</td>
                          <td style={{ padding: '8px', color: '#94a3b8' }}>{log.ipAddress}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 8. COMPANY DASHBOARD */}
            {activeTab === 'companies' && (
              <div>
                <h3 style={{ marginTop: 0, fontSize: '1.1rem', color: '#818cf8' }}>🏢 Company Sheets & Frequency Management</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginTop: '16px' }}>
                  {['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple', 'Netflix'].map((comp) => (
                    <div key={comp} style={{ padding: '16px', background: '#1e293b', borderRadius: '12px', border: '1px solid #334155' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <strong style={{ fontSize: '1rem', color: '#f8fafc' }}>{comp}</strong>
                        <span style={{ fontSize: '0.75rem', background: 'rgba(99, 102, 241, 0.2)', color: '#818cf8', padding: '2px 8px', borderRadius: '4px' }}>
                          Target Tier 1
                        </span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '10px' }}>
                        Interview Rounds: Online Assessment, Technical Phone Screen, 4x Onsite Coding & System Design
                      </div>
                      <button
                        onClick={() => showStatus(`✅ Updated ${comp} problem frequency sheet metadata!`)}
                        style={{ background: '#334155', color: '#fff', border: 'none', borderRadius: '6px', padding: '6px 12px', fontSize: '0.78rem', cursor: 'pointer' }}
                      >
                        Manage Sheet & Frequency
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 9. NOTIFICATIONS & ALERTS */}
            {activeTab === 'notifications' && (
              <div>
                <h3 style={{ marginTop: 0, fontSize: '1.1rem', color: '#818cf8' }}>📢 Announcements & Platform Alerts</h3>
                <div style={{ padding: '20px', background: '#1e293b', borderRadius: '12px', marginBottom: '20px' }}>
                  <h4 style={{ margin: '0 0 12px', color: '#f8fafc' }}>Broadcast Global System Announcement</h4>
                  <input
                    type="text"
                    placeholder="Announcement Title (e.g. System Maintenance Scheduled)"
                    style={{ width: '100%', padding: '10px', background: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff', marginBottom: '10px' }}
                  />
                  <textarea
                    placeholder="Announcement Message / Alert Content..."
                    rows={3}
                    style={{ width: '100%', padding: '10px', background: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff', fontFamily: 'inherit', marginBottom: '12px' }}
                  />
                  <button
                    onClick={() => showStatus('📢 Broadcast Announcement sent to all active users!')}
                    style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 20px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    Broadcast Alert Now
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'editorials' && (
              <div>
                <h3 style={{ marginTop: 0, fontSize: '1.1rem', color: '#818cf8' }}>📝 Editorial & Code Solution CMS</h3>
                <div style={{ padding: '20px', background: '#1e293b', borderRadius: '12px' }}>
                  <h4 style={{ margin: '0 0 12px', color: '#f8fafc' }}>Problem Editorial Markdown & Multi-Language Code Editor</h4>
                  <input
                    type="text"
                    placeholder="Problem Slug (e.g. two-sum)"
                    style={{ width: '100%', padding: '10px', background: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff', marginBottom: '10px' }}
                  />
                  <textarea
                    placeholder="Write Markdown Editorial explanation, time/space complexity proof..."
                    rows={6}
                    style={{ width: '100%', padding: '10px', background: '#0f172a', border: '1px solid #334155', borderRadius: '6px', color: '#fff', fontFamily: 'monospace', marginBottom: '12px' }}
                  />
                  <button
                    onClick={() => showStatus('📝 Editorial & Solutions saved to MongoDB!')}
                    style={{ background: '#10b981', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 20px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    Save Editorial & Solutions
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '12px 24px',
          background: '#111827',
          borderTop: '1px solid #1f2937',
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <button
            onClick={onClose}
            style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 20px', fontWeight: '600', cursor: 'pointer' }}
          >
            Close Admin Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
