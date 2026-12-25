import { FileText } from 'lucide-react';

import { PageHeader } from '@/components/layout/page-header';
import { EmptyState } from '@/components/ui/empty-state';

export function DocumentsPage() {
  return (
    <>
      <PageHeader
        title="Documents"
        description="PDFs, text files, markdown and saved web pages."
      />
      <EmptyState
        icon={FileText}
        title="No documents yet"
        description="Documents you add will appear here."
      />
    </>
  );
}
