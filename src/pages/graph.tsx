import { Network } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function GraphPage() {
  return (
    <>
      <PageHeader
        title="Knowledge Graph"
        description="How your items connect through shared tags and explicit links."
      />
      <EmptyState
        icon={Network}
        title="Nothing to map yet"
        description="The graph is drawn from the tags and links on your items."
      />
    </>
  );
}
