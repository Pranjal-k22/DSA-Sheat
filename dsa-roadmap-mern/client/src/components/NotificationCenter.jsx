import React, { useState, useEffect } from 'react';
import { notificationApi } from '../api/notificationApi';

export const NotificationCenter = ({ user, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('notifications'); // 'notifications' | 'preferences' | 'reminders'
  const [preferences, setPreferences] = useState(null);
  const [reminders, setReminders] = useState([]);
  const [loadingPref, setLoadingPref] = useState(false);
  const [savingPref, setSavingPref] = useState(false);

  // New Reminder Form State
  const [reminderTitle, setReminderTitle] = useState('');
  const [reminderMessage, setReminderMessage] = useState('');
  const [reminderTime, setReminderTime] = useState('');
  const [reminderType, setReminderType] = useState('CUSTOM');
  const [reminderStatusMsg, setReminderStatusMsg] = useState(null);

  useEffect(() => {
    if (isOpen && user) {
      loadPreferences();
      loadReminders();
    }
  }, [isOpen, user]);

  const loadPreferences = async () => {
    setLoadingPref(true);
    try {
      const res = await notificationApi.getPreferences();
      if (res.success && res.data?.preferences) {
        setPreferences(res.data.preferences);
      }
    } catch (err) {
      console.error('Failed to load preferences:', err);
    } finally {
      setLoadingPref(false);
    }
  };

  const loadReminders = async () => {
    try {
      const res = await notificationApi.getReminders();
      if (res.success && res.data?.reminders) {
        setReminders(res.data.reminders);
      }
    } catch (err) {
      console.error('Failed to load reminders:', err);
    }
  };

  const handleTogglePreference = async (key, isCategory = false) => {
    if (!preferences) return;
    let updated;
    if (isCategory) {
      updated = {
        ...preferences,
        categories: {
          ...preferences.categories,
          [key]: !preferences.categories[key]
        }
      };
    } else {
      updated = {
        ...preferences,
        [key]: !preferences[key]
      };
    }
    setPreferences(updated);
    setSavingPref(true);
    try {
      await notificationApi.updatePreferences({
        emailNotifications: updated.emailNotifications,
        browserPushNotifications: updated.browserPushNotifications,
        categories: updated.categories
      });
    } catch (err) {
      console.error('Failed to save preferences:', err);
    } finally {
      setSavingPref(false);
    }
  };

  const handleCreateReminder = async (e) => {
    e.preventDefault();
    if (!reminderTitle || !reminderMessage || !reminderTime) return;
    try {
      const res = await notificationApi.createReminder({
        title: reminderTitle,
        message: reminderMessage,
        scheduledFor: reminderTime,
        type: reminderType
      });
      if (res.success) {
        setReminderStatusMsg('✅ Custom reminder scheduled successfully!');
        setReminderTitle('');
        setReminderMessage('');
        setReminderTime('');
        loadReminders();
        setTimeout(() => setReminderStatusMsg(null), 4000);
      }
    } catch (err) {
      setReminderStatusMsg('❌ Failed to schedule reminder.');
    }
  };

  const requestBrowserPermission = async () => {
    if ('Notification' in window) {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        alert('🔔 Browser Push Notifications Enabled!');
      } else {
        alert('⚠️ Push notifications blocked or rejected.');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.75)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="modal-content" style={{
        background: 'var(--card-bg, #0f172a)',
        border: '1px solid var(--border-color, #334155)',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '680px',
        maxHeight: '85vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-color, #334155)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: 'var(--bg-elevated, #1e293b)'
        }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--text-main, #f8fafc)' }}>
              🔔 Enterprise Notification Center
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary, #94a3b8)' }}>
              Manage alerts, preferences, scheduled study reminders & channels
            </p>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary, #94a3b8)',
              fontSize: '1.4rem',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
        </div>

        {/* Tab Selector */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-color, #334155)',
          background: 'rgba(0,0,0,0.2)'
        }}>
          {[
            { id: 'preferences', label: '⚙️ Channels & Preferences' },
            { id: 'reminders', label: '⏰ Scheduled Reminders' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: '12px',
                background: activeTab === tab.id ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                border: 'none',
                borderBottom: activeTab === tab.id ? '3px solid #6366f1' : '3px solid transparent',
                color: activeTab === tab.id ? '#6366f1' : '#94a3b8',
                fontWeight: '600',
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
          {activeTab === 'preferences' && (
            <div>
              <h3 style={{ marginTop: 0, fontSize: '1rem', color: '#6366f1' }}>Delivery Channels</h3>
              <div style={{ display: 'grid', gap: '12px', marginBottom: '24px' }}>
                <div style={{
                  padding: '14px',
                  background: 'var(--bg-elevated, #1e293b)',
                  borderRadius: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: '600' }}>📧 Email Notifications</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Receive daily revision digest & study room invites via email</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={preferences?.emailNotifications ?? true}
                    onChange={() => handleTogglePreference('emailNotifications')}
                    style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                  />
                </div>

                <div style={{
                  padding: '14px',
                  background: 'var(--bg-elevated, #1e293b)',
                  borderRadius: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: '600' }}>📱 Browser Push Notifications</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Instant desktop popups when online or inactive</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      onClick={requestBrowserPermission}
                      style={{
                        background: '#6366f1',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '4px 10px',
                        fontSize: '0.78rem',
                        cursor: 'pointer'
                      }}
                    >
                      Enable Browser Permission
                    </button>
                    <input
                      type="checkbox"
                      checked={preferences?.browserPushNotifications ?? true}
                      onChange={() => handleTogglePreference('browserPushNotifications')}
                      style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                    />
                  </div>
                </div>
              </div>

              <h3 style={{ fontSize: '1rem', color: '#6366f1' }}>Alert Categories</h3>
              <div style={{ display: 'grid', gap: '10px' }}>
                {[
                  { key: 'revisionReminders', icon: '📚', label: 'Spaced Repetition & Revision Reminders' },
                  { key: 'streakReminders', icon: '🔥', label: 'Daily Streak Warnings & Milestones' },
                  { key: 'goalReminders', icon: '🎯', label: 'Study Goal Completed Notifications' },
                  { key: 'roomInvitations', icon: '👥', label: 'Live Study Room & Peer Invitations' },
                  { key: 'achievements', icon: '🎉', label: 'Achievement & Level Up Unlocks' },
                  { key: 'aiPlanAlerts', icon: '🤖', label: 'AI Study Plan Updates & Recommendations' }
                ].map((item) => (
                  <div key={item.key} style={{
                    padding: '12px 14px',
                    background: 'var(--bg-elevated, #1e293b)',
                    borderRadius: '8px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span style={{ fontSize: '0.9rem' }}>
                      {item.icon} <strong style={{ marginLeft: '6px' }}>{item.label}</strong>
                    </span>
                    <input
                      type="checkbox"
                      checked={preferences?.categories?.[item.key] ?? true}
                      onChange={() => handleTogglePreference(item.key, true)}
                      style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'reminders' && (
            <div>
              <h3 style={{ marginTop: 0, fontSize: '1rem', color: '#6366f1' }}>⏰ Schedule Custom Study Reminder</h3>
              <form onSubmit={handleCreateReminder} style={{
                background: 'var(--bg-elevated, #1e293b)',
                padding: '16px',
                borderRadius: '12px',
                marginBottom: '24px',
                display: 'grid',
                gap: '12px'
              }}>
                {reminderStatusMsg && (
                  <div style={{
                    padding: '8px 12px',
                    borderRadius: '6px',
                    fontSize: '0.85rem',
                    background: reminderStatusMsg.startsWith('✅') ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                    color: reminderStatusMsg.startsWith('✅') ? '#10b981' : '#ef4444'
                  }}>
                    {reminderStatusMsg}
                  </div>
                )}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <input
                    type="text"
                    placeholder="Reminder Title (e.g. Graph BFS Revision)"
                    value={reminderTitle}
                    onChange={(e) => setReminderTitle(e.target.value)}
                    required
                    style={{
                      flex: 2,
                      padding: '10px',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid var(--border-color, #334155)',
                      borderRadius: '6px',
                      color: '#fff'
                    }}
                  />
                  <select
                    value={reminderType}
                    onChange={(e) => setReminderType(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '10px',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid var(--border-color, #334155)',
                      borderRadius: '6px',
                      color: '#fff'
                    }}
                  >
                    <option value="REVISION">📚 Revision</option>
                    <option value="STREAK">🔥 Streak</option>
                    <option value="STUDY_GOAL">🎯 Study Goal</option>
                    <option value="INTERVIEW_SCHEDULE">💼 Interview</option>
                    <option value="CUSTOM">⏰ Custom</option>
                  </select>
                </div>

                <textarea
                  placeholder="Details / message for this reminder..."
                  value={reminderMessage}
                  onChange={(e) => setReminderMessage(e.target.value)}
                  required
                  rows={2}
                  style={{
                    padding: '10px',
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid var(--border-color, #334155)',
                    borderRadius: '6px',
                    color: '#fff',
                    fontFamily: 'inherit'
                  }}
                />

                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <input
                    type="datetime-local"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                    required
                    style={{
                      flex: 1,
                      padding: '10px',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid var(--border-color, #334155)',
                      borderRadius: '6px',
                      color: '#fff'
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      background: '#6366f1',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '10px 20px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Schedule Reminder
                  </button>
                </div>
              </form>

              <h3 style={{ fontSize: '1rem', color: '#6366f1' }}>Active Scheduled Reminders</h3>
              {reminders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px', color: '#94a3b8', fontSize: '0.85rem' }}>
                  No active scheduled reminders. Use the form above to set one!
                </div>
              ) : (
                <div style={{ display: 'grid', gap: '10px' }}>
                  {reminders.map((r) => (
                    <div key={r._id} style={{
                      padding: '12px 16px',
                      background: 'var(--bg-elevated, #1e293b)',
                      borderRadius: '8px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}>
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '0.92rem' }}>⏰ {r.title}</div>
                        <div style={{ fontSize: '0.82rem', color: '#94a3b8' }}>{r.message}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '0.78rem', color: '#a5b4fc', background: 'rgba(99, 102, 241, 0.2)', padding: '2px 8px', borderRadius: '4px' }}>
                          {new Date(r.scheduledFor).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{
          padding: '14px 24px',
          borderTop: '1px solid var(--border-color, #334155)',
          display: 'flex',
          justifyContent: 'flex-end',
          background: 'var(--bg-elevated, #1e293b)'
        }}>
          <button
            onClick={onClose}
            style={{
              background: '#6366f1',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              padding: '8px 20px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Close Center
          </button>
        </div>
      </div>
    </div>
  );
};
