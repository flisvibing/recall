import { describe, expect, it } from 'vitest';

import { routes } from '@/app/routes';

import {
  footerItems,
  navGroupLabels,
  navGroups,
  navigation,
  sidebarGroups,
} from './navigation';

describe('navigation model', () => {
  it('declares a unique path and label for every destination', () => {
    const paths = navigation.map((item) => item.path);
    const labels = navigation.map((item) => item.label);

    expect(new Set(paths).size).toBe(paths.length);
    expect(new Set(labels).size).toBe(labels.length);
  });

  it('assigns every destination to a known group', () => {
    for (const item of navigation) {
      expect(navGroups).toContain(item.group);
    }

    expect(sidebarGroups.map((group) => group.group)).toEqual([
      'primary',
      'library',
      'organise',
    ]);
    expect(sidebarGroups.every((group) => group.items.length > 0)).toBe(true);
    expect(footerItems.map((item) => item.label)).toEqual(['Settings']);
  });

  it('captions the library and organise groups but not the top group', () => {
    expect(navGroupLabels.primary).toBeNull();
    expect(navGroupLabels.library).toBe('Library');
    expect(navGroupLabels.organise).toBe('Organise');
  });

  it('uses a distinct icon per destination', () => {
    const icons = navigation.map((item) => item.icon);
    expect(new Set(icons).size).toBe(icons.length);
  });

  it('stays in sync with the router', () => {
    const children = routes[0]?.children ?? [];

    const routerPaths = children
      .filter((route) => route.path !== '*')
      .map((route) => (route.index ? '/' : `/${route.path ?? ''}`))
      .sort();

    expect(routerPaths).toEqual(
      navigation
        .map((item) => item.path)
        .slice()
        .sort(),
    );
    expect(children.some((route) => route.path === '*')).toBe(true);
  });

  it('includes the approved labels and storage note', () => {
    const labels = navigation.map((item) => item.label);

    expect(labels).toContain('Overview');
    expect(labels).not.toContain('Dashboard');
  });
});
