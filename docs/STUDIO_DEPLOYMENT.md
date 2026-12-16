# Sanity Studio Setup & Deployment Guide

## 1. Local Setup

```bash
npm install
cp .env.example .env
```

Set your Sanity project details in `.env`:
```env
SANITY_STUDIO_PROJECT_ID=your-project-id
SANITY_STUDIO_DATASET=production
SANITY_STUDIO_PREVIEW_ORIGIN=http://localhost:3000
```

Start Studio locally:
```bash
npm run dev
```

---

## 2. Deploy Studio to Sanity Hosting

1. Authenticate with Sanity CLI:
   ```bash
   npx sanity login
   ```
2. Deploy Studio:
   ```bash
   npm run deploy
   ```
3. Choose a Studio hostname (e.g. `https://my-portfolio.sanity.studio`).
4. Optional: Copy the `appId` printed by Sanity CLI into `SANITY_STUDIO_APP_ID` in `.env` for future deploys.

---

## 3. CORS & Presentation Tool

- In **sanity.io/manage → API → CORS Origins**, add both your frontend URL and your local dev URL (`http://localhost:3000`).
- Set `SANITY_STUDIO_PREVIEW_ORIGIN` to your live frontend URL when deploying Studio if you use the **Presentation** tab.
- Note: Draft preview inside the frontend requires deploying the frontend on a host that supports `/api/preview` (such as Vercel) with `SANITY_API_READ_TOKEN` and `SANITY_PREVIEW_SECRET` configured server-side.
