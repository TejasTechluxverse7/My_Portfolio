import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Radio } from 'lucide-react';

export function NotFoundView({ onReset }) {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20 relative z-10">
      <div className="max-w-lg w-full rounded-3xl glass-panel-glow p-8 text-center space-y-6">
        <motion.div
          animate={{ opacity: [0.6, 1, 0.5, 1] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/15 border border-rose-400/50 text-rose-400"
        >
          <Radio className="h-7 w-7" />
        </motion.div>

        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">ERR 404 // CARRIER SIGNAL LOST</p>
          <h1 className="mt-2 font-display text-5xl sm:text-6xl font-bold text-ink">404</h1>
          <p className="mt-3 text-sm text-muted">
            The requested route does not exist on this bus. Re-route back to the main engineering lab.
          </p>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs font-semibold text-slate-950 shadow-glow-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Portfolio Lab
        </button>
      </div>
    </main>
  );
}
