// @vitest-environment jsdom
import { screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderAt } from '@/test/render-at';

describe('AppShell', () => {
  it('offers a skip link before anything else', () => {
    renderAt('/tags');

    const focusable = Array.from(
      document.querySelectorAll<HTMLElement>('a[href], button, [tabindex]'),
    ).filter((element) => element.getAttribute('tabindex') !== '-1');

    const skipLink = focusable[0];
    expect(skipLink?.textContent).toBe('Skip to content');
    expect(skipLink?.getAttribute('href')).toBe('#main');

    const main = screen.getByRole('main');
    expect(main.id).toBe('main');
    expect(main.getAttribute('tabindex')).toBe('-1');
  });

  it('provides the expected landmarks', () => {
    renderAt('/');

    const sidebar = screen.getByRole('complementary', { name: 'Sidebar' });
    expect(sidebar.tagName).toBe('ASIDE');
    expect(screen.getByRole('navigation', { name: 'Primary' })).toBeTruthy();
    expect(screen.getByRole('banner')).toBeTruthy();
    expect(screen.getByRole('main')).toBeTruthy();
  });

  it('keeps keyboard focus visible when the skip link moves it to the content', () => {
    renderAt('/');

    const main = screen.getByRole('main');
    expect(main.getAttribute('tabindex')).toBe('-1');
    // No outline reset: the global :focus-visible ring must still apply here.
    expect(main.className).not.toMatch(/outline-none/);
  });

  it('keeps a single h1 per page', async () => {
    renderAt('/collections');

    await screen.findByRole('heading', { level: 1 });
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });

  it('follows the route title in document.title', async () => {
    renderAt('/documents');

    await waitFor(() => {
      expect(document.title).toBe('Documents · Recall');
    });
  });

  it('uses the not-found title for unknown routes', async () => {
    renderAt('/settings/advanced');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeTruthy();

    await waitFor(() => {
      expect(document.title).toBe('Page not found · Recall');
    });
  });
});
