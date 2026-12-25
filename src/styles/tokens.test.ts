// Reads tokens.css from disk, so it needs Node rather than the jsdom default.
// @vitest-environment node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8');

const colours = new Map(
  [...css.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6});/g)].map(
    ([, name = '', value = '']) => [name, value],
  ),
);

function colour(name: string): string {
  const value = colours.get(name);
  if (!value) throw new Error(`Missing colour token: ${name}`);
  return value;
}

/** WCAG 2.1 relative luminance of a #rrggbb colour. */
function luminance(hex: string): number {
  const channel = (start: number) => {
    const c = parseInt(hex.slice(start, start + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(colour(a)), luminance(colour(b))].sort(
    (x, y) => y - x,
  ) as [number, number];
  return (light + 0.05) / (dark + 0.05);
}

const surfaces = ['background', 'surface', 'surface-hover'];

describe('colour tokens', () => {
  it('keeps the specified brand colours', () => {
    expect(colour('background')).toBe('#111318');
    expect(colour('surface')).toBe('#20232c');
    expect(colour('accent')).toBe('#8b5cf6');
    expect(colour('muted')).toBe('#a1a1aa');
  });

  it.each(
    ['foreground', 'muted', 'accent-text'].flatMap((text) =>
      surfaces.map((surface) => [text, surface] as const),
    ),
  )('%s text on %s meets 4.5:1', (text, surface) => {
    expect(contrast(text, surface)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(['accent-solid', 'accent-solid-hover'])(
    'white text on %s meets 4.5:1',
    (fill) => {
      expect(contrast('on-accent', fill)).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(
    ['accent', 'control'].flatMap((mark) =>
      ['background', 'surface'].map((surface) => [mark, surface] as const),
    ),
  )('%s boundary or indicator on %s meets 3:1', (mark, surface) => {
    expect(contrast(mark, surface)).toBeGreaterThanOrEqual(3);
  });
});
