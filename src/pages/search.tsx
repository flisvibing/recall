import { Search } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function SearchPage() {
  return (
    <>
      <PageHeader
        title="Search"
        description="Find anything by filename, content, tag or metadata."
      />
      <EmptyState
        icon={Search}
        title="Nothing to search yet"
        description="Results appear here once your library has items."
      />
    </>
  );
}
