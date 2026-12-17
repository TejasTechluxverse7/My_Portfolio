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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <SectionHeader
            index="10"
            eyebrow="Curriculum Vitae"
            title="Resume Dossier & Print View"
            subtitle="One-click PDF download or printer-ready summary rendered directly from verified resume data."
          />

          <div className="flex flex-wrap gap-2.5 mb-2 no-print">
            <MagneticButton
              as="a"
              href={content.resumeUrl}
              download="Tejas_Vilas_Kondhalkar_Resume.pdf"
              onClick={() => addToast('Downloading Resume PDF', 'success')}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-semibold text-slate-950 shadow-glow-sm"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </MagneticButton>
            <MagneticButton
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full glass-panel-glow px-5 py-2.5 font-mono text-xs font-semibold text-ink hover:text-accent"
            >
              <Printer className="h-4 w-4 text-accent" />
              Print Layout
            </MagneticButton>
          </div>
        </div>

        {/* Printable Engineering Resume Card */}
        <div id="resume-printable" className="rounded-3xl glass-panel-glow p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">{content.name}</h3>
              <p className="font-mono text-xs text-accent mt-1">{content.headline}</p>
            </div>
            <div className="font-mono text-xs text-muted sm:text-right space-y-0.5">
              <p>{content.location}</p>
              <p>{content.contactEmail}</p>
              <p>{content.phone}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            <div className="space-y-4">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Education</h4>
                <p className="font-semibold text-ink">{content.degree}</p>
                <p className="text-muted">
                  {content.minor} · {content.university} ({content.graduationYear}) · {content.cgpa}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Publications</h4>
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
                <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">2026 Internships &amp; Fellowship</h4>
                <ul className="space-y-1.5 text-muted">
                  {content.experience.map((e) => (
                    <li key={e.id}>
                      <span className="text-ink font-medium">{e.role}</span> · {e.organization}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">Core Projects</h4>
                <p className="text-muted">
                  {content.projects.map((p) => p.title).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
