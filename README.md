# ron / playground

Nobody asked. I built it anyway. Small, strange and occasionally useful internet experiments inspired by everyday Indian life, built with AI assistance.

## Run locally

No dependencies to install. With Node.js and Python 3 available:

```sh
npm test
npm run dev
```

Open http://localhost:8000. The HTML also works directly in a browser; a local server is recommended for consistent browser behavior and clipboard support.

## Experiments

| ID | Experiment | Status |
| --- | --- | --- |
| 001 | Resignation simulator | Initial implementation |
| 002 | Virtual chai tapri | Planned |
| 003 | Survive a family function | Planned |
| 004 | Internet in 2008 | Planned |

The first experiment uses scripted intent matching and dialogue, not a live language model. No accounts, API keys, database, analytics, or backend. Static hosting is sufficient.

## Publish to GitHub

From this directory, using an authenticated GitHub CLI (`gh auth login` if needed):

```sh
git init -b main
git add .
git commit -m "Initial playground and resignation simulator"
gh repo create ron-playground --public --source=. --remote=origin --push
```

If you prefer GitHub's website, create an empty public repository called `ron-playground`, then follow its push instructions. For GitHub Pages, open Settings → Pages and select Deploy from a branch → main → / (root). The project uses relative asset paths, so a repository subpath is supported. This repository is not yet published or deployed. Public visibility does not automatically grant an open-source license; choose a license before encouraging redistribution.

## Continue in Codex

Open this folder as a local project or connect the published repository in Codex. `AGENTS.md` defines the reusable build constraints. Each experiment has a corresponding prompt under `prompts/`.

Suggested next task: build the virtual chai tapri, using CSS/SVG scenery, optional locally bundled rights-cleared audio and a five-minute break timer. Keep all interactions in the browser.
