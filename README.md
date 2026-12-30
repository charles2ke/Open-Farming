# Open-Farming

[![Sponsor](https://img.shields.io/badge/Sponsor-charles2ke-ea4aaa?logo=githubsponsors)](https://github.com/sponsors/charles2ke)
How to get started with your own Organic Farming

## Website

This repository contains a [React](https://react.dev/) website, built with [Vite](https://vite.dev/), with a beginner's guide to organic farming. Each section of the page is a component in `src/components/`, and the styles are in `src/styles.css`.

Live site: https://charles2ke.github.io/Open-Farming/

To work on it locally, install [Node.js](https://nodejs.org/) 22.12 or later, then run:

```bash
npm install
npm run dev
# then visit the local URL it prints, usually http://localhost:5173
```

Other commands:

- `npm run build`: build the site into `dist/`
- `npm run preview`: serve the `dist/` build locally
- `npm run lint`: check the code with Oxlint

## Publishing to GitHub Pages

The [Pages workflow](.github/workflows/pages.yml) builds the site and publishes `dist/` every time changes are pushed to `main`. To publish without a new commit, open the **Actions** tab, choose **Deploy static content to Pages** and click **Run workflow**.

One-time setup: in **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
