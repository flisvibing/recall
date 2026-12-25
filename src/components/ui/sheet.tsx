import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import type { ReactElement, ReactNode } from 'react';

import { buttonVariants } from './button-variants';
import { cn } from '@/lib/utils';

type SheetProps = {
  /** Rendered as the dialog trigger; receives Radix's button props. */
  trigger: ReactElement;
  /** Accessible name of the dialog, announced but not shown. */
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
};

/**
 * Side panel built on Radix Dialog so focus trapping, `Escape`, background
 * inertness and focus return are handled by the primitive rather than by hand.
 * Styled as a sheet: full height, fixed start edge.
 */
export function Sheet({ trigger, title, open, onOpenChange, children }: SheetProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-40 bg-background/80 transition-opacity duration-[120ms] data-[state=closed]:opacity-0" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 start-0 z-50 w-60 max-w-[85vw] border-e border-border bg-background shadow-lg transition-opacity duration-[120ms] data-[state=closed]:opacity-0"
        >
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Close
            aria-label="Close navigation"
            className={cn(
              buttonVariants({ variant: 'ghost' }),
              'absolute end-1.5 top-2.5 size-9 p-0',
            )}
          >
            <X aria-hidden size={16} strokeWidth={1.75} />
          </DialogPrimitive.Close>
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
