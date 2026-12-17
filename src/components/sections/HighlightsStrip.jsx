import React from 'react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { CountUpNumber } from '../ui/MotionPrimitives';

export function HighlightsStrip() {
  const { scrollToSection, selectPillar } = usePortfolio();

  const handleClick = (hl) => {
    if (hl.id === 'hl-ieee') scrollToSection('research');
    else if (hl.id === 'hl-navy') scrollToSection('experience');
    else if (hl.id === 'hl-dsa' || hl.id === 'hl-meta') scrollToSection('achievements');
    else selectPillar(hl.pillar, false);
  };

  return (
    <section
      id="highlights"
      aria-label="Key Credentials Index"
      className="bg-surface border-b border-[color:var(--border)]"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[color:var(--border)]">
        {content.highlights.map((hl) => {
          const isNumeric = hl.value === '200+';
          return (
            <button
              key={hl.id}
              type="button"
              onClick={() => handleClick(hl)}
              className="text-left px-5 py-5 hover:bg-surface-alt transition-colors duration-200 group"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted mb-1.5">
                <span>{hl.index} // {hl.pillar}</span>
              </div>
              <div className="font-display text-2xl font-semibold text-accent">
                {isNumeric ? <CountUpNumber value={200} suffix="+" /> : hl.value}
              </div>
              <p className="mt-0.5 font-mono text-xs font-semibold text-ink group-hover:text-accent transition-colors">
                {hl.label}
              </p>
              <p className="mt-1 text-xs text-muted leading-snug">{hl.detail}</p>
            </button>
          );
        })}
      </div>
    </section>
  );
}
