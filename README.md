# cadenza-website

Showcase site for Cadenza, a music app that lets you tag songs in your Apple Music library and pull playlists back out with boolean tag queries.

## Stack

Vite + React + TypeScript. Plain CSS, colors mirror the app's theme tokens.

## Scripts

```sh
scripts/dev.sh start     # dev server in the background on :5173 (PORT to override)
scripts/dev.sh stop      # stop it
scripts/dev.sh rebuild   # stop, clean install, build, start
```

Or the usual `npm run dev` / `npm run build`.

## Layout

One page, four sections (About, Download, Team, Tutorial). Text scrolls on the left, a sticky phone on the right shows screens for whatever is in view. Under 900px the sticky phone hides and each section shows its own.

- `src/content/` - all copy and data. Sections, team, tutorial chapters, download links. Edit here, not in components.
- `public/screens/` - app screenshots the phone shows, keyed in `src/content/screens.ts`.
- `public/tutorial/` - the tutorial video and its poster. Chapter start times live in `src/content/tutorial.ts`.
- `src/components/` - phone frame, nav, scroll tracking.
- `src/styles/tokens.css` - colors, mirrored from the app's `client-app/src/lib/theme/tokens.ts`.

## Site meta

`site.config.ts` is the one place for the site's url, title, and description. `plugins/site-files.ts` turns it into the head meta (Open Graph, Twitter card, canonical, icons) and generates `robots.txt`, `sitemap.xml`, `llms.txt`, and `site.webmanifest`. Build with the real domain:

```sh
SITE_URL=https://your.domain npm run build
```

`scripts/render-images.sh` renders the PNG icons and `og-image.png` into `public/` with headless Chrome.

## TODO

- Real domain as `SITE_URL` (defaults to a placeholder).
- Real TestFlight and APK links in `src/content/downloads.ts`.
- Bios, headshots (`public/headshots/`), and links for Kevin, Troy, and David in `src/content/team.ts`.

## Security

`vite.config.ts` holds the CSP and security headers. The build adds the CSP meta to `index.html` and writes them to `dist/_headers` (Netlify, Cloudflare Pages); on another host, set the same headers there.
