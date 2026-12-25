import { Folder } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function CollectionsPage() {
  return (
    <>
      <PageHeader
        title="Collections"
        description="Group items of any type into named collections."
      />
      <EmptyState
        icon={Folder}
        title="No collections yet"
        description="Collections you create will appear here."
      />
    </>
  );
}
