import React, { useEffect, useState } from 'react';
import { ExternalLink, GitBranch, Github, Star } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader } from '../ui/MotionPrimitives';

export function GithubSection() {
  const [ghUser, setGhUser] = useState(null);
  const [repos, setRepos] = useState(content.githubActivity.pinnedRepos);
  const [usingLiveRepos, setUsingLiveRepos] = useState(false);
  const [liveCountFallback, setLiveCountFallback] = useState(null);

  useEffect(() => {
    const cacheKey = `tvk-gh-${content.githubActivity.username}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && Date.now() - parsed.ts < 600000) {
          if (parsed.user) setGhUser(parsed.user);
          if (parsed.repos?.length) {
            setRepos(parsed.repos);
            setUsingLiveRepos(true);
            setLiveCountFallback(parsed.totalPublic ?? parsed.repos.length);
          }
          return undefined;
        }
      }
    } catch {
      // ignore storage access issues
    }

    const controller = new AbortController();
    const userUrl = `https://api.github.com/users/${content.githubActivity.username}`;
    const reposUrl = `https://api.github.com/users/${content.githubActivity.username}/repos?sort=pushed&per_page=100`;

    Promise.all([
      fetch(userUrl, { signal: controller.signal }).then((r) => (r.ok ? r.json() : null)),
      fetch(reposUrl, { signal: controller.signal }).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([userData, repoList]) => {
        if (userData && typeof userData.public_repos === 'number') {
          setGhUser(userData);
        }
        let formattedTop = null;
        if (Array.isArray(repoList) && repoList.length > 0) {
          setLiveCountFallback(repoList.length);
          const topLive = repoList
            .filter((r) => !r.fork && r.name !== content.githubActivity.username)
            .sort((a, b) => {
              const starDiff = (b.stargazers_count || 0) - (a.stargazers_count || 0);
              if (starDiff !== 0) return starDiff;
              const descA = a.description?.trim() ? 1 : 0;
              const descB = b.description?.trim() ? 1 : 0;
              if (descB !== descA) return descB - descA;
              return new Date(b.pushed_at) - new Date(a.pushed_at);
            })
            .slice(0, 9)
            .map((r) => ({
              name: r.name,
              description: r.description || '',
              language: r.language || '',
              stars: r.stargazers_count || 0,
              url: r.html_url,
            }));

          if (topLive.length > 0) {
            formattedTop = topLive;
            setRepos(topLive);
            setUsingLiveRepos(true);
          }
        }
        try {
          if (userData || formattedTop) {
            sessionStorage.setItem(
              cacheKey,
              JSON.stringify({
                ts: Date.now(),
                user: userData ? { public_repos: userData.public_repos, followers: userData.followers } : null,
                repos: formattedTop,
                totalPublic: Array.isArray(repoList) ? repoList.length : null,
              })
            );
          }
        } catch {
          // ignore storage quota errors
        }
      })
      .catch(() => {
        // Graceful fallback to pinnedRepos already loaded in state
      });

    return () => controller.abort();
  }, []);

  const publicRepoCount = ghUser?.public_repos ?? liveCountFallback;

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
          <div className="lg:col-span-4 lab-card rounded-lg p-6 space-y-4">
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
              <span className="rounded-sm border border-[color:var(--border)] bg-surface-alt px-2.5 py-0.5 font-mono text-[10px] text-accent">
                {usingLiveRepos ? 'Live API' : 'Pinned Fallback'}
              </span>
            </div>

            {publicRepoCount !== null ? (
              <div className="grid grid-cols-2 gap-3 font-mono">
                <div className="rounded-md border border-[color:var(--border)] bg-surface-alt p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-muted">Public Repos</p>
                  <p className="mt-1 font-display text-2xl font-semibold text-accent">{publicRepoCount}</p>
                </div>
                {typeof ghUser?.followers === 'number' && (
                  <div className="rounded-md border border-[color:var(--border)] bg-surface-alt p-3.5">
                    <p className="text-[10px] uppercase tracking-wider text-muted">Followers</p>
                    <p className="mt-1 font-display text-2xl font-semibold text-ink">{ghUser.followers}</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-muted leading-relaxed">
                Showing verified pinned repositories from <code className="text-accent">@{content.githubActivity.username}</code>. Live counts load directly from GitHub when reachable.
              </p>
            )}

            <a
              href={content.githubActivity.profileUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-accent editorial-link"
            >
              Browse All Repositories on GitHub
              <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
            </a>
          </div>

          <div className="lg:col-span-8 lab-card rounded-lg divide-y divide-[color:var(--border)]">
            {repos.map((repo) => (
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
                  {repo.description && <p className="mt-1 text-xs text-muted leading-relaxed">{repo.description}</p>}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {typeof repo.stars === 'number' && repo.stars > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-sm border border-[color:var(--border)] bg-surface-alt px-2 py-0.5 font-mono text-[10px] text-ink">
                      <Star className="h-2.5 w-2.5 text-accent" strokeWidth={1.5} />
                      {repo.stars}
                    </span>
                  )}
                  {repo.language && (
                    <span className="rounded-sm border border-[color:var(--border)] bg-surface-alt px-2.5 py-0.5 font-mono text-[10px] text-accent">
                      {repo.language}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
