import { isRouteErrorResponse } from 'react-router';

/** Shown to users in production. Deliberately says nothing about the cause. */
export const genericErrorMessage =
  'This page could not be loaded. Reload to try again, or return to Overview.';

/**
 * Technical description of a router error.
 *
 * Kept out of the component so it can be unit tested, and so the rule that it is
 * development-only is enforced in one place: callers must not render the result when
 * `import.meta.env.DEV` is false.
 */
export function technicalDetail(error: unknown): string | undefined {
  if (isRouteErrorResponse(error)) {
    return error.statusText || `Request failed with status ${String(error.status)}.`;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return undefined;
}
