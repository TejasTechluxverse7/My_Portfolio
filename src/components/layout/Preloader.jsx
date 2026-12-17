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
      val += val < 58 ? 10 : val < 88 ? 6 : 4;
      if (val >= 100) {
        val = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 220);
      } else {
        setProgress(val);
      }
    }, 30);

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
          aria-label="Loading engineering portfolio"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            opacity: 0,
            transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#060911] text-slate-100 px-6"
        >
          <div className="absolute inset-0 pcb-grid-bg opacity-35" />

          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative flex flex-col items-center gap-6"
          >
            {/* Tri-Pillar Orbiting Die Logo */}
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg viewBox="0 0 96 96" className="h-24 w-24" aria-hidden="true">
                <circle cx="48" cy="48" r="40" fill="none" stroke="rgba(34,211,238,0.28)" strokeWidth="1.5" strokeDasharray="6 4" />
                <circle cx="48" cy="10" r="4.5" fill="#22d3ee" />
                <circle cx="81" cy="67" r="4.5" fill="#a855f7" />
                <circle cx="15" cy="67" r="4.5" fill="#f59e0b" />
                <rect x="25" y="25" width="46" height="46" rx="10" fill="#0d1526" stroke="#22d3ee" strokeWidth="1.8" />
                <motion.rect
                  x="31"
                  y="31"
                  width="34"
                  height="34"
                  rx="6"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="1.5"
                  strokeDasharray="136"
                  animate={{ strokeDashoffset: [136, 0] }}
                  transition={{ duration: 0.85, ease: 'easeInOut' }}
                />
              </svg>
              <span className="absolute font-mono text-sm font-bold tracking-widest text-white">
                {content.monogram}
              </span>
            </div>

            <div className="text-center space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300">
                WIRELESS · SILICON · INTELLIGENCE
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
                {content.name}
              </p>
            </div>

            <div className="w-64 sm:w-72 space-y-2">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#a855f7] via-[#22d3ee] to-[#f59e0b] transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-xs text-slate-400">
                <span>AI/ML · V2X · TCAD</span>
                <span className="text-cyan-300 font-semibold tabular-nums">{progress}%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setDone(true);
                onComplete?.();
              }}
              className="mt-1 font-mono text-[11px] uppercase tracking-widest text-slate-400 hover:text-cyan-300 transition-colors"
            >
              Skip Boot [Esc]
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
