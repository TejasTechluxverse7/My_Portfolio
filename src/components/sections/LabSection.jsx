import React from 'react';
import { BrainCircuit, CircuitBoard, Cpu, Terminal, Waves } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../ui/MotionPrimitives';
import { WorkbenchScene } from '../three/WorkbenchScene';
import { OscilloscopeLab } from '../lab/OscilloscopeLab';
import { LogicGateLab } from '../lab/LogicGateLab';
import { CircuitBuilderLab } from '../lab/CircuitBuilderLab';
import { MachineLearningLab } from '../lab/MachineLearningLab';
import { TerminalLab } from '../lab/TerminalLab';
import { labAudio } from '../../utils/sound';

const LAB_TABS = [
  { id: 'oscilloscope', label: 'Signal & FFT', icon: Waves },
  { id: 'logic', label: 'Logic Gates & Adder', icon: Cpu },
  { id: 'circuit', label: 'Circuit Builder', icon: CircuitBoard },
  { id: 'ml', label: 'In-Browser ML', icon: BrainCircuit },
  { id: 'terminal', label: 'About Terminal', icon: Terminal },
];

export function LabSection() {
  const { activeLabTab, setActiveLabTab } = usePortfolio();

  return (
    <section id="lab" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="05"
          eyebrow="Interactive Engineering Lab"
          title="Workbench & Live ECE + AI/ML Demos"
          subtitle="Real-time browser simulations: oscilloscope + FFT harmonics, digital logic + half-adder, Ohm's law breadboard, regression/digit ML, and CLI terminal."
        />

        {/* Interactive 3D Hardware Workbench */}
        <WorkbenchScene />

        {/* Instrument Rack */}
        <div className="rounded-3xl glass-panel-glow p-4 sm:p-6">
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4 mb-6" role="tablist" aria-label="Interactive Lab Instruments">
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
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs border transition-all ${
                    active
                      ? 'border-accent bg-accent text-slate-950 font-semibold shadow-glow-sm'
                      : 'border-white/10 bg-surface/60 text-muted hover:text-ink hover:border-accent/40'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeLabTab === 'oscilloscope' && <OscilloscopeLab />}
          {activeLabTab === 'logic' && <LogicGateLab />}
          {activeLabTab === 'circuit' && <CircuitBuilderLab />}
          {activeLabTab === 'ml' && <MachineLearningLab />}
          {activeLabTab === 'terminal' && <TerminalLab />}
        </div>
      </div>
    </section>
  );
}
