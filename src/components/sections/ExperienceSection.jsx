import React from 'react';
import { Briefcase } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../ui/MotionPrimitives';

export function ExperienceSection() {
  const { activePillar } = usePortfolio();

  return (
    <section id="experience" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="04"
          eyebrow="Experience Log"
          title="Internships & Fellowships"
          subtitle="Shipboard IPMS architectures, post-quantum vehicular network optimization, and Sentaurus TCAD simulation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 4 cols: Summary Notes */}
          <div className="lg:col-span-4 lab-card rounded-lg p-6 space-y-3 lg:sticky lg:top-24">
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Timeline Scope · Summer 2026</p>
            <h3 className="font-display text-xl font-semibold text-ink">Defence, Research &amp; Silicon</h3>
            <p className="text-xs sm:text-sm text-muted leading-relaxed">
              Three concurrent and overlapping engagements across naval automation architectures, academic V2X research, and semiconductor device physics.
            </p>
            <div className="pt-3 border-t border-[color:var(--border)] space-y-1.5 font-mono text-xs text-muted">
              <p>· Warship Design Bureau (Indian Navy)</p>
              <p>· Dept. of ECE, IIIT-Delhi</p>
              <p>· Samsung ISWDP (IISc Bengaluru)</p>
            </div>
          </div>

          {/* Right 8 cols: Hairline Vertical Timeline */}
          <div className="lg:col-span-8 relative pl-7 sm:pl-8 space-y-5 border-l border-[color:var(--border-strong)]">
            {content.experience.map((exp) => {
              const dimmed = activePillar !== 'All' && !exp.pillars.includes(activePillar);
              return (
                <article
                  key={exp.id}
                  className={`relative lab-card rounded-lg p-6 transition-opacity duration-200 ${
                    dimmed ? 'opacity-45' : 'opacity-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[35px] sm:-left-[39px] top-7 h-3 w-3 rounded-full border-2 border-bg bg-accent"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent font-medium">
                      <Briefcase className="h-3.5 w-3.5" strokeWidth={1.5} />
                      {exp.period}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.pillars.map((p) => (
                        <span
                          key={p}
                          className="rounded-sm border border-[color:var(--border)] bg-surface-alt px-2 py-0.5 font-mono text-[10px] text-muted"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">{exp.role}</h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">{exp.organization}</p>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-muted">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 leading-relaxed">
                        <span className="text-accent shrink-0 font-mono">–</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
