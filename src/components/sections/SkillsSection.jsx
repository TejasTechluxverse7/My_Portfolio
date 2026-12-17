import React from 'react';
import { BookMarked } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { ProgressRing, SectionHeader } from '../ui/MotionPrimitives';
import { SkillsGlobeScene } from '../three/SkillsGlobeScene';

export function SkillsSection() {
  const { jumpToProjectsWithFilter, activePillar } = usePortfolio();

  return (
    <section id="skills" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <SectionHeader
          index="06"
          eyebrow="Technical Competency"
          title="Skills Matrix & Coursework"
          subtitle="Languages, machine learning libraries, Synopsys Sentaurus TCAD, wireless core areas, and web tools."
        />

        {/* Asymmetric 12-col: 5-col 3D Lattice + 7-col Primary Groups */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-5">
            <SkillsGlobeScene />

            <div className="lab-card rounded-lg p-5 space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                <BookMarked className="h-4 w-4" strokeWidth={1.5} />
                <span>Undergraduate Coursework</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {content.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-sm border border-[color:var(--border)] bg-surface-alt px-2.5 py-1 font-mono text-[11px] text-ink"
                  >
                    {course}
                  </span>
                ))}
              </div>
              <p className="font-mono text-[10px] text-muted pt-1">
                * Ring meters represent self-assessed familiarity configured in content.js.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {content.skillGroups.map((group) => {
              const dimmed = activePillar !== 'All' && group.pillar !== activePillar;
              return (
                <div
                  key={group.id}
                  className={`lab-card rounded-lg p-5 transition-opacity duration-200 ${
                    group.id === 'ml' ? 'sm:col-span-2' : ''
                  } ${dimmed ? 'opacity-45' : 'opacity-100'}`}
                >
                  <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-2.5 mb-3">
                    <h3 className="font-display text-lg font-semibold text-ink">{group.title}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent">{group.pillar}</span>
                  </div>

                  <div className={`grid gap-2.5 ${group.id === 'ml' ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                    {group.items.map((item) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => jumpToProjectsWithFilter(item.filter)}
                        className="text-left flex items-center justify-between gap-3 rounded-md border border-[color:var(--border)] bg-surface-alt/50 px-3 py-2 hover:border-accent transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="font-mono text-xs font-semibold text-ink truncate">{item.name}</p>
                          <p className="text-[11px] text-muted truncate">{item.note}</p>
                        </div>
                        <ProgressRing value={item.level} size={40} stroke={2.5} />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
