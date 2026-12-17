import React from 'react';
import { ArrowUpRight, BrainCircuit, CircuitBoard, Cpu, LayoutDashboard } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader, TiltCard } from '../ui/MotionPrimitives';

const SERVICE_ICONS = {
  embedded: Cpu,
  aiml: BrainCircuit,
  semiconductor: CircuitBoard,
  web: LayoutDashboard,
};

export function ServicesSection() {
  const { jumpToProjectsWithFilter } = usePortfolio();

  return (
    <section id="services" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="02"
          eyebrow="What I Do"
          title="Engineering Focus Areas"
          subtitle="From low-level embedded redundancy and silicon TCAD to predictive ML and interactive telemetry."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {content.services.map((srv) => {
            const Icon = SERVICE_ICONS[srv.id] || Cpu;
            return (
              <TiltCard
                key={srv.id}
                onClick={() => jumpToProjectsWithFilter(srv.relatedFilter)}
                className="group cursor-pointer rounded-3xl glass-panel-glow p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 border border-accent/35 text-accent group-hover:scale-110 transition-transform">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-[10px] tracking-widest text-muted">{srv.tag}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-ink group-hover:text-accent transition-colors">
                    {srv.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">{srv.description}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {srv.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-full bg-surface-elevated/80 border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-ink/90"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-accent">
                    Explore {srv.relatedFilter} Projects
                    <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
