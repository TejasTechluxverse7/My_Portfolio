import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader, TiltCard } from '../ui/MotionPrimitives';

const PILLAR_TAG_STYLE = {
  Wireless: 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300',
  'AI-ML': 'border-purple-500/40 bg-purple-500/10 text-purple-300',
  Semiconductors: 'border-amber-400/40 bg-amber-500/10 text-amber-300',
};

export function ExperienceSection() {
  const { activePillar } = usePortfolio();

  return (
    <section id="experience" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="04"
          eyebrow="Experience Timeline"
          title="Internships & Fellowships"
          subtitle="Defence shipboard IPMS automation, post-quantum vehicular research, and semiconductor TCAD simulation across Summer 2026."
        />

        <div className="relative pl-8 sm:pl-10 space-y-6">
          {/* Glowing Progress Line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#22d3ee] via-[#a855f7] to-[#f59e0b]"
          />

          {content.experience.map((exp) => {
            const dimmed = activePillar !== 'All' && !exp.pillars.includes(activePillar);
            return (
              <div key={exp.id} className={`relative transition-opacity duration-300 ${dimmed ? 'opacity-45' : 'opacity-100'}`}>
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] sm:-left-[31px] top-7 h-4 w-4 rounded-full border-2 border-bg bg-accent shadow-glow-sm"
                />

                <TiltCard maxTilt={3} className="rounded-3xl glass-panel-glow p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 border border-accent/35 px-3 py-0.5 font-mono text-[11px] text-accent">
                        <Briefcase className="h-3 w-3" />
                        {exp.period}
                      </span>
                      {exp.pillars.map((p) => (
                        <span
                          key={p}
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                            PILLAR_TAG_STYLE[p] || 'border-white/15 text-muted'
                          }`}
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-ink">{exp.role}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{exp.organization}</p>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-muted">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 leading-relaxed">
                        <span className="text-accent shrink-0">▹</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
