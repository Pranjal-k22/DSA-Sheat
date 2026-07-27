import { useState, useEffect, useCallback } from 'react';
import { notificationApi } from '../api/notificationApi';
import { socketClient } from '../services/socketClient';

export function useNotifications(user) {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [toastMessage, setToastMessage] = useState(null);

  const fetchNotifications = useCallback(async (currentFilter = filter) => {
    if (!user) return;
    setLoading(true);
    try {
      const res = await notificationApi.getNotifications(1, 30, currentFilter);
      if (res && res.success && res.data) {
        setNotifications(res.data.notifications || []);
        setUnreadCount(res.data.unreadCount || 0);
      }
    } catch (err) {
      console.error('Error loading notifications:', err);
    } finally {
      setLoading(false);
    }
  }, [user, filter]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Connect Real-time Socket listeners for Notifications
  useEffect(() => {
    if (!user) return;

    const socket = socketClient.getSocket();
    if (!socket) return;

    const handleNewNotification = (notification) => {
      setNotifications((prev) => [notification, ...prev]);
      setUnreadCount((count) => count + 1);

      // Trigger Toast Banner
      setToastMessage({
        id: Date.now(),
        type: notification.type,
        title: notification.title,
        message: notification.message
      });

      // Trigger Browser Notification if supported & permitted
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(notification.title, {
          body: notification.message,
          icon: '/favicon.ico'
        });
      }
    };

    socket.on('notification_created', handleNewNotification);
    socket.on('achievement_unlocked', (payload) => console.log('🏆 Achievement Event:', payload));
    socket.on('study_room_invite', (payload) => console.log('🤝 Room Invite Event:', payload));
    socket.on('goal_completed', (payload) => console.log('🎯 Goal Event:', payload));

    return () => {
      socket.off('notification_created', handleNewNotification);
      socket.off('achievement_unlocked');
      socket.off('study_room_invite');
      socket.off('goal_completed');
    };
  }, [user]);

  const markAsRead = async (ids = []) => {
    try {
      const res = await notificationApi.markAsRead(ids);
      if (res.success) {
        setNotifications((prev) =>
          prev.map((item) => (ids.includes(item._id || item.id) ? { ...item, read: true } : item))
        );
        setUnreadCount(res.data.unreadCount);
      }
    } catch (err) {
      console.error('Failed to mark read:', err);
    }
  };

  const markAllAsRead = async () => {
    try {
      const res = await notificationApi.markAllAsRead();
      if (res.success) {
        setNotifications((prev) => prev.map((item) => ({ ...item, read: true })));
        setUnreadCount(0);
      }
    } catch (err) {
      console.error('Failed to mark all read:', err);
    }
  };

  const deleteNotification = async (id) => {
    try {
      const res = await notificationApi.deleteNotification(id);
      if (res.success) {
        setNotifications((prev) => prev.filter((item) => (item._id || item.id) !== id));
        setUnreadCount(res.data.unreadCount);
      }
    } catch (err) {
      console.error('Failed to delete notification:', err);
    }
  };

  const requestBrowserPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }
    return Notification.permission === 'granted';
  };

  const triggerDemo = async (payload) => {
    try {
      await notificationApi.triggerDemoNotification(payload);
    } catch (err) {
      console.error('Failed trigger demo:', err);
    }
  };

  return {
    notifications,
    unreadCount,
    loading,
    filter,
    setFilter,
    toastMessage,
    setToastMessage,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    requestBrowserPermission,
    triggerDemo
  };
}
