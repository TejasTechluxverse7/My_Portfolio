import React from 'react';
import { Award, Code2, ExternalLink, Linkedin, Medal } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader } from '../ui/MotionPrimitives';

const PILLAR_BADGE = {
  'AI-ML': 'border-purple-500/40 bg-purple-500/15 text-purple-300',
  Wireless: 'border-cyan-400/40 bg-cyan-400/15 text-cyan-300',
  Semiconductors: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeader
            index="08"
            eyebrow="Recognition & Credentials"
            title="Certificates & Achievements Wall"
            subtitle="Fellowships, IEEE authorship, internships (Indian Navy, IIIT-Delhi, SkillCraft), hackathons, Olympiads, and 200+ DSA."
          />

          <a
            href={content.linkedinUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="mb-2 self-start md:self-end inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-semibold text-slate-950 shadow-glow-sm hover:brightness-110 transition-all shrink-0"
          >
            <Linkedin className="h-4 w-4" />
            All Licenses &amp; Certs on LinkedIn
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {content.achievementsAndCerts.map((item) => {
            const Icon = item.kind === 'Coding' ? Code2 : item.kind === 'Certification' ? Award : Medal;
            return (
              <div
                key={item.title}
                className="group rounded-3xl glass-panel-glow p-5 flex flex-col justify-between transition-transform duration-300 hover:scale-[1.03]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${PILLAR_BADGE[item.pillar] || ''}`}>
                      <Icon className="h-3 w-3" />
                      {item.kind}
                    </span>
                    <span className="rounded-full bg-surface-elevated border border-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-ink leading-snug">{item.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-muted">{item.subtitle}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10">
                  {item.url !== '[Add link]' ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                    >
                      {item.url.includes('linkedin.com') ? 'Verify on LinkedIn' : 'View Credential / Proof'}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-muted">Credential: [Add link]</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
