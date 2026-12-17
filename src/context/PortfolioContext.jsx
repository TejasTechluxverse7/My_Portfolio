import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { labAudio } from '../utils/sound';
import { useGraphicsMode } from '../hooks/useGraphicsMode';

const PortfolioContext = createContext(null);

function readSavedTheme() {
  try {
    return localStorage.getItem('tvk-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem('tvk-theme', theme);
  } catch {
    // ignore storage quota / privacy mode restrictions
  }
}

function applyThemeToDom(next) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', next);
  saveTheme(next);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', next === 'dark' ? '#131513' : '#f6f4ef');
  }
}

export function PortfolioProvider({ children }) {
  // Initialize as 'light' to match SSR HTML for zero hydration mismatch;
  // pre-paint <script> in index.html already applies saved dark theme to <html data-theme> before paint,
  // and useEffect below syncs React state to localStorage immediately on mount.
  const [theme, setThemeState] = useState('light');
  const [activePillar, setActivePillarState] = useState('All'); // All | AI-ML | Wireless | Semiconductors
  const [graphicsPref, setGraphicsPref] = useState('auto');
  const graphics = useGraphicsMode(graphicsPref);

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [projectFilter, setProjectFilter] = useState('All');
  const [activeLabTab, setActiveLabTab] = useState('wireless');
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const saved = readSavedTheme();
    if (saved !== theme) {
      setThemeState(saved);
    } else {
      applyThemeToDom(theme);
    }
    // Only sync saved localStorage theme once on client mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    applyThemeToDom(theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-pillar', activePillar.toLowerCase());
  }, [activePillar]);

  const addToast = useCallback((message, type = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const setTheme = useCallback((nextOrUpdater) => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const rawNext = typeof nextOrUpdater === 'function' ? nextOrUpdater(current) : nextOrUpdater;
    const next = rawNext === 'dark' ? 'dark' : 'light';
    applyThemeToDom(next);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    labAudio.playClick(580);
  }, [setTheme]);

  const selectPillar = useCallback(
    (pillarId, jump = false) => {
      setActivePillarState(pillarId);
      if (pillarId === 'AI-ML') {
        setProjectFilter('AI-ML');
        setActiveLabTab('ai-ml');
      } else if (pillarId === 'Wireless') {
        setProjectFilter('Wireless');
        setActiveLabTab('wireless');
      } else if (pillarId === 'Semiconductors') {
        setProjectFilter('Semiconductors');
        setActiveLabTab('semiconductors');
      } else {
        setProjectFilter('All');
      }
      labAudio.playClick(680);
      addToast(
        pillarId === 'All' ? 'Showing all three pillars' : `Filtered view: ${pillarId}`,
        'info'
      );
      if (jump) {
        const el = document.getElementById('projects');
        if (el) {
          if (window.__lenis) window.__lenis.scrollTo(el, { offset: -72, duration: 0.9 });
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
      addToast(next ? 'Audio cues enabled' : 'Audio cues muted', 'info');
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
    labAudio.playClick(600);
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -72, duration: 0.9 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const jumpToProjectsWithFilter = useCallback(
    (filterName) => {
      setProjectFilter(filterName);
      if (filterName === 'AI-ML' || filterName === 'Wireless' || filterName === 'Semiconductors') {
        setActivePillarState(filterName);
      }
      scrollToSection('projects');
      addToast(`Filtered projects: ${filterName}`, 'info');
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
      activePillar,
      selectPillar,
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
