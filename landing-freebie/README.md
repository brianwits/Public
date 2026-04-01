# Free Kids' Colouring Landing Site

## What’s included
- `index.html`: mobile-first lead capture page
- `thank-you.html`: instant freebie delivery + bundle upsell
- `styles.css`: responsive styling for both pages
- `site-config.js`: single source of truth for Gumroad URLs
- `../netlify.toml`: Netlify redirect config (must live at the repo root)

## Before you publish
1. Replace `YOUR-FREEBIE-LINK` in `site-config.js` with your Gumroad freebie URL slug.
2. Replace `YOUR-BUNDLE-LINK` in `site-config.js` with your paid bundle URL slug.
3. Optional: update the discount code (`COLOR30`) and social proof lines.

## Local preview (Windows-friendly)
1. Start a local server:
   - macOS/Linux: `python3 -m http.server 8000`
   - Windows PowerShell: `py -m http.server 8000`
2. Open:
   - `http://127.0.0.1:8000/landing-freebie/index.html`
   - `http://127.0.0.1:8000/landing-freebie/thank-you.html`

## Deploy to Netlify (fastest)
1. Push this repo to GitHub.
2. In Netlify, choose **Add new project → Import from Git**.
3. Set:
   - Build command: *(leave blank)*
   - Publish directory: `.`
4. Deploy.
5. Confirm Netlify detects the root `netlify.toml` so `/` and `/thank-you` redirect to the landing pages.
6. In **Site configuration → Forms**, verify submissions are being captured.

## Pinterest / TikTok sharing links
- Landing URL: `https://YOUR-DOMAIN/`
- Thank-you URL: `https://YOUR-DOMAIN/thank-you`

Tip: create one Bitly link for each channel so you can track click-through rate separately.
