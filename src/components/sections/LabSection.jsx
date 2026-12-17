import React, { Suspense, lazy } from 'react';
import { Cpu, Radio, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../ui/MotionPrimitives';
import { labAudio } from '../../utils/sound';

const WirelessLab = lazy(() =>
  import('../lab/WirelessLab').then((m) => ({ default: m.WirelessLab }))
);
const SemiconductorLab = lazy(() =>
  import('../lab/SemiconductorLab').then((m) => ({ default: m.SemiconductorLab }))
);
const AiMlLab = lazy(() =>
  import('../lab/AiMlLab').then((m) => ({ default: m.AiMlLab }))
);

const LAB_TABS = [
  { id: 'wireless', label: '01 · Wireless & V2X', icon: Radio },
  { id: 'semiconductors', label: '02 · Semiconductors & TCAD', icon: Cpu },
  { id: 'ai-ml', label: '03 · AI / Machine Learning', icon: Sparkles },
];

export function LabSection() {
  const { activeLabTab, setActiveLabTab } = usePortfolio();

  return (
    <section id="lab" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 notebook-grid border-y border-[color:var(--border)]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="07"
          eyebrow="The Lab // Interactive Instruments"
          title="Three-Pillar Browser Workbench"
          subtitle="Calibrated analytical instruments across Wireless propagation & modulation, MOSFET/CMOS silicon physics, and regression modeling."
        />

        <div className="lab-card rounded-lg p-4 sm:p-6">
          <div className="flex flex-wrap gap-2 border-b border-[color:var(--border)] pb-4 mb-6" role="tablist" aria-label="Laboratory Instruments">
            {LAB_TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeLabTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    labAudio.playClick(660);
                    setActiveLabTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-2 rounded-md px-4 py-2 font-mono text-xs border transition-colors ${
                    active
                      ? 'border-accent bg-accent text-accent-ink font-medium'
                      : 'border-[color:var(--border)] bg-surface-alt text-muted hover:text-ink'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <Suspense
            fallback={
              <div className="rounded-md border border-[color:var(--border)] bg-surface-alt p-8 text-center font-mono text-xs text-muted">
                Loading browser workbench instrument...
              </div>
            }
          >
            {activeLabTab === 'wireless' && <WirelessLab />}
            {activeLabTab === 'semiconductors' && <SemiconductorLab />}
            {activeLabTab === 'ai-ml' && <AiMlLab />}
          </Suspense>
        </div>
      </div>
    </section>
  );
}
