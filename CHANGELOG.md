# Changelog

All notable changes to **OPENFOLIO (Sanity Studio)** are documented in this file.

## [1.0.0] — 2026-12-16

### Added
- **Complete Bilingual Portfolio Schemas (`en` / `fa`):**
  - `siteSettings` singleton covering Profile, Social & Contact Links, Branding & Appearance (theme, colors, fonts), Section Configuration, Language settings, SEO, and Footer.
  - `project` with cover image, multi-screenshot gallery, attachments, and Portable Text case study.
  - `skill`, `education`, `experience`, `certification`, `service`, `testimonial`, `learningResource`, and `lesson`.
  - Single-document bilingual `blogPost` with independent `en` and `fa` publication status and per-language slug uniqueness validation.
- **Environment-Driven Configuration:** Reads `SANITY_STUDIO_PROJECT_ID`, `SANITY_STUDIO_DATASET`, `SANITY_STUDIO_APP_ID`, and `SANITY_STUDIO_PREVIEW_ORIGIN` from `.env`.
- **Sanity Presentation Tool:** Configured live preview URL resolution in `sanity.config.ts`.
- **Open-Source Readiness:** MIT License, Studio deployment guide, shared Content Contract, contributing guide, security policy, and Vitest schema tests.
