// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { genericErrorMessage } from '@/app/route-error-detail';

import { RouteError } from './route-error';

function Exploding(): never {
  throw new Error('Database unavailable');
}

function renderExplodingRoute() {
  const router = createMemoryRouter(
    [{ path: '/', element: <Exploding />, errorElement: <RouteError /> }],
    { initialEntries: ['/'] },
  );

  render(<RouterProvider router={router} />);
}

describe('RouteError', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('always offers a reload action and a way back', async () => {
    renderExplodingRoute();

    expect(await screen.findByRole('heading', { level: 1 })).toHaveProperty(
      'textContent',
      'Something went wrong',
    );
    expect(screen.getByRole('button', { name: 'Reload' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Back to Overview' })).toBeTruthy();
  });

  it('shows the raw message and stack in development', async () => {
    renderExplodingRoute();

    expect(await screen.findByText('Database unavailable')).toBeTruthy();
    expect(document.querySelector('pre')?.textContent).toContain('Database unavailable');
  });

  it('shows only a generic message outside development', async () => {
    vi.stubEnv('DEV', false);
    renderExplodingRoute();

    expect(await screen.findByText(genericErrorMessage)).toBeTruthy();
    expect(screen.queryByText('Database unavailable')).toBeNull();
    expect(document.querySelector('pre')).toBeNull();
  });

  it('hides route error responses outside development', async () => {
    vi.stubEnv('DEV', false);

    const router = createMemoryRouter(
      [
        {
          path: '/',
          loader: () => {
            // Throwing a Response is React Router's way to raise a route error response.
            // eslint-disable-next-line @typescript-eslint/only-throw-error
            throw new Response('Permission denied for /home/user/recall/notes.md', {
              status: 403,
              statusText: 'Forbidden',
            });
          },
          element: <p>never rendered</p>,
          errorElement: <RouteError />,
          // Loaders run at creation time; this keeps React Router quiet in jsdom.
          HydrateFallback: () => null,
        },
      ],
      { initialEntries: ['/'] },
    );

    render(<RouterProvider router={router} />);

    expect(await screen.findByText(genericErrorMessage)).toBeTruthy();
    expect(screen.queryByText(/Permission denied/)).toBeNull();
    expect(screen.queryByText('Forbidden')).toBeNull();
  });
});
