import { Compass } from 'lucide-react';
import { Link } from 'react-router';

import { buttonVariants } from '@/components/ui/button-variants';
import { EmptyState } from '@/components/ui/empty-state';

export function NotFoundPage() {
  return (
    <EmptyState
      icon={Compass}
      title="Page not found"
      description="This address does not match any page in Recall."
      titleAs="h1"
      action={
        <Link to="/" className={buttonVariants({ variant: 'secondary' })}>
          Back to Overview
        </Link>
      }
    />
  );
}
