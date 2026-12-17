import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BookMarked } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../ui/MotionPrimitives';

const SkillsGlobeScene = lazy(() =>
  import('../three/SkillsGlobeScene').then((m) => ({ default: m.SkillsGlobeScene }))
);

export function SkillsSection() {
  const { jumpToProjectsWithFilter, activePillar, scrollToSection, setSelectedProjectId } = usePortfolio();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const projectsById = useMemo(
    () => Object.fromEntries(content.projects.map((p) => [p.id, p])),
    []
  );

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
            {(() => {
              const globeFallback = (
                <div className="lab-card rounded-lg h-[340px] flex flex-col items-center justify-center bg-surface-alt p-6 text-center">
                  <p className="font-mono text-xs uppercase tracking-widest text-accent">Fig. 3 // Competency Lattice</p>
                  <p className="mt-1 font-mono text-[11px] text-muted">Spherical distribution across ML, Wireless, TCAD &amp; Languages</p>
                </div>
              );
              return mounted ? (
                <Suspense fallback={globeFallback}>
                  <SkillsGlobeScene />
                </Suspense>
              ) : (
                globeFallback
              );
            })()}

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
                    {group.items.map((item) => {
                      const linkedProjects = (item.projectIds || []).map((id) => projectsById[id]).filter(Boolean);
                      return (
                        <div
                          key={item.name}
                          className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 px-3.5 py-2.5 space-y-2"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => jumpToProjectsWithFilter(item.filter)}
                              className="text-left group min-w-0"
                            >
                              <p className="font-mono text-xs font-semibold text-ink group-hover:text-accent transition-colors truncate">
                                {item.name}
                              </p>
                              <p className="text-[11px] text-muted">{item.note}</p>
                            </button>
                          </div>

                          {linkedProjects.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[color:var(--border)]">
                              <span className="font-mono text-[10px] text-muted">Used in:</span>
                              {linkedProjects.map((proj) => (
                                <button
                                  key={proj.id}
                                  type="button"
                                  onClick={() => {
                                    scrollToSection('projects');
                                    setTimeout(() => setSelectedProjectId(proj.id), 180);
                                  }}
                                  className="inline-flex items-center gap-0.5 rounded-sm border border-[color:var(--border)] bg-surface px-1.5 py-0.5 font-mono text-[10px] text-accent hover:border-accent"
                                >
                                  {proj.title.split(':')[0].split('(')[0].trim()}
                                  <ArrowUpRight className="h-2.5 w-2.5" strokeWidth={1.5} />
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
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
