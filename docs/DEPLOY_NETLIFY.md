# Deploy @vulh/dsys to Netlify

One Netlify site serves both:

| URL                                        | What                                                   |
| ------------------------------------------ | ------------------------------------------------------ |
| `https://<site>.netlify.app/`              | Playground: every component, light/dark                |
| `https://<site>.netlify.app/r/<name>.json` | shadcn registry items (`button.json`, `theme.json`, …) |

Everything is configured in [`netlify.toml`](../netlify.toml):

- **Build command:** `npm run build:site`. It regenerates `registry.json` and `public/r/*.json`, then builds the
  docs site (`site/`) with Vite. `public/` is copied as-is, so the registry ends up at `/r/`.
- **Publish directory:** `dist-site`
- **Node:** 22 (`NODE_VERSION`)
- **Headers:** `/r/*` is served as JSON with `Access-Control-Allow-Origin: *` and a 5-minute cache.

---

## Option A: Deploy from GitHub (recommended, auto-deploys on push)

1. Push the repo to GitHub.
2. Go to <https://app.netlify.com> → **Add new site** → **Import an existing project** → **GitHub**.
3. Authorize Netlify and pick the `dsys` repository. Private repos work too.
4. Netlify reads `netlify.toml`, so the settings below should already be filled in. Check them:
   - Branch to deploy: `main`
   - Build command: `npm run build:site`
   - Publish directory: `dist-site`
5. Click **Deploy**. The first build takes about 1–2 minutes (`npm ci` + build).
6. Optional: **Site configuration → Change site name** (e.g. `vulh-dsys` → `https://vulh-dsys.netlify.app`).

After that:

- Every push to `main` redeploys production.
- Every pull request gets a **Deploy Preview** URL, useful for reviewing component changes.

## Option B: Deploy from your machine with the Netlify CLI

```bash
npm i -g netlify-cli
netlify login                 # opens the browser
netlify init                  # link or create a site (first time only)
npm run build:site
netlify deploy                # draft URL to check
netlify deploy --prod         # publish to production
```

---

## Use the hosted registry in an app

In the consuming app's `components.json`:

```json
{
  "registries": {
    "@vulh": "https://<site>.netlify.app/r/{name}.json"
  }
}
```

Then:

```bash
npx shadcn add @vulh/theme            # tokens.css + theme.css → styles/dsys/
npx shadcn add @vulh/button @vulh/dialog
```

Import the theme once after Tailwind in the app's CSS:

```css
@import 'tailwindcss';
@import './styles/dsys/theme.css';
```

Quick check that the registry is live:

```bash
curl https://<site>.netlify.app/r/button.json
```

---

## Troubleshooting

| Symptom                                | Fix                                                                                          |
| -------------------------------------- | -------------------------------------------------------------------------------------------- |
| Build fails on `npm ci`                | Commit `package-lock.json`. Netlify runs `npm ci`, which needs it.                           |
| `/r/button.json` returns 404           | Check that the publish directory is `dist-site` and the build log shows `Building registry`. |
| Playground styles missing              | Make sure `site/site.css` still imports `tailwindcss` and `../styles/theme.css`.             |
| Wrong Node version                     | Set `NODE_VERSION` in `netlify.toml` or in **Site configuration → Environment variables**.   |
| shadcn CLI can't resolve `@vulh/utils` | The `registries` key must map `@vulh` with the `{name}` placeholder exactly as shown above.  |
