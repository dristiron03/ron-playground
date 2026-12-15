'use strict';

const game = window.ResignationGame;
const byId = (id) => document.getElementById(id);
const messages = byId('messages');
const typing = byId('typing');
const composer = byId('composer');
const choices = byId('choices');
const replyInput = byId('reply');
const sendButton = byId('send');
const result = byId('result');
const resultTitle = byId('result-title');
const copyText = byId('copy-text');
const copyStatus = byId('copy-status');

let state;
let replyTimer = null;

function appendMessage(speaker, text) {
  const message = document.createElement('div');
  const label = document.createElement('span');
  message.className = speaker === 'You' ? 'message you' : 'message';
  label.className = 'sr-only';
  label.textContent = `${speaker}: `;
  message.append(label, text);
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
}

function updateMeter() {
  const score = `${state.score}%`;
  byId('resolve').value = state.score;
  byId('score').textContent = score;
  byId('round').textContent = state.ended ? 'Chat ended' : `Reply ${state.round + 1} of ${game.rounds.length}`;
}

function showChoices() {
  const buttons = game.rounds[state.round].choices.map(([kind, text]) => {
    const button = document.createElement('button');
    button.className = 'choice';
    button.type = 'button';
    button.textContent = text;
    button.addEventListener('click', () => sendReply(text, kind));
    return button;
  });
  choices.replaceChildren(...buttons);
}

function setPending(pending) {
  composer.setAttribute('aria-busy', String(pending));
  for (const button of [...choices.children, sendButton]) {
    button.setAttribute('aria-disabled', String(pending));
  }
  replyInput.readOnly = pending;
  typing.textContent = pending ? 'Your manager is typing…' : '';
}

function restart() {
  clearTimeout(replyTimer);
  replyTimer = null;
  state = game.createState();
  result.hidden = true;
  composer.hidden = false;
  replyInput.value = '';
  replyInput.setCustomValidity('');
  copyStatus.textContent = '';
  copyText.hidden = true;
  updateMeter();
  messages.replaceChildren();
  appendMessage('Manager', 'Hey! Saw your message about resigning. What happened suddenly?');
  showChoices();
  setPending(false);
}

function sendReply(text, kind) {
  if (replyTimer !== null) return;
  const next = game.step(state, text.trim(), kind);
  if (!next) return;

  appendMessage('You', text.trim());
  replyInput.value = '';
  replyInput.setCustomValidity('');
  setPending(true);

  replyTimer = setTimeout(() => {
    const focusWasInComposer = composer.contains(document.activeElement);
    const choiceHadFocus = choices.contains(document.activeElement);
    replyTimer = null;
    state = next.state;
    setPending(false);
    appendMessage('Manager', next.reply);
    updateMeter();

    if (state.ended) {
      const outcome = game.outcomes[state.outcome];
      result.dataset.outcome = state.outcome;
      resultTitle.textContent = outcome.title;
      byId('result-description').textContent = `${outcome.description} Final resolve ${state.score}%.`;
      composer.hidden = true;
      result.hidden = false;
      if (focusWasInComposer) resultTitle.focus();
      return;
    }

    showChoices();
    if (choiceHadFocus) choices.firstElementChild.focus({ preventScroll: true });
  }, 420);
}

composer.addEventListener('submit', (event) => {
  event.preventDefault();
  if (replyTimer !== null) return;
  if (!replyInput.value.trim()) {
    replyInput.setCustomValidity('Enter a reply or choose a suggested one.');
    replyInput.reportValidity();
    return;
  }
  sendReply(replyInput.value);
});

replyInput.addEventListener('input', () => replyInput.setCustomValidity(''));
byId('restart').addEventListener('click', restart);
byId('again').addEventListener('click', () => {
  restart();
  choices.firstElementChild.focus();
});
byId('copy').addEventListener('click', async () => {
  const finishedState = state;
  const outcome = game.outcomes[finishedState.outcome];
  const text = `I played the Resignation Simulator. ${outcome.title} Final resolve ${finishedState.score}%.`;
  try {
    await navigator.clipboard.writeText(text);
    if (state === finishedState) copyStatus.textContent = 'Result copied.';
  } catch {
    if (state !== finishedState) return;
    copyStatus.textContent = 'Select and copy your result below.';
    copyText.value = text;
    copyText.hidden = false;
    copyText.select();
  }
});

restart();
