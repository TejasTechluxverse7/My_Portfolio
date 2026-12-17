import React, { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { content } from '../../data/content';
import { usePortfolio } from '../../context/PortfolioContext';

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

// Illustrative feature weights for link-selection conceptual visualization (explicitly labeled as illustrative)
const ILLUSTRATIVE_FEATURES = [
  { label: 'Optical VLC SNR (dB)', weight: 31, color: '#f59e0b' },
  { label: 'Weather Attenuation (Fog / Rain)', weight: 26, color: '#22d3ee' },
  { label: 'Inter-Vehicle Distance (m)', weight: 19, color: '#a855f7' },
  { label: 'RF Channel RSSI / Interference', weight: 15, color: '#38bdf8' },
  { label: 'Ambient Irradiance & Platoon Speed', weight: 9, color: '#84cc16' },
];

export function AiMlLab() {
  const { toggleTheme } = usePortfolio();

  // (a) Linear / Logistic Regression Playground
  const [algo, setAlgo] = useState('linear'); // linear | logistic
  const [activeClass, setActiveClass] = useState(1);
  const [linPts, setLinPts] = useState(DEFAULT_LINEAR);
  const [logPts, setLogPts] = useState(DEFAULT_LOGISTIC);
  const [dragIdx, setDragIdx] = useState(null);
  const canvasRef = useRef(null);

  // (c) Terminal state (no phone exposed)
  const [termInput, setTermInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'welcome',
      lines: [
        `TVK Research Terminal — ${content.name}`,
        `University of Delhi | CGPA ${content.cgpa} | Wireless · Silicon · Intelligence`,
        `Type 'help' or click a quick command chip.`,
      ],
    },
  ]);

  const points = algo === 'linear' ? linPts : logPts;
  const setPoints = algo === 'linear' ? setLinPts : setLogPts;

  // Compute Linear OLS or 2D Logistic Regression weights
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

    // Train lightweight 2D Logistic Regression via 250 GD steps
    let w1 = 1.0;
    let w2 = 1.0;
    let b = -1.0;
    const lr = 1.4;
    for (let iter = 0; iter < 250; iter += 1) {
      let gw1 = 0;
      let gw2 = 0;
      let gb = 0;
      for (const p of points) {
        const z = w1 * p.x + w2 * p.y + b;
        const pred = 1 / (1 + Math.exp(-z));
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

    ctx.fillStyle = '#060c18';
    ctx.fillRect(0, 0, W, H);

    // Logistic Probability Heatmap Background
    if (algo === 'logistic') {
      const cell = 14;
      for (let px = 0; px < W; px += cell) {
        for (let py = 0; py < H; py += cell) {
          const nx = px / W;
          const ny = 1 - py / H;
          const prob = 1 / (1 + Math.exp(-(model.w1 * nx + model.w2 * ny + model.b)));
          ctx.fillStyle = prob >= 0.5 ? `rgba(168, 85, 247, ${(prob - 0.5) * 0.42})` : `rgba(34, 211, 238, ${(0.5 - prob) * 0.42})`;
          ctx.fillRect(px, py, cell, cell);
        }
      }
    }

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

    if (algo === 'linear') {
      ctx.strokeStyle = '#a855f7';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, H - model.b * H);
      ctx.lineTo(W, H - (model.w + model.b) * H);
      ctx.stroke();
    } else if (Math.abs(model.w2) > 1e-4) {
      // Decision boundary: w1*x + w2*y + b = 0 => y = -(w1*x + b)/w2
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const y0 = -model.b / model.w2;
      const y1 = -(model.w1 + model.b) / model.w2;
      ctx.moveTo(0, H - y0 * H);
      ctx.lineTo(W, H - y1 * H);
      ctx.stroke();
    }

    points.forEach((p, idx) => {
      const px = p.x * W;
      const py = H - p.y * H;
      if (algo === 'linear') {
        const predY = H - (model.w * p.x + model.b) * H;
        ctx.strokeStyle = 'rgba(168,85,247,0.35)';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, predY);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.fillStyle = dragIdx === idx ? '#f59e0b' : algo === 'logistic' ? (p.cls === 1 ? '#a855f7' : '#22d3ee') : '#22d3ee';
      ctx.beginPath();
      ctx.arc(px, py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#060c18';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }, [algo, points, model, dragIdx]);

  const getNorm = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    return {
      x: Math.min(0.96, Math.max(0.04, (e.clientX - rect.left) / rect.width)),
      y: Math.min(0.96, Math.max(0.04, 1 - (e.clientY - rect.top) / rect.height)),
      cls: activeClass,
    };
  };

  const runCmd = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    let lines = [];
    if (cmd === 'help') {
      lines = ['Commands: help, skills, research, projects, experience, contact, theme, clear'];
    } else if (cmd === 'skills') {
      lines = content.skillGroups.map((g) => `• ${g.title}: ${g.items.map((i) => i.name).join(', ')}`);
    } else if (cmd === 'research') {
      lines = content.publications.map((p) => `• [${p.status}] ${p.title} (${p.venue})`);
    } else if (cmd === 'projects') {
      lines = content.projects.map((p) => `• [${p.year}] ${p.title} — ${p.results}`);
    } else if (cmd === 'experience') {
      lines = content.experience.map((e) => `• ${e.period} | ${e.role} @ ${e.organization}`);
    } else if (cmd === 'contact') {
      lines = [
        `Email   : ${content.contactEmail}`,
        `LinkedIn: ${content.socials[0].url}`,
        `GitHub  : ${content.socials[1].url}`,
        `LeetCode: ${content.socials[2].url}`,
      ];
    } else if (cmd === 'theme') {
      toggleTheme();
      lines = ['Theme toggled via View Transitions API.'];
    } else {
      lines = [`Unknown command '${cmd}'. Try 'help'.`];
    }
    setHistory((prev) => [...prev.slice(-8), { cmd: raw, lines }]);
  };

  return (
    <div className="space-y-6">
      {/* (a) Draggable Linear / Logistic Regression Playground */}
      <div className="rounded-2xl border border-purple-500/35 bg-surface/65 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400">
              DEMO 3A // IN-BROWSER TRAINING
            </span>
            <h4 className="font-display text-lg font-bold text-ink">Draggable Linear &amp; Logistic Regression</h4>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'linear', label: 'Linear Regression (OLS)' },
              { id: 'logistic', label: 'Logistic Classifier' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setAlgo(m.id)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs border ${
                  algo === m.id ? 'border-purple-400 bg-purple-500 text-white font-semibold' : 'border-white/10 text-muted'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-8">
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
              className="w-full h-56 sm:h-64 rounded-xl border border-purple-500/35 cursor-crosshair touch-none"
            />
            <p className="mt-1.5 font-mono text-[11px] text-muted">
              Click empty space to add points · Drag any point to watch decision boundary / OLS line adapt live.
            </p>
          </div>

          <div className="lg:col-span-4 space-y-3 font-mono text-xs">
            {algo === 'logistic' && (
              <div className="grid grid-cols-2 gap-2">
                {[
                  { cls: 0, label: 'Class 0 (Cyan)', bg: 'border-cyan-400 bg-cyan-400/20 text-cyan-300' },
                  { cls: 1, label: 'Class 1 (Violet)', bg: 'border-purple-400 bg-purple-500/20 text-purple-300' },
                ].map((c) => (
                  <button
                    key={c.cls}
                    type="button"
                    onClick={() => setActiveClass(c.cls)}
                    className={`rounded-xl border py-2 text-[11px] ${
                      activeClass === c.cls ? c.bg : 'border-white/10 text-muted'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}

            <div className="rounded-xl bg-bg/70 border border-white/10 p-3">
              {algo === 'linear' ? (
                <>
                  <span className="text-[10px] text-muted block">Fitted Line</span>
                  <span className="text-sm font-bold text-ink">
                    ŷ = {model.w.toFixed(2)}x {model.b >= 0 ? '+' : ''} {model.b.toFixed(2)}
                  </span>
                  <div className="mt-2 flex justify-between text-[11px]">
                    <span className="text-emerald-400">R² {(model.r2 * 100).toFixed(1)}%</span>
                    <span className="text-purple-400">MSE {model.mse.toFixed(4)}</span>
                  </div>
                </>
              ) : (
                <>
                  <span className="text-[10px] text-muted block">Decision Boundary Accuracy</span>
                  <span className="text-xl font-bold text-purple-400">{model.acc.toFixed(1)}%</span>
                  <span className="text-[10px] text-muted block mt-1">250-step Gradient Descent fit</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setPoints(algo === 'linear' ? DEFAULT_LINEAR : DEFAULT_LOGISTIC)}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 py-2 text-ink hover:border-purple-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Sample Points
            </button>
          </div>
        </div>
      </div>

      {/* (b) Illustrative Link-Selection Feature Importance + (c) Terminal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-surface/65 p-5 space-y-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400">
              DEMO 3B // ILLUSTRATIVE WEIGHTS (NOT RAW EMPIRICAL LOG)
            </span>
            <h4 className="font-display text-base font-bold text-ink">
              Link-Selection Feature Importance [Illustrative]
            </h4>
          </div>
          <div className="space-y-2.5 pt-1">
            {ILLUSTRATIVE_FEATURES.map((f) => (
              <div key={f.label} className="space-y-1">
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="text-ink/90">{f.label}</span>
                  <span className="text-muted">{f.weight}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${f.weight * 2.5}%`, backgroundColor: f.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* (c) Terminal-style Widget */}
        <div className="lg:col-span-7 rounded-2xl border border-purple-500/35 bg-[#050a14] text-slate-200 font-mono text-xs overflow-hidden flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-slate-900/80 px-4 py-2">
            <span className="text-[11px] text-slate-400">tejas@fot-du:~/lab</span>
            <div className="flex flex-wrap gap-1.5">
              {['help', 'skills', 'research', 'contact', 'clear'].map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => runCmd(c)}
                  className="rounded px-2 py-0.5 bg-white/5 hover:bg-purple-500/25 text-[10px] text-purple-300"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 max-h-52 overflow-y-auto p-3.5 space-y-2.5">
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                <p className="text-emerald-400">
                  <span className="text-purple-400">tejas@fot-du:~$</span> {entry.cmd}
                </p>
                {entry.lines.map((l, i) => (
                  <p key={i} className="text-slate-300 whitespace-pre-wrap pl-2">
                    {l}
                  </p>
                ))}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runCmd(termInput);
              setTermInput('');
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-slate-950 px-3.5 py-2"
          >
            <span className="text-purple-400 shrink-0">tejas@fot-du:~$</span>
            <input
              type="text"
              value={termInput}
              onChange={(e) => setTermInput(e.target.value)}
              placeholder="Type help, skills, research, contact..."
              aria-label="Portfolio terminal input"
              className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
            />
          </form>
        </div>
      </div>
    </div>
  );
}
