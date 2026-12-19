# 🏎️ Swayam Vyas — F1 Portfolio

Formula 1–themed personal portfolio. Hand-built with vanilla HTML/CSS/JS — zero dependencies, zero build step, deploys anywhere in seconds.

## Features

- 🚦 **Start-lights intro** — five red lights, random hold, lights out and away we go (click to skip, respects `prefers-reduced-motion`)
- 🔴🩵 **Team switcher** — flip between Scuderia Ferrari and Mercedes-AMG Petronas liveries (persisted in `localStorage`)
- 🛞 **Tyre-compound skill ratings** — Soft / Medium / Hard instead of boring percentage bars
- 📅 **Season calendar** — experience as race rounds, R1 → R4
- 🏁 **The Garage** — projects, with the SecNode platform as the flagship car
- 🏆 **Podium** — achievements (P1 reserved for what's next)
- 📻 **Team Radio** — contact section
- 🟣 **Fastest-lap toast** when you reach the finish line (footer)

## Run locally

Just open `index.html` in a browser, or:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

## Deploy

Any static host works:

- **Vercel**: `npx vercel` (or import the repo at vercel.com)
- **Netlify**: drag the folder into app.netlify.com/drop
- **GitHub Pages**: push to GitHub → Settings → Pages → deploy from `main`

## Structure

```
index.html    # all content
styles.css    # theming via CSS variables on html[data-team]
script.js     # intro, team switch, reveals, session clock, easter eggs
```
