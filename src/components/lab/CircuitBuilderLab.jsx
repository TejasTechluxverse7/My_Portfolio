import React, { useState } from 'react';
import { BatteryCharging, Cpu, Lightbulb, RotateCcw } from 'lucide-react';

const PARTS = [
  { id: 'battery', label: 'DC Battery', icon: BatteryCharging, slotHint: 'Power Source' },
  { id: 'resistor', label: 'Resistor (Ω)', icon: Cpu, slotHint: 'Current Limiter' },
  { id: 'led', label: 'LED Diode', icon: Lightbulb, slotHint: 'Optical Load' },
];

const LED_COLORS = [
  { id: 'cyan', label: 'Cyan (3.0V)', vf: 3.0, hex: '#22d3ee' },
  { id: 'red', label: 'Red (2.0V)', vf: 2.0, hex: '#f43f5e' },
  { id: 'green', label: 'Green (2.2V)', vf: 2.2, hex: '#34d399' },
  { id: 'amber', label: 'Amber (2.1V)', vf: 2.1, hex: '#f59e0b' },
];

export function CircuitBuilderLab() {
  const [placed, setPlaced] = useState({ battery: true, resistor: true, led: true });
  const [voltage, setVoltage] = useState(5.0);
  const [resistance, setResistance] = useState(220);
  const [ledColor, setLedColor] = useState(LED_COLORS[0]);
  const [draggingId, setDraggingId] = useState(null);

  const isClosed = placed.battery && placed.resistor && placed.led;
  const effectiveDrop = Math.max(0, voltage - ledColor.vf);
  const currentMa = isClosed ? (effectiveDrop / resistance) * 1000 : 0;
  const powerMw = isClosed ? (effectiveDrop * currentMa) : 0;
  const status =
    !isClosed
      ? 'Open Circuit — Drag or click missing components onto the board'
      : voltage < ledColor.vf
        ? `Below Forward Bias (Vs < ${ledColor.vf}V)`
        : currentMa > 25
          ? 'Over-Current Warning (>25 mA) — Increase R!'
          : 'Optimal Forward Conductance';

  const togglePart = (id) => {
    setPlaced((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-5">
      {/* Component Tray + Breadboard Slots */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-surface/65 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">Component Tray</span>
            <button
              type="button"
              onClick={() => setPlaced({ battery: false, resistor: false, led: false })}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-muted hover:text-ink"
            >
              <RotateCcw className="h-3 w-3" />
              Clear Board
            </button>
          </div>
          <p className="text-xs text-muted">Drag components onto the circuit slots (or click to toggle placement).</p>

          <div className="grid grid-cols-3 gap-2">
            {PARTS.map((part) => {
              const Icon = part.icon;
              const active = placed[part.id];
              return (
                <button
                  key={part.id}
                  type="button"
                  draggable
                  onDragStart={() => setDraggingId(part.id)}
                  onClick={() => togglePart(part.id)}
                  className={`rounded-xl border p-3 text-center transition-all cursor-grab active:cursor-grabbing ${
                    active
                      ? 'border-accent bg-accent/15 text-ink'
                      : 'border-white/15 bg-bg/70 text-muted hover:border-accent/40'
                  }`}
                >
                  <Icon className={`h-5 w-5 mx-auto mb-1 ${active ? 'text-accent' : ''}`} />
                  <span className="block font-mono text-[10px] font-semibold">{part.label}</span>
                  <span className="block text-[9px] text-muted mt-0.5">{active ? 'Mounted' : 'Place'}</span>
                </button>
              );
            })}
          </div>

          {/* Sliders */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <div>
              <div className="flex justify-between font-mono text-xs mb-1">
                <span className="text-muted">Battery Source (Vs)</span>
                <span className="text-accent">{voltage.toFixed(1)} V</span>
              </div>
              <input
                type="range"
                min="1.5"
                max="12"
                step="0.5"
                value={voltage}
                aria-label="Battery supply voltage"
                onChange={(e) => setVoltage(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between font-mono text-xs mb-1">
                <span className="text-muted">Series Resistance (R)</span>
                <span className="text-accent">{resistance} Ω</span>
              </div>
              <input
                type="range"
                min="47"
                max="2200"
                step="10"
                value={resistance}
                aria-label="Resistor value in Ohms"
                onChange={(e) => setResistance(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {LED_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setLedColor(c)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] border transition-colors ${
                    ledColor.id === c.id ? 'border-accent bg-accent/15 text-ink' : 'border-white/10 text-muted'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Schematic Loop + Ohm's Law Readout */}
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-surface/65 p-4 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">Series Breadboard Loop</span>
            <span
              className={`rounded-full px-3 py-0.5 font-mono text-[11px] border ${
                currentMa > 25
                  ? 'border-rose-400/50 bg-rose-500/15 text-rose-300'
                  : isClosed && currentMa > 0
                    ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                    : 'border-white/15 text-muted'
              }`}
            >
              {status}
            </span>
          </div>

          {/* Drop Zone Loop */}
          <div className="relative rounded-2xl bg-[#07101e] border border-white/10 p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            {PARTS.map((part) => {
              const Icon = part.icon;
              const isMounted = placed[part.id];
              const glow = part.id === 'led' && isClosed && currentMa > 0;
              return (
                <div
                  key={part.id}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (draggingId === part.id || draggingId) {
                      setPlaced((prev) => ({ ...prev, [draggingId]: true }));
                      setDraggingId(null);
                    }
                  }}
                  onClick={() => togglePart(part.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') togglePart(part.id);
                  }}
                  className={`cursor-pointer rounded-xl border-2 border-dashed p-4 text-center transition-all ${
                    isMounted
                      ? 'border-accent/60 bg-slate-900/90'
                      : 'border-slate-700 bg-slate-950/60 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div
                    className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: glow ? `${ledColor.hex}33` : 'rgba(255,255,255,0.04)',
                      boxShadow: glow ? `0 0 ${Math.min(34, currentMa * 1.4)}px ${ledColor.hex}` : 'none',
                    }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: glow ? ledColor.hex : isMounted ? '#22d3ee' : '#64748b' }}
                    />
                  </div>
                  <p className="font-mono text-xs font-semibold text-white">{part.label}</p>
                  <p className="font-mono text-[10px] text-slate-400 mt-0.5">
                    {isMounted ? part.slotHint : `Drop ${part.label} here`}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Ohm's Law Readout Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono">
            <div className="rounded-xl bg-bg/70 border border-white/10 p-3">
              <span className="text-[10px] text-muted block">I = (Vs - Vf)/R</span>
              <span className="text-base font-bold text-accent">{currentMa.toFixed(2)} mA</span>
            </div>
            <div className="rounded-xl bg-bg/70 border border-white/10 p-3">
              <span className="text-[10px] text-muted block">Resistor Drop (VR)</span>
              <span className="text-base font-bold text-ink">{isClosed ? effectiveDrop.toFixed(2) : '0.00'} V</span>
            </div>
            <div className="rounded-xl bg-bg/70 border border-white/10 p-3">
              <span className="text-[10px] text-muted block">Power (PR)</span>
              <span className="text-base font-bold text-ink">{powerMw.toFixed(1)} mW</span>
            </div>
            <div className="rounded-xl bg-bg/70 border border-white/10 p-3">
              <span className="text-[10px] text-muted block">LED Forward (Vf)</span>
              <span className="text-base font-bold text-ink">{ledColor.vf.toFixed(1)} V</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
