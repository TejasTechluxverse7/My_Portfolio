import React from 'react';
import { GraduationCap } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader } from '../ui/MotionPrimitives';

export function EducationSection() {
  return (
    <section id="education" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          index="10"
          eyebrow="Academic Record"
          title="Education"
          subtitle="Faculty of Technology, University of Delhi and Army Public School, PRTC Bengaluru."
        />

        <div className="relative pl-7 space-y-5 border-l border-[color:var(--border-strong)]">
          {content.education.map((edu, idx) => (
            <div key={edu.id} className="relative lab-card rounded-lg p-5 sm:p-6">
              <span
                aria-hidden="true"
                className={`absolute -left-[35px] top-6 h-3 w-3 rounded-full border-2 border-bg ${
                  idx === 0 ? 'bg-accent' : 'bg-muted'
                }`}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent font-medium">
                  <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {edu.year}
                </span>
                <span className="font-mono text-xs text-muted">{edu.score}</span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">{edu.degree}</h3>
              <p className="text-sm text-accent font-medium mt-0.5">{edu.institution}</p>
              <p className="text-xs font-mono text-muted mt-0.5">{edu.location}</p>

              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {edu.highlights.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-accent font-mono">–</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
