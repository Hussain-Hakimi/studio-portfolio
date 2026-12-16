# Contributing to OPENFOLIO Studio

Thank you for contributing to OPENFOLIO Studio!

## Synchronizing Schemas

This repository is the source of truth for Sanity document schemas. Any schema changes must also be reflected in `docs/CONTENT_CONTRACT.md` and synchronized with the frontend repository.

## Verification

Before submitting a pull request:
- `npm run typecheck`
- `npm run test:run`
- `npm run build`
- Never commit `.env` files or Sanity tokens.
