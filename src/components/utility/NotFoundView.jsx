import React from 'react';
import { ArrowLeft, Radio } from 'lucide-react';

export function NotFoundView({ onReset }) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20 notebook-grid">
      <div className="max-w-lg w-full lab-card rounded-lg p-8 text-center space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-md border border-[color:var(--border)] bg-surface-alt text-accent">
          <Radio className="h-5 w-5" strokeWidth={1.5} />
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Error 404 // Route Not Found</p>
          <h1 className="mt-2 font-display text-5xl font-semibold text-ink">404</h1>
          <p className="mt-3 text-sm text-muted">
            The requested address does not exist in this notebook. Return to the main portfolio index.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-mono text-xs font-medium text-accent-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Return to Index
        </button>
      </div>
    </main>
  );
}
