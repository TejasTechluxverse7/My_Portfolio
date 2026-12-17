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
      val += val < 60 ? 9 : val < 88 ? 6 : 4;
      if (val >= 100) {
        val = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 260);
      } else {
        setProgress(val);
      }
    }, 34);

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
          aria-label="Loading portfolio laboratory"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            opacity: 0,
            transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#060911] text-slate-100 px-6"
        >
          <div className="absolute inset-0 pcb-grid-bg opacity-35" />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="relative flex flex-col items-center gap-6"
          >
            {/* Animated Silicon Die SVG */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg viewBox="0 0 96 96" className="h-24 w-24" aria-hidden="true">
                <rect
                  x="22"
                  y="22"
                  width="52"
                  height="52"
                  rx="10"
                  fill="rgba(13, 20, 36, 0.9)"
                  stroke="rgb(var(--accent-rgb))"
                  strokeWidth="2"
                />
                <motion.rect
                  x="32"
                  y="32"
                  width="32"
                  height="32"
                  rx="6"
                  fill="none"
                  stroke="rgb(var(--accent-2-rgb))"
                  strokeWidth="1.5"
                  strokeDasharray="128"
                  animate={{ strokeDashoffset: [128, 0] }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                />
                {[34, 48, 62].map((p) => (
                  <g key={p} stroke="rgb(var(--accent-rgb))" strokeWidth="2" strokeLinecap="round">
                    <line x1={p} y1="10" x2={p} y2="22" />
                    <line x1={p} y1="74" x2={p} y2="86" />
                    <line x1="10" y1={p} x2="22" y2={p} />
                    <line x1="74" y1={p} x2="86" y2={p} />
                  </g>
                ))}
              </svg>
              <span className="absolute font-mono text-sm font-bold tracking-widest text-accent">
                {content.monogram}
              </span>
            </div>

            <div className="text-center space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-accent">
                INITIALIZING SILICON &amp; ML LAB
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                {content.name}
              </p>
            </div>

            {/* Percentage bar & counter */}
            <div className="w-64 sm:w-72 space-y-2">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent via-accent-2 to-accent transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                <span>ECE // AI-ML // FoT DU</span>
                <span className="text-accent font-semibold tabular-nums">{progress}%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDone(true);
                onComplete?.();
              }}
              className="mt-2 font-mono text-[11px] uppercase tracking-widest text-slate-400 hover:text-accent transition-colors"
            >
              Skip Boot [Esc]
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
