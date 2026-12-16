# OPENFOLIO — Sanity Studio

The open-source **Sanity Studio** companion repository for **OPENFOLIO**. This repository is the source of truth for all portfolio schemas, theme/section controls, and bilingual (`en` / `fa`) content management.

## Features

- **Complete Portfolio Schemas:** `siteSettings` (profile, social links, theme, sections, languages, branding, SEO), `project` (with multi-screenshot gallery), `skill`, `education`, `experience`, `certification`, single-document bilingual `blogPost` (`en` & `fa`), `learningResource`, `lesson`, `testimonial`, and `service`.
- **Live Preview Integration:** Configured with Sanity Presentation Tool (`SANITY_STUDIO_PREVIEW_ORIGIN`).
- **Environment-Driven:** No hardcoded Sanity project IDs or deployment IDs.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts

- `npm run dev` — Start local Sanity Studio
- `npm run typecheck` — Run TypeScript type checking
- `npm run test:run` — Run Vitest schema validation tests
- `npm run build` — Build Sanity Studio
- `npm run deploy` — Deploy Studio to Sanity hosting

## Documentation

- [Studio Setup & Deployment Guide](docs/STUDIO_DEPLOYMENT.md)
- [Architecture Overview](docs/ARCHITECTURE.md)
- [Shared Content Contract](docs/CONTENT_CONTRACT.md)
- [Contributing](CONTRIBUTING.md) · [Code of Conduct](CODE_OF_CONDUCT.md) · [Security Policy](SECURITY.md) · [MIT License](LICENSE)
