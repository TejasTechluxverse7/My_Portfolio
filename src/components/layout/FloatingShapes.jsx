import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

/**
 * Floating wireframe geometric & ECE schematic icons (resistor, transistor, IC, icosahedron, torus)
 * driven by subtle scroll parallax without wasting extra WebGL contexts.
 */
export function FloatingShapes() {
  const containerRef = useRef(null);
  const { graphics } = usePortfolio();

  useEffect(() => {
    if (graphics.reducedMotion) return undefined;
    const onScroll = () => {
      const y = window.scrollY;
      const items = containerRef.current?.querySelectorAll('[data-speed]');
      items?.forEach((el) => {
        const speed = Number(el.getAttribute('data-speed') || 0.08);
        const rot = Number(el.getAttribute('data-rot') || 0.02);
        el.style.transform = `translate3d(0, ${-y * speed}px, 0) rotate(${y * rot}deg)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [graphics.reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-25 dark:opacity-30"
    >
      {/* Wireframe Icosahedron */}
      <svg
        data-speed="0.06"
        data-rot="0.025"
        viewBox="0 0 120 120"
        className="absolute top-[18%] right-[6%] w-24 h-24 text-accent will-change-transform hidden lg:block"
      >
        <polygon points="60,8 106,36 106,84 60,112 14,84 14,36" fill="none" stroke="currentColor" strokeWidth="1" />
        <polygon points="60,8 88,58 32,58" fill="none" stroke="currentColor" strokeWidth="0.9" />
        <polygon points="60,112 88,58 32,58" fill="none" stroke="currentColor" strokeWidth="0.9" />
        <line x1="14" y1="36" x2="32" y2="58" stroke="currentColor" strokeWidth="0.8" />
        <line x1="106" y1="36" x2="88" y2="58" stroke="currentColor" strokeWidth="0.8" />
        <line x1="14" y1="84" x2="32" y2="58" stroke="currentColor" strokeWidth="0.8" />
        <line x1="106" y1="84" x2="88" y2="58" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      {/* Wireframe Resistor Glyph */}
      <svg
        data-speed="0.09"
        data-rot="-0.02"
        viewBox="0 0 140 50"
        className="absolute top-[42%] left-[3%] w-28 h-12 text-accent-2 will-change-transform hidden md:block"
      >
        <polyline
          points="4,25 28,25 36,10 48,40 60,10 72,40 84,10 96,40 104,25 136,25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Wireframe Torus / Rings */}
      <svg
        data-speed="0.05"
        data-rot="0.03"
        viewBox="0 0 120 120"
        className="absolute top-[74%] right-[4%] w-28 h-28 text-accent will-change-transform hidden md:block"
      >
        <ellipse cx="60" cy="60" rx="46" ry="20" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(-24 60 60)" />
        <ellipse cx="60" cy="60" rx="46" ry="20" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(28 60 60)" />
        <circle cx="60" cy="60" r="14" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
      </svg>

      {/* BJT Transistor Symbol */}
      <svg
        data-speed="0.075"
        data-rot="0.015"
        viewBox="0 0 90 90"
        className="absolute top-[112%] left-[6%] w-20 h-20 text-accent will-change-transform hidden lg:block"
      >
        <circle cx="45" cy="45" r="32" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <line x1="12" y1="45" x2="35" y2="45" stroke="currentColor" strokeWidth="1.4" />
        <line x1="35" y1="28" x2="35" y2="62" stroke="currentColor" strokeWidth="2" />
        <line x1="35" y1="36" x2="58" y2="18" stroke="currentColor" strokeWidth="1.4" />
        <line x1="35" y1="54" x2="58" y2="72" stroke="currentColor" strokeWidth="1.4" />
      </svg>

      {/* IC Chip Outline */}
      <svg
        data-speed="0.045"
        data-rot="-0.022"
        viewBox="0 0 100 100"
        className="absolute top-[150%] right-[8%] w-24 h-24 text-accent-2 will-change-transform hidden lg:block"
      >
        <rect x="24" y="24" width="52" height="52" rx="6" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="36" y="36" width="28" height="28" rx="3" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        {[34, 50, 66].map((p) => (
          <g key={p} stroke="currentColor" strokeWidth="1.3">
            <line x1={p} y1="14" x2={p} y2="24" />
            <line x1={p} y1="76" x2={p} y2="86" />
            <line x1="14" y1={p} x2="24" y2={p} />
            <line x1="76" y1={p} x2="86" y2={p} />
          </g>
        ))}
      </svg>
    </div>
  );
}
