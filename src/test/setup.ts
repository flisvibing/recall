import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach, vi } from 'vitest';

/**
 * jsdom is missing a handful of browser APIs that Radix Dialog and React Router
 * touch while rendering. They are stubbed here so individual tests do not have to
 * care. Files that opt into the Node environment (`@vitest-environment node`) skip
 * all of this, so no DOM global is touched at import time.
 */

function stubBrowserApis() {
  if (typeof window === 'undefined') {
    return;
  }

  class ResizeObserverStub {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  }

  class PointerEventStub extends MouseEvent {
    readonly pointerId = 1;
    readonly pointerType = 'mouse';
    readonly isPrimary = true;
  }

  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
  vi.stubGlobal('PointerEvent', PointerEventStub);

  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    addListener: () => undefined,
    removeListener: () => undefined,
    dispatchEvent: () => false,
  }));

  Element.prototype.scrollIntoView = () => undefined;
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.setPointerCapture = () => undefined;
  Element.prototype.releasePointerCapture = () => undefined;
}

beforeEach(() => {
  stubBrowserApis();
});

afterEach(() => {
  if (typeof window === 'undefined') {
    return;
  }
  cleanup();
  document.title = '';
});
