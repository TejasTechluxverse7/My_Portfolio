import React from 'react';
import { Camera, Compass, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { content } from '../../data/content';
import { MaskReveal, SectionHeader, TiltCard, WordReveal } from '../ui/MotionPrimitives';

export function AboutSection() {
  return (
    <section id="about" className="relative py-18 sm:py-22 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          eyebrow="About"
          title="Connecting Wireless, Silicon & Intelligence"
          subtitle="B.Tech Electronics & Communication Engineering (AI/ML Minor) at Faculty of Technology, University of Delhi."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Tilt Photo Frame + Currently Exploring */}
          <div className="lg:col-span-5 space-y-5">
            <MaskReveal>
              <TiltCard className="rounded-3xl glass-panel-glow p-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-surface-elevated/70 flex flex-col items-center justify-center p-6 text-center">
                  {content.profileImage ? (
                    <img
                      src={content.profileImage}
                      alt={`${content.name} portrait`}
                      className="h-full w-full object-cover rounded-xl"
                      loading="lazy"
                    />
                  ) : (
                    <>
                      <div className="pcb-grid-bg absolute inset-0 opacity-60" />
                      <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed border-accent/60 bg-bg/70 mb-4 shadow-glow-sm">
                        <span className="font-display text-2xl font-bold text-accent">{content.monogram}</span>
                      </div>
                      <p className="relative z-10 font-mono text-xs uppercase tracking-widest text-ink font-semibold">
                        [Add Photo — Tejas Vilas Kondhalkar]
                      </p>
                      <p className="relative z-10 mt-1 text-xs text-muted max-w-xs">
                        Update <code className="text-accent">profileImage</code> in <code className="text-accent">src/data/content.js</code>.
                      </p>
                      <span className="relative z-10 mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent/15 border border-accent/35 px-3 py-1 font-mono text-[10px] text-accent">
                        <Camera className="h-3 w-3" />
                        3D Tilt Photo Card
                      </span>
                    </>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs font-mono text-muted">
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    {content.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-ink">
                    <GraduationCap className="h-3.5 w-3.5 text-accent" />
                    Class of {content.graduationYear}
                  </span>
                </div>
              </TiltCard>
            </MaskReveal>

            {/* Currently Exploring Widget [fill in] */}
            <div className="rounded-3xl glass-panel-glow p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  <Compass className="h-3.5 w-3.5" />
                  Currently Exploring
                </span>
                <span className="font-mono text-[10px] text-muted">Editable in content.js</span>
              </div>
              <div className="space-y-2">
                {content.bio.currentlyExploring.map((item) => (
                  <div key={item.slot} className="rounded-2xl border border-white/10 bg-surface/60 px-3.5 py-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-accent block">
                      {item.slot}
                    </span>
                    <p className="text-xs text-ink/90 mt-0.5">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Story + Bento Cards */}
          <div className="lg:col-span-7 space-y-5">
            <div className="rounded-3xl glass-panel-glow p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Engineering Story</span>
              </div>
              {content.bio.story.map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-ink/90 leading-relaxed">
                  <WordReveal text={para} />
                </p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {content.bio.bento.map((cell) => (
                <TiltCard key={cell.label} maxTilt={5} className="rounded-2xl glass-panel-glow p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted">{cell.label}</p>
                  <p className="mt-1.5 font-display text-sm sm:text-base font-bold text-ink">{cell.value}</p>
                  <p className="mt-0.5 text-xs text-accent">{cell.sub}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
