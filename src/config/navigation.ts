import {
  FileText,
  Folder,
  Image,
  LayoutDashboard,
  Library,
  Network,
  Search,
  Settings,
  StickyNote,
  Tag,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/**
 * Navigation model. This file is the single source of truth for destinations:
 * the router, the sidebar and the tests all read from it.
 */

export const navGroups = ['primary', 'library', 'organise', 'system'] as const;

export type NavGroup = (typeof navGroups)[number];

export type NavItem = {
  /** Sidebar label. Also used as the page title and document title. */
  readonly label: string;
  /** Absolute route path. */
  readonly path: string;
  readonly icon: LucideIcon;
  readonly group: NavGroup;
};

/** Group captions. The primary group sits at the top of the sidebar without a caption. */
export const navGroupLabels: Record<NavGroup, string | null> = {
  primary: null,
  library: 'Library',
  organise: 'Organise',
  system: null,
};

export const navigation: readonly NavItem[] = [
  { label: 'Overview', path: '/', icon: LayoutDashboard, group: 'primary' },
  { label: 'Search', path: '/search', icon: Search, group: 'library' },
  { label: 'All Items', path: '/items', icon: Library, group: 'library' },
  { label: 'Documents', path: '/documents', icon: FileText, group: 'library' },
  { label: 'Images', path: '/images', icon: Image, group: 'library' },
  { label: 'Notes', path: '/notes', icon: StickyNote, group: 'library' },
  { label: 'Collections', path: '/collections', icon: Folder, group: 'organise' },
  { label: 'Tags', path: '/tags', icon: Tag, group: 'organise' },
  { label: 'Knowledge Graph', path: '/graph', icon: Network, group: 'organise' },
  { label: 'Settings', path: '/settings', icon: Settings, group: 'system' },
];

/** Body of the sidebar: everything except the system group. */
export const sidebarGroups = (['primary', 'library', 'organise'] as const).map(
  (group) => ({
    group,
    label: navGroupLabels[group],
    items: navigation.filter((item) => item.group === group),
  }),
);

/** Pinned to the bottom of the sidebar. */
export const footerItems = navigation.filter((item) => item.group === 'system');

/** Footer note: true for this build, which stores nothing outside the browser. */
export const storageNote = 'Local-first · no account required';
