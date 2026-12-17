import React, { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

/**
 * Custom glowing cursor + circuit particle trail that morphs over links, cards, and 3D scenes.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export function CustomCursor() {
  const { graphics } = usePortfolio();
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState('default'); // default | pointer | card | 3d
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!finePointer || graphics.reducedMotion) {
      setEnabled(false);
      return undefined;
    }
    setEnabled(true);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;
    const trail = [];

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      trail.push({ x: mx, y: my, alpha: 0.75 });
      if (trail.length > 16) trail.shift();

      const target = e.target;
      if (target instanceof Element) {
        if (target.closest('[data-cursor="3d"]')) setMode('3d');
        else if (target.closest('a, button, [role="button"], input, textarea, select, [data-cursor="pointer"]')) setMode('pointer');
        else if (target.closest('[data-cursor="card"]')) setMode('card');
        else setMode('default');
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const accentRgb = getComputedStyle(document.documentElement).getPropertyValue('--accent-rgb').trim() || '34 211 238';
        const rgb = accentRgb.replace(/\s+/g, ',');
        for (let i = 0; i < trail.length; i += 1) {
          const p = trail[i];
          p.alpha *= 0.87;
          if (i > 0) {
            const prev = trail[i - 1];
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(${rgb}, ${p.alpha * 0.35})`;
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, [graphics.reducedMotion]);

  if (!enabled) return null;

  const ringClass =
    mode === 'pointer'
      ? 'w-11 h-11 border-accent bg-accent/10 scale-110'
      : mode === '3d'
        ? 'w-14 h-14 border-accent-2 border-dashed bg-accent-2/10'
        : mode === 'card'
          ? 'w-9 h-9 border-accent/70'
          : 'w-7 h-7 border-accent/55';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full" />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 rounded-full border transition-[width,height,background-color,border-color] duration-200 flex items-center justify-center ${ringClass}`}
        style={{ boxShadow: '0 0 18px rgba(var(--accent-rgb), 0.25)' }}
      >
        {mode === '3d' && <span className="font-mono text-[8px] font-bold tracking-wider text-accent">3D</span>}
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-accent shadow-glow-sm"
      />
    </div>
  );
}
