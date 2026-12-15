(function (root) {
  'use strict';

  const rounds = [
    {
      choices: [
        ['burnout', 'I’m burnt out.'],
        ['offer', 'I have another offer.'],
        ['firm', 'My decision is final.'],
      ],
      replies: {
        burnout: 'Arre, take Friday off. One long weekend and you’ll feel fresh.',
        offer: 'What’s the package? We can discuss a correction after appraisal.',
        firm: 'Final? At least have one conversation before we loop in HR.',
      },
      fallback: 'I hear you. Let’s discuss this properly over a quick call.',
    },
    {
      choices: [
        ['firm', 'Please start my notice period.'],
        ['money', 'Can you match my offer?'],
        ['soft', 'Maybe I need some time.'],
      ],
      replies: {
        firm: 'Notice period? But we’re in the middle of a critical delivery.',
        money: 'I can’t commit today, but there’s definitely something in the pipeline.',
        soft: 'Exactly! Let’s revisit this after appraisal.',
      },
      fallback: 'Let’s park this till the release. We’re all stretched right now.',
    },
    {
      choices: [
        ['firm', 'I’ll document the handover.'],
        ['soft', 'I can stay until the release.'],
        ['boundary', 'I appreciate the team, but I’m moving on.'],
      ],
      replies: {
        firm: 'You know how much the team depends on you, right?',
        soft: 'Great! There’s one small release after this one also.',
        boundary: 'After everything we’ve done for you? Sorry, I’m just surprised.',
      },
      fallback: 'Think of the team for a minute, no? We’re practically family.',
    },
    {
      choices: [
        ['firm', 'Please acknowledge my resignation in writing.'],
        ['boundary', 'Thank you, but my decision is unchanged.'],
        ['soft', 'Let me think about it.'],
      ],
    },
  ];

  const deltas = { firm: 15, boundary: 18, burnout: 0, offer: 5, money: -5, soft: -20, other: 0 };

  const outcomes = {
    escaped: {
      title: 'Resignation acknowledged.',
      description: 'You kept your footing through four rounds of corporate pushback.',
      reply: 'Okay. I’ll loop in HR and confirm the next steps in writing. All the best.',
    },
    negotiating: {
      title: 'One more meeting?',
      description: 'You made progress. Your manager wants another discussion.',
      reply: 'Let’s put 30 minutes on the calendar and close this out together.',
    },
    retained: {
      title: 'See you on Monday.',
      description: 'Your manager put the resignation on hold. Try again with clearer boundaries.',
      reply: 'Let’s keep this on hold for now. See you at stand-up on Monday!',
    },
  };

  function createState() {
    return { round: 0, score: 60, ended: false, outcome: null };
  }

  function classify(text) {
    const reply = text.toLowerCase().replaceAll('’', "'");
    if (/\b(maybe|think about it|not sure|not final|reconsider|stay until|hold off|not resigning|(?:won't|don't want to) resign)\b/.test(reply)) return 'soft';
    if (/\b(match|counteroffer|raise|hike|salary)\b/.test(reply)) return 'money';
    if (/\b(final|notice|resign(?:ing|ation)?|handover|hand over|acknowledge|unchanged|moving on|decided|not negotiable|won't stay|can't stay|cannot stay)\b/.test(reply)) return 'firm';
    if (/\b(burnt out|burned out|burnout|stress|exhausted)\b/.test(reply)) return 'burnout';
    if (/\b(offer|new job|opportunity)\b/.test(reply)) return 'offer';
    return 'other';
  }

  function step(state, text, kind) {
    if (state.ended || typeof text !== 'string' || !text.trim()) return null;

    const round = rounds[state.round];
    const category = Object.hasOwn(deltas, kind) ? kind : classify(text);
    const score = Math.max(0, Math.min(100, state.score + deltas[category]));
    const nextRound = state.round + 1;
    const ended = nextRound === rounds.length;
    let outcome = null;
    if (ended) {
      if (score >= 75) outcome = 'escaped';
      else if (score >= 45) outcome = 'negotiating';
      else outcome = 'retained';
    }

    return {
      state: { round: nextRound, score, ended, outcome },
      reply: ended ? outcomes[outcome].reply : (round.replies[category] || round.fallback),
      category,
    };
  }

  const api = { rounds, createState, classify, step, outcomes };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.ResignationGame = api;
})(globalThis);
