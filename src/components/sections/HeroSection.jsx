import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Cpu, Download, Github, Linkedin, Mail, Radio, Sparkles } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { MagneticButton } from '../ui/MotionPrimitives';
import { HeroThreePillarScene } from '../three/HeroThreePillarScene';

const SOCIAL_ICONS = {
  linkedin: Linkedin,
  github: Github,
  leetcode: Code2,
};

export function HeroSection() {
  const { scrollToSection, selectPillar, addToast } = usePortfolio();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [deleting, setDeleting] = useState(false);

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
      timeout = setTimeout(() => setTypedText(target.slice(0, typedText.length + 1)), 36);
    } else if (!deleting && typedText.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2400);
    } else if (deleting && typedText.length > 0) {
      timeout = setTimeout(() => setTypedText(target.slice(0, typedText.length - 1)), 18);
    } else {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [typedText, deleting, roleIndex]);

  const nameParts = content.name.split(' ');
  const publicSocials = content.socials.filter((s) => s.id !== 'email');

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-12 sm:pt-28 sm:pb-16 px-4 sm:px-6 lg:px-8 flex flex-col justify-center"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Positioning, Split-Text Name, Three Pillars & CTAs */}
        <div className="lg:col-span-6 space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 rounded-full glass-panel-glow px-4 py-1.5"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs font-medium text-ink">
              {content.availabilityBadge}
            </span>
          </motion.div>

          <div>
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-accent mb-2">
              {content.university} · Class of {content.graduationYear} · CGPA {content.cgpa}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl xl:text-[64px] font-bold leading-[1.03] tracking-tight text-ink">
              {nameParts.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 24, rotateX: 30 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.6, delay: 0.08 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block mr-3 ${idx === nameParts.length - 1 ? 'text-shimmer' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <p className="mt-3 font-heading text-lg sm:text-xl font-semibold text-ink/95">
              {content.tagline}
            </p>
          </div>

          {/* Typing Line */}
          <div className="min-h-[44px] flex items-center">
            <p className="font-mono text-xs sm:text-sm text-accent leading-relaxed">
              <span className="text-muted mr-2">&gt;_</span>
              {typedText}
              <span className="inline-block w-2 h-4 ml-1 bg-accent align-middle animate-pulse" aria-hidden="true" />
            </p>
          </div>

          {/* Three Equal-Weight Pillar Chips */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => selectPillar('AI-ML')}
              className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/45 bg-purple-500/15 px-3 py-1.5 font-mono text-[11px] text-ink hover:bg-purple-500/25 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5 text-purple-400" />
              AI / Machine Learning
            </button>
            <button
              type="button"
              onClick={() => selectPillar('Wireless')}
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-400/15 px-3 py-1.5 font-mono text-[11px] text-ink hover:bg-cyan-400/25 transition-colors"
            >
              <Radio className="h-3.5 w-3.5 text-cyan-400" />
              Wireless &amp; Vehicular
            </button>
            <button
              type="button"
              onClick={() => selectPillar('Semiconductors')}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-500/15 px-3 py-1.5 font-mono text-[11px] text-ink hover:bg-amber-500/25 transition-colors"
            >
              <Cpu className="h-3.5 w-3.5 text-amber-400" />
              Semiconductors &amp; TCAD
            </button>
          </div>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton
              onClick={() => scrollToSection('research')}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs sm:text-sm font-semibold text-slate-950 shadow-glow hover:brightness-110 transition-all"
            >
              View Research
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={content.resumeUrl}
              download="Tejas_Vilas_Kondhalkar_Resume.pdf"
              onClick={() => addToast('Downloading updated TejasResume_cs.pdf', 'success')}
              className="inline-flex items-center gap-2 rounded-full glass-panel-glow px-5 py-3 font-mono text-xs sm:text-sm font-semibold text-ink hover:text-accent transition-colors"
            >
              <Download className="h-4 w-4 text-accent" />
              Download Resume
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-mono text-xs sm:text-sm font-medium text-ink hover:border-accent/60 hover:text-accent transition-colors"
            >
              <Mail className="h-4 w-4" />
              Contact
            </MagneticButton>
          </div>

          {/* Socials: LinkedIn, GitHub, LeetCode */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {publicSocials.map((s) => {
              const Icon = SOCIAL_ICONS[s.id] || ArrowUpRight;
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${s.label} profile`}
                  className="inline-flex items-center gap-2 rounded-full glass-panel px-3.5 py-1.5 font-mono text-xs text-muted hover:text-ink hover:border-accent/50 transition-all"
                >
                  <Icon className="h-3.5 w-3.5 text-accent" />
                  <span>{s.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right: 3-Layer 3D Scene (Platoon + MOSFET + Neural Decision Graph) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <HeroThreePillarScene />
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => scrollToSection('highlights')}
          className="group flex flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.22em] text-muted hover:text-accent transition-colors"
          aria-label="Scroll to Highlights"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
