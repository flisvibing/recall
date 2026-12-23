import { Button } from '@/components/ui/button';

/*
 * Temporary review page for Section 1.1. The application shell replaces it.
 */

const swatches = [
  { name: 'background', className: 'bg-background' },
  { name: 'surface', className: 'bg-surface' },
  { name: 'surface-hover', className: 'bg-surface-hover' },
  { name: 'border', className: 'bg-border' },
  { name: 'control', className: 'bg-control' },
  { name: 'muted', className: 'bg-muted' },
  { name: 'foreground', className: 'bg-foreground' },
  { name: 'accent', className: 'bg-accent' },
  { name: 'accent-solid', className: 'bg-accent-solid' },
  { name: 'accent-text', className: 'bg-accent-text' },
];

const typeScale = [
  { name: 'xl · 20', className: 'text-xl font-semibold' },
  { name: 'lg · 16', className: 'text-lg font-medium' },
  { name: 'base · 14', className: 'text-base' },
  { name: 'sm · 13', className: 'text-sm text-muted' },
  { name: 'xs · 12', className: 'text-xs text-muted' },
];

export function App() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="text-xl font-semibold">Recall design foundation</h1>
      <p className="mt-1 text-muted">Temporary review page for Section 1.1.</p>

      <section aria-labelledby="colour" className="mt-8 border-t border-border pt-6">
        <h2 id="colour" className="text-lg font-medium">
          Colour
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {swatches.map((swatch) => (
            <li key={swatch.name}>
              <div
                className={`h-12 rounded-md border border-border ${swatch.className}`}
              />
              <span className="mt-1 block text-xs text-muted">{swatch.name}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="type" className="mt-8 border-t border-border pt-6">
        <h2 id="type" className="text-lg font-medium">
          Type
        </h2>
        <dl className="mt-4 space-y-3">
          {typeScale.map((step) => (
            <div key={step.name} className="flex items-baseline gap-4">
              <dt className="w-20 shrink-0 text-xs text-muted">{step.name}</dt>
              <dd className={step.className}>
                Research notes, 2026. Işık, ağaç, İstanbul.
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="controls" className="mt-8 border-t border-border pt-6">
        <h2 id="controls" className="text-lg font-medium">
          Controls
        </h2>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button variant="primary">Primary</Button>
          <Button>Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button size="sm">Small</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
        <p className="mt-3 text-sm text-muted">
          Press Tab to check the focus ring.{' '}
          <a href="#colour" className="text-accent-text underline">
            Accent text link
          </a>
        </p>
      </section>
    </main>
  );
}
