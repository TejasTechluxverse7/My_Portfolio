import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Command,
  Menu,
  Moon,
  Palette,
  Sun,
  Volume2,
  VolumeX,
  X,
  Cpu,
} from 'lucide-react';
import { ACCENTS, usePortfolio } from '../../context/PortfolioContext';
import { content } from '../../data/content';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'lab', label: 'Lab' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const {
    theme,
    toggleTheme,
    accent,
    setAccent,
    soundEnabled,
    toggleSound,
    activeSection,
    scrollToSection,
    setCommandPaletteOpen,
    graphicsPref,
    setGraphicsPref,
  } = usePortfolio();

  const [scrollPct, setScrollPct] = useState(0);
  const [accentMenuOpen, setAccentMenuOpen] = useState(false);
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

  const ringRadius = 12;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc - (scrollPct / 100) * ringCirc;

  return (
    <>
      <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <nav
          aria-label="Primary Navigation"
          className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-2 rounded-full glass-panel-glow px-3 sm:px-4 py-2"
        >
          {/* Brand + Scroll Progress Ring */}
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 rounded-full pr-2 text-left group"
            aria-label="Scroll to top"
          >
            <div className="relative flex h-8 w-8 items-center justify-center">
              <svg width="32" height="32" className="-rotate-90" aria-hidden="true">
                <circle
                  cx="16"
                  cy="16"
                  r={ringRadius}
                  fill="none"
                  stroke="rgba(var(--muted-rgb), 0.25)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="16"
                  cy="16"
                  r={ringRadius}
                  fill="none"
                  stroke="rgb(var(--accent-rgb))"
                  strokeWidth="2.5"
                  strokeDasharray={ringCirc}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute font-mono text-[9px] font-bold text-ink group-hover:text-accent transition-colors">
                {content.monogram}
              </span>
            </div>
            <span className="hidden sm:inline font-display text-sm font-semibold tracking-tight text-ink">
              Tejas<span className="text-accent">.lab</span>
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
                  className={`relative px-3.5 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-colors ${
                    isActive ? 'text-ink font-semibold' : 'text-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent/15 border border-accent/40 -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* Accent Color Picker */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setAccentMenuOpen((v) => !v)}
                aria-label="Choose accent color"
                aria-expanded={accentMenuOpen}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 hover:border-accent/50 text-ink transition-colors"
                title="Accent Color"
              >
                <Palette className="h-4 w-4 text-accent" />
              </button>

              <AnimatePresence>
                {accentMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    className="absolute right-0 mt-2 flex items-center gap-2 rounded-full glass-panel-glow px-3 py-2 z-50"
                  >
                    {ACCENTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`Set ${item.label} accent`}
                        onClick={() => {
                          setAccent(item.id);
                          setAccentMenuOpen(false);
                        }}
                        className={`h-5 w-5 rounded-full border-2 transition-transform hover:scale-110 ${
                          accent === item.id ? 'border-white scale-110 ring-2 ring-accent/50' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: item.swatch }}
                        title={item.label}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 hover:border-accent/50 text-ink transition-colors"
              title="Toggle Dark / Light Mode (T)"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Mute lab audio' : 'Enable ambient lab audio'}
              className={`hidden sm:flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                soundEnabled ? 'border-accent/60 bg-accent/15 text-accent' : 'border-white/10 text-muted hover:text-ink'
              }`}
              title="Toggle Lab Sound"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            {/* 3D / 2D Performance Mode Toggle */}
            <button
              type="button"
              onClick={() => setGraphicsPref((m) => (m === '2d' ? 'auto' : '2d'))}
              aria-label="Toggle 3D or 2D eco rendering mode"
              className={`hidden md:flex h-8 items-center gap-1 rounded-full border px-2.5 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                graphicsPref === '2d'
                  ? 'border-amber-400/50 bg-amber-500/10 text-amber-300'
                  : 'border-white/10 text-muted hover:text-ink'
              }`}
              title="Switch between Full 3D and 2D Eco mode"
            >
              <Cpu className="h-3 w-3" />
              {graphicsPref === '2d' ? '2D' : '3D'}
            </button>

            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Open command palette"
              className="hidden sm:flex h-8 items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-3 font-mono text-[11px] text-ink hover:border-accent transition-colors"
            >
              <Command className="h-3 w-3 text-accent" />
              <span>K</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile navigation menu"
              className="flex lg:hidden h-8 w-8 items-center justify-center rounded-full border border-white/10 text-ink"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 4%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 4%)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg/95 backdrop-blur-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                {content.monogram} // NAVIGATION
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close mobile menu"
                className="flex h-10 w-10 items-center justify-center rounded-full glass-panel text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {[
                { id: 'hero', label: '00 // Home' },
                { id: 'about', label: '01 // About' },
                { id: 'services', label: '02 // What I Do' },
                { id: 'skills', label: '03 // Skills & 3D Globe' },
                { id: 'projects', label: '04 // Projects' },
                { id: 'lab', label: '05 // Interactive Lab' },
                { id: 'education', label: '06 // Education' },
                { id: 'experience', label: '07 // Experience & Papers' },
                { id: 'resume', label: '08 // Resume' },
                { id: 'contact', label: '09 // Contact' },
              ].map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.035 }}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    scrollToSection(item.id);
                  }}
                  className="text-left font-display text-2xl font-bold text-ink hover:text-accent transition-colors py-1"
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2">
                {ACCENTS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Set ${item.label} accent`}
                    onClick={() => setAccent(item.id)}
                    className={`h-6 w-6 rounded-full border-2 ${
                      accent === item.id ? 'border-white scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: item.swatch }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSound}
                  className="rounded-full glass-panel px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {soundEnabled ? 'Sound On' : 'Sound Off'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setCommandPaletteOpen(true);
                  }}
                  className="rounded-full bg-accent px-3 py-1.5 font-mono text-xs font-semibold text-slate-950"
                >
                  ⌘K Menu
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
