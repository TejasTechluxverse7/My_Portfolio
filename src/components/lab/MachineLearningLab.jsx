import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Eraser, RotateCcw, Sparkles } from 'lucide-react';

const DEFAULT_POINTS = [
  { x: 0.14, y: 0.22 },
  { x: 0.28, y: 0.35 },
  { x: 0.44, y: 0.48 },
  { x: 0.62, y: 0.62 },
  { x: 0.78, y: 0.76 },
  { x: 0.88, y: 0.84 },
];

// Compact 5x7 digit bitmaps used to build normalized 14x14 reference templates for real-time browser classification
const DIGIT_PATTERNS = [
  ['01110', '10001', '10011', '10101', '11001', '10001', '01110'], // 0
  ['00100', '01100', '00100', '00100', '00100', '00100', '01110'], // 1
  ['01110', '10001', '00001', '00110', '01000', '10000', '11111'], // 2
  ['11110', '00001', '00001', '01110', '00001', '00001', '11110'], // 3
  ['00010', '00110', '01010', '10010', '11111', '00010', '00010'], // 4
  ['11111', '10000', '11110', '00001', '00001', '10001', '01110'], // 5
  ['01110', '10000', '10000', '11110', '10001', '10001', '01110'], // 6
  ['11111', '00001', '00010', '00100', '01000', '01000', '01000'], // 7
  ['01110', '10001', '10001', '01110', '10001', '10001', '01110'], // 8
  ['01110', '10001', '10001', '01111', '00001', '00001', '01110'], // 9
];

function buildTemplates14() {
  return DIGIT_PATTERNS.map((rows) => {
    const vec = new Float32Array(196);
    for (let y = 0; y < 14; y += 1) {
      for (let x = 0; x < 14; x += 1) {
        const sy = Math.floor((y / 14) * 7);
        const sx = Math.floor((x / 14) * 5);
        vec[y * 14 + x] = rows[sy][sx] === '1' ? 1 : 0;
      }
    }
    return vec;
  });
}

const TEMPLATES = buildTemplates14();

function classifyGrid(grid) {
  const sum = grid.reduce((acc, v) => acc + v, 0);
  if (sum < 4) return null;

  // Center & bounding box normalize user stroke into 14x14
  let minX = 14, maxX = -1, minY = 14, maxY = -1;
  for (let y = 0; y < 14; y += 1) {
    for (let x = 0; x < 14; x += 1) {
      if (grid[y * 14 + x] > 0.2) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  const bw = Math.max(1, maxX - minX + 1);
  const bh = Math.max(1, maxY - minY + 1);
  const norm = new Float32Array(196);
  for (let y = 0; y < 14; y += 1) {
    for (let x = 0; x < 14; x += 1) {
      const sx = Math.min(13, Math.max(0, Math.floor(minX + ((x + 0.5) / 14) * bw)));
      const sy = Math.min(13, Math.max(0, Math.floor(minY + ((y + 0.5) / 14) * bh)));
      norm[y * 14 + x] = grid[sy * 14 + sx];
    }
  }

  const logits = TEMPLATES.map((tpl) => {
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < 196; i += 1) {
      dot += norm[i] * tpl[i];
      na += norm[i] * norm[i];
      nb += tpl[i] * tpl[i];
    }
    const sim = dot / (Math.sqrt(na * nb) + 1e-6);
    return sim * 8.5;
  });

  const maxLogit = Math.max(...logits);
  const exps = logits.map((l) => Math.exp(l - maxLogit));
  const total = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((e) => e / total);
  const pred = probs.indexOf(Math.max(...probs));
  return { pred, probs };
}

export function MachineLearningLab() {
  const [mode, setMode] = useState('regression'); // regression | digit
  const [points, setPoints] = useState(DEFAULT_POINTS);
  const [dragIdx, setDragIdx] = useState(null);
  const regCanvasRef = useRef(null);

  // Digit recognizer state
  const digitCanvasRef = useRef(null);
  const [drawing, setDrawing] = useState(false);
  const [digitResult, setDigitResult] = useState(null);

  // Compute Closed-Form OLS Linear Regression metrics
  const stats = useMemo(() => {
    const n = points.length;
    if (n < 2) return { w: 0, b: 0.5, mse: 0, r2: 1 };
    const mx = points.reduce((s, p) => s + p.x, 0) / n;
    const my = points.reduce((s, p) => s + p.y, 0) / n;
    let num = 0, den = 0;
    for (const p of points) {
      num += (p.x - mx) * (p.y - my);
      den += (p.x - mx) * (p.x - mx);
    }
    const w = den > 1e-6 ? num / den : 0;
    const b = my - w * mx;
    let ssRes = 0, ssTot = 0;
    for (const p of points) {
      const pred = w * p.x + b;
      ssRes += (p.y - pred) ** 2;
      ssTot += (p.y - my) ** 2;
    }
    const mse = ssRes / n;
    const r2 = ssTot > 1e-6 ? Math.max(0, 1 - ssRes / ssTot) : 1;
    return { w, b, mse, r2 };
  }, [points]);

  // Draw Regression Canvas
  useEffect(() => {
    if (mode !== 'regression') return;
    const c = regCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const W = c.width;
    const H = c.height;

    ctx.fillStyle = '#060c18';
    ctx.fillRect(0, 0, W, H);

    // Grid
    ctx.strokeStyle = 'rgba(148,163,184,0.12)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 6; i += 1) {
      ctx.beginPath();
      ctx.moveTo((W / 6) * i, 0);
      ctx.lineTo((W / 6) * i, H);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, (H / 6) * i);
      ctx.lineTo(W, (H / 6) * i);
      ctx.stroke();
    }

    // Best fit line
    ctx.strokeStyle = '#a855f7';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, H - stats.b * H);
    ctx.lineTo(W, H - (stats.w + stats.b) * H);
    ctx.stroke();

    // Residual lines + draggable points
    points.forEach((p, idx) => {
      const px = p.x * W;
      const py = H - p.y * H;
      const predY = H - (stats.w * p.x + stats.b) * H;

      ctx.strokeStyle = 'rgba(34,211,238,0.35)';
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, predY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = dragIdx === idx ? '#f59e0b' : '#22d3ee';
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#060c18';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }, [mode, points, stats, dragIdx]);

  const getNormCoords = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const x = Math.min(0.96, Math.max(0.04, (e.clientX - rect.left) / rect.width));
    const y = Math.min(0.96, Math.max(0.04, 1 - (e.clientY - rect.top) / rect.height));
    return { x, y };
  };

  const handleRegDown = (e) => {
    const c = regCanvasRef.current;
    if (!c) return;
    const pos = getNormCoords(e, c);
    const hitIdx = points.findIndex((p) => Math.hypot(p.x - pos.x, p.y - pos.y) < 0.055);
    if (hitIdx >= 0) {
      setDragIdx(hitIdx);
    } else {
      setPoints((prev) => [...prev.slice(-18), pos]);
    }
  };

  const handleRegMove = (e) => {
    if (dragIdx === null) return;
    const c = regCanvasRef.current;
    if (!c) return;
    const pos = getNormCoords(e, c);
    setPoints((prev) => prev.map((p, idx) => (idx === dragIdx ? pos : p)));
  };

  // Digit Canvas helpers
  const clearDigit = () => {
    const c = digitCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#040914';
    ctx.fillRect(0, 0, c.width, c.height);
    setDigitResult(null);
  };

  useEffect(() => {
    if (mode === 'digit') clearDigit();
  }, [mode]);

  const evaluateDigit = () => {
    const c = digitCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const img = ctx.getImageData(0, 0, c.width, c.height).data;
    const grid = new Float32Array(196);
    const cellW = c.width / 14;
    const cellH = c.height / 14;
    for (let gy = 0; gy < 14; gy += 1) {
      for (let gx = 0; gx < 14; gx += 1) {
        let acc = 0, cnt = 0;
        for (let py = Math.floor(gy * cellH); py < Math.floor((gy + 1) * cellH); py += 1) {
          for (let px = Math.floor(gx * cellW); px < Math.floor((gx + 1) * cellW); px += 1) {
            const idx = (py * c.width + px) * 4;
            acc += img[idx + 1] / 255;
            cnt += 1;
          }
        }
        grid[gy * 14 + gx] = cnt > 0 ? acc / cnt : 0;
      }
    }
    setDigitResult(classifyGrid(grid));
  };

  const drawBrush = (e) => {
    const c = digitCanvasRef.current;
    if (!c) return;
    const rect = c.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * c.width;
    const y = ((e.clientY - rect.top) / rect.height) * c.height;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('regression')}
            className={`rounded-full px-4 py-1.5 font-mono text-xs border transition-colors ${
              mode === 'regression' ? 'border-accent bg-accent text-slate-950 font-semibold' : 'border-white/10 text-muted hover:text-ink'
            }`}
          >
            Live Linear Regression
          </button>
          <button
            type="button"
            onClick={() => setMode('digit')}
            className={`rounded-full px-4 py-1.5 font-mono text-xs border transition-colors ${
              mode === 'digit' ? 'border-accent bg-accent text-slate-950 font-semibold' : 'border-white/10 text-muted hover:text-ink'
            }`}
          >
            Handwritten Digit Classifier (0–9)
          </button>
        </div>
        <span className="font-mono text-[11px] text-accent flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5" />
          100% In-Browser Inference
        </span>
      </div>

      {mode === 'regression' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-8">
            <canvas
              ref={regCanvasRef}
              width={640}
              height={280}
              onPointerDown={handleRegDown}
              onPointerMove={handleRegMove}
              onPointerUp={() => setDragIdx(null)}
              onPointerLeave={() => setDragIdx(null)}
              className="w-full h-60 sm:h-72 rounded-2xl border border-accent/35 cursor-crosshair touch-none"
              aria-label="Interactive linear regression scatter plot"
            />
            <p className="mt-1.5 font-mono text-[11px] text-muted">
              Click empty space to add data points · Drag any cyan node to inspect residual &amp; OLS fit updates live.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3 rounded-2xl border border-white/10 bg-surface/65 p-4 font-mono">
            <p className="text-xs uppercase tracking-widest text-accent">OLS Model Parameters</p>
            <div className="rounded-xl bg-bg/70 p-3">
              <span className="text-[10px] text-muted block">Equation</span>
              <span className="text-sm font-bold text-ink">
                ŷ = {stats.w.toFixed(2)}x {stats.b >= 0 ? '+' : ''} {stats.b.toFixed(2)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-bg/70 p-3">
                <span className="text-[10px] text-muted block">R² Fit</span>
                <span className="text-base font-bold text-emerald-400">{(stats.r2 * 100).toFixed(1)}%</span>
              </div>
              <div className="rounded-xl bg-bg/70 p-3">
                <span className="text-[10px] text-muted block">MSE Loss</span>
                <span className="text-base font-bold text-accent">{stats.mse.toFixed(4)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPoints(DEFAULT_POINTS)}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2 text-xs text-ink hover:border-accent"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample Points
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-5 flex flex-col items-center gap-3">
            <canvas
              ref={digitCanvasRef}
              width={224}
              height={224}
              onPointerDown={(e) => {
                setDrawing(true);
                drawBrush(e);
              }}
              onPointerMove={(e) => {
                if (drawing) drawBrush(e);
              }}
              onPointerUp={() => {
                setDrawing(false);
                evaluateDigit();
              }}
              onPointerLeave={() => {
                if (drawing) {
                  setDrawing(false);
                  evaluateDigit();
                }
              }}
              className="h-56 w-56 rounded-2xl border-2 border-accent/45 cursor-crosshair touch-none"
              aria-label="Draw a handwritten digit from 0 to 9"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={clearDigit}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-1.5 font-mono text-xs text-ink hover:border-accent"
              >
                <Eraser className="h-3.5 w-3.5" />
                Clear Pad
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-surface/65 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-accent">14×14 Cosine-Template Softmax Output</span>
              <span className="font-display text-2xl font-bold text-ink">
                {digitResult ? `Pred: ${digitResult.pred}` : 'Draw 0–9'}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {Array.from({ length: 10 }, (_, d) => {
                const prob = digitResult ? digitResult.probs[d] * 100 : 0;
                const isBest = digitResult?.pred === d;
                return (
                  <div
                    key={d}
                    className={`rounded-xl border p-2 font-mono text-xs ${
                      isBest ? 'border-accent bg-accent/15 text-ink' : 'border-white/10 bg-bg/60 text-muted'
                    }`}
                  >
                    <div className="flex justify-between mb-1">
                      <span className="font-bold">{d}</span>
                      <span>{prob.toFixed(0)}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div className="h-full bg-accent transition-all duration-300" style={{ width: `${prob}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
