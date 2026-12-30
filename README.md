# Open-Farming

A beginner's guide to organic farming.

## Website

This repository contains a [React](https://react.dev/) website, built with [Vite](https://vite.dev/), with a beginner's guide to organic farming. Each section of the page is a component in `src/components/`, and the styles are in `src/styles.css`.

Live site: https://charles2ke.github.io/Open-Farming/

To work on it locally, install [Node.js](https://nodejs.org/) 22.12 or later, then run:

```bash
npm ci
npm run dev
# then visit the local URL it prints, usually http://localhost:5173
```

Other commands:

- `npm run build`: build the site into `dist/`
- `npm run preview`: serve the `dist/` build locally
- `npm run lint`: check the code with Oxlint
- `npm test`: run the contact form validation tests with Node's built-in test runner

## Architecture

This is a client-rendered React site built by Vite. `src/App.jsx` composes the page from components in `src/components/`, with global styles in `src/styles.css`. The contact form validates fields in the browser and displays a preview confirmation; it does not send or store submissions. There is no backend or runtime configuration.

## Publishing to GitHub Pages

The [CI workflow](.github/workflows/ci.yml) runs lint, tests, and a production build on pull requests and pushes to `main`, using Node.js 22.12 and 26. The [Pages workflow](.github/workflows/pages.yml) builds and publishes `dist/` when changes are pushed to `main`. To publish without a new commit, open the **Actions** tab, choose **Deploy static content to Pages** and click **Run workflow**.

One-time setup: in **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.

Vite's relative asset base is intentional: the live site is hosted under `/Open-Farming/`. Use relative paths for local assets and links so the built site works both at the repository subpath and in local previews.

## Configuration and environments

The site has no environment variables, credentials, or stage-specific settings. Pull requests are validated but not deployed; production is the GitHub Pages site updated from `main`. There is no separate staging environment.

## Readiness checklist

- **Dependencies and vulnerabilities:** Direct dependencies are exact-pinned to the latest stable compatible versions and `package-lock.json` records the full dependency tree. Dependabot checks npm and GitHub Actions dependencies weekly. `npm audit` reported zero known vulnerabilities at the time of this update.
- **CI and tests:** Pull requests and pushes to `main` run lint, the contact form validation tests, and a production build. The tests cover valid submissions and invalid/blank fields; no tests are skipped.
- **Secrets:** The site has no application secrets or server-side secret configuration. A complete audit of Git history and repository-level secret-scanning settings cannot be verified from this checkout; report vulnerabilities using [SECURITY.md](SECURITY.md).
- **Security:** The site has no authentication, authorization, API, or server-side input handling; those controls do not apply to this static frontend. Browser form validation is covered by tests. GitHub-hosted code scanning is enabled for this repository; Dependabot is configured here.
- **Observability — N/A:** There is no application server to instrument with structured logs, metrics, health endpoints, or error tracking. Static-site availability is provided by GitHub Pages.
- **Environments — N/A:** There is no runtime service or environment-specific configuration to separate. Pull requests are build-checked, and only `main` deploys to Pages.
- **Documentation:** This README covers setup, architecture, configuration, and deployment. See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [CHANGELOG.md](CHANGELOG.md); the repository includes a [LICENSE](LICENSE).
- **Releases:** User-facing changes are recorded in the changelog and releases use Semantic Versioning Git tags. Builds use the committed lockfile and `npm ci`; see [CONTRIBUTING.md](CONTRIBUTING.md).
- **Performance and reliability — N/A:** The repository contains no server process, outbound application requests, retries, or graceful-shutdown path. GitHub Pages serves the built static files; CI validates the build before changes merge.
