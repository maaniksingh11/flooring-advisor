# Flooring Advisor

An AI-powered web app that recommends the best flooring for your home based on your rooms, lifestyle, budget, and style preferences. Includes a camera feature that analyzes a photo of your room and pre-fills the quiz automatically.

---

## Features

- **Room-by-room assessment** — select which rooms you're flooring (living room, kitchen, bathroom, etc.)
- **Lifestyle quiz** — pets, kids, foot traffic, and allergy considerations
- **Feature filters** — optional checkboxes for waterproofing, scratch resistance, thickness, DIY install, radiant heat compatibility, low VOC, and more
- **Budget selector** — budget / mid-range / premium tiers
- **Style & climate inputs** — modern, rustic, traditional, minimalist × dry, cold, humid, mixed
- **AI room scanner** — take a photo of your room and Claude vision pre-fills the quiz for you
- **Smart recommendations** — scoring engine ranks 7 flooring types against your answers
- **Supplier links** — direct links to Home Depot, Lowe's, Sam's Club, Costco, Floor & Decor, and Wayfair for each recommendation
- **Compare mode** — pin 2–3 results and view a side-by-side comparison table
- **PWA** — installable to your phone's home screen, works offline

---

## Flooring Types Covered

| Type | Best For |
|------|----------|
| Hardwood | Living rooms, bedrooms, traditional/rustic homes |
| Luxury Vinyl Plank (LVP) | Any room, pets, kids, high traffic |
| Ceramic / Porcelain Tile | Kitchens, bathrooms, basements |
| Laminate | Budget-conscious installs, DIY |
| Carpet | Bedrooms, low-traffic areas |
| Cork | Eco-conscious buyers, comfort |
| Polished Concrete | Modern/minimalist, basements, garages |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v18+)
- An [Anthropic API key](https://console.anthropic.com) (for the camera feature)

### Install & Run

```bash
# Clone the repo
git clone https://github.com/maaniksingh11/flooring-advisor.git
cd flooring-advisor

# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY

# Start the app
npm start
```

Open **http://localhost:3000** in your browser.

### Mobile / PWA

1. Find your local IP: `ipconfig getifaddr en0`
2. On your phone (same WiFi), open `http://<your-ip>:3000`
3. **iOS**: tap Share → "Add to Home Screen"
4. **Android**: tap the browser menu → "Install App"

---

## Project Structure

```
flooring-advisor/
├── server.js              # Express server + Claude vision API endpoint
├── package.json
├── .env.example           # Environment variable template
├── public/
│   ├── index.html         # App shell
│   ├── app.js             # Wizard state, navigation, camera logic
│   ├── flooring-data.js   # Flooring types, scoring weights, supplier links
│   ├── styles.css         # UI styles
│   ├── manifest.json      # PWA manifest
│   └── sw.js              # Service worker (offline support)
```

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Your Anthropic API key — required for camera room analysis |
| `PORT` | Server port (default: `3000`) |

---

## How the Scoring Works

Each flooring type has a score matrix across rooms, lifestyle factors, budget, aesthetic, and climate. When you submit the quiz, every flooring type receives a weighted score and the top 3 are returned. Optional feature filters (waterproof, scratch-resistant, etc.) add bonus points to matching flooring types without penalizing others — so they nudge results without hard-filtering.

---

## Tech Stack

- **Frontend** — Vanilla HTML, CSS, JavaScript (no build step)
- **Backend** — Node.js + Express
- **AI** — Anthropic Claude (`claude-sonnet-4-6`) via vision API
- **PWA** — Web App Manifest + Service Worker
