import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export function ToastContainer() {
  const { toasts } = usePortfolio();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-20 left-4 sm:bottom-6 sm:left-6 z-[110] flex flex-col gap-2 max-w-xs w-full"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-xl glass-panel-glow px-3.5 py-2.5 text-xs font-mono text-ink shadow-lg"
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : toast.type === 'accent' ? (
              <Sparkles className="h-4 w-4 shrink-0 text-accent" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-accent" />
            )}
            <span className="truncate">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
