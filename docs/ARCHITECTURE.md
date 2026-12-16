# OPENFOLIO Studio Architecture

## Overview

This repository hosts the **Sanity Studio** for OPENFOLIO. It is the single source of truth for all portfolio schemas, desk organization, and content validation.

```text
schemaTypes/
  ├── documents/   # Portfolio entities & siteSettings singleton
  └── objects/     # Reusable localized fields, blockContent, seo, attachments
src/
  └── structure.ts # Studio Desk navigation & singleton wiring
```

## Design Principles

1. **Single-Owner Self-Hosted**: Each user creates their own Sanity project and dataset; there is no shared multi-user database.
2. **Bilingual by Design (`en` + `fa`)**: Core content and single-document `blogPost` schemas store English and Persian content cleanly with independent validation.
3. **Environment-Driven**: `projectId`, `dataset`, and `appId` are configured via environment variables (`.env`), never hardcoded.
4. **Type-Safe Contract**: `docs/CONTENT_CONTRACT.md` and Sanity TypeGen keep Studio schemas aligned with the frontend repository.
