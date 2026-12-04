# Project Replays

Game hub site for Project Replays, hosted on Netlify.

## Files
- `index.html` - the public site
- `admin.html` - admin panel (edit games, featured game, all text and links)
- `config.js` - default content and shared code (games only show once they have a logo and link set in the admin panel)
- `logo.webp` - Project Replays logo
- `netlify/functions/config.mjs` - saves admin changes to Netlify Blobs
- `netlify.toml`, `package.json` - Netlify setup

## Setup
1. Connect this repo to Netlify (no build command needed).
2. In Netlify: Site configuration > Environment variables, add `ADMIN_PASSWORD`.
3. Redeploy, then open `/admin.html` and log in.

## Adding a game
Upload the game anywhere (another site, or a folder here like `games/kingpin/index.html`),
then give it a logo, theme and link in the admin panel. It appears on the site after you save.
