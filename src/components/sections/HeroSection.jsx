import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Cpu, Download, Github, Linkedin, Mail, Radio, Sparkles } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { MagneticButton } from '../ui/MotionPrimitives';

const HeroThreePillarScene = lazy(() =>
  import('../three/HeroThreePillarScene').then((m) => ({ default: m.HeroThreePillarScene }))
);

const SOCIAL_ICONS = {
  linkedin: Linkedin,
  github: Github,
  leetcode: Code2,
};

export function HeroSection() {
  const { scrollToSection, selectPillar, addToast } = usePortfolio();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(content.typingRoles[0]);
  const [deleting, setDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const roles = content.typingRoles;
    const target = roles[roleIndex % roles.length];
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setTypedText(roles[0]);
      return undefined;
    }

    let timeout;
    if (!deleting && typedText.length < target.length) {
      timeout = setTimeout(() => setTypedText(target.slice(0, typedText.length + 1)), 32);
    } else if (!deleting && typedText.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2800);
    } else if (deleting && typedText.length > 0) {
      timeout = setTimeout(() => setTypedText(target.slice(0, typedText.length - 1)), 16);
    } else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [typedText, deleting, roleIndex]);

  const publicSocials = content.socials.filter((s) => s.id !== 'email');

  return (
    <section
      id="hero"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 px-4 sm:px-6 lg:px-8 notebook-grid border-b border-[color:var(--border)]"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: 7-col Editorial Engineering Intro */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          className="lg:col-span-7 space-y-5"
        >
          <div className="inline-flex items-center gap-2 rounded-sm border border-[color:var(--border)] bg-surface px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span className="font-mono text-[11px] text-ink">{content.availabilityBadge}</span>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted mb-2">
              {content.university} · Class of {content.graduationYear} · {content.location}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[62px] font-semibold leading-[1.05] tracking-tight text-ink">
              {content.name}
            </h1>
            <p className="mt-3 font-display italic text-xl sm:text-2xl text-accent">
              {content.tagline}
            </p>
          </div>

          {/* Typing Spec Line */}
          <div className="min-h-[40px] border-l-2 border-accent pl-3.5 flex items-center">
            <p className="font-mono text-xs sm:text-sm text-ink/90 leading-relaxed">
              {typedText}
              <span className="inline-block w-1.5 h-4 ml-1 bg-accent align-middle animate-pulse" aria-hidden="true" />
            </p>
          </div>

          {/* Three Equal-Weight Pillar Selectors (distinguished by code, line style & 1.5px icon) */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'AI-ML', label: '01 · AI / Machine Learning', icon: Sparkles, borderStyle: 'border-solid' },
              { id: 'Wireless', label: '02 · Wireless & Vehicular', icon: Radio, borderStyle: 'border-dashed' },
              { id: 'Semiconductors', label: '03 · Semiconductors & TCAD', icon: Cpu, borderStyle: 'border-dotted' },
            ].map((p) => {
              const Icon = p.icon;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => selectPillar(p.id)}
                  className={`inline-flex items-center gap-1.5 rounded-sm border ${p.borderStyle} border-[color:var(--border-strong)] bg-surface px-3 py-1.5 font-mono text-[11px] text-ink hover:border-accent hover:text-accent transition-colors duration-200`}
                >
                  <Icon className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                  {p.label}
                </button>
              );
            })}
          </div>

          {/* Clear Visual Hierarchy: Resume Primary CTA + Research Secondary */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton
              as="a"
              href={content.resumeUrl}
              download="Tejas_Vilas_Kondhalkar_Resume.pdf"
              onClick={() => addToast('Downloading TejasResume_cs.pdf', 'success')}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-mono text-xs sm:text-sm font-semibold text-accent-ink hover:opacity-90"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              Download Resume
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection('research')}
              className="inline-flex items-center gap-2 rounded-md border border-[color:var(--border-strong)] bg-surface px-4 py-2.5 font-mono text-xs sm:text-sm font-medium text-ink hover:border-accent hover:text-accent"
            >
              View Research
              <ArrowUpRight className="h-4 w-4 text-accent" strokeWidth={1.5} />
            </MagneticButton>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-xs sm:text-sm text-muted hover:text-accent editorial-link transition-colors duration-200"
            >
              <Mail className="h-4 w-4" strokeWidth={1.5} />
              Contact
            </button>
          </div>

          {/* Public Profiles */}
          <div className="flex flex-wrap items-center gap-4 pt-1 border-t border-[color:var(--border)]">
            {publicSocials.map((s) => {
              const Icon = SOCIAL_ICONS[s.id] || ArrowUpRight;
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-accent editorial-link transition-colors duration-200"
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>{s.label}</span>
                </a>
              );
            })}
          </div>
        </motion.div>

        {/* Right: 5-col Restrained 3D Apparatus (Client Lazy-Loaded inside Suspense) */}
        <div className="lg:col-span-5">
          {(() => {
            const heroFallback = (
              <div className="lab-card rounded-lg h-[380px] sm:h-[430px] flex flex-col items-center justify-center bg-surface-alt p-6 text-center">
                <p className="font-mono text-xs uppercase tracking-widest text-accent">Fig. 1 // Apparatus</p>
                <p className="mt-2 font-display text-lg font-semibold text-ink">RF–VLC · MOSFET · ML Switch</p>
                <p className="mt-1 font-mono text-[11px] text-muted">Coupled 3D hybrid RF–VLC &amp; semiconductor simulation workbench</p>
              </div>
            );
            return mounted ? (
              <Suspense fallback={heroFallback}>
                <HeroThreePillarScene />
              </Suspense>
            ) : (
              heroFallback
            );
          })()}
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => scrollToSection('highlights')}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted hover:text-accent transition-colors"
          aria-label="Scroll to Highlights"
        >
          <span>Index</span>
          <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </section>
  );
}
