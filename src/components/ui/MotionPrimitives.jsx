import React, { Component, useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { labAudio } from '../../utils/sound';

export class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback || null;
    return this.props.children;
  }
}

/**
 * Clean tactile button without exaggerated magnetic distortion.
 */
export function MagneticButton({ children, className = '', onClick, as = 'button', ...props }) {
  const Comp = as;
  return (
    <Comp
      onClick={(e) => {
        labAudio.playClick(620);
        onClick?.(e);
      }}
      className={`transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}

/**
 * Solid engineering-notebook card surface with hairline border & subtle elevation.
 */
export function TiltCard({ children, className = '', onClick, ...props }) {
  return (
    <div
      onClick={onClick}
      className={`lab-card ${onClick ? 'lab-card-interactive' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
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
    const duration = 850;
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
 * Calibrated SVG progress ring using CSS theme tokens.
 */
export function ProgressRing({ value = 80, size = 44, stroke = 3, label }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - ((inView ? value : 0) / 100) * circumference;

  return (
    <div ref={ref} className="relative inline-flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--border)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgb(var(--accent-rgb))"
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="butt"
          style={{ transition: 'stroke-dashoffset 750ms cubic-bezier(0.2, 0.8, 0.2, 1)' }}
        />
      </svg>
      <span className="absolute font-mono text-[10px] font-medium text-ink">{label ?? `${value}%`}</span>
    </div>
  );
}

/**
 * Editorial Section Header with large serif index (01, 02...), eyebrow, and calibrated ruler edge.
 */
export function SectionHeader({ index, eyebrow, title, subtitle }) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end">
        {index && (
          <div className="md:col-span-2 flex items-baseline gap-2">
            <span className="font-display text-4xl sm:text-5xl font-medium text-accent/85 tabular-nums leading-none">
              {index}
            </span>
          </div>
        )}
        <div className={index ? 'md:col-span-10' : 'md:col-span-12'}>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent mb-1.5">{eyebrow}</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink">{title}</h2>
          {subtitle && <p className="mt-2.5 text-sm sm:text-base text-muted max-w-3xl leading-relaxed">{subtitle}</p>}
        </div>
      </div>
      <div className="ruler-rule mt-5" aria-hidden="true" />
    </div>
  );
}

/**
 * Technical Figure Annotation ("Fig. N: ...")
 */
export function FigureCaption({ fig, text }) {
  return (
    <figcaption className="mt-2.5 pt-2 border-t border-[color:var(--border)] flex items-start gap-2 font-mono text-[11px] text-muted leading-snug">
      <span className="text-accent font-semibold shrink-0">{fig}:</span>
      <span>{text}</span>
    </figcaption>
  );
}
