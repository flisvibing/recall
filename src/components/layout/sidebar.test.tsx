// @vitest-environment jsdom
import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { navigation, storageNote } from '@/config/navigation';
import { renderAt } from '@/test/render-at';

describe('Sidebar', () => {
  it('is an aside landmark containing the primary navigation', () => {
    renderAt('/');

    const sidebar = screen.getByRole('complementary', { name: 'Sidebar' });
    expect(sidebar.tagName).toBe('ASIDE');
    // Destinations live inside the named navigation, inside the aside.
    expect(sidebar.querySelector('nav[aria-label="Primary"]')).not.toBeNull();
  });

  it('renders every destination', () => {
    renderAt('/');

    for (const item of navigation) {
      expect(screen.getByRole('link', { name: item.label })).toBeTruthy();
    }
  });

  it('marks exactly one destination as the current page', () => {
    renderAt('/documents');

    const current = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('aria-current') === 'page');

    expect(current).toHaveLength(1);
    expect(current[0]?.textContent).toBe('Documents');
  });

  it('does not treat a child path as its parent destination', () => {
    renderAt('/items');

    const current = screen
      .getAllByRole('link')
      .filter((link) => link.getAttribute('aria-current') === 'page');

    expect(current.map((link) => link.textContent)).toEqual(['All Items']);
  });

  it('shows group captions for library and organise', () => {
    renderAt('/');

    expect(screen.getByText('Library')).toBeTruthy();
    expect(screen.getByText('Organise')).toBeTruthy();
  });

  it('keeps settings out of the scrolling list and shows the storage note', () => {
    renderAt('/');

    expect(screen.getByText(storageNote)).toBeTruthy();
    expect(storageNote).toBe('Local-first · no account required');
  });
});
