// @vitest-environment jsdom
import { cleanup, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { navigation } from '@/config/navigation';
import { renderAt } from '@/test/render-at';

describe('router', () => {
  it('renders a page for every navigation path', async () => {
    for (const item of navigation) {
      renderAt(item.path);

      const heading = await screen.findByRole('heading', { level: 1 });
      expect(heading.textContent).toBe(item.label);

      cleanup();
    }
  });

  it('renders the not-found page for an unknown path', async () => {
    renderAt('/nope');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Back to Overview' })).toBeTruthy();
  });

  it('renders the not-found page for a nested unknown path', async () => {
    renderAt('/documents/2024/report');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeTruthy();
  });

  it('keeps the shell around an unknown path', async () => {
    renderAt('/nope');

    await screen.findByRole('heading', { level: 1, name: 'Page not found' });
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeTruthy();
  });
});
