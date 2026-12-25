import { Menu } from 'lucide-react';
import { useState } from 'react';
import { useLocation } from 'react-router';

import { useRouteTitle } from '@/app/use-route-title';
import { Button } from '@/components/ui/button';
import { Sheet } from '@/components/ui/sheet';

import { Sidebar } from './sidebar';

/**
 * Narrow-screen chrome: a bar with the current page title and a menu button that
 * opens the sidebar in a drawer. Hidden from `lg` upwards, where the sidebar is
 * persistent.
 *
 * The bar is keyed on the history entry, so every navigation remounts it and the
 * drawer starts closed — including browser Back and Forward, which return to an
 * earlier entry instead of creating a new one. Comparing paths instead would leak
 * state: going back to another page closes the drawer visually while it stays
 * open, and returning to the original path would reopen it.
 */
export function MobileNav() {
  const { key } = useLocation();

  return <MobileNavBar key={key} />;
}

/** Drawer state lives here and is reset by the `key` above, never by an effect. */
function MobileNavBar() {
  const [open, setOpen] = useState(false);
  const title = useRouteTitle();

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
