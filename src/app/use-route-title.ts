import { useEffect } from 'react';
import { useMatches } from 'react-router';

/** Per-route metadata carried by the router's `handle` field. */
export type RouteHandle = { title?: string };

/** Title of the deepest matched route that declares one. */
export function useRouteTitle(): string | undefined {
  const matches = useMatches();

  for (let index = matches.length - 1; index >= 0; index -= 1) {
    const handle = matches[index]?.handle as RouteHandle | undefined;
    if (handle?.title) {
      return handle.title;
    }
  }

  return undefined;
}

const appName = 'Recall';

/** Keeps `document.title` in step with the active route. */
export function useDocumentTitle(): void {
  const title = useRouteTitle();

  useEffect(() => {
    document.title = title ? `${title} · ${appName}` : appName;
  }, [title]);
}
