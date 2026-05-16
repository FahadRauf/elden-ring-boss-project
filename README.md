# Tarnished Archive

A small React app for browsing **Elden Ring**–style bosses: areas, HP (including multi-phase fights), rune rewards, strengths, and weaknesses. I built it so I could filter the list, jot down fight notes, and actually see progress instead of guessing how many I’d cleared.

## What it does

- **Catalog** — boss cards with images, area, and runes; click through for a detail page with a banner-style header and tag-style resistances (including phase-specific ones where the data splits them out).
- **Filters** — narrow the list by area, strength, or weakness (phase data counts too, so split fights still show up correctly).
- **Progress** — mark bosses as defeated and see an overall count with a progress bar. That and your **per-boss notes** are saved in the browser (`localStorage`), so nothing hits a server.
- **Look** — dark green and gold UI, loosely inspired by the game’s vibe.

Boss data lives in `src/bosses.json`. This is a fan project and isn’t affiliated with FromSoftware or Bandai Namco.

## Run it locally

Clone the repo, then:

```bash
cd elden-ring-boss-project
npm install
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

**Production build**

```bash
npm run build
```

Output goes to the `build` folder—handy for static hosting (GitHub Pages, Netlify, etc.).

## Stack

React (Create React App), React Router, plain CSS. No backend.
