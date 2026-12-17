import React from 'react';
import { motion } from 'framer-motion';
import { BookMarked, Cpu, GraduationCap } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader, TiltCard } from '../ui/MotionPrimitives';

export function EducationSection() {
  return (
    <section id="education" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="06"
          eyebrow="Academic Foundation"
          title="Education & Core Coursework"
          subtitle="Electronics & Communication Engineering paired with an AI/ML minor at University of Delhi."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Vertical Glowing Timeline */}
          <div className="lg:col-span-7 relative pl-8 space-y-6">
            <motion.div
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top' }}
              className="absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-accent via-accent-2 to-transparent"
            />

            {content.education.map((edu, idx) => (
              <div key={edu.id} className="relative rounded-3xl glass-panel-glow p-5 sm:p-6">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[27px] top-6 h-4 w-4 rounded-full border-2 border-bg ${
                    idx === 0 ? 'bg-accent shadow-glow-sm' : 'bg-accent-2'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 border border-accent/35 px-3 py-0.5 font-mono text-xs text-accent">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {edu.year}
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink">{edu.score}</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-ink">{edu.degree}</h3>
                <p className="text-sm text-accent/90 font-medium mt-0.5">{edu.institution}</p>
                <p className="text-xs font-mono text-muted mt-0.5">{edu.location}</p>

                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {edu.highlights.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-accent">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Coursework Chips + Why ECE + AI/ML Note */}
          <div className="lg:col-span-5 space-y-5">
            <TiltCard maxTilt={5} className="rounded-3xl glass-panel-glow p-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent mb-3">
                <BookMarked className="h-4 w-4" />
                <span>Relevant Coursework</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {content.coursework.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-white/15 bg-surface/70 px-3.5 py-1.5 font-mono text-xs text-ink hover:border-accent/60 transition-colors"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </TiltCard>

            <TiltCard maxTilt={5} className="rounded-3xl glass-panel-glow p-6 border-accent/35">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent mb-2.5">
                <Cpu className="h-4 w-4" />
                <span>Why ECE + AI/ML?</span>
              </div>
              <p className="text-sm sm:text-base text-ink/90 leading-relaxed">{content.bio.whyEceAndAi}</p>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
