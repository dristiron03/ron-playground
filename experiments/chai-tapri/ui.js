'use strict';

const timer = window.ChaiBreak;
const scene = document.getElementById('scene');
const menu = document.getElementById('tea-menu');
const time = document.getElementById('time');
const track = document.getElementById('time-track');
const status = document.getElementById('break-status');
const pour = document.getElementById('pour');
const reset = document.getElementById('reset');
const teaLabels = { adrak: 'Adrak', elaichi: 'Elaichi', cutting: 'Cutting' };
const buttonLabels = { ready: 'Pour my chai', running: 'Pause break', paused: 'Resume break', done: 'Pour another chai' };

let state = timer.createBreak();
let interval = null;

function paintClock(now) {
  const remaining = timer.timeLeft(state, now);
  const label = timer.formatTime(remaining);
  if (time.textContent !== label) time.textContent = label;
  track.style.setProperty('--remaining', remaining / timer.duration);
}

function showPhase(now) {
  const phase = state.phase;
  const notices = {
    ready: 'Your break starts when the chai is poured.',
    running: `${teaLabels[scene.dataset.tea]} chai is ready. Take a sip.`,
    paused: 'Break paused. Your chai can wait.',
    done: 'Last sip. The tapri’s here whenever you need it.',
  };
  scene.dataset.phase = phase;
  if (status.textContent !== notices[phase]) status.textContent = notices[phase];
  pour.textContent = buttonLabels[phase];
  reset.hidden = phase === 'ready';
  menu.disabled = phase === 'running' || phase === 'paused';

  clearInterval(interval);
  interval = phase === 'running' ? setInterval(tick, 250) : null;
  paintClock(now);
}

function tick() {
  const now = Date.now();
  const next = timer.finishBreak(state, now);
  if (next !== state) {
    state = next;
    showPhase(now);
  } else {
    paintClock(now);
  }
}

menu.addEventListener('change', (event) => {
  scene.dataset.tea = event.target.value;
});
pour.addEventListener('click', () => {
  const now = Date.now();
  state = state.phase === 'running' ? timer.pauseBreak(state, now) : timer.startBreak(state, now);
  showPhase(now);
});
reset.addEventListener('click', () => {
  state = timer.createBreak();
  showPhase(Date.now());
  pour.focus();
});
document.addEventListener('visibilitychange', tick);

showPhase(Date.now());
