import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { useThemeTokens } from '../../hooks/useThemeTokens';
import { FigureCaption } from '../ui/MotionPrimitives';

const DEFAULT_LINEAR = [
  { x: 0.14, y: 0.22, cls: 0 },
  { x: 0.28, y: 0.34, cls: 0 },
  { x: 0.45, y: 0.49, cls: 0 },
  { x: 0.64, y: 0.63, cls: 1 },
  { x: 0.78, y: 0.78, cls: 1 },
  { x: 0.88, y: 0.86, cls: 1 },
];

const DEFAULT_LOGISTIC = [
  { x: 0.16, y: 0.24, cls: 0 },
  { x: 0.24, y: 0.42, cls: 0 },
  { x: 0.34, y: 0.2, cls: 0 },
  { x: 0.38, y: 0.52, cls: 0 },
  { x: 0.64, y: 0.56, cls: 1 },
  { x: 0.74, y: 0.82, cls: 1 },
  { x: 0.82, y: 0.66, cls: 1 },
  { x: 0.88, y: 0.88, cls: 1 },
];

// Explicitly labeled illustrative weights for link-selection conceptual model
const ILLUSTRATIVE_FEATURES = [
  { label: 'Optical VLC SNR (dB)', weight: 31 },
  { label: 'Rain / Fog Attenuation (%)', weight: 26 },
  { label: 'Inter-Vehicle Distance (m)', weight: 19 },
  { label: 'RF RSSI / Interference (dBm)', weight: 15 },
  { label: 'Ambient Light & Speed', weight: 9 },
];

export function AiMlLab() {
  const tokens = useThemeTokens();

  const [algo, setAlgo] = useState('linear');
  const [activeClass, setActiveClass] = useState(1);
  const [linPts, setLinPts] = useState(DEFAULT_LINEAR);
  const [logPts, setLogPts] = useState(DEFAULT_LOGISTIC);
  const [dragIdx, setDragIdx] = useState(null);
  const canvasRef = useRef(null);

  const points = algo === 'linear' ? linPts : logPts;
  const setPoints = algo === 'linear' ? setLinPts : setLogPts;

  const model = useMemo(() => {
    if (algo === 'linear') {
      const n = points.length;
      if (n < 2) return { w: 0, b: 0.5, mse: 0, r2: 1 };
      const mx = points.reduce((s, p) => s + p.x, 0) / n;
      const my = points.reduce((s, p) => s + p.y, 0) / n;
      let num = 0;
      let den = 0;
      for (const p of points) {
        num += (p.x - mx) * (p.y - my);
        den += (p.x - mx) * (p.x - mx);
      }
      const w = den > 1e-6 ? num / den : 0;
      const b = my - w * mx;
      let ssRes = 0;
      let ssTot = 0;
      for (const p of points) {
        ssRes += (p.y - (w * p.x + b)) ** 2;
        ssTot += (p.y - my) ** 2;
      }
      return { w, b, mse: ssRes / n, r2: ssTot > 1e-6 ? Math.max(0, 1 - ssRes / ssTot) : 1 };
    }

    let w1 = 1.0;
    let w2 = 1.0;
    let b = -1.0;
    const lr = 1.4;
    for (let iter = 0; iter < 250; iter += 1) {
      let gw1 = 0;
      let gw2 = 0;
      let gb = 0;
      for (const p of points) {
        const pred = 1 / (1 + Math.exp(-(w1 * p.x + w2 * p.y + b)));
        const err = pred - p.cls;
        gw1 += err * p.x;
        gw2 += err * p.y;
        gb += err;
      }
      const n = Math.max(1, points.length);
      w1 -= (lr * gw1) / n;
      w2 -= (lr * gw2) / n;
      b -= (lr * gb) / n;
    }
    let correct = 0;
    for (const p of points) {
      const prob = 1 / (1 + Math.exp(-(w1 * p.x + w2 * p.y + b)));
      if ((prob >= 0.5 ? 1 : 0) === p.cls) correct += 1;
    }
    return { w1, w2, b, acc: (correct / Math.max(1, points.length)) * 100 };
  }, [algo, points]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const W = c.width;
    const H = c.height;
    const pad = { l: 42, r: 16, t: 16, b: 30 };
    const pW = W - pad.l - pad.r;
    const pH = H - pad.t - pad.b;

    ctx.fillStyle = tokens.surface;
    ctx.fillRect(0, 0, W, H);

    // Subtle probability shading for logistic mode
    if (algo === 'logistic') {
      const cell = 14;
      for (let px = pad.l; px < W - pad.r; px += cell) {
        for (let py = pad.t; py < H - pad.b; py += cell) {
          const nx = (px - pad.l) / pW;
          const ny = 1 - (py - pad.t) / pH;
          const prob = 1 / (1 + Math.exp(-(model.w1 * nx + model.w2 * ny + model.b)));
          ctx.fillStyle = tokens.accent;
          ctx.globalAlpha = prob >= 0.5 ? (prob - 0.5) * 0.22 : 0.02;
          ctx.fillRect(px, py, cell, cell);
        }
      }
      ctx.globalAlpha = 1;
    }

    // Calibrated Grid + Ticks
    ctx.strokeStyle = tokens.gridLine;
    ctx.fillStyle = tokens.muted;
    ctx.font = '10px monospace';
    ['0.0', '0.25', '0.50', '0.75', '1.0'].forEach((lbl, i) => {
      const x = pad.l + (i / 4) * pW;
      const y = H - pad.b - (i / 4) * pH;
      ctx.beginPath();
      ctx.moveTo(x, pad.t);
      ctx.lineTo(x, H - pad.b);
      ctx.moveTo(pad.l, y);
      ctx.lineTo(W - pad.r, y);
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillText(lbl, x, H - pad.b + 14);
      ctx.textAlign = 'right';
      ctx.fillText(lbl, pad.l - 6, y + 3);
    });

    ctx.strokeStyle = tokens.ink;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pad.l, pad.t);
    ctx.lineTo(pad.l, H - pad.b);
    ctx.lineTo(W - pad.r, H - pad.b);
    ctx.stroke();

    ctx.fillStyle = tokens.ink;
    ctx.textAlign = 'center';
    ctx.fillText('Normalized Feature x1', pad.l + pW / 2, H - 4);

    if (algo === 'linear') {
      ctx.strokeStyle = tokens.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(pad.l, H - pad.b - model.b * pH);
      ctx.lineTo(W - pad.r, H - pad.b - (model.w + model.b) * pH);
      ctx.stroke();
    } else if (Math.abs(model.w2) > 1e-4) {
      ctx.strokeStyle = tokens.accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      const y0 = -model.b / model.w2;
      const y1 = -(model.w1 + model.b) / model.w2;
      ctx.moveTo(pad.l, H - pad.b - y0 * pH);
      ctx.lineTo(W - pad.r, H - pad.b - y1 * pH);
      ctx.stroke();
    }

    points.forEach((p, idx) => {
      const px = pad.l + p.x * pW;
      const py = H - pad.b - p.y * pH;
      if (algo === 'linear') {
        const predY = H - pad.b - (model.w * p.x + model.b) * pH;
        ctx.strokeStyle = tokens.muted;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, predY);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = dragIdx === idx ? tokens.ink : algo === 'logistic' ? (p.cls === 1 ? tokens.accent : tokens.muted) : tokens.accent;
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = tokens.surface;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  }, [algo, points, model, dragIdx, tokens]);

  const getNorm = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const padL = (42 / 600) * rect.width;
    const padR = (16 / 600) * rect.width;
    const padT = (16 / 260) * rect.height;
    const padB = (30 / 260) * rect.height;
    return {
      x: Math.min(0.96, Math.max(0.04, (e.clientX - rect.left - padL) / (rect.width - padL - padR))),
      y: Math.min(0.96, Math.max(0.04, 1 - (e.clientY - rect.top - padT) / (rect.height - padT - padB))),
      cls: activeClass,
    };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* 3A: Draggable Linear / Logistic Regression Plot */}
      <figure className="lg:col-span-7 rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--border)] pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Instrument 3A · Interactive Optimization
            </span>
            <h4 className="font-display text-lg font-semibold text-ink">Draggable Linear &amp; Logistic Regression</h4>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'linear', label: 'Linear OLS' },
              { id: 'logistic', label: 'Logistic Classifier' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setAlgo(m.id)}
                className={`rounded-sm px-3 py-1 font-mono text-xs border ${
                  algo === m.id
                    ? 'border-accent bg-accent text-accent-ink font-medium'
                    : 'border-[color:var(--border)] bg-surface text-muted hover:text-ink'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <canvas
          ref={canvasRef}
          width={600}
          height={260}
          onPointerDown={(e) => {
            const pos = getNorm(e);
            const hit = points.findIndex((p) => Math.hypot(p.x - pos.x, p.y - pos.y) < 0.055);
            if (hit >= 0) setDragIdx(hit);
            else setPoints((prev) => [...prev.slice(-22), pos]);
          }}
          onPointerMove={(e) => {
            if (dragIdx === null) return;
            const pos = getNorm(e);
            setPoints((prev) => prev.map((p, i) => (i === dragIdx ? { ...pos, cls: p.cls } : p)));
          }}
          onPointerUp={() => setDragIdx(null)}
          onPointerLeave={() => setDragIdx(null)}
          className="w-full h-60 rounded-md border border-[color:var(--border)] cursor-crosshair touch-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {algo === 'linear' ? (
              <>
                <span className="text-ink font-semibold">
                  ŷ = {model.w.toFixed(2)}x {model.b >= 0 ? '+' : ''} {model.b.toFixed(2)}
                </span>
                <span className="text-accent">R² {(model.r2 * 100).toFixed(1)}%</span>
                <span className="text-muted">MSE {model.mse.toFixed(4)}</span>
              </>
            ) : (
              <>
                <span className="text-accent font-semibold">Accuracy {model.acc.toFixed(1)}%</span>
                <button
                  type="button"
                  onClick={() => setActiveClass(0)}
                  className={`rounded-sm px-2 py-0.5 border text-[11px] ${
                    activeClass === 0 ? 'border-ink bg-surface text-ink font-semibold' : 'border-[color:var(--border)] text-muted'
                  }`}
                >
                  Class 0
                </button>
                <button
                  type="button"
                  onClick={() => setActiveClass(1)}
                  className={`rounded-sm px-2 py-0.5 border text-[11px] ${
                    activeClass === 1 ? 'border-accent bg-accent text-accent-ink font-semibold' : 'border-[color:var(--border)] text-muted'
                  }`}
                >
                  Class 1
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setPoints(algo === 'linear' ? DEFAULT_LINEAR : DEFAULT_LOGISTIC)}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[color:var(--border)] bg-surface px-3 py-1 text-ink hover:border-accent"
          >
            <RotateCcw className="h-3 w-3" />
            Reset Points
          </button>
        </div>

        <FigureCaption fig="Fig. 6" text="Click plot to add samples or drag existing points to update fitted OLS residuals / logistic boundary." />
      </figure>

      {/* 3B: Illustrative Link-Selection Feature Importance Chart */}
      <figure className="lg:col-span-5 rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-5 space-y-4">
        <div className="border-b border-[color:var(--border)] pb-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
            Instrument 3B · Illustrative Feature Attribution
          </span>
          <h4 className="font-display text-lg font-semibold text-ink">
            Link-Selection Model Feature Weights [Illustrative]
          </h4>
          <p className="text-xs text-muted mt-1">
            Conceptual relative weights illustrating how channel SNR and atmospheric fade drive adaptive RF/VLC mode selection.
          </p>
        </div>

        <div className="space-y-3 pt-1">
          {ILLUSTRATIVE_FEATURES.map((f) => (
            <div key={f.label} className="space-y-1">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-ink">{f.label}</span>
                <span className="text-accent font-semibold tabular-nums">{f.weight}%</span>
              </div>
              <div className="h-2.5 w-full rounded-sm bg-surface border border-[color:var(--border)] overflow-hidden">
                <div className="h-full bg-accent" style={{ width: `${f.weight * 2.5}%`, opacity: 0.45 + f.weight / 60 }} />
              </div>
            </div>
          ))}
        </div>

        <FigureCaption fig="Note" text="Weights shown above are illustrative educational estimates, not empirical tree-importance dumps." />
      </figure>
    </div>
  );
}
