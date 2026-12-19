# mindcoderbd.github.io

MindCoder — the YouTube channel and apps of Md. Rabiul Alam. A single-page
Jekyll site hosted on GitHub Pages with the same theme as the owner portfolio
at [rjruet.github.io](https://rjruet.github.io/).

**Live at:** https://mindcoderbd.github.io/

## Structure

| Path | Purpose |
|---|---|
| `index.html` | The page: sidebar, hero, Topics, Lekhok latest app release, About, Links, footer |
| `assets/css/style.css` | Theme shared with rjruet.github.io — solid colours, light + dark |
| `assets/js/site.js` | Theme toggle, mobile drawer, scroll spy (same script as the portfolio) |
| `assets/js/release.js` | Refreshes Lekhok download links from the newest app release in [rjruet/compilot-release](https://github.com/rjruet/compilot-release) |
| `assets/img/icon.svg` | MindCoder "MC" monogram icon — sidebar avatar, mobile bar, hero visual and favicon |
| `assets/img/icon.png` | 512px raster of the icon — social cards (`og:image`), JSON-LD and apple-touch-icon |
| `assets/img/favicon.svg` | Same monogram icon used as the browser favicon |
| `_config.yml` | Site title, description and URL |

## Lekhok release links

Download buttons for the Windows installer, portable ZIP, Android APK and
release notes point to the newest **app** release in
`rjruet/compilot-release`. On page load, `assets/js/release.js` asks the GitHub
API for the newest release that carries those app assets and updates the
version, date and links automatically. If the API is unreachable or rate
limited, the page keeps the static fallback embedded in `index.html`
(currently `v0.1.32-preview`, 19 Dec 2026). Update those static values in
`index.html` when convenient.

## Editing

- **Page text** lives in `index.html`.
- **Colours** are CSS custom properties at the top of `assets/css/style.css`;
  the small "MindCoder additions" block sits at the end of that file.
- The owner portfolio is linked from the sidebar ("Owner portfolio"), the hero,
  the About tiles, the Links cards, the quick links and the footer.

## Deploying

Push to `main`. GitHub Pages rebuilds the site automatically in about a minute.

```powershell
git add .
git commit -m "Update site"
git push
```
