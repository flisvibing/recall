import { Tag } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function TagsPage() {
  return (
    <>
      <PageHeader
        title="Tags"
        description="Labels shared across documents, images and notes."
      />
      <EmptyState
        icon={Tag}
        title="No tags yet"
        description="Tags you add to items will appear here."
      />
    </>
  );
}
