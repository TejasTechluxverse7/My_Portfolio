import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { content } from '../../data/content';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export function KonamiMatrixOverlay() {
  const { konamiActive, setKonamiActive, addToast } = usePortfolio();
  const canvasRef = useRef(null);

  // Recruiter hidden console greeting + Konami code listener
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.log(
      `%c\n╔══════════════════════════════════════════════════╗\n║  TVK // ECE + AI/ML ENGINEERING PORTFOLIO        ║\n║  Tejas Vilas Kondhalkar · FoT, Univ. of Delhi    ║\n║  Email: ${content.contactEmail}                 ║\n║  GitHub: github.com/TejasTechluxverse7           ║\n║  Tip: Enter Konami Code ↑↑↓↓←→←→BA for Matrix!   ║\n╚══════════════════════════════════════════════════╝`,
      'color: #22d3ee; font-family: monospace; font-size: 11px;'
    );

    let idx = 0;
    const onKey = (e) => {
      const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (k === KONAMI[idx]) {
        idx += 1;
        if (idx === KONAMI.length) {
          idx = 0;
          setKonamiActive(true);
          addToast('Konami Circuit Rain Unlocked!', 'accent');
        }
      } else {
        idx = k === KONAMI[0] ? 1 : 0;
      }
      if (e.key === 'Escape') {
        setKonamiActive(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setKonamiActive, addToast]);

  useEffect(() => {
    if (!konamiActive) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const chars = '01ΩΔΣλμV2VTCADRFVLCAIML';
    const fontSize = 15;
    const cols = Math.floor(canvas.width / fontSize);
    const drops = new Array(cols).fill(1);

    let raf = 0;
    const draw = () => {
      ctx.fillStyle = 'rgba(4, 7, 15, 0.09)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#22d3ee';
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [konamiActive]);

  return (
    <AnimatePresence>
      {konamiActive && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Circuit Matrix Easter Egg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] bg-[#04070f]"
        >
          <canvas ref={canvasRef} className="h-full w-full" />
          <div className="fixed inset-0 flex items-center justify-center p-4 pointer-events-none">
            <div className="pointer-events-auto rounded-3xl glass-panel-glow p-6 sm:p-8 text-center max-w-md space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">
                EASTER EGG // OVERCLOCK MODE
              </p>
              <h3 className="font-display text-2xl font-bold text-white">Circuit Matrix Activated</h3>
              <p className="text-sm text-slate-300">
                Built with React, Three.js, GLSL shaders, GSAP, Lenis, and local browser labs by {content.name}.
              </p>
              <button
                type="button"
                onClick={() => setKonamiActive(false)}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-mono text-xs font-semibold text-slate-950"
              >
                <X className="h-4 w-4" />
                Exit Matrix [Esc]
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
