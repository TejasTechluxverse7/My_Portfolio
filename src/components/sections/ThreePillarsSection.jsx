import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Cpu, Filter, Radio, RotateCcw, Sparkles } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader, TiltCard } from '../ui/MotionPrimitives';

const PILLAR_UI = {
  'AI-ML': {
    icon: Sparkles,
    border: 'border-purple-500/45 hover:border-purple-400',
    badge: 'bg-purple-500/15 text-purple-300 border-purple-400/40',
    glow: '0 0 32px -10px rgba(168, 85, 247, 0.45)',
    btnBg: 'bg-purple-500 text-white',
    textCol: 'text-purple-400',
  },
  Wireless: {
    icon: Radio,
    border: 'border-cyan-400/45 hover:border-cyan-300',
    badge: 'bg-cyan-400/15 text-cyan-300 border-cyan-400/40',
    glow: '0 0 32px -10px rgba(34, 211, 238, 0.45)',
    btnBg: 'bg-cyan-400 text-slate-950',
    textCol: 'text-cyan-400',
  },
  Semiconductors: {
    icon: Cpu,
    border: 'border-amber-400/45 hover:border-amber-300',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/40',
    glow: '0 0 32px -10px rgba(245, 158, 11, 0.45)',
    btnBg: 'bg-amber-400 text-slate-950',
    textCol: 'text-amber-400',
  },
};

export function ThreePillarsSection() {
  const { activePillar, selectPillar, setSelectedProjectId, scrollToSection } = usePortfolio();
  const [expandedId, setExpandedId] = useState('AI-ML');

  return (
    <section id="pillars" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <SectionHeader
            index="02"
            eyebrow="Three Equal-Weight Pillars"
            title="AI/ML · Wireless · Semiconductors"
            subtitle="Expand any pillar to inspect its stack, experience, and projects—or click to filter the rest of the site and tint the interface."
          />

          {activePillar !== 'All' && (
            <button
              type="button"
              onClick={() => selectPillar('All')}
              className="mb-2 self-start md:self-end inline-flex items-center gap-2 rounded-full glass-panel-glow px-4 py-2 font-mono text-xs text-ink hover:text-accent"
            >
              <RotateCcw className="h-3.5 w-3.5 text-accent" />
              Reset Filter ({activePillar})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-start">
          {content.pillars.map((pillar) => {
            const ui = PILLAR_UI[pillar.id];
            const Icon = ui.icon;
            const isExpanded = expandedId === pillar.id;
            const isFocused = activePillar === pillar.id;
            const relatedProjects = content.projects.filter((p) => pillar.projectIds.includes(p.id));
            const relatedExp = content.experience.filter((e) => pillar.experienceIds.includes(e.id));

            return (
              <TiltCard
                key={pillar.id}
                maxTilt={4}
                style={{ boxShadow: isFocused ? ui.glow : undefined }}
                className={`rounded-3xl glass-panel p-6 border transition-all ${ui.border} ${
                  isFocused ? 'ring-2 ring-white/25' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-widest ${ui.badge}`}>
                    <Icon className="h-3.5 w-3.5" />
                    {pillar.eyebrow}
                  </span>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : pillar.id)}
                    aria-expanded={isExpanded}
                    aria-label={`Expand ${pillar.title} details`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-muted hover:text-ink"
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink">{pillar.title}</h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed">{pillar.summary}</p>

                {/* Skill Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {pillar.skills.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-surface-elevated/80 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-ink/90"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Expandable Skills / Projects / Experience Drawer */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 pt-4 border-t border-white/10 space-y-4">
                        <div>
                          <p className={`font-mono text-[10px] uppercase tracking-widest mb-2 ${ui.textCol}`}>
                            Related Experience ({relatedExp.length})
                          </p>
                          <div className="space-y-1.5">
                            {relatedExp.map((e) => (
                              <button
                                key={e.id}
                                type="button"
                                onClick={() => scrollToSection('experience')}
                                className="w-full text-left rounded-xl bg-bg/60 border border-white/10 px-3 py-2 text-xs hover:border-white/25 transition-colors"
                              >
                                <span className="font-semibold text-ink block">{e.role}</span>
                                <span className="text-[11px] text-muted">{e.organization}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className={`font-mono text-[10px] uppercase tracking-widest mb-2 ${ui.textCol}`}>
                            Related Projects ({relatedProjects.length})
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {relatedProjects.map((p) => (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  scrollToSection('projects');
                                  setTimeout(() => setSelectedProjectId(p.id), 220);
                                }}
                                className="inline-flex items-center gap-1 rounded-full bg-surface/80 border border-white/15 px-3 py-1 font-mono text-[11px] text-ink hover:border-accent"
                              >
                                {p.title}
                                <ArrowUpRight className="h-3 w-3" />
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Pillar Filter & Tint Action */}
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => selectPillar(isFocused ? 'All' : pillar.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-semibold transition-all ${
                      isFocused ? ui.btnBg : 'border border-white/15 text-ink hover:border-white/35'
                    }`}
                  >
                    <Filter className="h-3.5 w-3.5" />
                    {isFocused ? 'Filtering Site (Reset)' : `Filter Site: ${pillar.shortTitle}`}
                  </button>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : pillar.id)}
                    className="font-mono text-[11px] text-muted hover:text-ink"
                  >
                    {isExpanded ? 'Collapse' : 'Expand'}
                  </button>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
