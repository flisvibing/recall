import type { ReactElement } from 'react';
import type { RouteObject } from 'react-router';

import type { RouteHandle } from '@/app/use-route-title';
import { AppShell } from '@/components/layout/app-shell';
import { RouteError } from '@/components/ui/route-error';
import { navigation } from '@/config/navigation';
import { AllItemsPage } from '@/pages/all-items';
import { CollectionsPage } from '@/pages/collections';
import { DocumentsPage } from '@/pages/documents';
import { GraphPage } from '@/pages/graph';
import { ImagesPage } from '@/pages/images';
import { NotFoundPage } from '@/pages/not-found';
import { NotesPage } from '@/pages/notes';
import { OverviewPage } from '@/pages/overview';
import { SearchPage } from '@/pages/search';
import { SettingsPage } from '@/pages/settings';
import { TagsPage } from '@/pages/tags';

/** One page module per destination, keyed by the path declared in the nav model. */
const pageByPath: Record<string, ReactElement> = {
  '/': <OverviewPage />,
  '/search': <SearchPage />,
  '/items': <AllItemsPage />,
  '/documents': <DocumentsPage />,
  '/images': <ImagesPage />,
  '/notes': <NotesPage />,
  '/collections': <CollectionsPage />,
  '/tags': <TagsPage />,
  '/graph': <GraphPage />,
  '/settings': <SettingsPage />,
};

function pageFor(path: string): ReactElement {
  const page = pageByPath[path];
  if (!page) {
    throw new Error(`No page is registered for the navigation path "${path}".`);
  }
  return page;
}

/**
 * Routes are generated from the navigation model, so a destination cannot exist in
 * the sidebar without a page, or the other way round.
 */
const destinationRoutes: RouteObject[] = navigation.map((item): RouteObject => {
  const element = pageFor(item.path);
  const handle: RouteHandle = { title: item.label };

  return item.path === '/'
    ? { index: true, element, handle }
    : { path: item.path.slice(1), element, handle };
});

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppShell />,
    errorElement: <RouteError />,
    children: [
      ...destinationRoutes,
      {
        path: '*',
        element: <NotFoundPage />,
        handle: { title: 'Page not found' } satisfies RouteHandle,
      },
    ],
  },
];
