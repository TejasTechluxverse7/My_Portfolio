import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { labAudio } from '../utils/sound';
import { withViewTransition } from '../utils/viewTransition';
import { useGraphicsMode } from '../hooks/useGraphicsMode';

const PortfolioContext = createContext(null);

export const ACCENTS = [
  { id: 'cyan', label: 'Cyan', swatch: '#22d3ee' },
  { id: 'violet', label: 'Violet', swatch: '#a855f7' },
  { id: 'lime', label: 'Lime', swatch: '#84cc16' },
  { id: 'amber', label: 'Amber', swatch: '#f59e0b' },
];

export function PortfolioProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('tvk-theme') || 'dark';
    }
    return 'dark';
  });

  const [accent, setAccentState] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('tvk-accent') || 'cyan';
    }
    return 'cyan';
  });

  const [graphicsPref, setGraphicsPref] = useState('auto');
  const graphics = useGraphicsMode(graphicsPref);

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [projectFilter, setProjectFilter] = useState('All');
  const [activeLabTab, setActiveLabTab] = useState('oscilloscope');
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [konamiActive, setKonamiActive] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('tvk-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
    localStorage.setItem('tvk-accent', accent);
  }, [accent]);

  const addToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const setTheme = useCallback(
    (next) => {
      withViewTransition(() => {
        setThemeState((prev) => (typeof next === 'function' ? next(prev) : next));
      });
      labAudio.playClick(580);
    },
    []
  );

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  const setAccent = useCallback(
    (nextAccent) => {
      withViewTransition(() => {
        setAccentState(nextAccent);
      });
      labAudio.playClick(720);
      addToast(`Accent switched to ${nextAccent.toUpperCase()}`, 'accent');
    },
    [addToast]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      labAudio.setEnabled(next);
      addToast(next ? 'Lab audio enabled (ambient + UI ticks)' : 'Lab audio muted', 'info');
      return next;
    });
  }, [addToast]);

  const copyToClipboard = useCallback(
    async (text, label = 'Value') => {
      try {
        await navigator.clipboard.writeText(text);
        labAudio.playSuccess();
        addToast(`${label} copied: ${text}`, 'success');
      } catch {
        addToast(`Copy manually: ${text}`, 'info');
      }
    },
    [addToast]
  );

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    labAudio.playClick(620);
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72, duration: 1.05 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const jumpToProjectsWithFilter = useCallback(
    (filterName) => {
      setProjectFilter(filterName);
      scrollToSection('projects');
      addToast(`Filtered projects: ${filterName}`, 'accent');
    },
    [scrollToSection, addToast]
  );

  const jumpToLabTool = useCallback(
    (tabId) => {
      setActiveLabTab(tabId);
      scrollToSection('lab');
    },
    [scrollToSection]
  );

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      accent,
      setAccent,
      graphicsPref,
      setGraphicsPref,
      graphics,
      soundEnabled,
      toggleSound,
      activeSection,
      setActiveSection,
      projectFilter,
      setProjectFilter,
      activeLabTab,
      setActiveLabTab,
      selectedProjectId,
      setSelectedProjectId,
      commandPaletteOpen,
      setCommandPaletteOpen,
      shortcutsOpen,
      setShortcutsOpen,
      chatOpen,
      setChatOpen,
      konamiActive,
      setKonamiActive,
      toasts,
      addToast,
      copyToClipboard,
      scrollToSection,
      jumpToProjectsWithFilter,
      jumpToLabTool,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      accent,
      setAccent,
      graphicsPref,
      graphics,
      soundEnabled,
      toggleSound,
      activeSection,
      projectFilter,
      activeLabTab,
      selectedProjectId,
      commandPaletteOpen,
      shortcutsOpen,
      chatOpen,
      konamiActive,
      toasts,
      addToast,
      copyToClipboard,
      scrollToSection,
      jumpToProjectsWithFilter,
      jumpToLabTool,
    ]
  );

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used inside PortfolioProvider');
  return ctx;
}
