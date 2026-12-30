# Contributing

## Development

Install Node.js 22.12 or later and run:

```bash
npm ci
npm run dev
```

Before opening a pull request, run:

```bash
npm run lint
npm test
npm run build
```

Pull requests are checked by GitHub Actions on Node.js 22.12 and 26. Keep the lockfile in sync with `package.json`; use `npm ci` for reproducible installs. Direct dependency versions are exact-pinned. Dependabot checks npm and GitHub Actions dependencies weekly.

## Project structure

The page is composed in `src/App.jsx` from components in `src/components/`. Shared styles are in `src/styles.css`. Keep the contact form client-side unless a separately reviewed backend and data-handling policy are introduced.

## Releases

For a release, update `CHANGELOG.md`, create a GitHub release with a `vMAJOR.MINOR.PATCH` tag following Semantic Versioning, and verify the Pages deployment after merging the release changes to `main`. This private package is not published to npm; the Git tag identifies site releases.

## Security

Do not commit credentials or secrets. Report suspected vulnerabilities privately using the process in [SECURITY.md](SECURITY.md), not in a public issue.
