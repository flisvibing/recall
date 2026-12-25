// @vitest-environment jsdom
import { fireEvent, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { renderAt } from '@/test/render-at';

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

  it('shows the current page title in the narrow-screen bar', () => {
    renderAt('/graph');

    expect(screen.getAllByText('Knowledge Graph').length).toBeGreaterThan(0);
  });
});
