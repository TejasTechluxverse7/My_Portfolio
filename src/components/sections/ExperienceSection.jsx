import React from 'react';
import { Award, Briefcase, ExternalLink, FileText, Trophy } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader, TiltCard } from '../ui/MotionPrimitives';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-14">
        <div>
          <SectionHeader
            index="07"
            eyebrow="Experience, Research & Recognition"
            title="Internships, Publications & Achievements"
            subtitle="Naval IPMS architectures, IIIT-Delhi post-quantum vehicular research, Samsung ISWDP silicon TCAD, and peer-reviewed publications."
          />

          {/* Experience Timeline */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {content.experience.map((exp) => (
              <TiltCard key={exp.id} maxTilt={4} className="rounded-3xl glass-panel-glow p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 border border-accent/35 px-3 py-0.5 font-mono text-[10px] text-accent">
                      <Briefcase className="h-3 w-3" />
                      {exp.type}
                    </span>
                    <span className="font-mono text-xs text-muted">{exp.period}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink">{exp.role}</h3>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-accent">{exp.organization}</p>

                  <ul className="mt-4 space-y-2 text-xs sm:text-sm text-muted">
                    {exp.bullets.map((b) => (
                      <li key={b} className="flex gap-2 leading-relaxed">
                        <span className="text-accent shrink-0">▹</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div className="space-y-5">
          <h3 className="font-display text-2xl font-bold text-ink flex items-center gap-2.5">
            <FileText className="h-5 w-5 text-accent" />
            Research Publications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.publications.map((pub) => (
              <TiltCard key={pub.id} maxTilt={4} className="rounded-3xl glass-panel-glow p-6">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold border ${
                      pub.status === 'Published'
                        ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                        : 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    {pub.status}
                  </span>
                  <span className="font-mono text-xs text-muted">{pub.date}</span>
                </div>
                <h4 className="font-display text-base sm:text-lg font-bold text-ink leading-snug">{pub.title}</h4>
                <p className="mt-2 text-xs text-muted">{pub.authors}</p>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">{pub.venue}</span>
                  {pub.url !== '[Add link]' ? (
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 font-mono text-xs text-ink hover:text-accent"
                    >
                      Paper <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-muted">[Add link]</span>
                  )}
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Certifications Wall + Achievements */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-2xl font-bold text-ink flex items-center gap-2.5">
              <Award className="h-5 w-5 text-accent" />
              Certifications &amp; Fellowships
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {content.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="group rounded-2xl glass-panel-glow p-4 hover:scale-[1.03] transition-transform"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-accent mb-2">
                    <span>{cert.category}</span>
                    <span>{cert.year}</span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-ink leading-snug">{cert.title}</h4>
                  <p className="mt-1 text-xs text-muted">{cert.issuer}</p>
                  <div className="mt-3 pt-2 border-t border-white/10">
                    {cert.credentialUrl !== '[Add link]' ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-accent hover:underline"
                      >
                        Verify Credential <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] text-muted">Credential: [Add link]</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-2xl font-bold text-ink flex items-center gap-2.5">
              <Trophy className="h-5 w-5 text-accent" />
              Honors &amp; Achievements
            </h3>
            <div className="space-y-2.5">
              {content.achievements.map((ach) => (
                <div key={ach.title} className="rounded-2xl glass-panel-glow px-4 py-3.5 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-display text-sm font-bold text-ink">{ach.title}</h4>
                    <p className="text-xs text-muted mt-0.5">{ach.detail}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-accent/15 border border-accent/40 px-3 py-1 font-mono text-[10px] font-semibold text-accent">
                    {ach.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
