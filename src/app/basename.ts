/**
 * Deployment base path without a trailing slash: `/recall` on GitHub Pages, `/` in
 * local development and in tests. Derived from Vite's `base` so the router, the
 * build and the links can never disagree.
 */
export const appBasename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
