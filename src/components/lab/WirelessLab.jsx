import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useThemeTokens } from '../../hooks/useThemeTokens';
import { FigureCaption } from '../ui/MotionPrimitives';

function erfcApprox(x) {
  const z = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * z);
  const poly =
    t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429))));
  const res = poly * Math.exp(-z * z);
  return x >= 0 ? res : 2 - res;
}

function qFunc(x) {
  return 0.5 * erfcApprox(x / Math.SQRT2);
}

function drawInstrumentAxes(ctx, W, H, pad, xLabel, yLabel, xTicks, yTicks, tokens) {
  ctx.fillStyle = tokens.surface;
  ctx.fillRect(0, 0, W, H);

  const plotW = W - pad.l - pad.r;
  const plotH = H - pad.t - pad.b;

  // Grid + Ticks
  ctx.strokeStyle = tokens.gridLine;
  ctx.lineWidth = 1;
  ctx.fillStyle = tokens.muted;
  ctx.font = '10px monospace';

  xTicks.forEach((lbl, i) => {
    const x = pad.l + (i / Math.max(1, xTicks.length - 1)) * plotW;
    ctx.beginPath();
    ctx.moveTo(x, pad.t);
    ctx.lineTo(x, H - pad.b);
    ctx.stroke();

    ctx.strokeStyle = tokens.ink;
    ctx.beginPath();
    ctx.moveTo(x, H - pad.b);
    ctx.lineTo(x, H - pad.b + 4);
    ctx.stroke();
    ctx.strokeStyle = tokens.gridLine;

    ctx.textAlign = 'center';
    ctx.fillText(lbl, x, H - pad.b + 15);
  });

  yTicks.forEach((lbl, i) => {
    const y = H - pad.b - (i / Math.max(1, yTicks.length - 1)) * plotH;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(W - pad.r, y);
    ctx.stroke();

    ctx.strokeStyle = tokens.ink;
    ctx.beginPath();
    ctx.moveTo(pad.l - 4, y);
    ctx.lineTo(pad.l, y);
    ctx.stroke();
    ctx.strokeStyle = tokens.gridLine;

    ctx.textAlign = 'right';
    ctx.fillText(lbl, pad.l - 7, y + 3);
  });

  // Main border axes
  ctx.strokeStyle = tokens.ink;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(pad.l, pad.t);
  ctx.lineTo(pad.l, H - pad.b);
  ctx.lineTo(W - pad.r, H - pad.b);
  ctx.stroke();

  // Axis Titles
  ctx.fillStyle = tokens.ink;
  ctx.textAlign = 'center';
  ctx.fillText(xLabel, pad.l + plotW / 2, H - 5);
  ctx.save();
  ctx.translate(12, pad.t + plotH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

export function WirelessLab() {
  const tokens = useThemeTokens();

  const [distance, setDistance] = useState(28);
  const [weather, setWeather] = useState(25);
  const [ambient, setAmbient] = useState(20);

  const [mod, setMod] = useState('QPSK');
  const [snrDb, setSnrDb] = useState(12);
  const constCanvasRef = useRef(null);
  const berCanvasRef = useRef(null);

  const [freqGhz, setFreqGhz] = useState(5.9);
  const [friisDist, setFriisDist] = useState(50);
  const [txPower, setTxPower] = useState(20);
  const [txGain, setTxGain] = useState(3);
  const [rxGain, setRxGain] = useState(3);

  const linkSim = useMemo(() => {
    const fogFactor = weather / 100;
    const ambFactor = ambient / 100;
    const vlcRaw = Math.exp(-distance / 42) * Math.exp(-fogFactor * 2.45) * (1 - ambFactor * 0.45);
    const rfRaw = 0.78 * Math.exp(-distance / 150) * (1 - fogFactor * 0.14);

    const vlcUtility = Math.round(vlcRaw * 100);
    const rfUtility = Math.round(rfRaw * 100);
    const aggUtility =
      vlcUtility > 32 && rfUtility > 40 ? Math.min(100, Math.round(vlcUtility * 0.62 + rfUtility * 0.68)) : Math.max(vlcUtility, rfUtility);

    let decision = 'RF Link';
    if (vlcUtility > rfUtility + 12 && vlcUtility >= 55) decision = 'VLC Optical Link';
    else if (vlcUtility > 32 && rfUtility > 40 && aggUtility >= Math.max(vlcUtility, rfUtility))
      decision = 'Aggregated (RF + VLC)';

    return { vlcUtility, rfUtility, aggUtility, decision };
  }, [distance, weather, ambient]);

  useEffect(() => {
    const cCanvas = constCanvasRef.current;
    const bCanvas = berCanvasRef.current;
    if (!cCanvas || !bCanvas) return;

    // 1. IQ Constellation Plot with Axes & Ticks
    const cCtx = cCanvas.getContext('2d');
    const W = cCanvas.width;
    const H = cCanvas.height;
    const pad = { l: 42, r: 16, t: 22, b: 32 };
    drawInstrumentAxes(cCtx, W, H, pad, 'In-Phase (I)', 'Quadrature (Q)', ['-1.5', '0', '+1.5'], ['-1.5', '0', '+1.5'], tokens);

    const cx = pad.l + (W - pad.l - pad.r) / 2;
    const cy = pad.t + (H - pad.t - pad.b) / 2;

    // Crosshairs
    cCtx.strokeStyle = tokens.muted;
    cCtx.setLineDash([3, 3]);
    cCtx.beginPath();
    cCtx.moveTo(cx, pad.t);
    cCtx.lineTo(cx, H - pad.b);
    cCtx.moveTo(pad.l, cy);
    cCtx.lineTo(W - pad.r, cy);
    cCtx.stroke();
    cCtx.setLineDash([]);

    let basePts = [];
    if (mod === 'BPSK') basePts = [[-1, 0], [1, 0]];
    else if (mod === 'QPSK') {
      const s = 1 / Math.SQRT2;
      basePts = [[-s, -s], [-s, s], [s, -s], [s, s]];
    } else {
      const norm = 1 / Math.sqrt(10);
      [-3, -1, 1, 3].forEach((i) => [-3, -1, 1, 3].forEach((q) => basePts.push([i * norm, q * norm])));
    }

    const snrLin = Math.pow(10, snrDb / 10);
    const sigma = 1 / Math.sqrt(2 * snrLin);
    const scale = Math.min(W - pad.l - pad.r, H - pad.t - pad.b) * 0.34;

    cCtx.fillStyle = tokens.muted;
    cCtx.globalAlpha = 0.65;
    for (let s = 0; s < 120; s += 1) {
      const pt = basePts[s % basePts.length];
      const u1 = ((Math.sin(s * 12.9898) * 43758.5453) % 1 + 1) % 1 || 0.5;
      const u2 = ((Math.sin(s * 78.233) * 19341.123) % 1 + 1) % 1 || 0.5;
      const z0 = Math.sqrt(-2 * Math.log(Math.max(u1, 1e-4))) * Math.cos(2 * Math.PI * u2);
      const z1 = Math.sqrt(-2 * Math.log(Math.max(u1, 1e-4))) * Math.sin(2 * Math.PI * u2);
      cCtx.beginPath();
      cCtx.arc(cx + (pt[0] + z0 * sigma) * scale, cy - (pt[1] + z1 * sigma) * scale, 2, 0, Math.PI * 2);
      cCtx.fill();
    }
    cCtx.globalAlpha = 1;

    cCtx.fillStyle = tokens.accent;
    basePts.forEach(([ix, iy]) => {
      cCtx.beginPath();
      cCtx.arc(cx + ix * scale, cy - iy * scale, 4, 0, Math.PI * 2);
      cCtx.fill();
    });

    // 2. Theoretical BER vs SNR Plot
    const bCtx = bCanvas.getContext('2d');
    const BW = bCanvas.width;
    const BH = bCanvas.height;
    const bPad = { l: 48, r: 16, t: 22, b: 32 };
    drawInstrumentAxes(
      bCtx,
      BW,
      BH,
      bPad,
      'SNR (dB)',
      'log10(BER)',
      ['0', '6', '12', '18', '24'],
      ['-6', '-4', '-2', '0'],
      tokens
    );

    const pW = BW - bPad.l - bPad.r;
    const pH = BH - bPad.t - bPad.b;

    const calcBer = (m, db) => {
      const g = Math.pow(10, db / 10);
      if (m === 'BPSK' || m === 'QPSK') return Math.max(1e-6, qFunc(Math.sqrt(2 * g)));
      return Math.max(1e-6, 0.75 * qFunc(Math.sqrt(0.4 * g)));
    };

    const drawCurve = (m, dashed) => {
      bCtx.strokeStyle = m === mod ? tokens.accent : tokens.muted;
      bCtx.lineWidth = m === mod ? 2.2 : 1.2;
      if (dashed) bCtx.setLineDash([4, 3]);
      bCtx.beginPath();
      for (let db = 0; db <= 24; db += 0.5) {
        const ber = calcBer(m, db);
        const px = bPad.l + (db / 24) * pW;
        const py = bPad.t + ((0 - Math.log10(ber)) / 6) * pH;
        if (db === 0) bCtx.moveTo(px, py);
        else bCtx.lineTo(px, py);
      }
      bCtx.stroke();
      bCtx.setLineDash([]);
    };

    drawCurve('BPSK', false);
    drawCurve('16-QAM', true);

    const curBer = calcBer(mod, snrDb);
    const mx = bPad.l + (snrDb / 24) * pW;
    const my = bPad.t + ((0 - Math.log10(curBer)) / 6) * pH;
    bCtx.fillStyle = tokens.accent;
    bCtx.beginPath();
    bCtx.arc(mx, my, 4.5, 0, Math.PI * 2);
    bCtx.fill();

    bCtx.fillStyle = tokens.ink;
    bCtx.font = '10px monospace';
    bCtx.textAlign = 'right';
    bCtx.fillText(`BER ≈ ${curBer.toExponential(1)}`, BW - 18, 14);
  }, [mod, snrDb, tokens]);

  const friis = useMemo(() => {
    const fHz = freqGhz * 1e9;
    const fspl = 20 * Math.log10(Math.max(1, friisDist)) + 20 * Math.log10(fHz) - 147.55;
    const prDbm = txPower + txGain + rxGain - fspl;
    return { fspl, prDbm };
  }, [freqGhz, friisDist, txPower, txGain, rxGain]);

  return (
    <div className="space-y-6">
      {/* 1A: Hybrid RF/VLC Link Selector */}
      <div className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--border)] pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Instrument 1A · Illustrative Channel Model
            </span>
            <h4 className="font-display text-lg font-semibold text-ink">Hybrid RF / VLC Adaptive Link Selector</h4>
          </div>
          <span className="rounded-sm border border-accent bg-accent/10 px-3 py-1 font-mono text-xs font-semibold text-accent">
            Model Decision: {linkSim.decision}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Platoon Distance (d)', val: distance, unit: 'm', min: 5, max: 100, set: setDistance },
            { label: 'Rain / Fog Attenuation', val: weather, unit: '%', min: 0, max: 100, set: setWeather },
            { label: 'Ambient Light Noise', val: ambient, unit: 'klux', min: 0, max: 100, set: setAmbient },
          ].map((ctl) => (
            <div key={ctl.label} className="rounded-md border border-[color:var(--border)] bg-surface p-3">
              <div className="flex justify-between font-mono text-xs mb-1.5">
                <span className="text-muted">{ctl.label}</span>
                <span className="text-accent font-semibold">
                  {ctl.val} {ctl.unit}
                </span>
              </div>
              <input
                type="range"
                min={ctl.min}
                max={ctl.max}
                value={ctl.val}
                aria-label={ctl.label}
                onChange={(e) => ctl.set(Number(e.target.value))}
                className="w-full accent-[rgb(var(--accent-rgb))]"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          {[
            { label: 'VLC Optical Utility', val: linkSim.vlcUtility, opacity: 0.55 },
            { label: 'RF Sub-6GHz Utility', val: linkSim.rfUtility, opacity: 0.78 },
            { label: 'Aggregated Utility', val: linkSim.aggUtility, opacity: 1.0 },
          ].map((bar) => (
            <div key={bar.label} className="rounded-md border border-[color:var(--border)] bg-surface p-3 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-muted">{bar.label}</span>
                <span className="text-ink font-semibold tabular-nums">{bar.val}%</span>
              </div>
              <div className="h-2 w-full rounded-sm bg-surface-alt overflow-hidden border border-[color:var(--border)]">
                <div className="h-full bg-accent transition-all duration-200" style={{ width: `${bar.val}%`, opacity: bar.opacity }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 1B: Constellation + BER & 1C: Friis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <figure className="lg:col-span-7 rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent">Instrument 1B · Modulation</span>
              <h4 className="font-display text-base font-semibold text-ink">IQ Constellation &amp; BER vs. SNR</h4>
            </div>
            <div className="flex gap-1.5">
              {['BPSK', 'QPSK', '16-QAM'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMod(m)}
                  className={`rounded-sm px-2.5 py-1 font-mono text-[11px] border ${
                    mod === m
                      ? 'border-accent bg-accent text-accent-ink font-medium'
                      : 'border-[color:var(--border)] bg-surface text-muted hover:text-ink'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between font-mono text-xs mb-1">
              <span className="text-muted">Channel SNR</span>
              <span className="text-accent font-semibold">{snrDb} dB</span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              step="0.5"
              value={snrDb}
              aria-label="Channel SNR in dB"
              onChange={(e) => setSnrDb(Number(e.target.value))}
              className="w-full accent-[rgb(var(--accent-rgb))]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <canvas ref={constCanvasRef} width={420} height={280} className="w-full aspect-[3/2] rounded-md border border-[color:var(--border)]" />
            <canvas ref={berCanvasRef} width={420} height={280} className="w-full aspect-[3/2] rounded-md border border-[color:var(--border)]" />
          </div>

          <FigureCaption fig="Fig. 4" text="Simulated AWGN IQ symbol cloud (left) and analytical BER waterfall (right: solid BPSK/QPSK, dashed 16-QAM)." />
        </figure>

        <div className="lg:col-span-5 rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">Instrument 1C · Propagation</span>
            <h4 className="font-display text-base font-semibold text-ink">Friis Free-Space Path-Loss Calculator</h4>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted">Carrier Frequency (f)</span>
                <span className="text-accent font-semibold">{freqGhz.toFixed(1)} GHz</span>
              </div>
              <input
                type="range"
                min="0.9"
                max="28"
                step="0.5"
                value={freqGhz}
                aria-label="Frequency in GHz"
                onChange={(e) => setFreqGhz(Number(e.target.value))}
                className="w-full accent-[rgb(var(--accent-rgb))]"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted">Distance (d)</span>
                <span className="text-accent font-semibold">{friisDist} m</span>
              </div>
              <input
                type="range"
                min="5"
                max="500"
                step="5"
                value={friisDist}
                aria-label="Distance in meters"
                onChange={(e) => setFriisDist(Number(e.target.value))}
                className="w-full accent-[rgb(var(--accent-rgb))]"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Pt (dBm)', val: txPower, set: setTxPower },
                { label: 'Gt (dBi)', val: txGain, set: setTxGain },
                { label: 'Gr (dBi)', val: rxGain, set: setRxGain },
              ].map((inp) => (
                <label key={inp.label} className="rounded-md border border-[color:var(--border)] bg-surface p-2">
                  <span className="text-[10px] text-muted block">{inp.label}</span>
                  <input
                    type="number"
                    value={inp.val}
                    onChange={(e) => inp.set(Number(e.target.value))}
                    className="w-full bg-transparent text-ink font-semibold focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="rounded-md border border-[color:var(--border)] bg-surface p-3">
              <span className="text-[10px] text-muted block">Path Loss (FSPL)</span>
              <span className="text-lg font-semibold text-ink">{friis.fspl.toFixed(1)} dB</span>
            </div>
            <div className="rounded-md border border-[color:var(--border)] bg-surface p-3">
              <span className="text-[10px] text-muted block">Rx Power (Pr)</span>
              <span className="text-lg font-semibold text-accent">{friis.prDbm.toFixed(1)} dBm</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
