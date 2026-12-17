import React, { useMemo } from 'react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { ProgressRing, SectionHeader, TiltCard } from '../ui/MotionPrimitives';
import { SkillsGlobeScene } from '../three/SkillsGlobeScene';

const CATEGORIES = ['Languages', 'Machine Learning', 'Semiconductor & EDA', 'Web & Tools', 'Core Areas'];

export function SkillsSection() {
  const { jumpToProjectsWithFilter } = usePortfolio();

  const grouped = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      category: cat,
      items: content.skills.filter((s) => s.category === cat),
    }));
  }, []);

  const rowA = content.skills.slice(0, Math.ceil(content.skills.length / 2));
  const rowB = content.skills.slice(Math.ceil(content.skills.length / 2));

  return (
    <section id="skills" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="03"
          eyebrow="Technical Stack"
          title="3D Skills Matrix & Tooling"
          subtitle="Verified technical skills from languages and ML frameworks to Synopsys Sentaurus TCAD and wireless systems."
        />

        {/* Interactive 3D Skills Globe */}
        <SkillsGlobeScene />

        {/* Dual-Direction Infinite Marquee */}
        <div className="marquee-track my-10 space-y-3 overflow-hidden py-2" aria-label="Technology Stack Marquee">
          <div className="flex w-max animate-marquee-left gap-3">
            {[...rowA, ...rowA].map((s, idx) => (
              <button
                key={`a-${s.name}-${idx}`}
                type="button"
                onClick={() => jumpToProjectsWithFilter(s.filter)}
                className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2 font-mono text-xs text-ink hover:border-accent hover:text-accent transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span>{s.name}</span>
                <span className="text-[10px] text-muted">({s.category})</span>
              </button>
            ))}
          </div>

          <div className="flex w-max animate-marquee-right gap-3">
            {[...rowB, ...rowB].map((s, idx) => (
              <button
                key={`b-${s.name}-${idx}`}
                type="button"
                onClick={() => jumpToProjectsWithFilter(s.filter)}
                className="inline-flex items-center gap-2 rounded-full glass-panel px-4 py-2 font-mono text-xs text-ink hover:border-accent-2 hover:text-accent transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent-2" />
                <span>{s.name}</span>
                <span className="text-[10px] text-muted">({s.category})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Bento Cards with Animated Proficiency Rings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {grouped.map((group) => (
            <TiltCard key={group.category} maxTilt={4} className="rounded-3xl glass-panel-glow p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-base sm:text-lg font-bold text-ink">{group.category}</h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                  {group.items.length} tools
                </span>
              </div>

              <div className="space-y-3">
                {group.items.map((item) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => jumpToProjectsWithFilter(item.filter)}
                    className="w-full text-left flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-surface/55 px-3 py-2.5 hover:border-accent/50 transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="font-mono text-xs sm:text-sm font-semibold text-ink group-hover:text-accent transition-colors truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-muted truncate">{item.summary}</p>
                    </div>
                    <ProgressRing value={item.level} size={42} stroke={3} />
                  </button>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>
        <p className="mt-4 font-mono text-[11px] text-muted">
          * Rings indicate self-assessed familiarity meters editable in <code className="text-accent">src/data/content.js</code>. Click any skill to filter related projects.
        </p>
      </div>
    </section>
  );
}
