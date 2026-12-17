import React, { useEffect, useMemo, useState } from 'react';
import { ExternalLink, GitBranch, Github } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader } from '../ui/MotionPrimitives';

export function GithubSection() {
  const [ghUser, setGhUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://api.github.com/users/${content.githubActivity.username}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.public_repos === 'number') setGhUser(data);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const cells = useMemo(() => {
    const list = [];
    for (let w = 0; w < 26; w += 1) {
      for (let d = 0; d < 7; d += 1) {
        const seed = (w * 7 + d * 13 + (w % 3) * 5) % 11;
        list.push(seed < 3 ? 0 : seed < 6 ? 1 : seed < 8 ? 2 : seed < 10 ? 3 : 4);
      }
    }
    return list;
  }, []);

  return (
    <section id="github" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="09"
          eyebrow="Open Source"
          title="GitHub Activity & Repositories"
          subtitle={content.githubActivity.note}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 lab-card rounded-lg p-5 space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-[color:var(--border)] pb-3">
              <a
                href={content.githubActivity.profileUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-ink hover:text-accent editorial-link"
              >
                <Github className="h-4 w-4 text-accent" strokeWidth={1.5} />
                @{content.githubActivity.username}
                <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
              </a>
              <span className="rounded-sm border border-[color:var(--border)] bg-surface-alt px-2 py-0.5 font-mono text-[10px] text-accent">
                {ghUser ? `${ghUser.public_repos} Public Repos` : 'Snapshot View'}
              </span>
            </div>

            <div className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-3 overflow-x-auto">
              <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[320px]">
                {cells.map((lvl, idx) => (
                  <span
                    key={idx}
                    className="h-3 w-3 rounded-[2px] border border-[color:var(--border)]"
                    style={{
                      backgroundColor:
                        lvl === 0
                          ? 'transparent'
                          : `rgba(var(--accent-rgb), ${lvl === 1 ? 0.2 : lvl === 2 ? 0.42 : lvl === 3 ? 0.68 : 0.95})`,
                    }}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-[10px] text-muted">Representative 26-week activity snapshot</p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                Stack Language Share (Illustrative)
              </p>
              <div className="space-y-1.5 font-mono text-xs">
                {content.githubActivity.languageBreakdown.map((lang) => (
                  <div key={lang.name} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-ink">{lang.name}</span>
                      <span className="text-muted">{lang.pct}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-sm bg-surface-alt overflow-hidden">
                      <div className="h-full bg-accent" style={{ width: `${lang.pct}%`, opacity: 0.4 + lang.pct / 80 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 lab-card rounded-lg divide-y divide-[color:var(--border)]">
            {content.githubActivity.pinnedRepos.map((repo) => (
              <div key={repo.name} className="p-4 flex flex-wrap items-start justify-between gap-2 hover:bg-surface-alt/40 transition-colors">
                <div className="min-w-0 flex-1">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 font-display text-base font-semibold text-ink hover:text-accent"
                  >
                    <GitBranch className="h-3.5 w-3.5 text-accent shrink-0" strokeWidth={1.5} />
                    <span className="truncate">{repo.name}</span>
                    <ExternalLink className="h-3 w-3 text-muted shrink-0" strokeWidth={1.5} />
                  </a>
                  <p className="mt-1 text-xs text-muted leading-relaxed">{repo.description}</p>
                </div>
                <span className="shrink-0 rounded-sm border border-[color:var(--border)] bg-surface-alt px-2.5 py-0.5 font-mono text-[10px] text-accent">
                  {repo.language}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
