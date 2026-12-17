import React from 'react';
import { Camera, Compass, GraduationCap, MapPin } from 'lucide-react';
import { content } from '../../data/content';
import { FigureCaption, SectionHeader } from '../ui/MotionPrimitives';

export function AboutSection() {
  return (
    <section id="about" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          eyebrow="Profile & Background"
          title="Engineering Across Physical Hardware & ML"
          subtitle="B.Tech Electronics & Communication Engineering (AI/ML Minor) at Faculty of Technology, University of Delhi."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 cols: Portrait specimen + Currently exploring */}
          <div className="lg:col-span-5 space-y-6">
            <figure>
              <div className="lab-card rounded-lg p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-[color:var(--border)] bg-surface-alt notebook-dots flex flex-col items-center justify-center p-6 text-center">
                  {content.profileImage ? (
                    <img
                      src={content.profileImage}
                      alt={`${content.name} portrait`}
                      className="h-full w-full object-cover rounded-sm"
                      loading="lazy"
                    />
                  ) : (
                    <>
                      <div className="flex h-20 w-20 items-center justify-center rounded-md border border-dashed border-[color:var(--border-strong)] bg-surface mb-3">
                        <span className="font-display text-2xl font-semibold text-accent">{content.monogram}</span>
                      </div>
                      <p className="font-mono text-xs uppercase tracking-widest text-ink font-medium">
                        [Add Photo — Tejas Vilas Kondhalkar]
                      </p>
                      <p className="mt-1 text-xs text-muted max-w-xs">
                        Set <code className="text-accent">profileImage</code> in <code className="text-accent">src/data/content.js</code>.
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 rounded-sm border border-[color:var(--border)] bg-surface px-2.5 py-1 font-mono text-[10px] text-muted">
                        <Camera className="h-3 w-3 text-accent" strokeWidth={1.5} />
                        Portrait Slot
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-3 flex items-center justify-between text-xs font-mono text-muted">
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <MapPin className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                    {content.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <GraduationCap className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                    Class of {content.graduationYear}
                  </span>
                </div>
              </div>
              <FigureCaption fig="Note" text="Faculty of Technology, University of Delhi · Class of 2027." />
            </figure>

            {/* Currently Exploring Notebook Log */}
            <div className="lab-card rounded-lg p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-2.5">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-medium">
                  <Compass className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Currently Exploring
                </span>
                <span className="font-mono text-[10px] text-muted">content.js</span>
              </div>
              <div className="divide-y divide-[color:var(--border)]">
                {content.bio.currentlyExploring.map((item) => (
                  <div key={item.slot} className="py-2.5 first:pt-1 last:pb-0">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent block">
                      {item.slot}
                    </span>
                    <p className="text-xs text-ink mt-0.5 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 7 cols: Research Narrative + Structured Specification Ledger */}
          <div className="lg:col-span-7 space-y-6">
            <div className="lab-card rounded-lg p-6 sm:p-8 space-y-4">
              {content.bio.story.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-ink/90 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {/* Specification Ledger (Varied Asymmetric Table Layout) */}
            <div className="lab-card rounded-lg overflow-hidden">
              <div className="border-b border-[color:var(--border)] bg-surface-alt px-5 py-2.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                Academic &amp; Location Metadata
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[color:var(--border)]">
                <div className="divide-y divide-[color:var(--border)]">
                  {content.bio.bento.slice(0, 3).map((cell) => (
                    <div key={cell.label} className="p-4 flex items-baseline justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{cell.label}</p>
                        <p className="mt-1 font-display text-base font-semibold text-ink">{cell.value}</p>
                      </div>
                      <span className="font-mono text-[11px] text-accent text-right">{cell.sub}</span>
                    </div>
                  ))}
                </div>
                <div className="divide-y divide-[color:var(--border)]">
                  {content.bio.bento.slice(3).map((cell) => (
                    <div key={cell.label} className="p-4 flex items-baseline justify-between gap-3">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{cell.label}</p>
                        <p className="mt-1 font-display text-base font-semibold text-ink">{cell.value}</p>
                      </div>
                      <span className="font-mono text-[11px] text-accent text-right">{cell.sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
