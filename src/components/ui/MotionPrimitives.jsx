import React, { Component, useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { labAudio } from '../../utils/sound';

/**
 * Error boundary wrapping 3D canvases so any GPU/WebGL failure falls back cleanly.
 */
export class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || null;
    }
    return this.props.children;
  }
}

/**
 * Magnetic cursor-pull wrapper for buttons & interactive pills.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  as = 'button',
  strength = 0.28,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const Comp = as;

  const handleMove = (e) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <Comp
      ref={ref}
      data-cursor="pointer"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={(e) => {
        labAudio.playClick(660);
        onClick?.(e);
      }}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 340ms cubic-bezier(0.22,1,0.36,1)' : 'transform 90ms linear',
      }}
      className={className}
      {...props}
    >
      {children}
    </Comp>
  );
}

/**
 * 3D perspective tilt card with dynamic radial spotlight glare.
 */
export function TiltCard({ children, className = '', maxTilt = 7, onClick, ...props }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  return (
    <div
      ref={cardRef}
      data-cursor="card"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
        transition: tilt.active ? 'transform 80ms linear' : 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(var(--accent-rgb), 0.14), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Scramble / decode reveal for engineering titles.
 */
const CIPHER = '01ΔΩΣ#X7KV<>+=';
export function ScrambleText({ text, className = '', triggerOnView = true }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!triggerOnView || !inView) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return undefined;
    }

    let frame = 0;
    const totalFrames = 14;
    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const resolvedCount = Math.floor(progress * text.length);
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < resolvedCount) return ch;
          return CIPHER[(idx + frame) % CIPHER.length];
        })
        .join('');
      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(text);
        clearInterval(timer);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [inView, text, triggerOnView]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

/**
 * Word-by-word scroll reveal for narrative copy.
 */
export function WordReveal({ text, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const words = text.split(' ');

  return (
    <span ref={ref} className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35, delay: Math.min(idx * 0.015, 0.45), ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mr-[0.28em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * Animated number counter triggered on viewport entry.
 */
export function CountUpNumber({ value, decimals = 0, suffix = '', className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-30px' });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setCurrent(value);
      return undefined;
    }

    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setCurrent(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className={className}>
      {current.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/**
 * Circular SVG proficiency / progress ring.
 */
export function ProgressRing({ value = 80, size = 46, stroke = 3.5, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - ((inView ? value : 0) / 100) * circumference;

  return (
    <div ref={ref} className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(var(--muted-rgb), 0.22)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgb(var(--accent-rgb))"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <span className="absolute font-mono text-[10px] font-semibold text-ink">{label ?? `${value}%`}</span>
    </div>
  );
}

/**
 * Clip-path wipe reveal container.
 */
export function MaskReveal({ children, className = '' }) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(10% 0% 10% 0% round 20px)', opacity: 0, y: 18 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 20px)', opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Standardized Section Heading with decode animation & circuit tag.
 */
export function SectionHeader({ index, eyebrow, title, subtitle, align = 'left' }) {
  return (
    <div className={`mb-10 md:mb-14 ${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}>
      <div className={`inline-flex items-center gap-2.5 px-3 py-1 rounded-full glass-panel mb-4 ${align === 'center' ? 'mx-auto' : ''}`}>
        <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
          {index ? `${index} // ` : ''}
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-ink">
        <ScrambleText text={title} />
      </h2>
      {subtitle && <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed">{subtitle}</p>}
      <div
        className={`mt-5 h-px w-32 bg-gradient-to-r from-accent via-accent-2 to-transparent ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
}
