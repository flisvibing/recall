import { Image } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function ImagesPage() {
  return (
    <>
      <PageHeader title="Images" description="Photos, screenshots and diagrams." />
      <EmptyState
        icon={Image}
        title="No images yet"
        description="Images you add will appear here."
      />
    </>
  );
}
