# Aura Mobility — Intercept Point Prototype

An interactive mobile prototype for **Aura Mobility**, a P2P commute ride-hailing app designed for the Thu Duc ↔ District 1 corridor in Ho Chi Minh City. Unlike traditional ride-hailing, Aura Commute matches riders with drivers already heading the same direction — riders walk to an optimized "Intercept Point" on the driver's route, trading a short walk for 30–40% cheaper fares. This prototype demonstrates the full rider-side flow: from match discovery through walking navigation to driver arrival and trip completion.

## Screens

| Screen | Description |
|--------|-------------|
| **Prototype** | Auto-advancing 3-state flow (Match → Walking → Arrived) |
| **D: Home** | Morning greeting, recent destinations, map preview, tab bar |
| **E: Route Options** | Aura Pro vs Aura Commute comparison with savings badge |
| **A: IP Preview** | Intercept Point map with frosted glass bottom sheet |
| **F: In-Ride** | Full-screen map with minimal floating HUD |
| **G: Trip Complete** | Arrival confirmation, rating, CO₂ savings, streak card |

## Setup

```bash
# Install dependencies
npm install

# Add your Mapbox token (or use the provided one)
# Edit .env.local:
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token_here

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Mapbox Token

Replace `NEXT_PUBLIC_MAPBOX_TOKEN` in `.env.local` with your own token from [mapbox.com](https://account.mapbox.com/access-tokens/) for production use. The SVG fallback map renders without a token.

## Deploy to Vercel

```bash
# Deploy via CLI
npx vercel

# Set in Vercel dashboard → Settings → Environment Variables:
# NEXT_PUBLIC_MAPBOX_TOKEN = your_token
```

## Tech Stack

- **Next.js 16** (App Router) — React framework
- **Tailwind CSS v4** — utility-first styling
- **Framer Motion** — animations (bottom sheet, confetti, flash button glow)
- **Mapbox GL JS** — interactive map (SVG fallback included)
- **TypeScript** — type safety throughout

## Screenshot

> _[Insert screenshot of prototype here]_

## Case Study

> _[Link to full UX case study — coming soon]_

---

*Built with Claude · Aura Mobility Design Challenge*
