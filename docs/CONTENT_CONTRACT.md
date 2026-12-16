# OPENFOLIO Content Contract

> **Contract Version:** `1.0.0-draft`  
> **Source of Truth:** `studio-portfolio` (Sanity Studio schemas)  
> **Consumer:** `hussain-hakimi-final-portfolio-website` (React + Vite + TypeScript frontend)

This document defines the shared data contract between the Sanity Studio repository and the Frontend repository. Both repositories remain independent; all schema changes in Studio must be reflected in this contract and synchronized with frontend GROQ queries and TypeScript types.

---

## 1. Supported Languages & Localization Rules

- **Supported Languages (v1.0):** `en` (English, `dir="ltr"`) and `fa` (Persian, `dir="rtl"`).
- **Localized Object Types:**
  - `localizedString`: `{ en?: string; fa?: string }`
  - `localizedText`: `{ en?: string; fa?: string }`
  - `localizedBlock`: `{ en?: blockContent; fa?: blockContent }`
- **Fallback Resolution Order:**
  1. Requested UI language (`en` or `fa`).
  2. Configured `siteSettings.defaultLanguage`.
  3. The other supported language (`en` or `fa`) if non-empty.
  4. Neutral empty state (never hardcoded personal data).

---

## 2. Document Types

| Document Type | Cardinality | Purpose |
| :--- | :--- | :--- |
| `siteSettings` | Singleton (`_id == "siteSettings"`) | Profile, branding, social links, theme, section config, languages, global SEO, footer |
| `project` | Collection | Portfolio projects, case studies, cover image, multi-screenshot gallery, attachments |
| `skill` | Collection | Skills with category, optional icon, optional proficiency label, order, visibility |
| `education` | Collection | Academic degrees/programs, institution, dates, currently studying, logo, order |
| `experience` | Collection | Work/leadership roles, organization, employment type, dates, responsibilities, order |
| `certification` | Collection | Certificates, issuer, dates, credential ID/URL, image/PDF, order |
| `blogPost` | Collection | Single-document bilingual blog posts (`en` & `fa` sub-objects) |
| `learningResource` | Collection | Guides/courses with type, external URL, cover image, tags, related lessons |
| `lesson` | Collection | Tutorials/lessons with difficulty, video URL, attachments, publication status |
| `testimonial` | Collection | Recommendations with person, role, organization, optional photo, order, visibility |
| `service` | Collection | Offered services with icon, optional starting price, CTA link, order, visibility |

---

## 3. Single-Document Bilingual `blogPost` Contract

Every `blogPost` is stored as **one Sanity document** containing both English (`en`) and Persian (`fa`) translations—never separate documents or `translationOf` references.

Each language object (`en` and `fa`) independently contains:
- `status`: `'draft' | 'published'` — Allows one language to be published while the other remains a draft.
- `title`: `string`
- `slug`: `slug` — Validated for uniqueness **within that language** (`en.slug.current` unique across all `en` posts; `fa.slug.current` unique across all `fa` posts).
- `excerpt`: `text`
- `body`: `blockContent` (Sanity Portable Text)
- `seo`: `seo` (`metaTitle`, `metaDescription`, `ogImage`)

Shared top-level fields on `blogPost`:
- `publishedAt`: `datetime`
- `author`: `string` (optional)
- `coverImage`: `image` (with `alt`)
- `categories`: `string[]`
- `tags`: `string[]`
- `readTime`: `string` (optional override)
- `featured`: `boolean`

---

## 4. Theme & Section Identifiers

### Validated `ThemeId`
- `'minimal'` (default fallback on invalid/missing value)
- `'dark'`
- `'creative'`

### Validated `SectionId`
- `'introduction'` (always enabled by default)
- `'projects'`
- `'skills'`
- `'education'`
- `'experience'`
- `'certifications'`
- `'blog'`
- `'resources'`
- `'lessons'`
- `'testimonials'`
- `'services'`
- `'contact'`

Each entry in `siteSettings.sections[]` includes:
- `id`: `SectionId`
- `enabled`: `boolean`
- `order`: `number`
- `title`: `localizedString` (optional override)
- `description`: `localizedText` (optional override)
- `variant`: `string` (optional supported layout variant)

---

## 5. Type Synchronization Workflow

1. Update schemas in `studio-portfolio/schemaTypes/`.
2. Run `npx sanity schema extract` in `studio-portfolio` to update `schema.json`.
3. Run `npx sanity typegen generate` (or copy updated `sanity.types.ts` when repos are in separate folders) and update GROQ queries in `src/sanity/queries.ts`.
4. Run `npm run typecheck` and `npm test` in both repositories.
