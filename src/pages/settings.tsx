import { Settings } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Preferences for this device." />
      <EmptyState
        icon={Settings}
        title="No settings yet"
        description="Appearance, storage and data controls will appear here."
      />
    </>
  );
}
