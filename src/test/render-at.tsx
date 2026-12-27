import { render } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router';

import { appBasename } from '@/app/basename';
import { routes } from '@/app/routes';

type RenderAtOptions = {
  /** History stack to start with; defaults to a single entry for `path`. */
  initialEntries?: string[];
};

/** Absolute URL for a route path, including the deployment base. */
export function appUrl(path: string): string {
  return `${appBasename === '/' ? '' : appBasename}${path}`;
}

/**
 * Renders the real route table at a URL, using the same base path as the build.
 * Tests exercise the shipped navigation graph rather than isolated components.
 */
export function renderAt(path: string, options: RenderAtOptions = {}) {
  const entries = options.initialEntries ?? [path];
  const router = createMemoryRouter(routes, {
    basename: appBasename,
    initialEntries: entries.map(appUrl),
    // Land on the requested path, even when it is not the last entry.
    initialIndex: Math.max(entries.indexOf(path), 0),
  });

  return { router, ...render(<RouterProvider router={router} />) };
}
