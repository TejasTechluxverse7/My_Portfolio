import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { content } from '../../data/content';

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(100);
      setDone(true);
      onComplete?.();
      return undefined;
    }

    let val = 0;
    const interval = setInterval(() => {
      val += val < 60 ? 12 : 8;
      if (val >= 100) {
        val = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 180);
      } else {
        setProgress(val);
      }
    }, 28);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        clearInterval(interval);
        setProgress(100);
        setDone(true);
        onComplete?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', onKey);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          role="status"
          aria-label="Loading research portfolio"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            opacity: 0,
            transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-bg text-ink px-6 notebook-grid"
        >
          <div className="relative flex flex-col items-center gap-5 max-w-xs w-full">
            <svg viewBox="0 0 80 80" className="h-16 w-16 text-accent" aria-hidden="true">
              <rect x="14" y="14" width="52" height="52" rx="4" fill="rgb(var(--surface-rgb))" stroke="currentColor" strokeWidth="1.5" />
              <line x1="26" y1="6" x2="26" y2="14" stroke="currentColor" strokeWidth="1.5" />
              <line x1="40" y1="6" x2="40" y2="14" stroke="currentColor" strokeWidth="1.5" />
              <line x1="54" y1="6" x2="54" y2="14" stroke="currentColor" strokeWidth="1.5" />
              <line x1="26" y1="66" x2="26" y2="74" stroke="currentColor" strokeWidth="1.5" />
              <line x1="40" y1="66" x2="40" y2="74" stroke="currentColor" strokeWidth="1.5" />
              <line x1="54" y1="66" x2="54" y2="74" stroke="currentColor" strokeWidth="1.5" />
              <text x="40" y="44" textAnchor="middle" fill="rgb(var(--text-rgb))" fontSize="13" fontFamily="monospace" fontWeight="600">
                {content.monogram}
              </text>
            </svg>

            <div className="text-center space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                Wireless · Silicon · Intelligence
              </p>
              <p className="font-display text-xl font-semibold text-ink">{content.name}</p>
            </div>

            <div className="w-full space-y-1.5">
              <div className="h-1 w-full overflow-hidden rounded-sm bg-surface-alt border border-[color:var(--border)]">
                <div className="h-full bg-accent transition-all duration-100" style={{ width: `${progress}%` }} />
              </div>
              <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                <span>Lab Notebook</span>
                <span className="text-ink tabular-nums">{progress}%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDone(true);
                onComplete?.();
              }}
              className="font-mono text-[11px] text-muted hover:text-accent transition-colors"
            >
              Skip [Esc]
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
