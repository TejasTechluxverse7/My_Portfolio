import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Download, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { MagneticButton } from '../ui/MotionPrimitives';
import { HeroChipScene } from '../three/HeroChipScene';

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  leetcode: Code2,
  email: Mail,
};

export function HeroSection() {
  const { scrollToSection, addToast } = usePortfolio();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Typing tagline loop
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
      timeout = setTimeout(() => setTypedText(target.slice(0, typedText.length + 1)), 48);
    } else if (!deleting && typedText.length === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && typedText.length > 0) {
      timeout = setTimeout(() => setTypedText(target.slice(0, typedText.length - 1)), 24);
    } else if (deleting && typedText.length === 0) {
      setDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [typedText, deleting, roleIndex]);

  const nameParts = content.name.split(' ');

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8 flex flex-col justify-center"
    >
      <div className="mx-auto w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Product-Launch Engineering Intro */}
        <div className="lg:col-span-6 space-y-6">
          {/* Pulsing Availability Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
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

          {/* Split-Text Oversized Name */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent mb-2">
              {content.university} · Class of {content.graduationYear}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl xl:text-7xl font-bold leading-[1.02] tracking-tight text-ink">
              {nameParts.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 28, rotateX: 35 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block mr-3 ${idx === nameParts.length - 1 ? 'text-shimmer' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
          </div>

          {/* Typing Tagline */}
          <div className="min-h-[32px] flex items-center">
            <p className="font-mono text-sm sm:text-base md:text-lg text-accent font-medium">
              <span className="text-muted mr-2">&gt;_</span>
              {typedText}
              <span className="inline-block w-2 h-5 ml-1 bg-accent align-middle animate-pulse" aria-hidden="true" />
            </p>
          </div>

          <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">{content.bio.short}</p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs sm:text-sm font-semibold text-slate-950 shadow-glow hover:brightness-110 transition-all"
            >
              View Work
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              as="a"
              href={content.resumeUrl}
              download="Tejas_Vilas_Kondhalkar_Resume.pdf"
              onClick={() => addToast('Downloading TejasResume_cs.pdf', 'success')}
              className="inline-flex items-center gap-2 rounded-full glass-panel-glow px-5 py-3 font-mono text-xs sm:text-sm font-semibold text-ink hover:text-accent transition-colors"
            >
              <Download className="h-4 w-4 text-accent" />
              Download Resume
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-mono text-xs sm:text-sm font-medium text-ink hover:border-accent/60 hover:text-accent transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              Let&apos;s Talk
            </MagneticButton>
          </div>

          {/* Social Links & Telemetry Chips */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {content.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.id] || ArrowUpRight;
              return (
                <a
                  key={s.id}
                  href={s.url}
                  target={s.url.startsWith('http') ? '_blank' : undefined}
                  rel={s.url.startsWith('http') ? 'noreferrer noopener' : undefined}
                  aria-label={`${s.label} (${s.handle})`}
                  className="inline-flex items-center gap-2 rounded-full glass-panel px-3.5 py-1.5 font-mono text-xs text-muted hover:text-ink hover:border-accent/50 transition-all"
                >
                  <Icon className="h-3.5 w-3.5 text-accent" />
                  <span>{s.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Column: Interactive 3D Microchip + Neural Network Scene */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="lg:col-span-6"
        >
          <HeroChipScene />
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 font-mono text-[11px] text-muted">
            <span>Move pointer to parallax · Scroll to orbit silicon die</span>
            <span className="text-accent">ECE // RF-VLC · Sentaurus TCAD · PyTorch</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <div className="mt-12 flex justify-center">
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="group flex flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted hover:text-accent transition-colors"
          aria-label="Scroll down to About section"
        >
          <span>Explore Lab</span>
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-current p-1">
            <ArrowDown className="h-3 w-3 animate-bounce" />
          </span>
        </button>
      </div>
    </section>
  );
}
