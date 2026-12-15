# Agent instructions

Build small, delightful, prompt-driven web experiments for an urban Indian audience. Prioritize creativity and a compelling 15-second screen recording over complexity.

- Default to vanilla HTML, CSS, and JS; no runtime dependencies, backend, accounts, analytics, or paid APIs unless explicitly approved.
- Each experiment lives in experiments/<slug>/ and has a clear link back to the playground. Keep paths relative for GitHub Pages.
- Design mobile-first; semantic markup, keyboard access, visible focus, readable contrast and reduced-motion support.
- Use Indian cultural context naturally; fictional satire must be clearly labelled. Do not collect personal information or add secrets to a public repository.
- Record the build prompt in prompts/ and maintain README status. Include the exact hook and demo beats for each live experiment.
- Test core logic with Node's built-in test runner, and check the mobile UI in a real browser where available. Do not report unperformed checks as passed.
- Keep new builds independently deployable. Prefer one polished interaction over multiple unfinished features.

Run `npm test` for automated checks and `npm run dev` for the static server. No install required.
