import React from 'react';
import { Cpu, Radio, Sparkles } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../ui/MotionPrimitives';
import { WirelessLab } from '../lab/WirelessLab';
import { SemiconductorLab } from '../lab/SemiconductorLab';
import { AiMlLab } from '../lab/AiMlLab';
import { labAudio } from '../../utils/sound';

const LAB_TABS = [
  {
    id: 'wireless',
    label: 'Wireless & V2X',
    icon: Radio,
    activeClass: 'border-cyan-400 bg-cyan-400 text-slate-950 font-semibold shadow-glow-sm',
  },
  {
    id: 'semiconductors',
    label: 'Semiconductors & TCAD',
    icon: Cpu,
    activeClass: 'border-amber-400 bg-amber-400 text-slate-950 font-semibold shadow-glow-sm',
  },
  {
    id: 'ai-ml',
    label: 'AI / Machine Learning',
    icon: Sparkles,
    activeClass: 'border-purple-400 bg-purple-500 text-white font-semibold shadow-glow-sm',
  },
];

export function LabSection() {
  const { activeLabTab, setActiveLabTab } = usePortfolio();

  return (
    <section id="lab" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="07"
          eyebrow="The Lab // Centerpiece"
          title="Interactive Three-Pillar Browser Lab"
          subtitle="Real-time browser engineering simulators across Wireless (VLC-RF, Constellation/BER, Friis), Semiconductors (MOSFET I-V, PN Band, CMOS VTC), and AI/ML."
        />

        <div className="rounded-3xl glass-panel-glow p-4 sm:p-6">
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4 mb-6" role="tablist" aria-label="The Lab Pillar Tabs">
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
                    labAudio.playClick(700);
                    setActiveLabTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs border transition-all ${
                    active
                      ? tab.activeClass
                      : 'border-white/10 bg-surface/60 text-muted hover:text-ink hover:border-white/30'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeLabTab === 'wireless' && <WirelessLab />}
          {activeLabTab === 'semiconductors' && <SemiconductorLab />}
          {activeLabTab === 'ai-ml' && <AiMlLab />}
        </div>
      </div>
    </section>
  );
}
