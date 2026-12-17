import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Cpu, Database, ExternalLink, Github, Grid, Layers, SlidersHorizontal, X } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { useThemeTokens } from '../../hooks/useThemeTokens';
import { SectionHeader } from '../ui/MotionPrimitives';
import { labAudio } from '../../utils/sound';

const FILTERS = ['All', 'AI-ML', 'Wireless', 'Semiconductors', 'Web / Tools'];

const hasRealUrl = (url) => Boolean(url && !url.trim().startsWith('['));

function ProjectDiagramThumb({ project }) {
  const tokens = useThemeTokens();
  const nodes = project.stack.slice(0, 4);

  return (
    <svg viewBox="0 0 320 96" className="w-full h-24 rounded-md border border-[color:var(--border)] bg-surface-alt" aria-hidden="true">
      <line x1="16" y1="48" x2="304" y2="48" stroke={tokens.border} strokeWidth="1" strokeDasharray="3 3" />
      {nodes.map((tech, idx) => {
        const x = 14 + idx * 76;
        return (
          <g key={tech}>
            <rect x={x} y="24" width="64" height="48" rx="4" fill={tokens.surface} stroke={tokens.ink} strokeWidth="1" />
            <circle cx={x + 32} cy="37" r="3" fill={tokens.accent} />
            <text x={x + 32} y="56" textAnchor="middle" fill={tokens.ink} fontSize="8" fontFamily="monospace">
              {tech.split(' ')[0].slice(0, 9)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function BeforeAfterComparison({ data }) {
  const [slider, setSlider] = useState(54);

  return (
    <div className="rounded-md border border-[color:var(--border)] bg-surface-alt p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs uppercase tracking-wider text-accent flex items-center gap-1.5">
          <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
          {data.title}
        </span>
        <span className="font-mono text-[11px] text-muted">Split: {slider}%</span>
      </div>

      <div className="relative h-40 w-full overflow-hidden rounded-md border border-[color:var(--border)] select-none bg-surface">
        <div className="absolute inset-0 bg-surface p-4 flex flex-col justify-between items-end text-right">
          <span className="rounded-sm border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[10px] text-accent font-medium">
            AFTER // {data.afterLabel}
          </span>
          <div className="w-[46%] ml-auto">
            <p className="font-display text-sm sm:text-base font-semibold text-ink leading-snug">{data.afterStat}</p>
            <p className="text-[11px] sm:text-xs text-muted mt-1">{data.afterSummary}</p>
          </div>
        </div>

        <div
          className="absolute inset-0 bg-surface-alt p-4 flex flex-col justify-between items-start text-left"
          style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
        >
          <span className="rounded-sm border border-[color:var(--border-strong)] bg-surface px-2 py-0.5 font-mono text-[10px] text-muted font-medium">
            BEFORE // {data.beforeLabel}
          </span>
          <div className="w-[46%]">
            <p className="font-display text-sm sm:text-base font-semibold text-ink leading-snug">{data.beforeStat}</p>
            <p className="text-[11px] sm:text-xs text-muted mt-1">{data.beforeSummary}</p>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-accent"
          style={{ left: `${slider}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 h-7 w-7 rounded-full border border-accent bg-surface text-accent flex items-center justify-center font-mono text-xs font-semibold">
            ↔
          </div>
        </div>

        <input
          type="range"
          min="10"
          max="90"
          value={slider}
          aria-label="Compare baseline and ML-optimized utility"
          onChange={(e) => setSlider(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const { projectFilter, setProjectFilter, selectedProjectId, setSelectedProjectId, jumpToLabTool } = usePortfolio();
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState('editorial'); // editorial (asymmetric 12-col) | coverflow
  const [showMore, setShowMore] = useState(false);

  const filteredAll = useMemo(() => {
    if (projectFilter === 'All') return content.projects;
    return content.projects.filter((p) => p.categories.includes(projectFilter));
  }, [projectFilter]);

  const hiddenMoreProjects = useMemo(
    () => (projectFilter === 'All' ? filteredAll.filter((p) => !p.featured) : []),
    [projectFilter, filteredAll]
  );

  const filtered = useMemo(() => {
    if (projectFilter === 'All' && !showMore) {
      return filteredAll.filter((p) => p.featured);
    }
    return filteredAll;
  }, [projectFilter, filteredAll, showMore]);

  useEffect(() => {
    setActiveIndex(0);
  }, [projectFilter]);

  const activeProjectModal = useMemo(
    () => content.projects.find((p) => p.id === selectedProjectId) || null,
    [selectedProjectId]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (selectedProjectId && e.key === 'Escape') setSelectedProjectId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProjectId, setSelectedProjectId]);

  const stepCarousel = (delta) => {
    if (filtered.length === 0) return;
    labAudio.playClick(620);
    setActiveIndex((prev) => (prev + delta + filtered.length) % filtered.length);
  };

  return (
    <section id="projects" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
          <div className="flex-1">
            <SectionHeader
              index="05"
              eyebrow="Case-Study Index"
              title="Builds, Research Systems & TCAD"
              subtitle="Featured builds across hybrid RF–VLC, post-quantum V2X, Li-Fi/Wi-Fi, biomedical ML, vision safety, gas sensing, and ISWDP TCAD work."
            />
          </div>

          <div className="flex items-center gap-2 self-start md:self-end mb-10 shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('editorial')}
              className={`whitespace-nowrap inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs border transition-colors ${
                viewMode === 'editorial'
                  ? 'border-accent bg-accent text-accent-ink font-medium'
                  : 'border-[color:var(--border)] bg-surface text-muted hover:text-ink'
              }`}
            >
              <Grid className="h-3.5 w-3.5" strokeWidth={1.5} />
              Editorial Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('coverflow')}
              className={`whitespace-nowrap inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 font-mono text-xs border transition-colors ${
                viewMode === 'coverflow'
                  ? 'border-accent bg-accent text-accent-ink font-medium'
                  : 'border-[color:var(--border)] bg-surface text-muted hover:text-ink'
              }`}
            >
              <Layers className="h-3.5 w-3.5" strokeWidth={1.5} />
              3D Coverflow
            </button>
          </div>
        </div>

        {/* Pillar Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8" role="tablist" aria-label="Filter projects by pillar">
          {FILTERS.map((cat) => {
            const active = projectFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  labAudio.playClick(650);
                  setProjectFilter(cat);
                }}
                className={`rounded-sm px-3.5 py-1.5 font-mono text-xs border transition-colors duration-200 ${
                  active
                    ? 'border-accent bg-accent text-accent-ink font-medium'
                    : 'border-[color:var(--border)] bg-surface text-muted hover:text-ink hover:border-[color:var(--border-strong)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {viewMode === 'editorial' ? (
          <>
          {/* Asymmetric 12-Col Mixed Card Sizes */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {filtered.map((proj, idx) => {
              // Vary card spans intentionally: top 2 featured span 7 + 5, subsequent alternate 6/6 or 4/4/4
              const spanClass =
                idx === 0 && filtered.length >= 2
                  ? 'md:col-span-7'
                  : idx === 1 && filtered.length >= 2
                    ? 'md:col-span-5'
                    : idx % 5 === 2 || idx % 5 === 3
                      ? 'md:col-span-6'
                      : 'md:col-span-4';

              return (
                <article
                  key={proj.id}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`${spanClass} cursor-pointer lab-card lab-card-interactive rounded-lg p-5 sm:p-6 flex flex-col justify-between`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-accent uppercase tracking-wider">{proj.categories.join(' · ')}</span>
                      <span className="text-muted">{proj.year}</span>
                    </div>

                    {idx < 2 && <ProjectDiagramThumb project={proj} />}

                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">{proj.title}</h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">{proj.subtitle}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-sm border border-[color:var(--border)] bg-surface-alt px-2 py-0.5 font-mono text-[10px] text-ink/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[color:var(--border)] flex items-center justify-between font-mono text-xs">
                    {hasRealUrl(proj.githubUrl) ? (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-muted hover:text-accent editorial-link"
                      >
                        <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                        GitHub
                      </a>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 text-accent font-medium">
                      Abstract
                      <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          {projectFilter === 'All' && hiddenMoreProjects.length > 0 && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  labAudio.playClick(640);
                  setShowMore((v) => !v);
                }}
                className="inline-flex items-center gap-2 rounded-md border border-[color:var(--border-strong)] bg-surface px-5 py-2.5 font-mono text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                {showMore ? (
                  <>
                    <ChevronUp className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                    Show top 6 featured only
                  </>
                ) : (
                  <>
                    <ChevronDown className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                    More projects ({hiddenMoreProjects.length})
                  </>
                )}
              </button>
            </div>
          )}

          {projectFilter === 'Semiconductors' && (
            <div className="mt-6 lab-card rounded-lg p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 bg-surface-alt/50">
              <div className="flex items-start gap-3">
                <Cpu className="h-5 w-5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="font-mono text-xs font-semibold text-ink">
                    Interactive Semiconductor &amp; TCAD Browser Workbench
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    Explore the analytical MOSFET I–V square-law curve tracer, PN-junction energy band diagram, and CMOS VTC curve live in The Lab.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => jumpToLabTool('semiconductors')}
                className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 font-mono text-xs font-medium text-accent-ink hover:opacity-90"
              >
                Launch Semiconductor Lab
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>
          )}
        </>
        ) : (
          /* 3D Coverflow View */
          <div className="relative">
            <div className="relative h-[430px] w-full flex items-center justify-center overflow-hidden" style={{ perspective: '1400px' }}>
              {filtered.map((proj, idx) => {
                const offset = idx - activeIndex;
                const absOffset = Math.abs(offset);
                if (absOffset > 2) return null;
                const isCenter = offset === 0;

                return (
                  <motion.article
                    key={proj.id}
                    onClick={() => (!isCenter ? setActiveIndex(idx) : setSelectedProjectId(proj.id))}
                    animate={{
                      x: offset * (typeof window !== 'undefined' && window.innerWidth < 640 ? 220 : 300),
                      z: -absOffset * 165,
                      rotateY: offset * -22,
                      scale: isCenter ? 1 : 0.86,
                      opacity: isCenter ? 1 : Math.max(0.35, 0.72 - absOffset * 0.2),
                    }}
                    transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                    style={{ transformStyle: 'preserve-3d', zIndex: 20 - absOffset }}
                    className={`absolute w-[310px] sm:w-[400px] cursor-pointer lab-card rounded-lg p-5 flex flex-col justify-between ${
                      isCenter ? 'border-accent' : ''
                    }`}
                  >
                    <div className="space-y-3">
                      <ProjectDiagramThumb project={proj} />
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="uppercase tracking-wider text-accent">{proj.categories.join(' · ')}</span>
                        <span className="text-muted">{proj.year}</span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">{proj.title}</h3>
                      <p className="text-xs sm:text-sm text-muted line-clamp-3">{proj.subtitle}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-[color:var(--border)] flex items-center justify-between font-mono text-xs">
                      <span className="text-muted">{hasRealUrl(proj.githubUrl) ? 'GitHub Linked' : ''}</span>
                      <span className="text-accent font-medium">Read Abstract →</span>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous project"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--border)] bg-surface text-ink hover:border-accent"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <span className="font-mono text-xs text-muted tabular-nums">
                {activeIndex + 1} / {filtered.length}
              </span>
              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label="Next project"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--border)] bg-surface text-ink hover:border-accent"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Case-Study Abstract Modal */}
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
            className="fixed inset-0 z-[105] flex items-center justify-center bg-black/55 p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto lab-card rounded-lg p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[color:var(--border)] pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {activeProjectModal.year} // {activeProjectModal.categories.join(' · ')}
                  </span>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-ink">{activeProjectModal.title}</h3>
                  <p className="mt-1 text-sm text-muted">{activeProjectModal.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label="Close case study"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[color:var(--border)] bg-surface-alt text-ink hover:border-accent"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeProjectModal.metrics.map((m) => (
                  <div key={m.label} className="rounded-md border border-[color:var(--border)] bg-surface-alt p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted">{m.label}</p>
                    <p className="mt-1 font-display text-lg font-semibold text-accent">{m.value}</p>
                  </div>
                ))}
              </div>

              {((activeProjectModal.dataSource && !activeProjectModal.dataSource.trim().startsWith('[')) ||
                (activeProjectModal.datasetScope && !activeProjectModal.datasetScope.trim().startsWith('['))) && (
                <div className="rounded-md border border-[color:var(--border)] bg-surface-alt p-4 space-y-1.5">
                  <h4 className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                    <Database className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Data Source &amp; Scope
                  </h4>
                  {activeProjectModal.dataSource && !activeProjectModal.dataSource.trim().startsWith('[') && (
                    <p className="text-xs sm:text-sm text-ink/90 leading-relaxed">{activeProjectModal.dataSource}</p>
                  )}
                  {activeProjectModal.datasetScope && !activeProjectModal.datasetScope.trim().startsWith('[') && (
                    <p className="font-mono text-xs text-muted">{activeProjectModal.datasetScope}</p>
                  )}
                </div>
              )}

              {activeProjectModal.beforeAfter && <BeforeAfterComparison data={activeProjectModal.beforeAfter} />}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1.5">Problem</h4>
                  <p className="text-ink/90 leading-relaxed">{activeProjectModal.problem}</p>
                </div>
                <div className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1.5">Approach</h4>
                  <p className="text-ink/90 leading-relaxed">{activeProjectModal.approach}</p>
                </div>
                <div className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-[color:var(--status-ok)] mb-1.5">Results</h4>
                  <p className="text-ink/90 leading-relaxed">{activeProjectModal.results}</p>
                </div>
                <div className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-wider text-[color:var(--status-warn)] mb-1.5">Learnings</h4>
                  <p className="text-ink/90 leading-relaxed">{activeProjectModal.learnings}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--border)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {activeProjectModal.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-sm border border-[color:var(--border)] bg-surface-alt px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {hasRealUrl(activeProjectModal.liveUrl) && (
                    <a
                      href={activeProjectModal.liveUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[color:var(--border-strong)] bg-surface px-4 py-2 font-mono text-xs font-medium text-ink hover:border-accent"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-accent" strokeWidth={1.5} />
                      Live Link
                    </a>
                  )}
                  {hasRealUrl(activeProjectModal.githubUrl) && (
                    <a
                      href={activeProjectModal.githubUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-mono text-xs font-medium text-accent-ink"
                    >
                      <Github className="h-4 w-4" strokeWidth={1.5} />
                      View on GitHub
                    </a>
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
