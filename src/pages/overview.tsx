import { LayoutDashboard } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function OverviewPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="Everything you have saved, in one place."
      />
      <EmptyState
        icon={LayoutDashboard}
        title="No items yet"
        description="Documents, images, notes and saved pages you add will appear here."
        hint="Everything stays on this device."
      />
    </>
  );
}
