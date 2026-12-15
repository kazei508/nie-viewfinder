# Nie Nie's Viewfinder (nie-viewfinder)

An unofficial fan site for Nie YuJing (Nie Nie), BEJ48 TEAM B. A pure front-end static site.

- Live: https://nyjfans.top
- Repo: https://github.com/kazei508/nie-viewfinder

中文版：[README.md](./README.md)

> This is a personal fan site made for interest and exchange only. It does not represent Nie YuJing herself or Beijing STAR48 Media. Names, promotional photos, footage, and text on the site belong to their original owners and the company they belong to.

## Tech Stack

- Framework: React 19 + TypeScript + Vite 8
- Styling: Tailwind CSS 4
- Routing: react-router-dom 7 (hash routing)
- Animation / icons: framer-motion, lucide-react

## Quick Start

```bash
npm ci          # install dependencies
npm run dev     # local dev server, default port 8001
```

Pre-commit checks, local build, and the collaboration workflow are documented below.

## Documentation

| Doc | Content |
| --- | --- |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | Chinese contributor guide: access, environment, branch/commit conventions, releases & changelog, project layout |
| [CONTRIBUTING.en.md](./CONTRIBUTING.en.md) | English contributor guide |
| [DEPLOY.md](./DEPLOY.md) | Chinese deployment reference: Cloudflare Pages config, environment variables, font maintenance |
| [DEPLOY.en.md](./DEPLOY.en.md) | English deployment reference |

## Layout Overview

```
src/
├── components/   # Base components, layout, UI components
├── data/        # Site content (edit here first)
├── hooks/       # Custom hooks
├── lib/         # Utilities and style constants
└── pages/       # Pages and home-page section components
public/          # Static assets (audio, fonts, images)
tools/           # Static build and font processing scripts
```
