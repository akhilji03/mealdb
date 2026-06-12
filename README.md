# TheMealDB Explorer

A full-stack recipe explorer built with **Next.js** (React frontend + API routes as the backend), using [TheMealDB](https://www.themealdb.com/api.php) public API.

Built as a single Next.js app so it deploys directly to **Vercel** with zero config.

## Features

- 🔍 **Recipe Search** — search meals by name
- 📂 **Category Browser** — browse all categories, then meals within a category
- 🎲 **Random Meal** — "I'm feeling hungry" button
- 📖 **Recipe Details** — ingredients, instructions, embedded YouTube video
- 📱 **Responsive design** — works on mobile and desktop
- ⚡ **Caching** — in-memory cache (5 min TTL, max 100 entries) on all API routes to reduce upstream calls

## Architecture

- `pages/api/*` — REST-style backend endpoints (the "Web Service" layer):
  - `GET /api/search?q=...` — search meals by name
  - `GET /api/categories` — list all categories
  - `GET /api/filter?category=...` — meals in a category
  - `GET /api/meal/[id]` — full meal details
  - `GET /api/random` — random meal (not cached)
- `lib/mealdb.js` — wrapper for calling TheMealDB
- `lib/cache.js` — simple in-memory cache (TTL + max size)
- `pages/*.js` + `components/*` — frontend (React)

## Local Development

```bash
npm install
cp .env.example .env.local   # optional, defaults to test key "1"
npm run dev
```

Visit http://localhost:3000

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `MEALDB_API_KEY` | TheMealDB API key | `1` (free test key) |

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — no config needed.
4. (Optional) Add `MEALDB_API_KEY` env var in Vercel project settings.
5. Deploy 🎉

Note: the in-memory cache resets per serverless function instance on Vercel (cold starts), which is expected for this simple cache approach.
