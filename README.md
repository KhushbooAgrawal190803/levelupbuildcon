# Anandam Ranchi — Level Up Buildcon

Marketing website for the Anandam Ranchi residential project.

## Site

Static site in [`website/`](website/). Open locally:

```bash
cd website && python3 -m http.server 8080
```

Then visit [http://localhost:8080](http://localhost:8080).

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
3. Enable **Enforce HTTPS** once DNS verifies (can take up to 24 hours).

GitHub will add a `CNAME` file to the Pages branch automatically when you set the domain in settings.
