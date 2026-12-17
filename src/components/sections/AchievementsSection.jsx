import React from 'react';
import { Award, Code2, ExternalLink, Medal } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader } from '../ui/MotionPrimitives';

function hasCredentialUrl(url) {
  return Boolean(url && !url.trim().startsWith('[') && !url.includes('linkedin.com'));
}

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <SectionHeader
          index="08"
          eyebrow="Credentials & Honors"
          title="Certificates & Achievements"
          subtitle="Fellowships, IEEE authorship, internships (Indian Navy, IIIT-Delhi, SkillCraft), hackathons, Olympiads, and DSA."
        />

        <div className="lab-card rounded-lg divide-y divide-[color:var(--border)]">
          {content.achievementsAndCerts.map((item, idx) => {
            const Icon = item.kind === 'Coding' ? Code2 : item.kind === 'Certification' ? Award : Medal;
            const showUrl = hasCredentialUrl(item.url);
            const linkLabel = item.url?.includes('github.com')
              ? 'Repo'
              : item.url?.includes('leetcode.com')
                ? 'Profile'
                : 'Credential';

            return (
              <div
                key={item.title}
                className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-center hover:bg-surface-alt/50 transition-colors"
              >
                <div className="md:col-span-3 flex items-center gap-2.5 font-mono text-[11px] text-muted">
                  <span className="text-accent font-semibold">0{idx + 1}</span>
                  <Icon className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                  <span className="uppercase tracking-wider">{item.kind}</span>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-base sm:text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-muted mt-0.5">{item.subtitle}</p>
                </div>

                <div className="md:col-span-3 flex flex-wrap md:justify-end items-center gap-3 font-mono text-xs">
                  <span className="rounded-sm border border-[color:var(--border)] bg-surface-alt px-2.5 py-0.5 text-[10px] text-ink">
                    {item.badge}
                  </span>
                  {showUrl && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-accent editorial-link"
                    >
                      {linkLabel}
                      <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
                    </a>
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
