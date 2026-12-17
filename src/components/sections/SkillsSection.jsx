import React from 'react';
import { BookMarked } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { ProgressRing, SectionHeader, TiltCard } from '../ui/MotionPrimitives';
import { SkillsGlobeScene } from '../three/SkillsGlobeScene';

const GROUP_BORDER = {
  violet: 'border-purple-500/35 hover:border-purple-400',
  cyan: 'border-cyan-400/35 hover:border-cyan-300',
  amber: 'border-amber-400/35 hover:border-amber-300',
};

export function SkillsSection() {
  const { jumpToProjectsWithFilter, activePillar } = usePortfolio();

  return (
    <section id="skills" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        <SectionHeader
          index="06"
          eyebrow="Skills & Coursework"
          title="3D Skills Globe & Pillar Matrix"
          subtitle="Grouped across Machine Learning, Semiconductor & EDA, Wireless & Core ECE, Languages, and Web/Tools."
        />

        <SkillsGlobeScene />

        {/* Bento Cards with Proficiency Rings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {content.skillGroups.map((group) => {
            const dimmed = activePillar !== 'All' && group.pillar !== activePillar;
            return (
              <TiltCard
                key={group.id}
                maxTilt={4}
                className={`rounded-3xl glass-panel p-5 sm:p-6 border transition-all ${GROUP_BORDER[group.color] || ''} ${
                  dimmed ? 'opacity-50' : 'opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-base sm:text-lg font-bold text-ink">{group.title}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-accent">{group.pillar}</span>
                </div>

                <div className="space-y-2.5">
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
                        <p className="text-[11px] text-muted truncate">{item.note}</p>
                      </div>
                      <ProgressRing value={item.level} size={42} stroke={3} />
                    </button>
                  ))}
                </div>
              </TiltCard>
            );
          })}

          {/* Coursework Bento Card */}
          <TiltCard maxTilt={4} className="rounded-3xl glass-panel-glow p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent mb-4">
                <BookMarked className="h-4 w-4" />
                <span>Core B.Tech Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {content.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-white/15 bg-surface/75 px-3.5 py-1.5 font-mono text-xs text-ink"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
            <p className="mt-5 font-mono text-[10px] text-muted">
              * Ring values represent self-assessed familiarity configured in <code className="text-accent">content.js</code>.
            </p>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
