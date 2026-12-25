import { StickyNote } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function NotesPage() {
  return (
    <>
      <PageHeader
        title="Notes"
        description="Written notes, stored as plain text or markdown."
      />
      <EmptyState
        icon={StickyNote}
        title="No notes yet"
        description="Notes you write will appear here."
      />
    </>
  );
}
