# Project Replay

Game hub site for Project Replay, hosted on Netlify at https://www.projectreplay.net

## Files
- `index.html` - the public site
- `admin.html` - admin panel (edit games, featured game, all text and links)
- `config.js` - default content and shared code (games only show once they have a logo and link set in the admin panel)
- `logo.webp` - Project Replay logo
- `og.png` - preview image shown when the link is shared
- `netlify/functions/config.mjs` - saves admin changes to Netlify Blobs
- `netlify.toml`, `package.json` - Netlify setup

## Setup
1. Connect this repo to Netlify (no build command needed).
2. In Netlify: Site configuration > Environment variables, add `ADMIN_PASSWORD`.
3. Redeploy, then open `/admin.html` and log in.

## Adding a game
Games are hosted in this same project, in the `games/` folder (see `games/README.md`).
1. Put the game at `games/<id>/index.html` (a placeholder page is already there for each game).
2. In the admin panel, give the game a logo and theme. Its link is already `/games/<id>/`.
3. Save & publish. It appears on the homepage.

## Domain
In Netlify: Domain management > Add a domain > `www.projectreplay.net`
(add `projectreplay.net` too so it redirects). Then point the domain's DNS at
Netlify as it instructs, or switch the domain to Netlify DNS. HTTPS turns on automatically.
