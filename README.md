# Quincy Shores Living website

Static site (no build step). Netlify publishes this folder as-is.

## Files
- `index.html` — the whole site (pages switch by `#hash`).
- Daily data, refreshed each morning by the scheduled task: `news.js`, `tides.js`, `weather.js`, `sports.js`, `events.js`, `homes.js` (Mondays), `photos.js` (Mondays).
- Edited by Michael (the task never touches these): `ads.js` (ad slots/sponsors), `spotlight.js` (Business Spotlight + interview), `shore3.js` (3 on the Shore), `social.js` (social links).
- `water.js` — On the Water page: fishing rules (check each spring), spots and links. `_redirects` passes NOAA buoy readings through to that page.
- `photos/` — images used on the site. Only photos we own or have permission to use.

Live site: deployed by Netlify from the `main` branch of this repository.
