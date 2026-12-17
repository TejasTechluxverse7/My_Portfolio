import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Quote, X } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader, TiltCard } from '../ui/MotionPrimitives';

export function BlogAndTestimonialsSection() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const activeTestimonial = content.testimonials[testimonialIdx];

  return (
    <section id="notes" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Blog / Technical Notes */}
        <div>
          <SectionHeader
            index="09"
            eyebrow="Technical Notes & Logs"
            title="Engineering Notes (Draft Slots)"
            subtitle="Structured slots ready for technical write-ups editable directly in src/data/content.js."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {content.blog.map((post) => (
              <TiltCard
                key={post.id}
                onClick={() => setSelectedPost(post)}
                className="cursor-pointer rounded-3xl glass-panel-glow p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-accent mb-3">
                    <span>{post.date}</span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink leading-snug">{post.title}</h3>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">{post.summary}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <span key={t} className="rounded-full bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink/90">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-accent">
                    <BookOpen className="h-3.5 w-3.5" />
                    Read
                  </span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>

        {/* Testimonials / Recommendations Slider */}
        <div className="rounded-3xl glass-panel-glow p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Recommendations (Placeholders)
              </span>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink">
                Mentor &amp; Collaborator Notes
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous recommendation"
                onClick={() => setTestimonialIdx((i) => (i - 1 + content.testimonials.length) % content.testimonials.length)}
                className="flex h-9 w-9 items-center justify-center rounded-full glass-panel text-ink hover:text-accent"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next recommendation"
                onClick={() => setTestimonialIdx((i) => (i + 1) % content.testimonials.length)}
                className="flex h-9 w-9 items-center justify-center rounded-full glass-panel text-ink hover:text-accent"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={activeTestimonial.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="space-y-4"
            >
              <Quote className="h-8 w-8 text-accent/50" />
              <p className="text-base sm:text-xl font-medium text-ink/90 leading-relaxed max-w-4xl">
                {activeTestimonial.quote}
              </p>
              <footer className="pt-2">
                <p className="font-display font-bold text-ink">{activeTestimonial.name}</p>
                <p className="font-mono text-xs text-accent">
                  {activeTestimonial.role} · {activeTestimonial.context}
                </p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </div>

      {/* Note Preview Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPost(null)}
            className="fixed inset-0 z-[105] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-3xl glass-panel-glow p-6 sm:p-8 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs text-accent">
                    {selectedPost.date} · {selectedPost.readingTime}
                  </span>
                  <h4 className="mt-1 font-display text-xl font-bold text-ink">{selectedPost.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  aria-label="Close note preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full glass-panel text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm text-ink/90 leading-relaxed">{selectedPost.summary}</p>
              <div className="rounded-2xl border border-white/10 bg-surface/65 p-4 font-mono text-xs text-muted leading-relaxed">
                {selectedPost.body}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
