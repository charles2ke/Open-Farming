# Open-Farming
How to get started with your own Organic Farming

## Website

This repository contains a static website (`index.html`, `css/`, `js/`) with a beginner's guide to organic farming.

Live site: https://charles2ke.github.io/Open-Farming/

To view it locally, open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publishing to GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) publishes the site every time changes are pushed to `main`. To publish without a new commit, open the **Actions** tab, choose **Deploy static content to Pages** and click **Run workflow**.

One-time setup: in **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
