import React, { useState } from 'react';
import { ArrowUpRight, Cpu, Filter, Radio, RotateCcw, Sparkles } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../ui/MotionPrimitives';

const PILLAR_ICONS = {
  'AI-ML': Sparkles,
  Wireless: Radio,
  Semiconductors: Cpu,
};

const LINE_STYLE_CLASS = {
  solid: 'border-solid',
  dashed: 'border-dashed',
  dotted: 'border-dotted',
};

export function ThreePillarsSection() {
  const { activePillar, selectPillar, setSelectedProjectId, scrollToSection, jumpToLabTool } = usePortfolio();
  const [selectedTab, setSelectedTab] = useState('AI-ML');

  const activeData = content.pillars.find((p) => p.id === selectedTab) || content.pillars[0];
  const relatedProjects = content.projects.filter((p) => activeData.projectIds.includes(p.id));
  const relatedExp = content.experience.filter((e) => activeData.experienceIds.includes(e.id));

  return (
    <section id="pillars" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
          <div className="flex-1">
            <SectionHeader
              index="02"
              eyebrow="Core Disciplines"
              title="Three Pillars of Engineering"
              subtitle="Distinguished by scope, methodology, and notation. Select a pillar to expand its stack or filter projects across the portfolio."
            />
          </div>

          {activePillar !== 'All' && (
            <button
              type="button"
              onClick={() => selectPillar('All')}
              className="mb-10 self-start md:self-end inline-flex items-center gap-1.5 rounded-md border border-[color:var(--border-strong)] bg-surface px-3.5 py-2 font-mono text-xs text-ink hover:border-accent"
            >
              <RotateCcw className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
              Reset Filter ({activePillar})
            </button>
          )}
        </div>

        {/* Asymmetric 12-Col Master-Detail Research Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 5 cols: Three Equal-Weight Pillar Selectors */}
          <div className="lg:col-span-5 space-y-3">
            {content.pillars.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Cpu;
              const isSelected = selectedTab === pillar.id;
              const isFiltering = activePillar === pillar.id;

              return (
                <div
                  key={pillar.id}
                  onClick={() => setSelectedTab(pillar.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedTab(pillar.id);
                    }
                  }}
                  className={`cursor-pointer lab-card rounded-lg p-5 border transition-all duration-200 ${
                    LINE_STYLE_CLASS[pillar.lineStyle]
                  } ${isSelected ? 'border-accent bg-surface' : 'bg-surface-alt/40 hover:border-[color:var(--border-strong)]'}`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                      <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                      {pillar.code} · {pillar.lineStyle}
                    </span>
                    {isFiltering && (
                      <span className="rounded-sm bg-accent px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-ink">
                        Active Filter
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-ink">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">{pillar.summary}</p>
                </div>
              );
            })}
          </div>

          {/* Right 7 cols: Expanded Dossier */}
          <div className="lg:col-span-7 lab-card rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[color:var(--border)] pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  {activeData.code} // Dossier
                </span>
                <h3 className="font-display text-2xl font-semibold text-ink mt-0.5">{activeData.title}</h3>
              </div>

              <button
                type="button"
                onClick={() => selectPillar(activePillar === activeData.id ? 'All' : activeData.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 font-mono text-xs font-medium transition-colors ${
                  activePillar === activeData.id
                    ? 'bg-accent text-accent-ink'
                    : 'border border-[color:var(--border-strong)] bg-surface-alt text-ink hover:border-accent'
                }`}
              >
                <Filter className="h-3.5 w-3.5" strokeWidth={1.5} />
                {activePillar === activeData.id ? 'Clear Site Filter' : `Filter Site: ${activeData.shortTitle}`}
              </button>
            </div>

            {/* Technical Stack */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2.5">Tools &amp; Methods</p>
              <div className="flex flex-wrap gap-2">
                {activeData.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-sm border border-[color:var(--border)] bg-surface-alt px-3 py-1 font-mono text-xs text-ink"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Experience */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2.5">
                Applied Experience ({relatedExp.length})
              </p>
              <div className="space-y-2">
                {relatedExp.map((e) => (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() => scrollToSection('experience')}
                    className="w-full text-left rounded-md border border-[color:var(--border)] bg-surface-alt/50 px-4 py-3 hover:border-accent transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-sm text-ink">{e.role}</span>
                      <span className="font-mono text-[11px] text-accent">{e.period}</span>
                    </div>
                    <p className="text-xs text-muted mt-0.5">{e.organization}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Related Projects */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Related Case Studies ({relatedProjects.length})
                </p>
                <button
                  type="button"
                  onClick={() =>
                    jumpToLabTool(
                      activeData.id === 'Semiconductors'
                        ? 'semiconductors'
                        : activeData.id === 'Wireless'
                          ? 'wireless'
                          : 'ai-ml'
                    )
                  }
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-accent editorial-link"
                >
                  Open {activeData.shortTitle} Lab
                  <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {relatedProjects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      scrollToSection('projects');
                      setTimeout(() => setSelectedProjectId(p.id), 200);
                    }}
                    className="inline-flex items-center gap-1 rounded-sm border border-[color:var(--border)] bg-surface px-3 py-1.5 font-mono text-xs text-ink hover:border-accent hover:text-accent transition-colors"
                  >
                    {p.title}
                    <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
