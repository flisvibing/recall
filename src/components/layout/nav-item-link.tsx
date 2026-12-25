import { NavLink } from 'react-router';

import { cn } from '@/lib/utils';
import type { NavItem } from '@/config/navigation';

type NavItemLinkProps = {
  item: NavItem;
  /** Called after a navigation is triggered, used by the mobile drawer to close. */
  onNavigate?: () => void;
};

/**
 * A single destination row. Active state is carried by three signals:
 * background, text colour and an accent marker, plus `aria-current="page"`.
 */
export function NavItemLink({ item, onNavigate }: NavItemLinkProps) {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      end={item.path === '/'}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'relative flex h-8 items-center gap-2.5 rounded-md px-2.5 text-sm transition-colors',
          isActive
            ? 'bg-surface-hover text-foreground'
            : 'text-muted hover:bg-surface hover:text-foreground',
        )
      }
    >
      {({ isActive }) => (
        <>
          <span
            aria-hidden
            className={cn(
              'absolute inset-y-1.5 start-0 w-0.5 rounded-sm',
              isActive ? 'bg-accent' : 'bg-transparent',
            )}
          />
          <Icon aria-hidden size={16} strokeWidth={1.75} className="shrink-0" />
          <span className="truncate">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}
