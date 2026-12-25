import { Menu } from 'lucide-react';
import { useState } from 'react';
import { useLocation } from 'react-router';

import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';
import { useRouteTitle } from '@/app/use-route-title';

import { Sidebar } from './sidebar';

/**
 * Narrow-screen chrome: a bar with the current page title and a menu button that
 * opens the sidebar in a drawer. Hidden from `lg` upwards, where the sidebar is
 * persistent.
 */
export function MobileNav() {
  const { pathname } = useLocation();
  const title = useRouteTitle();

  /*
   * The drawer remembers which route it was opened on, so a route change (a link,
   * or browser back and forward) closes it without an effect or a cascading render.
   */
  const [drawer, setDrawer] = useState({ open: false, pathname });
  const open = drawer.open && drawer.pathname === pathname;
  const setOpen = (next: boolean) => {
    setDrawer({ open: next, pathname });
  };

  return (
    <header className="flex h-14 shrink-0 items-center gap-1.5 border-b border-border px-2 lg:hidden">
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title="Navigation"
        trigger={
          <Button variant="ghost" aria-label="Open navigation" className="size-10 p-0">
            <Menu aria-hidden size={18} strokeWidth={1.75} />
          </Button>
        }
      >
        <Sidebar
          onNavigate={() => {
            setOpen(false);
          }}
        />
      </Sheet>
      <p className="truncate text-sm font-medium">{title ?? 'Recall'}</p>
    </header>
  );
}
