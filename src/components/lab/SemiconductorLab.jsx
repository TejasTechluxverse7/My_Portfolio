import React, { useEffect, useMemo, useRef, useState } from 'react';

export function SemiconductorLab() {
  // (a) MOSFET I-V Explorer
  const [vgs, setVgs] = useState(2.2);
  const [vds, setVds] = useState(1.8);
  const [vth, setVth] = useState(0.6);
  const [wl, setWl] = useState(12);
  const mosOutRef = useRef(null);
  const mosTransRef = useRef(null);

  // (b) PN Junction Doping Slider (log10 cm^-3: 15..18)
  const [dopingExp, setDopingExp] = useState(16.5);
  const [bias, setBias] = useState(0.0);
  const pnCanvasRef = useRef(null);

  // (c) CMOS Inverter VTC beta_n / beta_p ratio
  const [betaRatio, setBetaRatio] = useState(1.0);
  const cmosCanvasRef = useRef(null);

  const mosRegion = useMemo(() => {
    const vov = vgs - vth;
    const kn = 0.18 * wl; // mA/V^2 illustrative analytical mobility*Cox
    let idMa = 0;
    let region = 'Cutoff';
    if (vov <= 0) {
      region = 'Cutoff (Subthreshold)';
      idMa = 0;
    } else if (vds < vov) {
      region = 'Linear / Triode';
      idMa = kn * (vov * vds - 0.5 * vds * vds);
    } else {
      region = 'Saturation (Active)';
      idMa = 0.5 * kn * vov * vov * (1 + 0.04 * vds);
    }
    return { region, idMa, vov };
  }, [vgs, vds, vth, wl]);

  // Draw MOSFET Output & Transfer Curves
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
    const pad = 28;

    // 1. Output Curves (Id vs Vds)
    const oCtx = outC.getContext('2d');
    const OW = outC.width;
    const OH = outC.height;
    oCtx.fillStyle = '#060c18';
    oCtx.fillRect(0, 0, OW, OH);

    [1.2, 1.8, 2.4, 3.0, vgs].forEach((vgVal, idx) => {
      const isCurrent = idx === 4;
      oCtx.strokeStyle = isCurrent ? '#f59e0b' : 'rgba(148, 163, 184, 0.35)';
      oCtx.lineWidth = isCurrent ? 2.6 : 1.2;
      oCtx.beginPath();
      for (let d = 0; d <= 3.3; d += 0.08) {
        const id = calcId(vgVal, d);
        const px = pad + (d / 3.3) * (OW - pad * 1.4);
        const py = OH - pad - (id / maxId) * (OH - pad * 1.6);
        if (d === 0) oCtx.moveTo(px, py);
        else oCtx.lineTo(px, py);
      }
      oCtx.stroke();
    });

    // Pinpoint Vds = Vgs - Vth boundary dashed parabola & operating dot
    const opX = pad + (vds / 3.3) * (OW - pad * 1.4);
    const opY = OH - pad - (mosRegion.idMa / maxId) * (OH - pad * 1.6);
    oCtx.fillStyle = '#22d3ee';
    oCtx.beginPath();
    oCtx.arc(opX, opY, 5.5, 0, Math.PI * 2);
    oCtx.fill();

    oCtx.fillStyle = '#94a3b8';
    oCtx.font = '10px monospace';
    oCtx.fillText('OUTPUT CURVE: ID vs VDS', 10, 16);

    // 2. Transfer Curve (Id vs Vgs at current Vds)
    const tCtx = trC.getContext('2d');
    const TW = trC.width;
    const TH = trC.height;
    tCtx.fillStyle = '#060c18';
    tCtx.fillRect(0, 0, TW, TH);

    tCtx.strokeStyle = '#f59e0b';
    tCtx.lineWidth = 2.4;
    tCtx.beginPath();
    for (let g = 0; g <= 3.3; g += 0.08) {
      const id = calcId(g, vds);
      const px = pad + (g / 3.3) * (TW - pad * 1.4);
      const py = TH - pad - (id / maxId) * (TH - pad * 1.6);
      if (g === 0) tCtx.moveTo(px, py);
      else tCtx.lineTo(px, py);
    }
    tCtx.stroke();

    const tX = pad + (vgs / 3.3) * (TW - pad * 1.4);
    const tY = TH - pad - (mosRegion.idMa / maxId) * (TH - pad * 1.6);
    tCtx.fillStyle = '#22d3ee';
    tCtx.beginPath();
    tCtx.arc(tX, tY, 5.5, 0, Math.PI * 2);
    tCtx.fill();

    tCtx.fillStyle = '#94a3b8';
    tCtx.font = '10px monospace';
    tCtx.fillText(`TRANSFER CURVE: ID vs VGS (Vth=${vth.toFixed(1)}V)`, 10, 16);
  }, [vgs, vds, vth, wl, mosRegion.idMa]);

  // Draw PN-Junction Energy Band Diagram
  const pnMetrics = useMemo(() => {
    const N = Math.pow(10, dopingExp);
    const ni = 1.5e10;
    const vt = 0.0259;
    const vbi = 2 * vt * Math.log(N / ni);
    const effBarrier = Math.max(0.15, vbi - bias);
    const depNorm = Math.min(0.42, Math.max(0.08, 0.28 * Math.sqrt(effBarrier / 0.8) / Math.pow(10, (dopingExp - 16) * 0.35)));
    return { N, vbi, effBarrier, depNorm };
  }, [dopingExp, bias]);

  useEffect(() => {
    const c = pnCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const W = c.width;
    const H = c.height;
    ctx.fillStyle = '#060c18';
    ctx.fillRect(0, 0, W, H);

    const depHalf = W * pnMetrics.depNorm * 0.5;
    const cx = W / 2;

    // Depletion shade
    ctx.fillStyle = 'rgba(245, 158, 11, 0.1)';
    ctx.fillRect(cx - depHalf, 24, depHalf * 2, H - 48);

    // Fermi Level (flat in equilibrium, split slightly under bias)
    ctx.strokeStyle = 'rgba(148,163,184,0.6)';
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(14, H * 0.52);
    ctx.lineTo(W - 14, H * 0.52 + bias * 24);
    ctx.stroke();
    ctx.setLineDash([]);

    const stepPx = Math.min(54, pnMetrics.effBarrier * 42);
    const drawBand = (baseY, col, label) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let x = 14; x <= W - 14; x += 4) {
        const s = 1 / (1 + Math.exp(-(x - cx) / Math.max(8, depHalf * 0.35)));
        const y = baseY - stepPx * 0.5 + stepPx * s;
        if (x === 14) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.font = '10px monospace';
      ctx.fillText(label, 18, baseY - stepPx * 0.5 - 6);
    };

    drawBand(H * 0.34, '#22d3ee', 'Ec');
    drawBand(H * 0.72, '#a855f7', 'Ev');

    ctx.fillStyle = '#f59e0b';
    ctx.font = '10px monospace';
    ctx.fillText(`P-TYPE    |  W_dep  |    N-TYPE`, cx - 96, 16);
  }, [pnMetrics, bias]);

  // Draw CMOS Inverter Voltage Transfer Curve (VTC)
  useEffect(() => {
    const c = cmosCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    const W = c.width;
    const H = c.height;
    ctx.fillStyle = '#060c18';
    ctx.fillRect(0, 0, W, H);

    const pad = 26;
    const vdd = 1.8;
    const vm = vdd / (1 + Math.sqrt(betaRatio)) * 0.92 + 0.08;

    // Unity gain diagonal
    ctx.strokeStyle = 'rgba(148,163,184,0.28)';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pad, H - pad);
    ctx.lineTo(W - pad, pad);
    ctx.stroke();
    ctx.setLineDash([]);

    // VTC Sigmoid transfer
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let vin = 0; vin <= vdd; vin += 0.03) {
      const vout = vdd / (1 + Math.exp((vin - vm) * 14));
      const px = pad + (vin / vdd) * (W - pad * 2);
      const py = H - pad - (vout / vdd) * (H - pad * 2);
      if (vin === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // VM marker
    const vmx = pad + (vm / vdd) * (W - pad * 2);
    const vmy = H - pad - (0.5 * (H - pad * 2));
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.arc(vmx, vmy, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px monospace';
    ctx.fillText(`CMOS VTC (VDD=1.8V) · VM=${vm.toFixed(2)}V`, 10, 16);
  }, [betaRatio]);

  return (
    <div className="space-y-6">
      {/* (a) MOSFET I-V Explorer */}
      <div className="rounded-2xl border border-amber-400/35 bg-surface/65 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400">
              DEMO 2A // ANALYTICAL SQUARE-LAW MODEL
            </span>
            <h4 className="font-display text-lg font-bold text-ink">MOSFET I_D–V Characteristics Explorer</h4>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded-full bg-amber-500/15 border border-amber-400/45 px-3 py-1 text-amber-300 font-semibold">
              {mosRegion.region}
            </span>
            <span className="rounded-full bg-bg/75 border border-white/15 px-3 py-1 text-ink">
              ID = {mosRegion.idMa.toFixed(2)} mA
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
          {[
            { label: 'Gate Voltage (VGS)', val: vgs, min: 0, max: 3.3, step: 0.1, unit: 'V', set: setVgs },
            { label: 'Drain Voltage (VDS)', val: vds, min: 0, max: 3.3, step: 0.1, unit: 'V', set: setVds },
            { label: 'Threshold (Vth)', val: vth, min: 0.3, max: 1.2, step: 0.05, unit: 'V', set: setVth },
            { label: 'Aspect Ratio (W/L)', val: wl, min: 2, max: 40, step: 1, unit: '', set: setWl },
          ].map((ctl) => (
            <div key={ctl.label} className="rounded-xl bg-bg/65 border border-white/10 p-3">
              <div className="flex justify-between mb-1">
                <span className="text-muted">{ctl.label}</span>
                <span className="text-amber-400 font-semibold">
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
                className="w-full accent-amber-400"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <canvas ref={mosOutRef} width={340} height={210} className="w-full h-48 rounded-xl border border-white/10" />
          <canvas ref={mosTransRef} width={340} height={210} className="w-full h-48 rounded-xl border border-white/10" />
        </div>
      </div>

      {/* (b) PN-Junction Band Diagram + (c) CMOS Inverter VTC */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-white/10 bg-surface/65 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400">DEMO 2B // BAND PHYSICS</span>
              <h4 className="font-display text-base font-bold text-ink">PN-Junction Energy Band Diagram</h4>
            </div>
            <span className="font-mono text-xs text-amber-300">Vbi = {pnMetrics.vbi.toFixed(2)} V</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted">Doping (Na = Nd)</span>
                <span className="text-amber-400">10^{dopingExp.toFixed(1)} cm⁻³</span>
              </div>
              <input
                type="range"
                min="15"
                max="18"
                step="0.2"
                value={dopingExp}
                aria-label="Semiconductor doping concentration exponent"
                onChange={(e) => setDopingExp(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted">Applied Bias (Va)</span>
                <span className="text-amber-400">{bias >= 0 ? '+' : ''}{bias.toFixed(2)} V</span>
              </div>
              <input
                type="range"
                min="-0.8"
                max="0.6"
                step="0.05"
                value={bias}
                aria-label="PN junction applied bias voltage"
                onChange={(e) => setBias(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>
          </div>

          <canvas ref={pnCanvasRef} width={340} height={180} className="w-full h-44 rounded-xl border border-white/10" />
        </div>

        <div className="rounded-2xl border border-white/10 bg-surface/65 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-amber-400">DEMO 2C // CMOS LOGIC</span>
              <h4 className="font-display text-base font-bold text-ink">CMOS Inverter Voltage-Transfer Curve</h4>
            </div>
            <span className="font-mono text-xs text-amber-300">βn/βp = {betaRatio.toFixed(2)}</span>
          </div>

          <div className="font-mono text-xs">
            <div className="flex justify-between mb-1">
              <span className="text-muted">NMOS / PMOS Strength Ratio (βn / βp)</span>
              <span className="text-amber-400">{betaRatio.toFixed(2)}×</span>
            </div>
            <input
              type="range"
              min="0.4"
              max="2.5"
              step="0.05"
              value={betaRatio}
              aria-label="CMOS beta ratio"
              onChange={(e) => setBetaRatio(Number(e.target.value))}
              className="w-full accent-amber-400"
            />
          </div>

          <canvas ref={cmosCanvasRef} width={340} height={180} className="w-full h-44 rounded-xl border border-white/10" />
        </div>
      </div>
    </div>
  );
}
