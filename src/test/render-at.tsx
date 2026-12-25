import { render } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router';

import { routes } from '@/app/routes';

type RenderAtOptions = {
  /** History stack to start with; defaults to a single entry for `path`. */
  initialEntries?: string[];
};

/**
 * Renders the real route table at a URL. Tests exercise the shipped navigation
 * graph rather than isolated components.
 */
export function renderAt(path: string, options: RenderAtOptions = {}) {
  const initialEntries = options.initialEntries ?? [path];
  const router = createMemoryRouter(routes, {
    initialEntries,
    // Land on the requested path, even when it is not the last entry.
    initialIndex: Math.max(initialEntries.indexOf(path), 0),
  });

  return { router, ...render(<RouterProvider router={router} />) };
}
