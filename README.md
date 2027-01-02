# lightweight-site

Landing page for Lightweight Baby, a free offline gym log for iPhone and Android: https://lightweight.h0b0.dev

Plain static HTML and one CSS file, no build step. Served by GitHub Pages from `main` with the custom domain in `CNAME` (DNS in Cloudflare, DNS only).

- `/` and `/ru/`: home, English and Russian
- `/move-from-hevy/` and `/ru/move-from-hevy/`: Hevy import guide
- `/move-from-strong/` and `/ru/move-from-strong/`: Strong import guide
- `/move-from-other-apps/` and `/ru/move-from-other-apps/`: import guide for the other eight apps. The old `/move-from-<app>/` addresses redirect to its sections
- `/support/`, `/privacy/` and their `/ru/` twins: support FAQ and privacy policy (store listing URLs)
- `set.js`: the set row on the home pages, ticking a set starts the rest timer
- `fonts/`: Fira Sans Condensed ExtraBold for headings, Latin and Cyrillic subsets (OFL)
- `img/`: app screenshots as WebP (540 px wide), `og.png` / `og-ru.png` share images

When you change `style.css`, bump `?v=` in every page.
