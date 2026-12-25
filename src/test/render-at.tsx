import { render } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router';

import { routes } from '@/app/routes';

/**
 * Renders the real route table at a URL. Tests exercise the shipped navigation
 * graph rather than isolated components.
 */
export function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });

  return { router, ...render(<RouterProvider router={router} />) };
}
