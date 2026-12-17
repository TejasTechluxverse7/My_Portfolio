import React, { useState } from 'react';
import { ExternalLink, FileText, Github, Lock, Radio, Sparkles } from 'lucide-react';
import { content } from '../../data/content';
import { SectionHeader, TiltCard } from '../ui/MotionPrimitives';

function HybridRfVlcDiagram() {
  const [selectedNode, setSelectedNode] = useState('ml');

  const nodes = [
    {
      id: 'tx',
      title: 'Platoon Lead / RSU',
      subtitle: 'Dual Optical LED + RF TX',
      color: 'border-cyan-400/50 bg-cyan-400/10 text-cyan-300',
      detail: 'Broadcasts parallel vehicular telemetry over Visible Light (high bandwidth) and Sub-6GHz RF (wide coverage).',
    },
    {
      id: 'channel',
      title: 'Hybrid VLC-RF Channel',
      subtitle: 'Weather & LoS Attenuation',
      color: 'border-amber-400/50 bg-amber-500/10 text-amber-300',
      detail: 'VLC beam suffers fog/rain/ambient attenuation while RF maintains reliability under occlusion; telemetry feeds channel features.',
    },
    {
      id: 'pqc',
      title: 'Post-Quantum Security',
      subtitle: 'IIIT-Delhi Research Layer',
      color: 'border-emerald-400/50 bg-emerald-500/10 text-emerald-300',
      detail: 'Joint communication–security optimization accounting for post-quantum authentication/key-exchange overhead on V2X links.',
    },
    {
      id: 'ml',
      title: 'ML Utility Optimizer',
      subtitle: 'Random Forest / XGBoost',
      color: 'border-purple-500/50 bg-purple-500/15 text-purple-300',
      detail: 'Selects VLC-only, RF-only, or Link-Aggregated mode dynamically (89.46% accuracy, +112.1% utility improvement).',
    },
  ];

  const active = nodes.find((n) => n.id === selectedNode) || nodes[3];

  return (
    <div className="rounded-3xl glass-panel-glow p-6 space-y-5 border border-cyan-400/30">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-400">
            SYSTEM ARCHITECTURE // CLICK ANY BLOCK
          </span>
          <h3 className="font-display text-lg sm:text-xl font-bold text-ink">
            Hybrid RF–VLC Vehicular Communication &amp; ML Selection Loop
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/15 border border-purple-400/40 px-3 py-1 font-mono text-[10px] text-purple-300">
          <Sparkles className="h-3 w-3" />
          VLC · RF · Post-Quantum · ML
        </span>
      </div>

      {/* Block Diagram Flow */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 items-stretch">
        {nodes.map((n, idx) => (
          <button
            key={n.id}
            type="button"
            onClick={() => setSelectedNode(n.id)}
            className={`relative text-left rounded-2xl border p-4 transition-all ${n.color} ${
              selectedNode === n.id ? 'ring-2 ring-white/40 scale-[1.02]' : 'opacity-85 hover:opacity-100'
            }`}
          >
            <div className="flex items-center justify-between font-mono text-[10px] mb-1.5">
              <span>STAGE 0{idx + 1}</span>
              {n.id === 'pqc' ? <Lock className="h-3.5 w-3.5" /> : <Radio className="h-3.5 w-3.5" />}
            </div>
            <p className="font-display text-sm font-bold text-ink">{n.title}</p>
            <p className="font-mono text-[11px] mt-1 opacity-90">{n.subtitle}</p>
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-white/10 bg-surface/65 px-4 py-3 text-xs sm:text-sm text-ink/90">
        <span className="font-mono text-xs text-accent font-semibold mr-2">[{active.title}]</span>
        {active.detail}
      </div>
    </div>
  );
}

export function ResearchSection() {
  return (
    <section id="research" className="relative py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <SectionHeader
          index="03"
          eyebrow="Research & Publications"
          title="Peer-Reviewed & Submitted Works"
          subtitle="Adaptive ML-driven hybrid VLC-RF vehicular platooning and post-quantum-secure V2X communication."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {content.publications.map((pub) => (
            <TiltCard key={pub.id} maxTilt={4} className="rounded-3xl glass-panel-glow p-6 sm:p-7 flex flex-col justify-between border border-cyan-400/35">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold border ${
                      pub.status === 'Published'
                        ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                        : 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Status: {pub.status}
                  </span>
                  <span className="font-mono text-xs text-muted">{pub.date}</span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-ink leading-snug">
                  {pub.title}
                </h3>
                <p className="text-xs sm:text-sm text-accent font-medium">{pub.authors}</p>
                <p className="font-mono text-xs text-muted">{pub.venue}</p>

                <div className="rounded-2xl border border-white/10 bg-surface/60 p-3.5 text-xs text-muted leading-relaxed">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-ink block mb-1">Abstract</span>
                  {pub.abstract}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                {pub.doiUrl !== '[Add DOI / PDF link]' ? (
                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                  >
                    DOI / PDF <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-muted">DOI / PDF: [Add link]</span>
                )}

                {pub.codeUrl && (
                  <a
                    href={pub.codeUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full bg-surface-elevated border border-white/15 px-3 py-1 font-mono text-[11px] text-ink hover:border-accent"
                  >
                    <Github className="h-3.5 w-3.5 text-accent" />
                    Simulation Repo
                  </a>
                )}
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Hybrid RF-VLC System Architecture Diagram */}
        <HybridRfVlcDiagram />
      </div>
    </section>
  );
}
