const { test } = require('node:test');
const assert = require('node:assert/strict');
const timer = require('../experiments/chai-tapri/break-timer.js');

test('a pour starts a five-minute countdown that completes after missed ticks', () => {
  const start = 2000;
  const running = timer.startBreak(timer.createBreak(), start);
  assert.equal(timer.formatTime(timer.timeLeft(running, start)), '5:00');
  assert.equal(timer.formatTime(timer.timeLeft(running, start + 1000)), '4:59');
  assert.equal(timer.timeLeft(running, start - 1), timer.duration);
  assert.equal(timer.finishBreak(running, start + timer.duration - 1), running);
  const done = timer.finishBreak(running, start + timer.duration + 5000);
  assert.equal(done.phase, 'done');
  assert.equal(timer.formatTime(timer.timeLeft(done, start)), '0:00');
  assert.equal(timer.timeLeft(timer.startBreak(done, start), start), timer.duration);
});

test('pause holds the exact remaining time and resume uses a new deadline', () => {
  const running = timer.startBreak(timer.createBreak(), 0);
  const paused = timer.pauseBreak(running, 1500);
  assert.equal(paused.phase, 'paused');
  assert.equal(timer.timeLeft(paused, 600000), timer.duration - 1500);
  const resumed = timer.startBreak(paused, 600000);
  assert.equal(timer.timeLeft(resumed, 601500), timer.duration - 3000);
  assert.equal(timer.pauseBreak(resumed, resumed.deadline).phase, 'done');
  assert.equal(timer.createBreak().phase, 'ready');
});
