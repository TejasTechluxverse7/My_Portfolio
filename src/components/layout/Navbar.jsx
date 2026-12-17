import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Cpu, Menu, Moon, Sun, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { content } from '../../data/content';

const NAV_LINKS = [
  { id: 'pillars', label: 'Pillars' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'lab', label: 'Lab' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const {
    theme,
    toggleTheme,
    activePillar,
    selectPillar,
    activeSection,
    scrollToSection,
    setCommandPaletteOpen,
    graphicsPref,
    setGraphicsPref,
  } = usePortfolio();

  const [scrollPct, setScrollPct] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      setScrollPct(pct);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const ringRadius = 11;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (scrollPct / 100) * ringCirc;

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-lg nav-pill px-3 sm:px-4 py-2"
        >
          {/* Brand + Scroll Progress Ring */}
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 rounded-md pr-1 text-left group"
            aria-label="Scroll to top"
          >
            <div className="relative flex h-7 w-7 items-center justify-center">
              <svg width="28" height="28" className="-rotate-90" aria-hidden="true">
                <circle cx="14" cy="14" r={ringRadius} fill="none" stroke="var(--border)" strokeWidth="2" />
                <circle
                  cx="14"
                  cy="14"
                  r={ringRadius}
                  fill="none"
                  stroke="rgb(var(--accent-rgb))"
                  strokeWidth="2"
                  strokeDasharray={ringCirc}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <span className="absolute font-mono text-[8px] font-semibold text-ink">{content.monogram}</span>
            </div>
            <span className="hidden sm:inline font-display text-base font-semibold tracking-tight text-ink">
              {content.shortName} <span className="text-muted font-normal">/ Lab</span>
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-1.5 rounded-md font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 ${
                    isActive ? 'bg-accent/10 text-accent font-semibold' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1.5">
            {activePillar !== 'All' && (
              <button
                type="button"
                onClick={() => selectPillar('All')}
                className="hidden xl:inline-flex items-center gap-1 rounded-md border border-accent/40 bg-accent/10 px-2.5 py-1 font-mono text-[10px] text-accent"
                title="Reset active pillar filter"
              >
                {activePillar} ×
              </button>
            )}

            {/* Single Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="flex h-8 items-center gap-1.5 rounded-md border border-[color:var(--border)] bg-surface px-2.5 font-mono text-[11px] text-ink hover:border-[color:var(--border-strong)] transition-colors duration-200"
              title="Toggle Light / Dark Theme (T)"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setGraphicsPref((m) => (m === '2d' ? 'auto' : '2d'))}
              aria-label="Toggle 3D or 2D mode"
              className="hidden md:flex h-8 items-center gap-1 rounded-md border border-[color:var(--border)] bg-surface px-2 font-mono text-[10px] text-muted hover:text-ink transition-colors duration-200"
              title="Toggle 3D / 2D rendering"
            >
              <Cpu className="h-3.5 w-3.5" strokeWidth={1.5} />
              {graphicsPref === '2d' ? '2D' : '3D'}
            </button>

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Open command palette"
              className="hidden sm:flex h-8 items-center gap-1 rounded-md border border-[color:var(--border)] bg-surface px-2.5 font-mono text-[11px] text-ink hover:border-[color:var(--border-strong)] transition-colors duration-200"
            >
              <Command className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile navigation menu"
              className="flex lg:hidden h-8 w-8 items-center justify-center rounded-md border border-[color:var(--border)] bg-surface text-ink"
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-6 overflow-y-auto notebook-grid"
          >
            <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {content.monogram} // Index
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close mobile menu"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--border)] bg-surface text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex flex-col gap-2 my-6">
              {[
                { id: 'hero', label: '00 // Overview' },
                { id: 'about', label: '01 // About' },
                { id: 'pillars', label: '02 // Three Pillars' },
                { id: 'research', label: '03 // Research & Publications' },
                { id: 'experience', label: '04 // Experience' },
                { id: 'projects', label: '05 // Projects' },
                { id: 'skills', label: '06 // Skills' },
                { id: 'lab', label: '07 // The Lab' },
                { id: 'achievements', label: '08 // Certificates & Honors' },
                { id: 'education', label: '09 // Education' },
                { id: 'resume', label: '10 // Resume' },
                { id: 'contact', label: '11 // Contact' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection(item.id);
                  }}
                  className="text-left font-display text-xl font-medium text-ink hover:text-accent transition-colors py-1.5 border-b border-[color:var(--border)]"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-md border border-[color:var(--border)] bg-surface px-4 py-2 font-mono text-xs text-ink"
              >
                {theme === 'dark' ? <Sun className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />}
                {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setCommandPaletteOpen(true);
                }}
                className="rounded-md bg-accent px-4 py-2 font-mono text-xs font-semibold text-accent-ink"
              >
                ⌘K Index
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
