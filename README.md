# OPENFOLIO — Sanity Studio

The open-source **Sanity Studio** companion repository for OPENFOLIO. This repository is the single source of truth for portfolio content schemas, desk organization, and bilingual (`en` / `fa`) content management.

> **Status:** Under active development (Phase 1 Foundation complete).

## Quick Start

1. Copy `.env.example` to `.env` and set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET`.
2. Install dependencies: `npm install`
3. Start local Studio: `npm run dev`
4. Run validation & build:
   - `npm run typecheck`
   - `npm run test:run`
   - `npm run build`
5. Deploy Studio: `npm run deploy`

## Documentation

- [Architecture Overview](docs/ARCHITECTURE.md)
- [Shared Content Contract](docs/CONTENT_CONTRACT.md)
- [License (MIT)](LICENSE)
