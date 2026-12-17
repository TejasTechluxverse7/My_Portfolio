import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  ExternalLink,
  Github,
  Grid,
  Layers,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../ui/MotionPrimitives';
import { labAudio } from '../../utils/sound';

const FILTERS = ['All', 'Electronics', 'AI-ML', 'Embedded', 'Web'];

function ProjectSchematicArt({ project }) {
  return (
    <div className="relative h-44 sm:h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#081020] flex flex-col items-center justify-center p-4">
      <div className="pcb-grid-bg absolute inset-0 opacity-70" />
      <svg viewBox="0 0 320 120" className="relative z-10 w-full max-w-[260px] h-24 text-accent" aria-hidden="true">
        {project.architecture.nodes.slice(0, 4).map((node, idx) => {
          const x = 14 + idx * 78;
          return (
            <g key={node}>
              <rect
                x={x}
                y="34"
                width="62"
                height="48"
                rx="8"
                fill="rgba(13, 20, 36, 0.92)"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx={x + 31} cy="48" r="4" fill="rgb(var(--accent-2-rgb))" />
              <text
                x={x + 31}
                y="68"
                textAnchor="middle"
                fill="#cbd5e1"
                fontSize="7.2"
                fontFamily="monospace"
              >
                {node.split(' ')[0].slice(0, 9)}
              </text>
              {idx < project.architecture.nodes.length - 1 && (
                <path
                  d={`M ${x + 62} 58 L ${x + 78} 58`}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="3 2"
                />
              )}
            </g>
          );
        })}
      </svg>
      <div className="relative z-10 mt-1 flex items-center gap-2 font-mono text-[10px] text-muted">
        <span className="rounded bg-white/5 px-1.5 py-0.5 border border-white/10">
          {project.image === '[Add image]' ? '[Add image] · Live Architecture Preview' : 'Schematic Preview'}
        </span>
      </div>
    </div>
  );
}

function BeforeAfterComparison({ data }) {
  const [slider, setSlider] = useState(56);

  return (
    <div className="rounded-2xl border border-accent/30 bg-surface/65 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider text-accent flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          {data.title} (Drag Slider)
        </span>
        <span className="font-mono text-[11px] text-muted">Split: {slider}%</span>
      </div>

      <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 select-none bg-[#06131c]">
        {/* After Layer (Right / Full Base) */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-cyan-950 to-emerald-950 p-4 flex flex-col justify-between items-end text-right">
          <span className="rounded-full bg-emerald-400/20 border border-emerald-400/40 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
            AFTER // {data.afterLabel}
          </span>
          <div className="w-[46%] ml-auto">
            <p className="font-display text-sm sm:text-base font-bold text-white leading-snug">{data.afterStat}</p>
            <p className="text-[11px] sm:text-xs text-cyan-100/80 mt-1">{data.afterSummary}</p>
          </div>
        </div>

        {/* Before Layer (Clipped Left) */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#2a121b] to-slate-950 p-4 flex flex-col justify-between items-start text-left"
          style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
        >
          <span className="rounded-full bg-rose-500/20 border border-rose-400/40 px-2.5 py-0.5 font-mono text-[10px] text-rose-300">
            BEFORE // {data.beforeLabel}
          </span>
          <div className="w-[46%]">
            <p className="font-display text-sm sm:text-base font-bold text-slate-100 leading-snug">{data.beforeStat}</p>
            <p className="text-[11px] sm:text-xs text-slate-300/85 mt-1">{data.beforeSummary}</p>
          </div>
        </div>

        {/* Divider Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-accent shadow-glow"
          style={{ left: `${slider}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-7 w-7 rounded-full bg-accent text-slate-950 flex items-center justify-center font-mono text-xs font-bold shadow-lg">
            ↔
          </div>
        </div>

        <input
          type="range"
          min="10"
          max="90"
          value={slider}
          aria-label="Compare baseline before and ML-optimized after results"
          onChange={(e) => setSlider(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { projectFilter, setProjectFilter, selectedProjectId, setSelectedProjectId } = usePortfolio();
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState('coverflow'); // coverflow | grid

  const filtered = useMemo(() => {
    if (projectFilter === 'All') return content.projects;
    return content.projects.filter((p) => p.categories.includes(projectFilter));
  }, [projectFilter]);

  useEffect(() => {
    setActiveIndex(0);
  }, [projectFilter]);

  const activeProjectModal = useMemo(
    () => content.projects.find((p) => p.id === selectedProjectId) || null,
    [selectedProjectId]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (selectedProjectId && e.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProjectId, setSelectedProjectId]);

  const stepCarousel = (delta) => {
    if (filtered.length === 0) return;
    labAudio.playClick(640);
    setActiveIndex((prev) => (prev + delta + filtered.length) % filtered.length);
  };

  return (
    <section id="projects" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeader
            index="04"
            eyebrow="Selected Engineering Work"
            title="3D Coverflow Projects & Case Studies"
            subtitle="Hardware + AI prototypes, hybrid V2V communication research, NLP auditing, and predictive ML systems."
          />

          {/* View Mode Switch */}
          <div className="flex items-center gap-2 self-start md:self-end mb-2 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('coverflow')}
              className={`whitespace-nowrap inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs border transition-colors ${
                viewMode === 'coverflow'
                  ? 'border-accent bg-accent/15 text-ink'
                  : 'border-white/10 text-muted hover:text-ink'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              3D Coverflow
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`whitespace-nowrap inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs border transition-colors ${
                viewMode === 'grid'
                  ? 'border-accent bg-accent/15 text-ink'
                  : 'border-white/10 text-muted hover:text-ink'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              Grid View
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Filter projects by domain">
          {FILTERS.map((cat) => {
            const active = projectFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  labAudio.playClick(690);
                  setProjectFilter(cat);
                }}
                className={`rounded-full px-4 py-1.5 font-mono text-xs transition-all border ${
                  active
                    ? 'border-accent bg-accent text-slate-950 font-semibold shadow-glow-sm'
                    : 'glass-panel border-white/10 text-muted hover:text-ink hover:border-accent/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3D Coverflow Carousel */}
        {viewMode === 'coverflow' ? (
          <div className="relative">
            <div
              className="relative h-[470px] sm:h-[490px] w-full flex items-center justify-center overflow-hidden"
              style={{ perspective: '1400px' }}
            >
              {filtered.map((proj, idx) => {
                const offset = idx - activeIndex;
                const absOffset = Math.abs(offset);
                if (absOffset > 2) return null;

                const isCenter = offset === 0;
                const translateX = offset * (typeof window !== 'undefined' && window.innerWidth < 640 ? 220 : 300);
                const translateZ = -absOffset * 165;
                const rotateY = offset * -24;
                const scale = isCenter ? 1 : 0.86;
                const opacity = isCenter ? 1 : Math.max(0.32, 0.72 - absOffset * 0.22);

                return (
                  <motion.article
                    key={proj.id}
                    onClick={() => {
                      if (!isCenter) setActiveIndex(idx);
                      else setSelectedProjectId(proj.id);
                    }}
                    animate={{
                      x: translateX,
                      z: translateZ,
                      rotateY,
                      scale,
                      opacity,
                    }}
                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                    style={{
                      transformStyle: 'preserve-3d',
                      zIndex: 20 - absOffset,
                    }}
                    className={`absolute w-[310px] sm:w-[410px] cursor-pointer rounded-3xl glass-panel-glow p-5 flex flex-col justify-between ${
                      isCenter ? 'ring-1 ring-accent/50 shadow-glow' : ''
                    }`}
                  >
                    <div>
                      {proj.image && proj.image !== '[Add image]' ? (
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="h-44 sm:h-48 w-full object-cover rounded-2xl border border-white/10"
                          loading="lazy"
                        />
                      ) : (
                        <ProjectSchematicArt project={proj} />
                      )}

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-accent">
                          {proj.categories.join(' · ')}
                        </span>
                        <span className="font-mono text-xs text-muted">{proj.year}</span>
                      </div>

                      <h3 className="mt-1.5 font-display text-lg sm:text-xl font-bold text-ink">{proj.title}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-muted line-clamp-2">{proj.subtitle}</p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {proj.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-surface-elevated/80 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-ink/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                      {proj.githubUrl && proj.githubUrl !== '[Add link]' ? (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-accent transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Source
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-muted">[Add link]</span>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProjectId(proj.id);
                        }}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent hover:underline"
                      >
                        Case Study
                        <ExternalLink className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Subtle Coverflow Floor Reflection */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-8 left-4 right-4 h-7 rounded-full bg-accent/15 blur-xl"
                    />
                  </motion.article>
                );
              })}
            </div>

            {/* Coverflow Controls */}
            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous project"
                className="flex h-10 w-10 items-center justify-center rounded-full glass-panel-glow text-ink hover:text-accent"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                {filtered.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Select ${p.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex ? 'w-7 bg-accent' : 'w-2 bg-white/25 hover:bg-white/45'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label="Next project"
                className="flex h-10 w-10 items-center justify-center rounded-full glass-panel-glow text-ink hover:text-accent"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((proj) => (
              <article
                key={proj.id}
                onClick={() => setSelectedProjectId(proj.id)}
                className="cursor-pointer rounded-3xl glass-panel-glow p-5 flex flex-col justify-between hover:-translate-y-1 transition-transform"
              >
                <div>
                  <ProjectSchematicArt project={proj} />
                  <div className="mt-4 flex items-center justify-between text-xs font-mono">
                    <span className="text-accent">{proj.categories.join(' · ')}</span>
                    <span className="text-muted">{proj.year}</span>
                  </div>
                  <h3 className="mt-1 font-display text-lg font-bold text-ink">{proj.title}</h3>
                  <p className="mt-1 text-xs text-muted">{proj.subtitle}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {proj.tags.map((t) => (
                      <span key={t} className="rounded-full bg-surface-elevated px-2.5 py-0.5 font-mono text-[10px] text-ink/90">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between font-mono text-xs">
                  <span className="text-muted">
                    {proj.githubUrl !== '[Add link]' ? 'GitHub Repo Linked' : '[Add link]'}
                  </span>
                  <span className="text-accent font-semibold">Open Details →</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Cinematic Case Study Modal */}
      <AnimatePresence>
        {activeProjectModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProjectModal.title} case study`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-[105] flex items-center justify-center bg-black/75 backdrop-blur-md p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl glass-panel-glow p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    {activeProjectModal.year} // {activeProjectModal.categories.join(' · ')}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink">
                    {activeProjectModal.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{activeProjectModal.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label="Close project case study"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full glass-panel text-ink hover:text-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeProjectModal.metrics.map((m) => (
                  <div key={m.label} className="rounded-2xl border border-white/10 bg-surface/65 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{m.label}</p>
                    <p className="mt-1 font-display text-lg font-bold text-accent">{m.value}</p>
                  </div>
                ))}
              </div>

              {/* Optional Before / After Slider */}
              {activeProjectModal.beforeAfter && (
                <BeforeAfterComparison data={activeProjectModal.beforeAfter} />
              )}

              {/* Architecture Pipeline Diagram */}
              <div className="rounded-2xl border border-white/10 bg-surface/65 p-4">
                <p className="font-mono text-[11px] uppercase tracking-widest text-accent mb-3 flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5" />
                  System Architecture Flow
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
                  {activeProjectModal.architecture.nodes.map((node, i) => (
                    <React.Fragment key={node}>
                      <div className="flex-1 rounded-xl border border-accent/30 bg-bg/70 p-2.5 text-center font-mono text-[11px] text-ink">
                        {node}
                      </div>
                      {i < activeProjectModal.architecture.nodes.length - 1 && (
                        <span className="self-center font-mono text-accent rotate-90 sm:rotate-0">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Problem / Approach / Results / Learnings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-2xl border border-white/10 bg-surface/50 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent mb-1.5">Problem</h4>
                  <p className="text-ink/90 leading-relaxed">{activeProjectModal.problem}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-surface/50 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent mb-1.5">Approach</h4>
                  <p className="text-ink/90 leading-relaxed">{activeProjectModal.approach}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-surface/50 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-400 mb-1.5">Results</h4>
                  <p className="text-ink/90 leading-relaxed">{activeProjectModal.results}</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-surface/50 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-amber-400 mb-1.5">Engineering Learnings</h4>
                  <p className="text-ink/90 leading-relaxed">{activeProjectModal.learnings}</p>
                </div>
              </div>

              {/* Stack + Action Links */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {activeProjectModal.stack.map((tech) => (
                    <span key={tech} className="rounded-full bg-accent/10 border border-accent/30 px-3 py-1 font-mono text-xs text-ink">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  {activeProjectModal.githubUrl !== '[Add link]' ? (
                    <a
                      href={activeProjectModal.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-mono text-xs font-semibold text-slate-950"
                    >
                      <Github className="h-4 w-4" />
                      View GitHub Repo
                    </a>
                  ) : (
                    <span className="rounded-full border border-white/15 px-4 py-2 font-mono text-xs text-muted">
                      GitHub: [Add link]
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
