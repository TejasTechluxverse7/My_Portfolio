import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Keyboard, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

const SHORTCUTS = [
  { keys: '⌘K / Ctrl+K', desc: 'Open / close Command Palette' },
  { keys: '?', desc: 'Open Keyboard Shortcuts guide' },
  { keys: 'T', desc: 'Toggle Dark / Light Lab Theme' },
  { keys: 'L', desc: 'Jump to Interactive ECE/ML Lab' },
  { keys: 'P', desc: 'Jump to Projects Coverflow' },
  { keys: 'Esc', desc: 'Close active modal or Matrix overlay' },
  { keys: '↑↑↓↓←→←→BA', desc: 'Unlock Circuit Matrix Easter Egg' },
];

export function KeyboardShortcutsModal() {
  const { shortcutsOpen, setShortcutsOpen } = usePortfolio();

  return (
    <AnimatePresence>
      {shortcutsOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard Shortcuts"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShortcutsOpen(false)}
          className="fixed inset-0 z-[115] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl glass-panel-glow p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-ink flex items-center gap-2">
                <Keyboard className="h-5 w-5 text-accent" />
                Keyboard Shortcuts
              </h3>
              <button
                type="button"
                onClick={() => setShortcutsOpen(false)}
                aria-label="Close keyboard shortcuts"
                className="flex h-8 w-8 items-center justify-center rounded-full glass-panel text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              {SHORTCUTS.map((s) => (
                <div
                  key={s.keys}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-surface/65 px-3.5 py-2.5"
                >
                  <span className="text-xs sm:text-sm text-ink">{s.desc}</span>
                  <kbd className="rounded-lg bg-bg px-2 py-1 font-mono text-[11px] font-semibold text-accent border border-accent/30">
                    {s.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
