# My GitHub Pages Site

This is a minimal, modern starter for hosting a static site with **GitHub Pages**.

## Quick Deploy

1. Create a new **public** repo on GitHub (e.g., `my-site`).
2. Upload these files (or push via Git).
3. In the repo: **Settings → Pages** → *Build and deployment* → **Source: Deploy from a branch**.
4. Select **Branch: main** and **/ (root)**, click **Save**.
5. Your site will appear at `https://<your-username>.github.io/my-site/` in under a minute.

> Want a main personal site? Name the repo exactly **`<your-username>.github.io`** and deploy from root.

## Edit

- Main page: `index.html`
- Styles: `styles.css`
- JS: `script.js`
- Optional SPA routing: `404.html`
- Disable Jekyll: `.nojekyll`

## Local preview

Just open `index.html` in your browser or run a simple server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
