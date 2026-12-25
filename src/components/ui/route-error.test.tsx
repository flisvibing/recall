// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { RouteError } from './route-error';

function Exploding(): never {
  throw new Error('Database unavailable');
}

describe('RouteError', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows the failure, a reload action and a way back', async () => {
    const router = createMemoryRouter(
      [{ path: '/', element: <Exploding />, errorElement: <RouteError /> }],
      { initialEntries: ['/'] },
    );

    render(<RouterProvider router={router} />);

    expect(await screen.findByRole('heading', { level: 1 })).toHaveProperty(
      'textContent',
      'Something went wrong',
    );
    expect(screen.getByText('Database unavailable')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Reload' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Back to Overview' })).toBeTruthy();
  });
});
