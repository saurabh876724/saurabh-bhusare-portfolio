# SmarterASP Live Deployment Fix Report

Date: 2026-12-11

## Root cause

The live site was serving a **stale build** from the document root `/portfolio/dist`:

1. `dist/assets/` contained the old bundle `index-B_BkVwH9.js`, which referenced the removed `.webp` images, so every project screenshot 404'd.
2. `/portfolio/dist/images/` contained only the nine old `.webp` files. The new `.png`/`.jpg` files had never been uploaded.
3. `/portfolio/index.html` and `/portfolio/web.config` exist above the served root. The root `web.config` rewrites everything to `dist/` (`Force Root to Index`) and falls back to `dist/index.html` (`SPA`), so a missing file inside `dist` returns the SPA HTML with status 200.

## Previous live deployment state

- JS bundle: `index-B_BkVwH9.js` (references 9 `.webp` images)
- CSS bundle: `index-Cp_9cNQQ.css`
- `/images/*.webp`: 404
- `/images/*.png`: 200 but HTML fallback
- `/api/health`: HTML page (Node app not running)
- `POST /api/chat`: 405 from IIS

## Correct document root

`/portfolio/dist` (site root `/portfolio`, rewritten by `web.config`). Confirmed because `/robots.txt` and `/favicon.svg` resolve, and those files exist only inside `dist`.

## Files deployed (via SmarterASP File Manager)

- `/portfolio/dist/images/` - 9 files uploaded:
  - garbage-analytics.png (167,099 B)
  - garbage-detection-image.png (278,862 B)
  - garbage-history.png (136,132 B)
  - mechpulse-alerts.png (101,589 B)
  - mechpulse-assistant.png (82,640 B)
  - mechpulse-maintenance.png (94,062 B)
  - mechpulse-monitoring.png (116,807 B)
  - mechpulse-overview.png (115,286 B)
  - smart-parking-annotated-frame.jpg (117,224 B)
- `/portfolio/dist/assets/index-DH1bZM2s.js` (new bundle)
- `/portfolio/dist/assets/index-CjdFnt_Q.css` (new stylesheet)
- `/portfolio/dist/index.html` - asset references updated in place

## Backup location

No files were deleted or overwritten destructively. The old bundle `index-B_BkVwH9.js`, the old CSS and the nine `.webp` images remain in place on the server, so reverting only means restoring the old references in `index.html`.

## Live image URL verification (all nine)

| URL | Status | Content-Type | Size | Decoded |
|---|---|---|---|---|
| /images/mechpulse-overview.png | 200 | image/png | 115,286 B | PNG 1440x900 |
| /images/mechpulse-monitoring.png | 200 | image/png | 116,807 B | PNG 1440x900 |
| /images/mechpulse-alerts.png | 200 | image/png | 101,589 B | PNG 1440x900 |
| /images/mechpulse-assistant.png | 200 | image/png | 82,640 B | PNG 1600x1000 |
| /images/mechpulse-maintenance.png | 200 | image/png | 94,062 B | PNG 1600x1100 |
| /images/garbage-detection-image.png | 200 | image/png | 278,862 B | PNG 1920x1020 |
| /images/garbage-history.png | 200 | image/png | 136,132 B | PNG 1920x1020 |
| /images/garbage-analytics.png | 200 | image/png | 167,099 B | PNG 1920x1020 |
| /images/smart-parking-annotated-frame.jpg | 200 | image/jpeg | 117,224 B | JPEG 478x850 |

Every response body was decoded with Pillow, so none is HTML.

## Deployed bundle verification

- Live `index.html` now references `/assets/index-DH1bZM2s.js` and `/assets/index-CjdFnt_Q.css`.
- The live bundle contains **0** `.webp` references and exactly the 9 `.png`/`.jpg` image paths.

## Browser verification (live site, in-app browser)

- Project card images render (MechPulse, Smart Parking, Garbage) - `naturalWidth > 0` after scroll.
- All five project modals open.
- MechPulse gallery: tabs switch with the correct `aria-selected` state and label (e.g. "RAG maintenance assistant · 4 of 5"), and images load.
- Smart Parking image loads.
- RadShield and RAG show architecture diagrams as intended (no screenshots exist).
- Garbage gallery: image requests return 200 and the element reports `naturalWidth 1920`. It is the largest asset (~279 KB) and decodes slowly on the shared host, so `complete` can lag.

## Ask AI / API status

**Still broken.** `GET /api/health` returns the portfolio HTML (200 text/html) and `POST /api/chat` returns IIS 405, which means the Node.js application (`server.mjs`) is not running on the site. Fixing it requires configuring the Node.js application and its startup file in the SmarterASP panel, plus setting `GEMINI_API_KEY` as a server environment variable. This was kept separate from the image deployment and was not changed.

## Remaining limitations

- The `.webp` originals still exist on the server (harmless; no active references). They can be deleted after a final review.
- The live site is a manual upload deployment. Future `git push`es do not update it automatically unless GitHub deploy is reconfigured.
- Ask AI remains unavailable until the Node app is configured on the host.
