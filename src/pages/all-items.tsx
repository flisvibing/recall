import { Library } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function AllItemsPage() {
  return (
    <>
      <PageHeader
        title="All Items"
        description="Every item in your library, whatever its type."
      />
      <EmptyState
        icon={Library}
        title="No items yet"
        description="Files, images and notes you add will appear here."
      />
    </>
  );
}
