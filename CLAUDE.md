# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies
npm install

# Start the server (serves app at http://localhost:3000)
npm start

# Development with auto-reload
npm run dev
```

No build step — all frontend files are plain HTML/CSS/JS served statically from `public/`.

## Architecture

This is a single-server app: `server.js` (Express) serves everything from `public/` as static files and exposes one API endpoint.

### Data flow

```
public/flooring-data.js   — FLOORING_TYPES array + getRecommendations(answers)
public/app.js             — wizard state machine + all render functions
server.js                 — POST /api/analyze-room → Anthropic vision API
```

**Scoring**: `getRecommendations(answers)` in `flooring-data.js` scores every flooring type against the quiz answers. Optional filter checkboxes add `FILTER_BONUS` points to matching types (never penalize). Top 3 are returned.

**Camera path**: welcome screen → file input (`capture="environment"`) → `POST /api/analyze-room` → Claude parses image and returns JSON → pre-fills `state.answers` → user continues wizard from lifestyle step.

**Quiz path**: welcome → rooms → lifestyle → filters → budget → aesthetic → climate → results.

### State

All wizard state lives in a single `state` object in `app.js`:
- `state.answers` — all quiz responses including `filters: {}`
- `state.pinned` — IDs of flooring types pinned for comparison
- `state.cameraAnalysis` — raw result from room photo analysis (shown as context banner on results page)

### Adding a new flooring type

Add an entry to the `FLOORING_TYPES` array in `public/flooring-data.js`. Each entry needs: `id`, `name`, `description`, `costRange`, `maintenance`, `swatch` (hex color), `pros`, `cons`, `filterProps`, `suppliers`, and `scores` (sub-keys: `rooms`, `pets`, `kids`, `traffic`, `allergies`, `budget`, `aesthetic`, `climate`).

### Adding a new filter

1. Add the property to `filterProps` on each flooring type in `flooring-data.js`
2. Add a bonus line in `getRecommendations()` in `flooring-data.js`
3. Add the checkbox to `renderFilters()` in `app.js`

## Environment

Requires a `.env` file (copy from `.env.example`):

```
ANTHROPIC_API_KEY=...   # Required for camera room analysis
PORT=3000               # Optional, defaults to 3000
```

Camera analysis uses `claude-sonnet-4-6` with vision. If `ANTHROPIC_API_KEY` is missing, the quiz still works — only the camera endpoint fails.

## PWA Caching Gotcha

The service worker (`public/sw.js`) caches static assets under the key `"flooring-advisor-v1"`. During development, frontend changes to `app.js`, `styles.css`, or `flooring-data.js` won't show up in a PWA-installed instance until you bump the cache name. Change `CACHE` in `sw.js` (e.g. `v1` → `v2`) to force the new assets to be fetched and the old cache to be purged.
