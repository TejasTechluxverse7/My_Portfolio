import React, { useState } from 'react';
import { ExternalLink, FileText, Github } from 'lucide-react';
import { content } from '../../data/content';
import { useThemeTokens } from '../../hooks/useThemeTokens';
import { FigureCaption, SectionHeader } from '../ui/MotionPrimitives';

function HybridRfVlcSchematicSvg() {
  const tokens = useThemeTokens();
  const [selectedStage, setSelectedStage] = useState('ml');

  const descriptions = {
    tx: 'Lead vehicle / RSU transmits parallel optical LED and Sub-6GHz RF frames across platoon spacing.',
    ch: 'Optical VLC link attenuates exponentially with rain/fog visibility while RF stays weather-resilient.',
    pqc: 'Post-quantum ML-KEM-768 (Kyber) & ML-DSA-65 (Dilithium) security overhead modeled jointly with channel capacity.',
    ml: 'Random Forest & XGBoost utility optimizer selects VLC, RF, or Aggregated transmission mode (89.46% accuracy, +112.1% utility).',
  };

  return (
    <figure className="lab-card rounded-lg p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
          System Architecture Schematic (Interactive)
        </span>
        <span className="font-mono text-[11px] text-muted">Click any block to inspect subsystem</span>
      </div>

      {/* Clean Theme-Adaptive Vector Line Art Diagram */}
      <svg viewBox="0 0 880 210" className="w-full h-auto" role="img" aria-label="Hybrid RF-VLC vehicular platoon link selection system schematic">
        {/* Background calibrated frame */}
        <rect x="2" y="2" width="876" height="206" rx="6" fill={tokens.surfaceAlt} stroke={tokens.border} strokeWidth="1" />

        {/* Stage 1: Platoon TX */}
        <g className="cursor-pointer" onClick={() => setSelectedStage('tx')}>
          <rect
            x="28"
            y="45"
            width="175"
            height="118"
            rx="6"
            fill={tokens.surface}
            stroke={selectedStage === 'tx' ? tokens.accent : tokens.ink}
            strokeWidth={selectedStage === 'tx' ? '2' : '1.2'}
          />
          <text x="115" y="75" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="monospace">
            01 // SOURCE
          </text>
          <text x="115" y="102" textAnchor="middle" fill={tokens.ink} fontSize="13" fontWeight="600" fontFamily="sans-serif">
            Vehicle Platoon TX
          </text>
          <text x="115" y="124" textAnchor="middle" fill={tokens.muted} fontSize="11" fontFamily="monospace">
            LED Optical + RF Ant
          </text>
        </g>

        {/* Parallel VLC (dashed) and RF (solid) lines */}
        <line x1="203" y1="80" x2="255" y2="80" stroke={tokens.accent} strokeWidth="1.5" strokeDasharray="5 3" />
        <line x1="203" y1="128" x2="255" y2="128" stroke={tokens.ink} strokeWidth="1.5" />

        {/* Stage 2: Hybrid Channel */}
        <g className="cursor-pointer" onClick={() => setSelectedStage('ch')}>
          <rect
            x="255"
            y="45"
            width="175"
            height="118"
            rx="6"
            fill={tokens.surface}
            stroke={selectedStage === 'ch' ? tokens.accent : tokens.ink}
            strokeWidth={selectedStage === 'ch' ? '2' : '1.2'}
          />
          <text x="342" y="75" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="monospace">
            02 // CHANNELS
          </text>
          <text x="342" y="102" textAnchor="middle" fill={tokens.ink} fontSize="13" fontWeight="600" fontFamily="sans-serif">
            Hybrid VLC–RF
          </text>
          <text x="342" y="124" textAnchor="middle" fill={tokens.muted} fontSize="11" fontFamily="monospace">
            Weather &amp; SNR State
          </text>
        </g>

        <line x1="430" y1="104" x2="482" y2="104" stroke={tokens.ink} strokeWidth="1.5" />

        {/* Stage 3: Post-Quantum Security */}
        <g className="cursor-pointer" onClick={() => setSelectedStage('pqc')}>
          <rect
            x="482"
            y="45"
            width="175"
            height="118"
            rx="6"
            fill={tokens.surface}
            stroke={selectedStage === 'pqc' ? tokens.accent : tokens.ink}
            strokeWidth={selectedStage === 'pqc' ? '2' : '1.2'}
          />
          <text x="569" y="75" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="monospace">
            03 // SECURITY
          </text>
          <text x="569" y="102" textAnchor="middle" fill={tokens.ink} fontSize="13" fontWeight="600" fontFamily="sans-serif">
            PQC Overhead Layer
          </text>
          <text x="569" y="124" textAnchor="middle" fill={tokens.muted} fontSize="11" fontFamily="monospace">
            Kyber768 · Dilithium3
          </text>
        </g>

        <line x1="657" y1="104" x2="705" y2="104" stroke={tokens.accent} strokeWidth="1.5" />

        {/* Stage 4: ML Selector */}
        <g className="cursor-pointer" onClick={() => setSelectedStage('ml')}>
          <rect
            x="705"
            y="45"
            width="150"
            height="118"
            rx="6"
            fill={tokens.surface}
            stroke={selectedStage === 'ml' ? tokens.accent : tokens.ink}
            strokeWidth={selectedStage === 'ml' ? '2' : '1.2'}
          />
          <text x="780" y="75" textAnchor="middle" fill={tokens.accent} fontSize="11" fontFamily="monospace">
            04 // POLICY
          </text>
          <text x="780" y="102" textAnchor="middle" fill={tokens.ink} fontSize="13" fontWeight="600" fontFamily="sans-serif">
            ML Utility Pick
          </text>
          <text x="780" y="124" textAnchor="middle" fill={tokens.muted} fontSize="11" fontFamily="monospace">
            VLC / RF / Agg
          </text>
        </g>
      </svg>

      <div className="mt-4 rounded-md border border-[color:var(--border)] bg-surface-alt px-4 py-3 text-xs sm:text-sm text-ink">
        <span className="font-mono text-xs font-semibold text-accent mr-2">[{selectedStage.toUpperCase()}]</span>
        {descriptions[selectedStage]}
      </div>

      <FigureCaption
        fig="Fig. 2"
        text="Block schematic of the weather-aware hybrid VLC–RF link selection and post-quantum security optimization framework."
      />
    </figure>
  );
}

export function ResearchSection() {
  return (
    <section id="research" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <SectionHeader
          index="03"
          eyebrow="Research & Publications"
          title="Publications & Technical Manuscripts"
          subtitle="Peer-reviewed conference publication at IEEE DELCON 2026 and journal submission under review at Elsevier Vehicular Communications."
        />

        {/* CV / Technical Journal Styled Publication List */}
        <div className="lab-card rounded-lg divide-y divide-[color:var(--border)]">
          {content.publications.map((pub) => (
            <article key={pub.id} className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-2 space-y-2">
                <span className="font-display text-2xl font-medium text-accent">{pub.ref}</span>
                <div>
                  <span
                    className={`inline-flex items-center gap-1 rounded-sm border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      pub.status === 'Published'
                        ? 'border-emerald-600/40 bg-emerald-500/10 text-[color:var(--status-ok)]'
                        : 'border-amber-600/40 bg-amber-500/10 text-[color:var(--status-warn)]'
                    }`}
                  >
                    <FileText className="h-3 w-3" strokeWidth={1.5} />
                    {pub.status}
                  </span>
                </div>
                <p className="font-mono text-xs text-muted">{pub.date}</p>
              </div>

              <div className="lg:col-span-10 space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug">{pub.title}</h3>
                <p className="text-sm text-ink/90">{pub.authors}</p>
                <p className="font-mono text-xs text-accent">{pub.venue}</p>

                {pub.abstract && !pub.abstract.trim().startsWith('[') && (
                  <p className="rounded-md border border-[color:var(--border)] bg-surface-alt/60 p-3.5 text-xs sm:text-sm text-muted leading-relaxed">
                    {pub.abstract}
                  </p>
                )}

                {((pub.doiUrl && !pub.doiUrl.trim().startsWith('[')) || (pub.codeUrl && !pub.codeUrl.trim().startsWith('['))) && (
                  <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs">
                    {pub.doiUrl && !pub.doiUrl.trim().startsWith('[') && (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1 text-accent editorial-link"
                      >
                        DOI / PDF <ExternalLink className="h-3 w-3" strokeWidth={1.5} />
                      </a>
                    )}

                    {pub.codeUrl && !pub.codeUrl.trim().startsWith('[') && (
                      <a
                        href={pub.codeUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-ink hover:text-accent editorial-link"
                      >
                        <Github className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Simulation Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <HybridRfVlcSchematicSvg />
      </div>
    </section>
  );
}
