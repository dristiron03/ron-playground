const {test}=require('node:test');const assert=require('node:assert/strict');const G=require('../experiments/resignation/game.js');
test('firm replies reach an acknowledged resignation',()=>{let s=G.createState();for(let i=0;i<4;i++)s=G.step(s,'My decision is final.','firm').state;assert.equal(s.outcome,'escaped');assert.equal(s.score,100);assert.equal(G.step(s,'again'),null);});
test('hesitation reaches retained outcome and score is bounded',()=>{let s=G.createState();for(let i=0;i<4;i++)s=G.step(s,'Maybe I need time.','soft').state;assert.equal(s.outcome,'retained');assert.equal(s.score,0);});
test('unknown input and empty reply behave safely',()=>{const s=G.createState();assert.equal(G.step(s,'   '),null);const n=G.step(s,'Hello there');assert.equal(n.category,'other');assert.equal(n.state.round,1);assert.equal(s.round,0);});
test('free text classification and neutral outcome',()=>{assert.equal(G.classify('Please initiate my notice period'), 'firm');assert.equal(G.classify('I am burnt out'), 'burnout');let s=G.createState();for(let i=0;i<4;i++)s=G.step(s,'Hello').state;assert.equal(s.outcome,'negotiating');});
test('all choice paths end with valid outcome',()=>{function walk(s){if(s.ended){assert.ok(G.outcomes[s.outcome]);return 1;}return G.rounds[s.round].choices.reduce((sum,[kind,text])=>sum+walk(G.step(s,text,kind).state),0);}assert.equal(walk(G.createState()),81);});

test('typed boundaries, hesitation, and counteroffers route to distinct intents', () => {
  assert.equal(G.classify('I’m resigning.'), 'firm');
  assert.equal(G.classify('I won’t stay.'), 'firm');
  assert.equal(G.classify('I’m not resigning.'), 'soft');
  assert.equal(G.classify('Can you match my offer?'), 'money');
});

test('the manager’s final reply agrees with the result on every choice path', () => {
  function walk(state) {
    for (const [kind, text] of G.rounds[state.round].choices) {
      const next = G.step(state, text, kind);
      if (next.state.ended) assert.equal(next.reply, G.outcomes[next.state.outcome].reply);
      else walk(next.state);
    }
  }
  walk(G.createState());
});
