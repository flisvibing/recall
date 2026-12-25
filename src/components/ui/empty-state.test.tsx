// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { BookOpen } from 'lucide-react';
import { describe, expect, it } from 'vitest';

import { EmptyState } from './empty-state';

describe('EmptyState', () => {
  it('states what the view will hold', () => {
    render(
      <EmptyState
        icon={BookOpen}
        title="No items yet"
        description="Files, images and notes you add will appear here."
      />,
    );

    expect(screen.getByText('No items yet')).toBeTruthy();
    expect(
      screen.getByText('Files, images and notes you add will appear here.'),
    ).toBeTruthy();
  });

  it('renders an action only when one is supplied', () => {
    const { unmount } = render(
      <EmptyState icon={BookOpen} title="Empty" description="Nothing here." />,
    );

    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByRole('link')).toBeNull();
    unmount();

    render(
      <EmptyState
        icon={BookOpen}
        title="Empty"
        description="Nothing here."
        action={<button type="button">Add</button>}
      />,
    );

    expect(screen.getByRole('button', { name: 'Add' })).toBeTruthy();
  });

  it('hides the icon from assistive technology', () => {
    const { container } = render(
      <EmptyState icon={BookOpen} title="Empty" description="Nothing here." />,
    );

    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
  });
});
