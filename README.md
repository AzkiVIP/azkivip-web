# AzkiVIP Web

The foundation repository for the **AzkiVIP personal portfolio website**.

The site is intended to present AzkiVIP's creative work — especially Minecraft visual production — alongside selected creative-technology projects.

## Repository contents

```text
/
├── assets/
│   ├── images/       # Creator artwork and visual assets
│   └── icons/        # SVG brand and interface icons
├── AGENTS.md         # Instructions for coding agents
├── DESIGN.md         # Visual direction and design rules
├── README.md         # Repository overview
└── ROADMAP.md        # Implementation stages and acceptance criteria
```

## Project documents

- [DESIGN.md](DESIGN.md) — brand direction, visual principles, color, typography, layout, and design acceptance checklist.
- [ROADMAP.md](ROADMAP.md) — implementation stages, scope, status, and technical acceptance criteria.
- [AGENTS.md](AGENTS.md) — repository-specific instructions for coding agents.

## Technical direction

The current roadmap specifies a framework-free implementation using HTML, CSS, and Vanilla JavaScript. Keep runtime dependencies minimal unless the owner explicitly approves a change.

This repository currently contains no website entry point or runnable application. Do not assume a local preview, build, or test command exists until implementation files are added.

## Local preview

There is no website entry point to preview yet. Once an `index.html` is added, the repository can be served locally with:

```bash
python -m http.server 8000
``

Then open `http://localhost:8000/`.

## Scope

This repository is for the creator's portfolio and related projects. Backend services, accounts, commerce, payment processing, and protected downloads are not implemented by this foundation.
