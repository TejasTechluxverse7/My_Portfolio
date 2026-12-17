import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useThemeTokens } from '../../hooks/useThemeTokens';
import { FigureCaption } from '../ui/MotionPrimitives';

function drawScopeAxes(ctx, W, H, pad, xLabel, yLabel, xTicks, yTicks, tokens) {
  ctx.fillStyle = tokens.surface;
  ctx.fillRect(0, 0, W, H);
  const pW = W - pad.l - pad.r;
  const pH = H - pad.t - pad.b;

  ctx.strokeStyle = tokens.gridLine;
  ctx.lineWidth = 1;
  ctx.fillStyle = tokens.muted;
  ctx.font = '10px monospace';

  xTicks.forEach((lbl, i) => {
    const x = pad.l + (i / Math.max(1, xTicks.length - 1)) * pW;
    ctx.beginPath();
    ctx.moveTo(x, pad.t);
    ctx.lineTo(x, H - pad.b);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillText(lbl, x, H - pad.b + 14);
  });

  yTicks.forEach((lbl, i) => {
    const y = H - pad.b - (i / Math.max(1, yTicks.length - 1)) * pH;
    ctx.beginPath();
    ctx.moveTo(pad.l, y);
    ctx.lineTo(W - pad.r, y);
    ctx.stroke();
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
  ctx.fillText(xLabel, pad.l + pW / 2, H - 5);
  ctx.save();
  ctx.translate(12, pad.t + pH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

function MosfetSvgCrossSection({ region, tokens }) {
  const inChannel = region !== 'Cutoff';
  const pinched = region.includes('Saturation');

  return (
    <svg viewBox="0 0 360 140" className="w-full h-36 rounded-md border border-[color:var(--border)] bg-surface" aria-label="n-MOSFET cross-section schematic">
      {/* p-Substrate */}
      <rect x="24" y="54" width="312" height="68" fill={tokens.surfaceAlt} stroke={tokens.ink} strokeWidth="1.2" />
      <text x="180" y="106" textAnchor="middle" fill={tokens.muted} fontSize="10" fontFamily="monospace">
        p-type Silicon Substrate
      </text>

      {/* n+ Source & Drain Wells */}
      <rect x="44" y="54" width="66" height="28" fill={tokens.surface} stroke={tokens.ink} strokeWidth="1.2" />
      <text x="77" y="72" textAnchor="middle" fill={tokens.ink} fontSize="10" fontFamily="monospace">n+ Source</text>
      <rect x="250" y="54" width="66" height="28" fill={tokens.surface} stroke={tokens.ink} strokeWidth="1.2" />
      <text x="283" y="72" textAnchor="middle" fill={tokens.ink} fontSize="10" fontFamily="monospace">n+ Drain</text>

      {/* Inversion Channel */}
      {inChannel && (
        <polygon
          points={pinched ? '110,55 250,55 250,58 110,66' : '110,55 250,55 250,64 110,64'}
          fill={tokens.accent}
          opacity="0.45"
        />
      )}

      {/* Gate Oxide + Polysilicon Gate */}
      <rect x="114" y="45" width="132" height="9" fill={tokens.surface} stroke={tokens.muted} strokeWidth="1" />
      <rect x="122" y="24" width="116" height="21" fill={tokens.accent} stroke={tokens.ink} strokeWidth="1.2" />
      <text x="180" y="38" textAnchor="middle" fill={tokens.accentInk} fontSize="10" fontWeight="600" fontFamily="monospace">
        Gate (VGS)
      </text>

      {/* Terminals S, G, D */}
      <line x1="77" y1="20" x2="77" y2="54" stroke={tokens.ink} strokeWidth="1.2" />
      <text x="77" y="15" textAnchor="middle" fill={tokens.ink} fontSize="10" fontFamily="monospace">S</text>
      <line x1="283" y1="20" x2="283" y2="54" stroke={tokens.ink} strokeWidth="1.2" />
      <text x="283" y="15" textAnchor="middle" fill={tokens.ink} fontSize="10" fontFamily="monospace">D</text>
    </svg>
  );
}

export function SemiconductorLab() {
  const tokens = useThemeTokens();

  const [vgs, setVgs] = useState(2.2);
  const [vds, setVds] = useState(1.8);
  const [vth, setVth] = useState(0.6);
  const [wl, setWl] = useState(12);
  const mosOutRef = useRef(null);
  const mosTransRef = useRef(null);

  const [dopingExp, setDopingExp] = useState(16.5);
  const [bias, setBias] = useState(0.0);
  const pnCanvasRef = useRef(null);

  const [betaRatio, setBetaRatio] = useState(1.0);
  const cmosCanvasRef = useRef(null);

  const mosRegion = useMemo(() => {
    const vov = vgs - vth;
    const kn = 0.18 * wl;
    let idMa = 0;
    let region = 'Cutoff';
    if (vov <= 0) {
      region = 'Cutoff';
      idMa = 0;
    } else if (vds < vov) {
      region = 'Linear (Triode)';
      idMa = kn * (vov * vds - 0.5 * vds * vds);
    } else {
      region = 'Saturation (Active)';
      idMa = 0.5 * kn * vov * vov * (1 + 0.04 * vds);
    }
    return { region, idMa, vov };
  }, [vgs, vds, vth, wl]);

  useEffect(() => {
    const outC = mosOutRef.current;
    const trC = mosTransRef.current;
    if (!outC || !trC) return;

    const kn = 0.18 * wl;
    const calcId = (g, d) => {
      const ov = g - vth;
      if (ov <= 0) return 0;
      if (d < ov) return kn * (ov * d - 0.5 * d * d);
      return 0.5 * kn * ov * ov * (1 + 0.04 * d);
    };

    const maxId = Math.max(1, calcId(3.3, 3.3));
    const pad = { l: 44, r: 14, t: 18, b: 32 };
    const yTicks = ['0', (maxId / 2).toFixed(1), maxId.toFixed(1)];

    // 1. Output Curves
    const oCtx = outC.getContext('2d');
    const OW = outC.width;
    const OH = outC.height;
    drawScopeAxes(oCtx, OW, OH, pad, 'Drain Voltage VDS (V)', 'ID (mA)', ['0', '1.1', '2.2', '3.3'], yTicks, tokens);
    const pW = OW - pad.l - pad.r;
    const pH = OH - pad.t - pad.b;

    [1.2, 1.8, 2.4, 3.0, vgs].forEach((vgVal, idx) => {
      const isCur = idx === 4;
      oCtx.strokeStyle = isCur ? tokens.accent : tokens.muted;
      oCtx.lineWidth = isCur ? 2.4 : 1;
      oCtx.beginPath();
      for (let d = 0; d <= 3.3; d += 0.08) {
        const px = pad.l + (d / 3.3) * pW;
        const py = OH - pad.b - (calcId(vgVal, d) / maxId) * pH;
        if (d === 0) oCtx.moveTo(px, py);
        else oCtx.lineTo(px, py);
      }
      oCtx.stroke();
    });

    const opX = pad.l + (vds / 3.3) * pW;
    const opY = OH - pad.b - (mosRegion.idMa / maxId) * pH;
    oCtx.fillStyle = tokens.ink;
    oCtx.beginPath();
    oCtx.arc(opX, opY, 4.5, 0, Math.PI * 2);
    oCtx.fill();

    // 2. Transfer Curve
    const tCtx = trC.getContext('2d');
    const TW = trC.width;
    const TH = trC.height;
    drawScopeAxes(tCtx, TW, TH, pad, 'Gate Voltage VGS (V)', 'ID (mA)', ['0', '1.1', '2.2', '3.3'], yTicks, tokens);
    const tW = TW - pad.l - pad.r;
    const tH = TH - pad.t - pad.b;

    tCtx.strokeStyle = tokens.accent;
    tCtx.lineWidth = 2.4;
    tCtx.beginPath();
    for (let g = 0; g <= 3.3; g += 0.08) {
      const px = pad.l + (g / 3.3) * tW;
      const py = TH - pad.b - (calcId(g, vds) / maxId) * tH;
      if (g === 0) tCtx.moveTo(px, py);
      else tCtx.lineTo(px, py);
    }
    tCtx.stroke();

    const tX = pad.l + (vgs / 3.3) * tW;
    const tY = TH - pad.b - (mosRegion.idMa / maxId) * tH;
    tCtx.fillStyle = tokens.ink;
    tCtx.beginPath();
    tCtx.arc(tX, tY, 4.5, 0, Math.PI * 2);
    tCtx.fill();
  }, [vgs, vds, vth, wl, mosRegion.idMa, tokens]);

  const pnMetrics = useMemo(() => {
    const N = Math.pow(10, dopingExp);
    const ni = 1.5e10;
    const vt = 0.0259;
    const vbi = 2 * vt * Math.log(N / ni);
    const effBarrier = Math.max(0.15, vbi - bias);
    const depNorm = Math.min(0.42, Math.max(0.08, (0.28 * Math.sqrt(effBarrier / 0.8)) / Math.pow(10, (dopingExp - 16) * 0.35)));
    return { vbi, effBarrier, depNorm };
  }, [dopingExp, bias]);

  useEffect(() => {
    const c = pnCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const W = c.width;
    const H = c.height;
    const pad = { l: 42, r: 14, t: 20, b: 28 };
    drawScopeAxes(ctx, W, H, pad, 'Spatial Coordinate x', 'Energy E (eV)', ['P', 'W_dep', 'N'], ['-0.6', '0', '+0.6'], tokens);

    const cx = pad.l + (W - pad.l - pad.r) / 2;
    const depHalf = (W - pad.l - pad.r) * pnMetrics.depNorm * 0.5;

    ctx.fillStyle = tokens.accent;
    ctx.globalAlpha = 0.1;
    ctx.fillRect(cx - depHalf, pad.t, depHalf * 2, H - pad.t - pad.b);
    ctx.globalAlpha = 1;

    // Fermi level
    ctx.strokeStyle = tokens.muted;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(pad.l, H * 0.5);
    ctx.lineTo(W - pad.r, H * 0.5 + bias * 20);
    ctx.stroke();
    ctx.setLineDash([]);

    const stepPx = Math.min(48, pnMetrics.effBarrier * 38);
    const drawBand = (baseY, col, lbl) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let x = pad.l; x <= W - pad.r; x += 3) {
        const s = 1 / (1 + Math.exp(-(x - cx) / Math.max(8, depHalf * 0.35)));
        const y = baseY - stepPx * 0.5 + stepPx * s;
        if (x === pad.l) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.font = '10px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(lbl, pad.l + 6, baseY - stepPx * 0.5 - 5);
    };

    drawBand(H * 0.34, tokens.accent, 'Ec');
    drawBand(H * 0.68, tokens.ink, 'Ev');
  }, [pnMetrics, bias, tokens]);

  useEffect(() => {
    const c = cmosCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const W = c.width;
    const H = c.height;
    const pad = { l: 42, r: 14, t: 20, b: 30 };
    drawScopeAxes(ctx, W, H, pad, 'Input Vin (V)', 'Vout (V)', ['0', '0.6', '1.2', '1.8'], ['0', '0.9', '1.8'], tokens);

    const pW = W - pad.l - pad.r;
    const pH = H - pad.t - pad.b;
    const vdd = 1.8;
    const vm = (vdd / (1 + Math.sqrt(betaRatio))) * 0.92 + 0.08;

    ctx.strokeStyle = tokens.muted;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, H - pad.b);
    ctx.lineTo(W - pad.r, pad.t);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = tokens.accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let vin = 0; vin <= vdd; vin += 0.03) {
      const vout = vdd / (1 + Math.exp((vin - vm) * 14));
      const px = pad.l + (vin / vdd) * pW;
      const py = H - pad.b - (vout / vdd) * pH;
      if (vin === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.fillStyle = tokens.ink;
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`VM = ${vm.toFixed(2)} V`, W - 18, 14);
  }, [betaRatio, tokens]);

  return (
    <div className="space-y-6">
      <div className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--border)] pb-3">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Instrument 2A · Square-Law Analytical Model
            </span>
            <h4 className="font-display text-lg font-semibold text-ink">MOSFET I–V Explorer &amp; Channel Schematic</h4>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded-sm border border-accent bg-accent/10 px-2.5 py-1 text-accent font-semibold">
              {mosRegion.region}
            </span>
            <span className="rounded-sm border border-[color:var(--border)] bg-surface px-2.5 py-1 text-ink">
              ID = {mosRegion.idMa.toFixed(2)} mA
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
          {[
            { label: 'VGS (Gate)', val: vgs, min: 0, max: 3.3, step: 0.1, unit: 'V', set: setVgs },
            { label: 'VDS (Drain)', val: vds, min: 0, max: 3.3, step: 0.1, unit: 'V', set: setVds },
            { label: 'Vth (Threshold)', val: vth, min: 0.3, max: 1.2, step: 0.05, unit: 'V', set: setVth },
            { label: 'Aspect W/L', val: wl, min: 2, max: 40, step: 1, unit: '', set: setWl },
          ].map((ctl) => (
            <div key={ctl.label} className="rounded-md border border-[color:var(--border)] bg-surface p-3">
              <div className="flex justify-between mb-1">
                <span className="text-muted">{ctl.label}</span>
                <span className="text-accent font-semibold">
                  {Number(ctl.val).toFixed(ctl.step < 1 ? 2 : 0)} {ctl.unit}
                </span>
              </div>
              <input
                type="range"
                min={ctl.min}
                max={ctl.max}
                step={ctl.step}
                value={ctl.val}
                aria-label={ctl.label}
                onChange={(e) => ctl.set(Number(e.target.value))}
                className="w-full accent-[rgb(var(--accent-rgb))]"
              />
            </div>
          ))}
        </div>

        <MosfetSvgCrossSection region={mosRegion.region} tokens={tokens} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <canvas ref={mosOutRef} width={450} height={260} className="w-full aspect-[16/9] rounded-md border border-[color:var(--border)]" />
          <canvas ref={mosTransRef} width={450} height={260} className="w-full aspect-[16/9] rounded-md border border-[color:var(--border)]" />
        </div>
        <FigureCaption fig="Fig. 5" text="n-MOSFET cross-section schematic and analytical ID–VDS / ID–VGS characteristic curves." />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent">Instrument 2B · Band Physics</span>
              <h4 className="font-display text-base font-semibold text-ink">PN-Junction Energy Band Diagram</h4>
            </div>
            <span className="font-mono text-xs text-accent font-semibold">Vbi = {pnMetrics.vbi.toFixed(2)} V</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted">Doping (Na = Nd)</span>
                <span className="text-accent">10^{dopingExp.toFixed(1)} cm⁻³</span>
              </div>
              <input
                type="range"
                min="15"
                max="18"
                step="0.2"
                value={dopingExp}
                aria-label="Doping concentration exponent"
                onChange={(e) => setDopingExp(Number(e.target.value))}
                className="w-full accent-[rgb(var(--accent-rgb))]"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted">Applied Bias (Va)</span>
                <span className="text-accent">{bias >= 0 ? '+' : ''}{bias.toFixed(2)} V</span>
              </div>
              <input
                type="range"
                min="-0.8"
                max="0.6"
                step="0.05"
                value={bias}
                aria-label="PN bias voltage"
                onChange={(e) => setBias(Number(e.target.value))}
                className="w-full accent-[rgb(var(--accent-rgb))]"
              />
            </div>
          </div>

          <canvas ref={pnCanvasRef} width={420} height={240} className="w-full aspect-[7/4] rounded-md border border-[color:var(--border)]" />
        </div>

        <div className="rounded-md border border-[color:var(--border)] bg-surface-alt/50 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent">Instrument 2C · CMOS Logic</span>
              <h4 className="font-display text-base font-semibold text-ink">CMOS Inverter Voltage-Transfer Curve</h4>
            </div>
            <span className="font-mono text-xs text-accent font-semibold">βn/βp = {betaRatio.toFixed(2)}</span>
          </div>

          <div className="font-mono text-xs">
            <div className="flex justify-between mb-1">
              <span className="text-muted">NMOS / PMOS Ratio (βn / βp)</span>
              <span className="text-accent">{betaRatio.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min="0.4"
              max="2.5"
              step="0.05"
              value={betaRatio}
              aria-label="CMOS drive strength ratio"
              onChange={(e) => setBetaRatio(Number(e.target.value))}
              className="w-full accent-[rgb(var(--accent-rgb))]"
            />
          </div>

          <canvas ref={cmosCanvasRef} width={420} height={240} className="w-full aspect-[7/4] rounded-md border border-[color:var(--border)]" />
        </div>
      </div>
    </div>
  );
}
