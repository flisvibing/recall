import { buttonVariants } from '@/components/ui/button-variants';
import { Link, isRouteErrorResponse, useRouteError } from 'react-router';

import { cn } from '@/lib/utils';

function describe(error: unknown): string {
  if (isRouteErrorResponse(error)) {
    return error.statusText || `Request failed with status ${String(error.status)}.`;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'An unexpected error stopped this page from loading.';
}

/**
 * Router error boundary. Rendered instead of the shell, so it provides its own
 * centred layout and landmarks.
 */
export function RouteError() {
  const error = useRouteError();

  return (
    <div className="flex min-h-dvh items-center justify-center px-5 py-12">
      <main className="w-full max-w-md">
        <p className="text-xs font-medium tracking-wide text-muted uppercase">Recall</p>
        <h1 className="mt-1 text-xl font-semibold">Something went wrong</h1>
        <p className="mt-2 text-sm text-muted">{describe(error)}</p>

        {import.meta.env.DEV && error instanceof Error && error.stack ? (
          <pre className="mt-4 max-h-56 overflow-auto rounded-md border border-border bg-surface p-3 text-xs text-muted">
            {error.stack}
          </pre>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <button
            type="button"
            className={buttonVariants({ variant: 'primary' })}
            onClick={() => {
              window.location.reload();
            }}
          >
            Reload
          </button>
          <Link to="/" className={cn(buttonVariants({ variant: 'secondary' }))}>
            Back to Overview
          </Link>
        </div>
      </main>
    </div>
  );
}
