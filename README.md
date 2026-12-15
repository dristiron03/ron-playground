# ron / playground

Nobody asked. I built it anyway. Small, strange and occasionally useful internet experiments inspired by everyday Indian life, built with AI assistance.

[Play the playground](https://dristiron03.github.io/ron-playground/)

## Run locally

Requires Node.js and Python 3. There are no dependencies to install.

```sh
npm test
npm run dev
```

Open [localhost:8000](http://localhost:8000). Each experiment lives in its own folder and runs entirely in the browser. Pages and asset paths are relative so the same files work under the GitHub Pages repository subpath.

## Experiments

| ID | Experiment | Status | Build prompt |
| --- | --- | --- | --- |
| 001 | [Resignation Simulator](experiments/resignation/) | Live | [Prompt history](prompts/001-resignation.md) |
| 002 | [Virtual Chai Tapri](experiments/chai-tapri/) | Live | [Prompt history](prompts/002-chai-tapri.md) |
| 003 | Survive a Family Function | Planned | — |
| 004 | Internet in 2008 | Planned | — |

### 001 Resignation Simulator

**Hook** — I built a website where you can resign without actually resigning.

- 0–3s — Choose “I’m burnt out.” and show “Arre, take Friday off.”
- 3–7s — Ask to start the notice period and show the resolve meter climb.
- 7–11s — Offer to document the handover, then request written acknowledgement.
- 11–15s — Hold on “Resignation acknowledged.” and the final resolve.

### 002 Virtual Chai Tapri

**Hook** — I built a chai tapri you can visit without leaving your desk.

- 0–3s — Open on the awning and the lit chai sign at dusk.
- 3–6s — Pick Cutting and tap “Pour my chai.”
- 6–11s — Show the half-full glass, rising steam, and the timer dropping from 5:00.
- 11–15s — Pause on the first sip, then resume as the shot closes.

## Deployment

[GitHub Pages](https://github.com/dristiron03/ron-playground/settings/pages) publishes `main` from `/ (root)`. The `.nojekyll` file tells Pages to serve the static files directly. Push changes to `main` to publish them.

## Add an experiment

Read [AGENTS.md](AGENTS.md) for the build constraints. Add a new folder under `experiments/`, link it from the playground, and record the actual build prompt and 15-second demo in `prompts/`. Update the experiment status here when it ships.
