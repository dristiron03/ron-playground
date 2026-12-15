(function (root) {
  'use strict';

  const duration = 5 * 60 * 1000;

  function createBreak() {
    return { phase: 'ready', remaining: duration, deadline: null };
  }

  function timeLeft(state, now) {
    if (state.phase !== 'running') return state.remaining;
    return Math.min(state.remaining, Math.max(0, state.deadline - now));
  }

  function finishBreak(state, now) {
    if (state.phase === 'running' && timeLeft(state, now) === 0) {
      return { phase: 'done', remaining: 0, deadline: null };
    }
    return state;
  }

  function startBreak(state, now) {
    if (state.phase === 'running') return finishBreak(state, now);
    const remaining = state.phase === 'paused' ? state.remaining : duration;
    return { phase: 'running', remaining, deadline: now + remaining };
  }

  function pauseBreak(state, now) {
    if (state.phase !== 'running') return state;
    const remaining = timeLeft(state, now);
    if (remaining === 0) return finishBreak(state, now);
    return { phase: 'paused', remaining, deadline: null };
  }

  function formatTime(milliseconds) {
    const seconds = Math.ceil(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
  }

  const api = { duration, createBreak, timeLeft, finishBreak, startBreak, pauseBreak, formatTime };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ChaiBreak = api;
})(globalThis);
