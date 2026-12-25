# Recall

A local-first personal knowledge management web application.

## Development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev     # development server at http://localhost:5173/recall/
npm run build   # production build
npm run preview # serve the build at http://localhost:5173/recall/
npm run check   # types, lint, format, tests, production build
```

The app is built for the `/recall/` base path used by GitHub Pages. `src/app/basename.ts`
derives the router base from the build, so links and deep links work under that subpath.

## Deployment

`.github/workflows/deploy.yml` builds, runs `npm run check` and publishes `dist` to GitHub
Pages on every push to `main` (or manually via `workflow_dispatch`). Repository settings
must keep **Pages → Source: GitHub Actions**. Details and limitations are in
`docs/sections/1.7-github-pages.md`.

Work proceeds one reviewed section at a time. See `docs/sections/`.

## Structure

```text
src/
  app/          router, route table, route title handling
  components/   layout shell (sidebar, top bar) and ui primitives
  config/       navigation model: the single source of truth for destinations
  pages/        one page per destination
  styles/       design tokens (colour, type, radius, motion)
  test/         test setup and the render helper
```

Routes, sidebar entries and tests all read from `src/config/navigation.ts`, so a
destination cannot exist in one place and be missing in another.
