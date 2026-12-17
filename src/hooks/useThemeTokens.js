import { useMemo } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

function readVar(name, fallback) {
  if (typeof window === 'undefined') return fallback;
  const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return val || fallback;
}

function rgbVarToHex(varName, fallbackHex) {
  const raw = readVar(varName, '');
  const parts = raw.split(/\s+/).map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    return (
      '#' +
      parts
        .map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0'))
        .join('')
    );
  }
  return fallbackHex;
}

/**
 * Returns live computed palette tokens from :root / [data-theme="dark"]
 * so 3D scenes, SVG diagrams, and HTML5 canvases always match the active theme
 * with zero hard-coded colors.
 */
export function useThemeTokens() {
  const { theme } = usePortfolio();

  return useMemo(() => {
    const isDark = theme === 'dark';
    return {
      isDark,
      bg: rgbVarToHex('--bg-rgb', isDark ? '#131513' : '#f6f4ef'),
      surface: rgbVarToHex('--surface-rgb', isDark ? '#1b1e1b' : '#ffffff'),
      surfaceAlt: rgbVarToHex('--surface-alt-rgb', isDark ? '#232723' : '#eeebe3'),
      ink: rgbVarToHex('--text-rgb', isDark ? '#e8e6df' : '#14161a'),
      muted: rgbVarToHex('--muted-rgb', isDark ? '#a3a59e' : '#555961'),
      accent: rgbVarToHex('--accent-rgb', isDark ? '#4db6ac' : '#0f6e6e'),
      accentInk: rgbVarToHex('--accent-ink-rgb', isDark ? '#0d1413' : '#ffffff'),
      border: readVar('--border', isDark ? 'rgba(232,230,223,0.13)' : 'rgba(20,22,26,0.13)'),
      gridLine: readVar('--grid-line', isDark ? 'rgba(232,230,223,0.06)' : 'rgba(20,22,26,0.06)'),
      statusOk: readVar('--status-ok', isDark ? '#4ade80' : '#15803d'),
      statusWarn: readVar('--status-warn', isDark ? '#fbbf24' : '#b45309'),
    };
  }, [theme]);
}
