import React from 'react';
import { Award, Code2, Cpu, FileText, ShieldCheck } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { CountUpNumber, TiltCard } from '../ui/MotionPrimitives';

const ICONS = {
  'hl-ieee': FileText,
  'hl-meta': Award,
  'hl-samsung': Cpu,
  'hl-navy': ShieldCheck,
  'hl-dsa': Code2,
};

const COLOR_STYLES = {
  cyan: 'border-cyan-400/35 hover:border-cyan-400/75 text-cyan-400',
  violet: 'border-purple-500/35 hover:border-purple-500/75 text-purple-400',
  amber: 'border-amber-400/35 hover:border-amber-400/75 text-amber-400',
};

export function HighlightsStrip() {
  const { scrollToSection, selectPillar } = usePortfolio();

  const handleClick = (hl) => {
    if (hl.id === 'hl-ieee') scrollToSection('research');
    else if (hl.id === 'hl-navy') scrollToSection('experience');
    else if (hl.id === 'hl-dsa' || hl.id === 'hl-meta') scrollToSection('achievements');
    else selectPillar(hl.pillar, false);
  };

  return (
    <section id="highlights" aria-label="Key Career Highlights" className="relative py-6 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {content.highlights.map((hl) => {
          const Icon = ICONS[hl.id] || Award;
          const style = COLOR_STYLES[hl.color] || COLOR_STYLES.cyan;
          const isNumeric = hl.value === '200+';

          return (
            <TiltCard
              key={hl.id}
              maxTilt={5}
              onClick={() => handleClick(hl)}
              className={`cursor-pointer rounded-2xl glass-panel p-4 border transition-all ${style}`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <Icon className="h-4 w-4 shrink-0" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">{hl.pillar}</span>
              </div>
              <div className="font-display text-xl font-bold text-ink">
                {isNumeric ? <CountUpNumber value={200} suffix="+" /> : hl.value}
              </div>
              <p className="mt-0.5 font-mono text-xs font-semibold text-ink/90">{hl.label}</p>
              <p className="mt-1 text-[11px] text-muted leading-snug">{hl.detail}</p>
            </TiltCard>
          );
        })}
      </div>
    </section>
  );
}
