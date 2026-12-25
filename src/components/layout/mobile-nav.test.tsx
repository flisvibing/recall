// @vitest-environment jsdom
import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { appUrl, renderAt } from '@/test/render-at';

describe('MobileNav drawer', () => {
  it('opens from the menu button and closes on Escape, returning focus', async () => {
    renderAt('/');

    const trigger = screen.getByRole('button', { name: 'Open navigation' });
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    fireEvent.click(trigger);

    const dialog = await screen.findByRole('dialog', { name: 'Navigation' });
    expect(dialog).toBeTruthy();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger);
    });
  });

  it('closes after choosing a destination', async () => {
    renderAt('/');

    fireEvent.click(screen.getByRole('button', { name: 'Open navigation' }));
    await screen.findByRole('dialog', { name: 'Navigation' });

    fireEvent.click(screen.getByRole('link', { name: 'Images' }));

    await waitFor(() => {
      expect(screen.queryByRole('dialog')).toBeNull();
    });
    expect(await screen.findByRole('heading', { level: 1, name: 'Images' })).toBeTruthy();
  });

  it('stays closed after Back and Forward navigation', async () => {
    const { router } = renderAt('/documents', {
      initialEntries: ['/search', '/documents'],
    });

    const trigger = screen.getByRole('button', { name: 'Open navigation' });
    fireEvent.click(trigger);
    expect(await screen.findByRole('dialog', { name: 'Navigation' })).toBeTruthy();

    // Back to /search: the drawer must close.
    await act(async () => {
      await router.navigate(-1);
    });
    expect(await screen.findByRole('heading', { level: 1, name: 'Search' })).toBeTruthy();
    expect(screen.queryByRole('dialog')).toBeNull();

    // Forward back to /documents: the drawer must not reappear.
    await act(async () => {
      await router.navigate(1);
    });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Documents' }),
    ).toBeTruthy();
    expect(
      screen
        .getByRole('button', { name: 'Open navigation' })
        .getAttribute('aria-expanded'),
    ).toBe('false');
  });

  it('opens only when the menu button is pressed, not on navigation', async () => {
    const { router } = renderAt('/documents');

    await act(async () => {
      await router.navigate(appUrl('/images'));
    });

    expect(await screen.findByRole('heading', { level: 1, name: 'Images' })).toBeTruthy();
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('shows the current page title in the narrow-screen bar', () => {
    renderAt('/graph');

    expect(screen.getAllByText('Knowledge Graph').length).toBeGreaterThan(0);
  });
});
