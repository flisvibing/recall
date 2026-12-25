import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Optional single action, normally a link styled as a button. */
  action?: ReactNode;
  /** Optional smaller line of secondary detail. */
  hint?: string;
  /** Element used for the title. Pages with a `PageHeader` keep the default `<p>`. */
  titleAs?: 'p' | 'h1';
  className?: string;
};

/**
 * The only way a view says "nothing here". No illustration, no card, no counters.
 */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  hint,
  titleAs: Title = 'p',
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'mx-auto flex max-w-sm flex-col items-center gap-2 py-20 text-center',
        className,
      )}
    >
      <Icon aria-hidden size={20} strokeWidth={1.75} className="text-muted" />
      <Title className="text-lg font-medium">{title}</Title>
      <p className="text-sm text-muted">{description}</p>
      {action ? <div className="pt-2">{action}</div> : null}
      {hint ? <p className="pt-1 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
