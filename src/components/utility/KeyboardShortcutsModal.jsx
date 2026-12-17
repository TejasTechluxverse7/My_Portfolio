import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Keyboard, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

const SHORTCUTS = [
  { keys: '⌘K / Ctrl+K', desc: 'Open Index / Command Palette' },
  { keys: '?', desc: 'Toggle Keyboard Shortcuts' },
  { keys: 'T', desc: 'Toggle Light / Dark Theme' },
  { keys: 'L', desc: 'Jump to The Lab' },
  { keys: 'P', desc: 'Jump to Projects' },
  { keys: 'Esc', desc: 'Close active dialog' },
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
          className="fixed inset-0 z-[115] flex items-center justify-center bg-black/50 p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md lab-card rounded-lg p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-3">
              <h3 className="font-display text-lg font-semibold text-ink flex items-center gap-2">
                <Keyboard className="h-4 w-4 text-accent" strokeWidth={1.5} />
                Keyboard Shortcuts
              </h3>
              <button
                type="button"
                onClick={() => setShortcutsOpen(false)}
                aria-label="Close keyboard shortcuts"
                className="flex h-8 w-8 items-center justify-center rounded-sm border border-[color:var(--border)] text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="divide-y divide-[color:var(--border)]">
              {SHORTCUTS.map((s) => (
                <div key={s.keys} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="text-xs sm:text-sm text-ink">{s.desc}</span>
                  <kbd className="rounded-sm bg-surface-alt px-2 py-0.5 font-mono text-[11px] font-medium text-accent border border-[color:var(--border)]">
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
