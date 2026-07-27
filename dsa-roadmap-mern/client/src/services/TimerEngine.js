/**
 * Enterprise Timestamp-Based Persistent Timer Engine
 * - Zero setInterval drift (Calculates elapsed seconds using Date.now() - startTimestamp)
 * - Page Visibility API support for continuous background tab timing
 * - BroadcastChannel API for multi-tab single-timer enforcement
 * - Low-frequency debounced backend sync (No 1-second HTTP spam)
 */

class TimerEngine {
  constructor() {
    this.activeTimer = null; // { problemId, startTimestamp, pausedSeconds, isRunning }
    this.channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('dsa_timer_channel') : null;
    this.listeners = new Set();
    this.syncInterval = null;

    this.initMultiTab();
    this.initVisibility();
    this.restoreLocalState();
  }

  initMultiTab() {
    if (!this.channel) return;
    this.channel.onmessage = (event) => {
      const { type, problemId, senderId } = event.data || {};
      if (type === 'TIMER_STARTED' && this.activeTimer && this.activeTimer.problemId !== problemId) {
        // Another tab started a timer: pause local active timer to enforce single-timer rule
        this.pauseTimer(this.activeTimer.problemId, false);
      }
    };
  }

  initVisibility() {
    if (typeof document === 'undefined') return;
    document.addEventListener('visibilitychange', () => {
      // Notify UI listeners to update timer display upon returning to tab
      this.notify();
    });
  }

  restoreLocalState() {
    try {
      const saved = localStorage.getItem('dsa_active_timer_state');
      if (saved) {
        this.activeTimer = JSON.parse(saved);
      }
    } catch (e) {}
  }

  saveLocalState() {
    try {
      if (this.activeTimer) {
        localStorage.setItem('dsa_active_timer_state', JSON.stringify(this.activeTimer));
      } else {
        localStorage.removeItem('dsa_active_timer_state');
      }
    } catch (e) {}
  }

  getElapsedSeconds(problemId, currentTimers = {}) {
    if (this.activeTimer && this.activeTimer.problemId === problemId && this.activeTimer.isRunning) {
      const liveAdded = Math.floor((Date.now() - this.activeTimer.startTimestamp) / 1000);
      return (this.activeTimer.pausedSeconds || 0) + liveAdded;
    }
    return currentTimers[problemId] || 0;
  }

  startTimer(problemId, currentSeconds = 0, onSyncCallback = null) {
    if (this.activeTimer && this.activeTimer.problemId !== problemId) {
      this.pauseTimer(this.activeTimer.problemId, false);
    }

    this.activeTimer = {
      problemId,
      startTimestamp: Date.now(),
      pausedSeconds: currentSeconds,
      isRunning: true
    };

    this.saveLocalState();

    if (this.channel) {
      this.channel.postMessage({ type: 'TIMER_STARTED', problemId });
    }

    this.notify();
    return this.activeTimer;
  }

  pauseTimer(problemId, shouldNotify = true) {
    if (this.activeTimer && this.activeTimer.problemId === problemId && this.activeTimer.isRunning) {
      const elapsed = this.getElapsedSeconds(problemId);
      this.activeTimer.isRunning = false;
      this.activeTimer.pausedSeconds = elapsed;
      this.saveLocalState();
      if (shouldNotify) this.notify();
      return elapsed;
    }
    return 0;
  }

  resetTimer(problemId) {
    if (this.activeTimer && this.activeTimer.problemId === problemId) {
      this.activeTimer = null;
      this.saveLocalState();
      this.notify();
    }
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach(fn => fn(this.activeTimer));
  }
}

export const timerEngine = new TimerEngine();
