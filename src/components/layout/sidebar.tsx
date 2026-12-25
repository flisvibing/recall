import { footerItems, sidebarGroups, storageNote } from '@/config/navigation';

import { NavItemLink } from './nav-item-link';

type SidebarProps = {
  /** Passed down so the mobile drawer can close itself after a navigation. */
  onNavigate?: () => void;
};

/**
 * Sidebar content. Rendered twice: once persistently on wide screens and once
 * inside the mobile drawer. It owns no state so both instances stay identical.
 */
export function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <aside
      aria-label="Sidebar"
      className="flex h-full w-60 min-h-0 flex-col border-e border-border bg-background"
    >
      <div className="flex h-14 shrink-0 items-center px-4">
        <span className="text-lg font-medium">Recall</span>
      </div>

      <nav aria-label="Primary" className="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
        {sidebarGroups.map(({ group, label, items }) => (
          <div key={group} className="pb-1">
            {label ? (
              <div className="px-2.5 pt-3 pb-1 text-xs font-medium tracking-wide text-muted uppercase">
                {label}
              </div>
            ) : null}
            <ul className="flex flex-col gap-0.5">
              {items.map((item) => (
                <li key={item.path}>
                  <NavItemLink item={item} {...(onNavigate ? { onNavigate } : {})} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-border px-2 py-2">
        <ul className="flex flex-col gap-0.5">
          {footerItems.map((item) => (
            <li key={item.path}>
              <NavItemLink item={item} {...(onNavigate ? { onNavigate } : {})} />
            </li>
          ))}
        </ul>
        <p className="px-2.5 pt-2 pb-1 text-xs text-muted">{storageNote}</p>
      </div>
    </aside>
  );
}
