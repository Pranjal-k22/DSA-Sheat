import React, { useState, useEffect, useRef } from 'react';
import { roomApi } from '../api/roomApi';
import { socketClient } from '../services/socketClient';

export const StudyRoomModal = ({ isOpen, onClose }) => {
  const [activeRooms, setActiveRooms] = useState([]);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [messages, setMessages] = useState([]);
  const [members, setMembers] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [typingUser, setTypingUser] = useState('');
  const [newRoomName, setNewRoomName] = useState('');
  const [newTargetCompany, setNewTargetCompany] = useState('Amazon');
  const [viewMode, setViewMode] = useState('list'); // 'list' | 'create' | 'room'

  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (isOpen && viewMode === 'list') {
      roomApi.getActiveRooms()
        .then(res => {
          if (res.success && res.data?.rooms) {
            setActiveRooms(res.data.rooms);
          }
        })
        .catch(() => {});
    }
  }, [isOpen, viewMode]);

  // Socket.IO Room Lifecycle Synchronization
  useEffect(() => {
    if (viewMode === 'room' && currentRoom) {
      const socket = socketClient.connect();

      // Emit Join Room event to Socket.IO Server
      socket.emit('join_room', {
        roomId: currentRoom.roomId,
        username: 'User'
      });

      // 1. Live Member Roster Listener
      socket.on('room_roster_update', ({ members: activeRoster }) => {
        setMembers(activeRoster);
      });

      // 2. Real-time Chat Listener
      socket.on('chat_message_received', (newMsg) => {
        setMessages(prev => [...prev, newMsg]);
      });

      // 3. Discord-Style Typing Indicator Listener
      socket.on('user_typing_update', ({ username, isTyping }) => {
        if (isTyping) {
          setTypingUser(username);
        } else {
          setTypingUser('');
        }
      });

      return () => {
        socket.off('room_roster_update');
        socket.off('chat_message_received');
        socket.off('user_typing_update');
      };
    }
  }, [viewMode, currentRoom]);

  if (!isOpen) return null;

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;

    try {
      const res = await roomApi.createRoom({
        name: newRoomName,
        targetCompany: newTargetCompany,
        problemSlug: 'two-sum'
      });

      if (res.success && res.data?.room) {
        setCurrentRoom(res.data.room);
        setMembers(res.data.room.members || []);
        setMessages([]);
        setViewMode('room');
      }
    } catch (e) {}
  };

  const handleJoinRoom = async (roomId) => {
    try {
      const res = await roomApi.joinRoom(roomId);
      if (res.success && res.data?.room) {
        setCurrentRoom(res.data.room);
        setMembers(res.data.room.members || []);
        setMessages(res.data.messages || []);
        setViewMode('room');
      }
    } catch (e) {}
  };

  const handleInputChange = (e) => {
    setChatInput(e.target.value);

    const socket = socketClient.getSocket();
    if (socket && currentRoom) {
      socket.emit('typing_start', { roomId: currentRoom.roomId });

      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('typing_stop', { roomId: currentRoom.roomId });
      }, 1500);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || !currentRoom) return;

    const text = chatInput;
    setChatInput('');

    const socket = socketClient.getSocket();
    if (socket) {
      socket.emit('chat_message', { roomId: currentRoom.roomId, content: text });
      socket.emit('typing_stop', { roomId: currentRoom.roomId });
    }
  };

  return (
    <div className="modal-overlay active">
      <div className="modal-card" style={{ maxWidth: '850px', width: '92%', height: '80vh', display: 'flex', flexDirection: 'column' }}>
        <div className="modal-header">
          <div className="modal-title">⚡ Real-Time Socket.IO Study Workspace (Presence • Zero-Latency Chat)</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Directory View */}
        {viewMode === 'list' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h4 style={{ color: 'var(--text-primary)', margin: 0 }}>Active Public Study Rooms</h4>
              <button className="btn-submit" style={{ width: 'auto', padding: '8px 16px' }} onClick={() => setViewMode('create')}>
                ➕ Create Room
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '12px' }}>
              {activeRooms.length > 0 ? (
                activeRooms.map(room => (
                  <div key={room.roomId} style={{ background: 'var(--bg-secondary)', padding: '16px', borderRadius: '10px', border: '1px solid var(--border-color)' }}>
                    <span className="badge-tag" style={{ marginBottom: '6px', display: 'inline-block' }}>{room.targetCompany}</span>
                    <h4 style={{ margin: '4px 0 8px 0', color: 'var(--accent-cyan)' }}>{room.name}</h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0 0 12px 0' }}>
                      👥 {room.members ? room.members.length : 1} Active Solvers
                    </p>
                    <button className="btn-submit" style={{ width: '100%' }} onClick={() => handleJoinRoom(room.roomId)}>
                      Join Room ↗
                    </button>
                  </div>
                ))
              ) : (
                <div style={{ color: 'var(--text-secondary)', padding: '24px', textAlign: 'center', gridColumn: '1 / -1' }}>
                  No active rooms found. Be the first to launch a room!
                </div>
              )}
            </div>
          </div>
        )}

        {/* Create Room View */}
        {viewMode === 'create' && (
          <form onSubmit={handleCreateRoom} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="form-group">
              <label>Study Room Title</label>
              <input
                type="text"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                placeholder="e.g. Amazon OA Mock Practice / Google Graph Sprint"
                required
              />
            </div>
            <div className="form-group">
              <label>Target Company</label>
              <select value={newTargetCompany} onChange={(e) => setNewTargetCompany(e.target.value)}>
                <option value="Amazon">Amazon OA Practice</option>
                <option value="Google">Google Mock Interview</option>
                <option value="Meta">Meta Speed Solving</option>
                <option value="Microsoft">Microsoft Revision</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn-submit">Launch Room 🚀</button>
              <button type="button" className="filter-btn" onClick={() => setViewMode('list')}>Cancel</button>
            </div>
          </form>
        )}

        {/* Active Room View */}
        {viewMode === 'room' && currentRoom && (
          <div style={{ flex: 1, display: 'flex', gap: '16px', overflow: 'hidden' }}>
            {/* Left: Live Roster & Presence */}
            <div style={{ width: '240px', background: 'var(--bg-secondary)', padding: '14px', borderRadius: '8px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <span className="badge-tag">{currentRoom.targetCompany}</span>
                <h4 style={{ margin: '6px 0', color: 'var(--accent-cyan)' }}>{currentRoom.name}</h4>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>Room ID: {currentRoom.roomId}</p>
              </div>

              <div>
                <h5 style={{ margin: '0 0 6px 0', color: 'var(--text-primary)' }}>🟢 Live Presence ({members.length})</h5>
                {members.map((m, idx) => (
                  <div key={idx} style={{ fontSize: '0.85rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', display: 'inline-block' }}></span>
                    <span>{m.username} ({m.role || 'Member'})</span>
                  </div>
                ))}
              </div>

              <button className="filter-btn" style={{ marginTop: 'auto' }} onClick={() => setViewMode('list')}>
                ← Leave Room
              </button>
            </div>

            {/* Right: Zero-Latency Realtime Chat */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', paddingRight: '6px' }}>
                {messages.map((msg, i) => (
                  <div key={i} style={{ background: 'var(--bg-secondary)', padding: '10px 14px', borderRadius: '8px' }}>
                    <span style={{ fontWeight: 700, color: 'var(--accent-cyan)', fontSize: '0.85rem' }}>{msg.senderName}</span>
                    <p style={{ margin: '4px 0 0 0', fontSize: '0.9rem', color: 'var(--text-primary)' }}>{msg.content}</p>
                  </div>
                ))}
              </div>

              {typingUser && (
                <div style={{ fontSize: '0.8rem', color: '#facc15', margin: '4px 0', fontStyle: 'italic' }}>
                  ✏️ {typingUser} is typing...
                </div>
              )}

              <form onSubmit={handleSendMessage} style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                <input
                  type="text"
                  value={chatInput}
                  onChange={handleInputChange}
                  placeholder="Type a message (Instant Socket.IO sync)..."
                  style={{ flex: 1, padding: '10px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', borderRadius: '6px' }}
                />
                <button type="submit" className="btn-submit" style={{ width: 'auto', padding: '0 16px' }}>Send</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
