import React, { useState, useRef, useEffect } from 'react';
import { useNotifications } from '../hooks/useNotifications';

export const NotificationBell = ({ user, onOpenNotificationCenter }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const {
    notifications,
    unreadCount,
    loading,
    filter,
    setFilter,
    toastMessage,
    setToastMessage,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    triggerDemo
  } = useNotifications(user);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getIconForType = (type) => {
    switch (type) {
      case 'ACHIEVEMENT':
        return '🎉';
      case 'REVISION_DUE':
        return '📚';
      case 'ROOM_INVITATION':
      case 'FRIEND_JOINED_ROOM':
        return '👥';
      case 'STREAK_WARNING':
      case 'DAILY_STREAK':
        return '🔥';
      case 'STUDY_GOAL_COMPLETE':
      case 'GOAL_COMPLETED':
        return '🎯';
      case 'AI_MENTOR_GENERATED_PLAN':
        return '🤖';
      case 'COMPANY_READINESS':
        return '🏢';
      case 'INTERVIEW_EXPERIENCE_ADDED':
        return '💼';
      default:
        return '🔔';
    }
  };

  const formatRelativeTime = (dateStr) => {
    if (!dateStr) return '';
    const now = new Date();
    const past = new Date(dateStr);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return 'Today';
  };

  if (!user) return null;

  return (
    <div className="notification-bell-container" ref={dropdownRef} style={{ position: 'relative' }}>
      {/* Toast Banner Alert for incoming live events */}
      {toastMessage && (
        <div className="notification-toast-popup" style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 9999,
          background: 'var(--card-bg, #1e293b)',
          color: 'var(--text-main, #f8fafc)',
          border: '1px solid #6366f1',
          borderRadius: '8px',
          padding: '12px 18px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <span style={{ fontSize: '1.4rem' }}>{getIconForType(toastMessage.type)}</span>
          <div>
            <div style={{ fontWeight: '600', fontSize: '0.92rem' }}>{toastMessage.title}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #94a3b8)' }}>{toastMessage.message}</div>
          </div>
          <button
            onClick={() => setToastMessage(null)}
            style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', marginLeft: '8px' }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Bell Icon Trigger */}
      <button
        className="btn-bell-icon"
        onClick={() => setIsOpen(!isOpen)}
        title="Notifications & Alerts"
        style={{
          position: 'relative',
          background: isOpen ? 'rgba(99, 102, 241, 0.2)' : 'var(--bg-elevated, #1e293b)',
          border: '1px solid var(--border-color, #334155)',
          color: 'var(--text-main, #f8fafc)',
          padding: '8px 12px',
          borderRadius: '8px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.95rem',
          transition: 'all 0.2s'
        }}
      >
        <span>🔔</span>
        {unreadCount > 0 ? (
          <span className="bell-badge-count" style={{
            background: '#ef4444',
            color: '#ffffff',
            borderRadius: '12px',
            padding: '2px 7px',
            fontSize: '0.75rem',
            fontWeight: '700'
          }}>
            {unreadCount}
          </span>
        ) : (
          <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>(0)</span>
        )}
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="notification-dropdown-menu" style={{
          position: 'absolute',
          top: '110%',
          right: 0,
          width: '360px',
          maxHeight: '520px',
          background: 'var(--card-bg, #0f172a)',
          border: '1px solid var(--border-color, #334155)',
          borderRadius: '12px',
          boxShadow: '0 15px 35px rgba(0,0,0,0.6)',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}>
          {/* Dropdown Header */}
          <div style={{
            padding: '14px 16px',
            borderBottom: '1px solid var(--border-color, #334155)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: 'var(--bg-elevated, #1e293b)'
          }}>
            <div style={{ fontWeight: '700', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🔔 Notifications
              {unreadCount > 0 && <span style={{ fontSize: '0.78rem', color: '#ef4444' }}>({unreadCount} unread)</span>}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={markAllAsRead}
                style={{ background: 'none', border: 'none', color: '#6366f1', fontSize: '0.78rem', cursor: 'pointer' }}
                title="Mark all as read"
              >
                Mark all read
              </button>
              <button
                onClick={() => { setIsOpen(false); onOpenNotificationCenter && onOpenNotificationCenter(); }}
                style={{ background: 'none', border: 'none', color: '#94a3b8', fontSize: '0.78rem', cursor: 'pointer' }}
                title="Open Settings & Center"
              >
                ⚙️
              </button>
            </div>
          </div>

          {/* Tab Filter */}
          <div style={{
            display: 'flex',
            borderBottom: '1px solid var(--border-color, #334155)',
            background: 'rgba(0,0,0,0.2)'
          }}>
            {['ALL', 'UNREAD'].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                style={{
                  flex: 1,
                  padding: '8px',
                  background: filter === t ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                  border: 'none',
                  borderBottom: filter === t ? '2px solid #6366f1' : '2px solid transparent',
                  color: filter === t ? '#6366f1' : '#94a3b8',
                  fontSize: '0.82rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                {t === 'ALL' ? 'All Alerts' : 'Unread'}
              </button>
            ))}
          </div>

          {/* Quick Demo Trigger Bar */}
          <div style={{
            padding: '8px 12px',
            background: 'rgba(99, 102, 241, 0.08)',
            borderBottom: '1px solid rgba(99, 102, 241, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.78rem'
          }}>
            <span style={{ color: '#a5b4fc' }}>⚡ Test Live Socket Event:</span>
            <div style={{ display: 'flex', gap: '4px' }}>
              <button
                onClick={() => triggerDemo({ type: 'ACHIEVEMENT', title: 'Binary Tree Master' })}
                style={{ background: '#6366f1', color: '#fff', border: 'none', borderRadius: '4px', padding: '3px 6px', fontSize: '0.72rem', cursor: 'pointer' }}
              >
                +Achievement
              </button>
              <button
                onClick={() => triggerDemo({ type: 'REVISION_DUE' })}
                style={{ background: '#eab308', color: '#000', border: 'none', borderRadius: '4px', padding: '3px 6px', fontSize: '0.72rem', cursor: 'pointer' }}
              >
                +Revision
              </button>
              <button
                onClick={() => triggerDemo({ type: 'STREAK_WARNING' })}
                style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', padding: '3px 6px', fontSize: '0.72rem', cursor: 'pointer' }}
              >
                +Streak
              </button>
            </div>
          </div>

          {/* Notification List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '8px' }}>
            {loading && notifications.length === 0 ? (
              <div style={{ padding: '20px', textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>Loading alerts...</div>
            ) : notifications.length === 0 ? (
              <div style={{ padding: '30px 10px', textAlign: 'center', color: '#94a3b8', fontSize: '0.85rem' }}>
                <div style={{ fontSize: '2rem', marginBottom: '6px' }}>🔕</div>
                No notifications found.
              </div>
            ) : (
              notifications.map((item) => {
                const itemId = item._id || item.id;
                return (
                  <div
                    key={itemId}
                    onClick={() => {
                      if (!item.read) markAsRead([itemId]);
                    }}
                    style={{
                      padding: '10px 12px',
                      borderRadius: '8px',
                      marginBottom: '6px',
                      background: item.read ? 'transparent' : 'rgba(99, 102, 241, 0.08)',
                      borderLeft: item.read ? '3px solid transparent' : '3px solid #6366f1',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px',
                      cursor: 'pointer',
                      transition: 'background 0.15s'
                    }}
                  >
                    <span style={{ fontSize: '1.25rem', marginTop: '2px' }}>{getIconForType(item.type)}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <div style={{ fontWeight: item.read ? '500' : '700', fontSize: '0.88rem', color: 'var(--text-main, #f8fafc)' }}>
                          {item.title}
                        </div>
                        <span style={{ fontSize: '0.72rem', color: '#94a3b8' }}>
                          {formatRelativeTime(item.createdAt)}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary, #94a3b8)', marginTop: '2px' }}>
                        {item.message}
                      </div>
                      {item.data?.roomName && (
                        <button
                          style={{
                            marginTop: '6px',
                            background: '#10b981',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '3px 8px',
                            fontSize: '0.75rem',
                            cursor: 'pointer'
                          }}
                        >
                          Join Room Now
                        </button>
                      )}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteNotification(itemId);
                      }}
                      style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.8rem' }}
                      title="Delete notification"
                    >
                      ✕
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div style={{
            padding: '10px',
            textAlign: 'center',
            borderTop: '1px solid var(--border-color, #334155)',
            background: 'var(--bg-elevated, #1e293b)'
          }}>
            <button
              onClick={() => { setIsOpen(false); onOpenNotificationCenter && onOpenNotificationCenter(); }}
              style={{
                background: 'none',
                border: 'none',
                color: '#6366f1',
                fontSize: '0.82rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              View Full Notification Center & Preferences →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
