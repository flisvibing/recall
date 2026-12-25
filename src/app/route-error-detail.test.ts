import { describe, expect, it } from 'vitest';

import { genericErrorMessage, technicalDetail } from './route-error-detail';

describe('route error detail', () => {
  it('describes an Error by its message', () => {
    expect(technicalDetail(new Error('Database unavailable'))).toBe(
      'Database unavailable',
    );
  });

  it('describes a route error response by its status text', () => {
    // Shape React Router uses for a thrown Response; `data` holds the raw body.
    const response = {
      status: 403,
      statusText: 'Forbidden',
      internal: false,
      data: 'secret',
    };
    expect(technicalDetail(response)).toBe('Forbidden');
  });

  it('falls back to the status code when a response has no status text', () => {
    const response = { status: 500, statusText: '', internal: false, data: null };
    expect(technicalDetail(response)).toBe('Request failed with status 500.');
  });

  it('returns nothing for unknown values', () => {
    expect(technicalDetail('boom')).toBeUndefined();
    expect(technicalDetail(null)).toBeUndefined();
  });

  it('exposes one generic message for production', () => {
    expect(genericErrorMessage).toContain('Reload');
    expect(genericErrorMessage).not.toMatch(/error code|stack|exception/i);
  });
});
