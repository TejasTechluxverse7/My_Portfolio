import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, GitBranch, Github } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader, TiltCard } from '../ui/MotionPrimitives';

export function GithubSection() {
  const [ghUser, setGhUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${content.githubActivity.username}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') {
          setGhUser(data);
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  // Deterministic representative 26-week activity matrix (clearly labeled as visual snapshot)
  const cells = useMemo(() => {
    const list = [];
    for (let w = 0; w < 26; w += 1) {
      for (let d = 0; d < 7; d += 1) {
        const seed = (w * 7 + d * 13 + (w % 3) * 5) % 11;
        const level = seed < 3 ? 0 : seed < 6 ? 1 : seed < 8 ? 2 : seed < 10 ? 3 : 4;
        list.push(level);
      }
    }
    return list;
  }, []);

  return (
    <section id="github" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="08"
          eyebrow="Open Source & Code"
          title="GitHub & Engineering Activity"
          subtitle={content.githubActivity.note}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Activity Heatmap + Language Mix */}
          <div className="lg:col-span-5 rounded-3xl glass-panel-glow p-6 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <a
                  href={content.githubActivity.profileUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-ink hover:text-accent transition-colors"
                >
                  <Github className="h-4 w-4 text-accent" />
                  @{content.githubActivity.username}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                {ghUser ? (
                  <span className="rounded-full bg-emerald-500/15 border border-emerald-400/40 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    Live API · {ghUser.public_repos} Public Repos
                  </span>
                ) : (
                  <span className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-muted">
                    Snapshot Preview
                  </span>
                )}
              </div>

              {/* Heatmap */}
              <div className="rounded-2xl border border-white/10 bg-bg/65 p-3 overflow-x-auto">
                <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[340px]">
                  {cells.map((lvl, idx) => (
                    <span
                      key={idx}
                      className={`h-3 w-3 rounded-[3px] ${
                        lvl === 0
                          ? 'bg-slate-800/70'
                          : lvl === 1
                            ? 'bg-accent/25'
                            : lvl === 2
                              ? 'bg-accent/50'
                              : lvl === 3
                                ? 'bg-accent/75'
                                : 'bg-accent'
                      }`}
                    />
                  ))}
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-muted">
                  <span>Representative 26-week cadence</span>
                  <span>Less ▫ ▪ ■ More</span>
                </div>
              </div>
            </div>

            {/* Language Breakdown Bar */}
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
                Primary Language Mix (Resume Stack)
              </p>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-800">
                {content.githubActivity.languageBreakdown.map((lang) => (
                  <div
                    key={lang.name}
                    style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                    title={`${lang.name}: ${lang.pct}%`}
                  />
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[11px]">
                {content.githubActivity.languageBreakdown.map((lang) => (
                  <span key={lang.name} className="inline-flex items-center gap-1.5 text-muted">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: lang.color }} />
                    {lang.name} {lang.pct}%
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Pinned Repositories from Resume */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4">
            {content.githubActivity.pinnedRepos.map((repo) => (
              <TiltCard key={repo.name} maxTilt={3} className="rounded-2xl glass-panel-glow p-5 flex flex-col justify-between">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-2 font-display text-base sm:text-lg font-bold text-ink hover:text-accent transition-colors"
                    >
                      <GitBranch className="h-4 w-4 text-accent" />
                      {repo.name}
                      <ExternalLink className="h-3.5 w-3.5 text-muted" />
                    </a>
                    <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">{repo.description}</p>
                  </div>
                  <span className="rounded-full bg-accent/10 border border-accent/30 px-3 py-1 font-mono text-[11px] text-accent">
                    {repo.language}
                  </span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
