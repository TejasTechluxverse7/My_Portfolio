import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { labAudio } from '../utils/sound';
import { withViewTransition } from '../utils/viewTransition';
import { useGraphicsMode } from '../hooks/useGraphicsMode';

const PortfolioContext = createContext(null);

export const ACCENTS = [
  { id: 'cyan', label: 'Wireless Cyan', swatch: '#22d3ee' },
  { id: 'violet', label: 'AI/ML Violet', swatch: '#a855f7' },
  { id: 'amber', label: 'Silicon Amber', swatch: '#f59e0b' },
  { id: 'lime', label: 'Lab Lime', swatch: '#84cc16' },
];

export const PILLAR_ACCENT_MAP = {
  All: 'cyan',
  'AI-ML': 'violet',
  Wireless: 'cyan',
  Semiconductors: 'amber',
};

export function PortfolioProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('tvk-theme') || 'dark';
    return 'dark';
  });

  const [accent, setAccentState] = useState(() => {
    if (typeof window !== 'undefined') return localStorage.getItem('tvk-accent') || 'cyan';
    return 'cyan';
  });

  const [activePillar, setActivePillarState] = useState('All'); // All | AI-ML | Wireless | Semiconductors
  const [graphicsPref, setGraphicsPref] = useState('auto');
  const graphics = useGraphicsMode(graphicsPref);

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [projectFilter, setProjectFilter] = useState('All');
  const [activeLabTab, setActiveLabTab] = useState('wireless'); // wireless | semiconductors | ai-ml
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

  useEffect(() => {
    document.documentElement.setAttribute('data-pillar', activePillar.toLowerCase());
  }, [activePillar]);

  const addToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const setTheme = useCallback((next) => {
    withViewTransition(() => {
      setThemeState((prev) => (typeof next === 'function' ? next(prev) : next));
    });
    labAudio.playClick(580);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  const setAccent = useCallback(
    (nextAccent, silent = false) => {
      withViewTransition(() => {
        setAccentState(nextAccent);
      });
      labAudio.playClick(720);
      if (!silent) addToast(`Accent switched to ${nextAccent.toUpperCase()}`, 'accent');
    },
    [addToast]
  );

  const selectPillar = useCallback(
    (pillarId, jump = false) => {
      withViewTransition(() => {
        setActivePillarState(pillarId);
        if (pillarId === 'AI-ML') {
          setAccentState('violet');
          setProjectFilter('AI-ML');
          setActiveLabTab('ai-ml');
        } else if (pillarId === 'Wireless') {
          setAccentState('cyan');
          setProjectFilter('Wireless');
          setActiveLabTab('wireless');
        } else if (pillarId === 'Semiconductors') {
          setAccentState('amber');
          setProjectFilter('Semiconductors');
          setActiveLabTab('semiconductors');
        } else {
          setAccentState('cyan');
          setProjectFilter('All');
        }
      });
      labAudio.playClick(740);
      addToast(
        pillarId === 'All' ? 'Showing all three engineering pillars' : `Focused pillar: ${pillarId}`,
        'accent'
      );
      if (jump) {
        const el = document.getElementById('projects');
        if (el) {
          if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72, duration: 1.0 });
          else el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    },
    [addToast]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      labAudio.setEnabled(next);
      addToast(next ? 'Lab audio enabled' : 'Lab audio muted', 'info');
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
      window.__lenis.scrollTo(el, { offset: -76, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const jumpToProjectsWithFilter = useCallback(
    (filterName) => {
      setProjectFilter(filterName);
      if (filterName === 'AI-ML' || filterName === 'Wireless' || filterName === 'Semiconductors') {
        setActivePillarState(filterName);
        setAccentState(PILLAR_ACCENT_MAP[filterName] || 'cyan');
      }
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
      activePillar,
      selectPillar,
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
      activePillar,
      selectPillar,
      graphicsPref,
      setGraphicsPref,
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
