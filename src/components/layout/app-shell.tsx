import { Outlet } from 'react-router';

import { useDocumentTitle } from '@/app/use-route-title';

import { MobileNav } from './mobile-nav';
import { Sidebar } from './sidebar';

/** First focusable element on the page; visible only while focused. */
function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:text-foreground focus:shadow-lg"
    >
      Skip to content
    </a>
  );
}

/**
 * Application frame: persistent sidebar from `lg` upwards, drawer below it, one
 * scrolling workspace. The window itself never scrolls (`h-dvh` + `overflow-hidden`)
 * so the sidebar and the narrow-screen bar stay fixed.
 */
export function AppShell() {
  useDocumentTitle();

  return (
    <div className="flex h-dvh overflow-hidden">
      <SkipLink />

      <div className="hidden shrink-0 lg:block">
        <Sidebar />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <MobileNav />
        <main
          id="main"
          tabIndex={-1}
          className="min-h-0 flex-1 overflow-y-auto [scrollbar-gutter:stable] focus:outline-none"
        >
          <div className="mx-auto w-full max-w-5xl px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
