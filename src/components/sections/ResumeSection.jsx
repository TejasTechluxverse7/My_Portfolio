import React from 'react';
import { Download, Printer } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { MagneticButton, SectionHeader } from '../ui/MotionPrimitives';

export function ResumeSection() {
  const { addToast } = usePortfolio();

  return (
    <section id="resume" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-2">
          <div className="flex-1">
            <SectionHeader
              index="11"
              eyebrow="Curriculum Vitae"
              title="Resume & Printable Dossier"
              subtitle="Download the PDF or print a light-paper technical summary."
            />
          </div>

          <div className="flex flex-wrap gap-2.5 mb-10 no-print">
            <MagneticButton
              as="a"
              href={content.resumeUrl}
              download="Tejas_Vilas_Kondhalkar_Resume.pdf"
              onClick={() => addToast('Downloading updated TejasResume_cs.pdf', 'success')}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-mono text-xs font-medium text-accent-ink"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              Download PDF
            </MagneticButton>
            <MagneticButton
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-md border border-[color:var(--border-strong)] bg-surface px-4 py-2 font-mono text-xs font-medium text-ink hover:border-accent"
            >
              <Printer className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
              Print Light CV
            </MagneticButton>
          </div>
        </div>

        <div id="resume-printable" className="lab-card rounded-lg p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[color:var(--border)] pb-5">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">{content.name}</h3>
              <p className="font-mono text-xs text-accent mt-1">{content.headline}</p>
            </div>
            <div className="font-mono text-xs text-muted sm:text-right space-y-0.5">
              <p>{content.location}</p>
              <p>{content.contactEmail}</p>
              <p>LinkedIn · GitHub · LeetCode</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="space-y-4">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1.5">Education</h4>
                <p className="font-semibold text-ink">{content.degree}</p>
                <p className="text-muted">
                  {content.minor} · {content.university} (Expected {content.graduationYear})
                </p>
              </div>
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1.5">Research &amp; Publications</h4>
                <ul className="space-y-1.5 text-muted">
                  {content.publications.map((p) => (
                    <li key={p.id}>
                      <span className="text-ink font-medium">{p.title}</span> — {p.venue} ({p.status})
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1.5">Internships &amp; Fellowship</h4>
                <ul className="space-y-1.5 text-muted">
                  {content.experience.map((e) => (
                    <li key={e.id}>
                      <span className="text-ink font-medium">{e.role}</span> · {e.organization}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1.5">Selected Projects</h4>
                <p className="text-muted leading-relaxed">{content.projects.slice(0, 7).map((p) => p.title).join(' · ')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
