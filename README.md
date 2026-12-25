# Recall

A local-first personal knowledge management web application.

## Development

Requires Node.js 22.12 or newer.

```sh
npm install
npm run dev     # development server
npm run check   # types, lint, format, tests, production build
```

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
