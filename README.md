# Wasted Wheels 🏎️💨

A free 3D street racing game built with Three.js. Race through 10 laps while dodging police helicopters, missiles, and haunted ghosts!

**[Play Now →](https://opensource.solo.engineer/racers/)**

![Wasted Wheels Gameplay](screenshot.jpg)

## Features

- **3D Racing** - Smooth third-person racing experience
- **Police Helicopters** - Dodge missiles from pursuing helicopters
- **Ghosts** - Avoid haunted spirits of crashed racers
- **Power-ups** - Collect health and shield pickups
- **Nitro Boost** - 10 second boost with 30 second cooldown
- **10 Laps** - Complete all laps to win
- **Leaderboard** - Race against 7 AI opponents
- **Realistic Sounds** - V8 engine, collisions, explosions

## Controls

| Key | Action |
|-----|--------|
| `W` / `↑` | Accelerate |
| `S` / `↓` | Brake / Reverse |
| `A` / `←` | Steer Left |
| `D` / `→` | Steer Right |
| `Space` | Nitro Boost |

## Tech Stack

- **Three.js** - 3D rendering
- **Web Audio API** - Procedural sound effects
- **Vanilla JS** - No frameworks, pure performance

## Quick Start

```bash
# Clone the repo
git clone https://github.com/pinkpixel-dev/wasted-wheels.git

# Open in browser
open index.html
```

Or use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

## Generate Icons

```bash
npm install
node generate-icons.js
```

## Project Structure

```
racing/
├── index.html          # Main HTML with SEO meta tags
├── game.js             # Game engine (Three.js)
├── generate-icons.js   # Icon generation script
├── screenshot.jpg      # OG image for social sharing
├── icon.jpg            # Source icon
├── icon-*.png          # Generated favicons
└── favicon.ico         # Browser favicon
```

## Gameplay Tips

1. **First 10 seconds** - You're invincible, use it to get ahead!
2. **Rear-end collisions** - Deal 10x damage, use strategically
3. **Nitro timing** - Save boost for straights, not curves
4. **Pickups** - Green = Health, Blue = Shield
5. **Ghosts** - They drain health on contact, avoid them!

## License

MIT

---

Made with 🔥 by [Solo Engineer](https://solo.engineer)

## Deploying

Production is the Vercel project `wasted-wheels` (team `team_8uJP6ydO0XIry6lzBuHU1VDg`), served at https://opensource.solo.engineer/racers/ through the
`solo-opensource` index project's rewrites (github.com/0xtrou/solo.engineer, `packages/opensource/vercel.json`). The base path is `/racers`.

Everything is declared in `deploy/production.json` (project settings, domains, env var names and where each value comes from,
the Cloudflare DNS the URL depends on, and what was retired). Deploys are by hand with the Vercel CLI; there is no CI and no Git
auto-deploy (the Git link is disconnected).

```bash
export VERCEL_API_KEY=...        # token for the owner's Vercel team
npm run deploy        # idempotent: ensures the project, settings, domains and env, then `vercel deploy --prod`
npm run deploy:check  # read-only diff of live state against deploy/production.json (exit 1 on drift); run it after every deploy
```

Env var names: `POSTHOG_PROJECT_TOKEN` (values are never committed; the manifest names the shell variable each one is set from).
Set `CLOUDFLARE_API_TOKEN` as well to include the DNS check. Retired on 2026-12-07: the Cloudflare Worker(s) and route(s) listed under
`retired` in the manifest. Do not recreate them.
