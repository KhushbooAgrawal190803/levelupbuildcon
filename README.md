# Anandam Ranchi — Level Up Buildcon

Marketing website for the Anandam Ranchi residential project.

## Site

Static site in [`website/`](website/). Open locally:

```bash
cd website && python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

## Pages and SEO files

| URL | File |
|-----|------|
| `/` | `website/index.html` |
| `/3-bhk-flats-ranchi/` | `website/3-bhk-flats-ranchi/index.html` |
| `/4-bhk-flats-ranchi/` | `website/4-bhk-flats-ranchi/index.html` |
| `/location/` | `website/location/index.html` |
| `/guides/buying-a-flat-in-ranchi/` | `website/guides/buying-a-flat-in-ranchi/index.html` |
| 404 page | `website/404.html` (noindex) |

Also: `website/robots.txt`, `website/sitemap.xml`, `website/site.webmanifest`, `website/favicon.ico`, `website/assets/icons/`.

**The HTML is the source of truth for content.** All text, amenities, specifications, distances, gallery items and the first home in the explorer are written in the HTML so search engines can read them without JavaScript. `js/project-data.js` still feeds the homes explorer and the concierge chat. If you change a fact (area, distance, phone number, RERA number), update it in **both** the HTML pages and `project-data.js`, update the JSON-LD blocks in `<head>`, and bump `<lastmod>` in `sitemap.xml`.

See [SEO_REPORT.md](SEO_REPORT.md) for the audit, keyword map and the Search Console and GA4 setup.

## Analytics

GA4 is wired up but switched off. To enable it, paste the Measurement ID (`G-XXXXXXX`) into `GA_MEASUREMENT_ID` at the top of `website/js/analytics.js`. Call, WhatsApp, brochure, directions and enquiry-form events are tracked automatically.

## Images

Renders and plans are served as WebP. The original JPEGs are kept as sources and are used for the sitemap and social sharing. After adding or replacing an image in `website/assets/images/` or `website/assets/plans/`, run:

```bash
./scripts/optimize-images.sh          # builds missing .webp / -800.webp / -1200.webp variants
FORCE=1 ./scripts/optimize-images.sh  # rebuild all
```

## Video assets

All site videos live in `website/assets/videos/` and are compressed for web deploy (H.264 + AAC, `faststart`, under GitHub's 100 MB limit):

| File | Size | Use |
|------|------|-----|
| `hero.mp4` | ~10 MB | Main page hero background |
| `aerial-end.mp4` | ~12 MB | Gallery aerial film (end section) |
| `hero-aerial-full.mp4` | ~8 MB | Legacy aerial clip (unused) |
| `key-distances.mp4` | ~38 MB | Location section |
| `walkthrough-3bhk.mp4` | ~64 MB | 3 BHK home walkthrough |
| `walkthrough-4bhk.mp4` | ~62 MB | 4 BHK home walkthrough |
| `aerial-film.mp4` | ~12 MB | Full aerial teaser (optional) |
| `showcase.mp4` | ~18 MB | Social montage (optional) |

To re-compress after replacing source files:

```bash
./scripts/compress-videos.sh
```

Uncompressed masters (`website/Anandam_Walkthrough*.mp4`, `*.orig.mp4`) are gitignored. Delete `.orig.mp4` backups once you are happy with quality.

Original TIF renders and root-level project videos are not tracked in git.

## Deploy (GitHub Pages + custom domain)

The site deploys automatically on push to `main` via [GitHub Actions](.github/workflows/deploy-pages.yml). The published folder is `website/`.

**First-time setup**

1. On GitHub: **Settings → Pages → Build and deployment → Source** → choose **GitHub Actions**.
2. Push to `main`; the **Deploy site to GitHub Pages** workflow will run.
3. Default URL: `https://khushbooagrawal190803.github.io/levelupbuildcon/` (until you add a custom domain).

**Custom domain (e.g. `anandamranchi.com`)**

1. **Settings → Pages → Custom domain** → enter your domain → Save.
2. At your domain registrar, add DNS:
   - **Root / apex** (`anandamranchi.com`): four **A** records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **www** (`www.anandamranchi.com`): **CNAME** → `khushbooagrawal190803.github.io`
3. Enable **Enforce HTTPS** once DNS verifies (can take up to 24 hours). **As of Dec 2026 this is not enabled**: `http://levelupbuildcon.com/` returns 200 instead of redirecting to HTTPS.

GitHub will add a `CNAME` file to the Pages branch automatically when you set the domain in settings.
