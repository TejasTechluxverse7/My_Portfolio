import React, { useEffect, useMemo, useRef, useState } from 'react';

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

export function WirelessLab() {
  // (a) Hybrid RF/VLC Link Selector state
  const [distance, setDistance] = useState(28);
  const [weather, setWeather] = useState(25);
  const [ambient, setAmbient] = useState(20);

  // (b) Constellation + BER state
  const [mod, setMod] = useState('QPSK');
  const [snrDb, setSnrDb] = useState(12);
  const constCanvasRef = useRef(null);
  const berCanvasRef = useRef(null);

  // (c) Friis calculator state
  const [freqGhz, setFreqGhz] = useState(5.9); // DSRC / V2X 5.9 GHz
  const [friisDist, setFriisDist] = useState(50);
  const [txPower, setTxPower] = useState(20);
  const [txGain, setTxGain] = useState(3);
  const [rxGain, setRxGain] = useState(3);

  // Illustrative Hybrid RF/VLC utility evaluation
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
      decision = 'Link-Aggregated (RF + VLC)';

    return { vlcUtility, rfUtility, aggUtility, decision };
  }, [distance, weather, ambient]);

  // Draw IQ Constellation + Theoretical BER vs SNR
  useEffect(() => {
    const cCanvas = constCanvasRef.current;
    const bCanvas = berCanvasRef.current;
    if (!cCanvas || !bCanvas) return;

    // 1. IQ Constellation
    const cCtx = cCanvas.getContext('2d');
    const W = cCanvas.width;
    const H = cCanvas.height;
    cCtx.fillStyle = '#050b16';
    cCtx.fillRect(0, 0, W, H);

    cCtx.strokeStyle = 'rgba(34, 211, 238, 0.2)';
    cCtx.lineWidth = 1;
    cCtx.beginPath();
    cCtx.moveTo(W / 2, 0);
    cCtx.lineTo(W / 2, H);
    cCtx.moveTo(0, H / 2);
    cCtx.lineTo(W, H / 2);
    cCtx.stroke();

    let basePts = [];
    if (mod === 'BPSK') {
      basePts = [[-1, 0], [1, 0]];
    } else if (mod === 'QPSK') {
      const s = 1 / Math.SQRT2;
      basePts = [[-s, -s], [-s, s], [s, -s], [s, s]];
    } else {
      const norm = 1 / Math.sqrt(10);
      [-3, -1, 1, 3].forEach((i) => {
        [-3, -1, 1, 3].forEach((q) => {
          basePts.push([i * norm, q * norm]);
        });
      });
    }

    const snrLin = Math.pow(10, snrDb / 10);
    const sigma = 1 / Math.sqrt(2 * snrLin);
    const scale = W * 0.34;

    // Draw noisy symbols (deterministic pseudo-random Gaussian via Box-Muller)
    cCtx.fillStyle = 'rgba(34, 211, 238, 0.65)';
    for (let s = 0; s < 140; s += 1) {
      const pt = basePts[s % basePts.length];
      const u1 = ((Math.sin(s * 12.9898) * 43758.5453) % 1 + 1) % 1 || 0.5;
      const u2 = ((Math.sin(s * 78.233) * 19341.123) % 1 + 1) % 1 || 0.5;
      const z0 = Math.sqrt(-2 * Math.log(Math.max(u1, 1e-4))) * Math.cos(2 * Math.PI * u2);
      const z1 = Math.sqrt(-2 * Math.log(Math.max(u1, 1e-4))) * Math.sin(2 * Math.PI * u2);
      const x = W / 2 + (pt[0] + z0 * sigma) * scale;
      const y = H / 2 - (pt[1] + z1 * sigma) * scale;
      cCtx.beginPath();
      cCtx.arc(x, y, 2.2, 0, Math.PI * 2);
      cCtx.fill();
    }

    // Ideal points
    cCtx.fillStyle = '#f59e0b';
    basePts.forEach(([ix, iy]) => {
      cCtx.beginPath();
      cCtx.arc(W / 2 + ix * scale, H / 2 - iy * scale, 4, 0, Math.PI * 2);
      cCtx.fill();
    });

    cCtx.fillStyle = '#94a3b8';
    cCtx.font = '10px monospace';
    cCtx.fillText(`${mod} CONSTELLATION · SNR ${snrDb} dB`, 10, 16);

    // 2. Theoretical BER vs SNR Curve
    const bCtx = bCanvas.getContext('2d');
    const BW = bCanvas.width;
    const BH = bCanvas.height;
    bCtx.fillStyle = '#050b16';
    bCtx.fillRect(0, 0, BW, BH);

    const pad = 28;
    const calcBer = (m, db) => {
      const g = Math.pow(10, db / 10);
      if (m === 'BPSK' || m === 'QPSK') return Math.max(1e-6, qFunc(Math.sqrt(2 * g)));
      return Math.max(1e-6, 0.75 * qFunc(Math.sqrt(0.4 * g)));
    };

    const drawCurve = (m, col) => {
      bCtx.strokeStyle = col;
      bCtx.lineWidth = m === mod ? 2.8 : 1.3;
      bCtx.beginPath();
      for (let db = 0; db <= 24; db += 0.5) {
        const ber = calcBer(m, db);
        const logBer = Math.log10(ber); // -6 to 0
        const px = pad + (db / 24) * (BW - pad * 1.5);
        const py = pad + ((0 - logBer) / 6) * (BH - pad * 1.8);
        if (db === 0) bCtx.moveTo(px, py);
        else bCtx.lineTo(px, py);
      }
      bCtx.stroke();
    };

    drawCurve('BPSK', '#22d3ee');
    drawCurve('16-QAM', '#a855f7');

    // Marker for current SNR & active mod
    const curBer = calcBer(mod, snrDb);
    const mx = pad + (snrDb / 24) * (BW - pad * 1.5);
    const my = pad + ((0 - Math.log10(curBer)) / 6) * (BH - pad * 1.8);
    bCtx.fillStyle = '#f59e0b';
    bCtx.beginPath();
    bCtx.arc(mx, my, 5, 0, Math.PI * 2);
    bCtx.fill();

    bCtx.fillStyle = '#94a3b8';
    bCtx.font = '10px monospace';
    bCtx.fillText(`BER (${mod}) ≈ ${curBer.toExponential(1)}`, 10, 16);
    bCtx.fillStyle = '#22d3ee';
    bCtx.fillText('BPSK/QPSK', BW - 130, 16);
    bCtx.fillStyle = '#a855f7';
    bCtx.fillText('16-QAM', BW - 60, 16);
  }, [mod, snrDb]);

  // Friis Free-Space Path Loss
  const friis = useMemo(() => {
    const fHz = freqGhz * 1e9;
    const fspl = 20 * Math.log10(Math.max(1, friisDist)) + 20 * Math.log10(fHz) - 147.55;
    const prDbm = txPower + txGain + rxGain - fspl;
    return { fspl, prDbm };
  }, [freqGhz, friisDist, txPower, txGain, rxGain]);

  return (
    <div className="space-y-6">
      {/* (a) Hybrid RF / VLC Link Selector */}
      <div className="rounded-2xl border border-cyan-400/30 bg-surface/65 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">
              DEMO 1A // ILLUSTRATIVE SIMULATION
            </span>
            <h4 className="font-display text-lg font-bold text-ink">Hybrid RF / VLC Adaptive Link Selector</h4>
          </div>
          <span className="rounded-full bg-cyan-400/15 border border-cyan-400/45 px-3.5 py-1 font-mono text-xs font-semibold text-cyan-300">
            Selected: {linkSim.decision}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Inter-Vehicle Distance', val: distance, unit: 'm', min: 5, max: 100, set: setDistance },
            { label: 'Rain / Fog Attenuation', val: weather, unit: '%', min: 0, max: 100, set: setWeather },
            { label: 'Ambient Solar Noise', val: ambient, unit: 'klux', min: 0, max: 100, set: setAmbient },
          ].map((ctl) => (
            <div key={ctl.label} className="rounded-xl bg-bg/65 border border-white/10 p-3">
              <div className="flex justify-between font-mono text-xs mb-1.5">
                <span className="text-muted">{ctl.label}</span>
                <span className="text-cyan-400 font-semibold">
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
                className="w-full accent-cyan-400"
              />
            </div>
          ))}
        </div>

        {/* Utility Comparison Bars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
          {[
            { label: 'VLC Optical Utility', val: linkSim.vlcUtility, color: 'bg-amber-400' },
            { label: 'RF Sub-6GHz Utility', val: linkSim.rfUtility, color: 'bg-cyan-400' },
            { label: 'Aggregated Utility', val: linkSim.aggUtility, color: 'bg-purple-400' },
          ].map((bar) => (
            <div key={bar.label} className="rounded-xl bg-bg/65 border border-white/10 p-3 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-muted">{bar.label}</span>
                <span className="text-ink font-bold">{bar.val}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                <div className={`h-full ${bar.color} transition-all duration-200`} style={{ width: `${bar.val}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* (b) Constellation Diagram + BER vs SNR + (c) Friis Path-Loss Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-surface/65 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">DEMO 1B // MODULATION</span>
              <h4 className="font-display text-base font-bold text-ink">IQ Constellation &amp; BER vs SNR</h4>
            </div>
            <div className="flex gap-1.5">
              {['BPSK', 'QPSK', '16-QAM'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMod(m)}
                  className={`rounded-full px-3 py-1 font-mono text-[11px] border ${
                    mod === m ? 'border-cyan-400 bg-cyan-400 text-slate-950 font-semibold' : 'border-white/10 text-muted'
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
              <span className="text-cyan-400 font-semibold">{snrDb} dB</span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              step="0.5"
              value={snrDb}
              aria-label="Signal to noise ratio in dB"
              onChange={(e) => setSnrDb(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <canvas ref={constCanvasRef} width={280} height={220} className="w-full h-48 rounded-xl border border-white/10" />
            <canvas ref={berCanvasRef} width={280} height={220} className="w-full h-48 rounded-xl border border-white/10" />
          </div>
        </div>

        {/* (c) Friis Path-Loss Calculator */}
        <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-surface/65 p-5 flex flex-col justify-between space-y-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-400">DEMO 1C // PROPAGATION</span>
            <h4 className="font-display text-base font-bold text-ink">Friis Free-Space Path-Loss Calculator</h4>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted">Carrier Frequency (f)</span>
                <span className="text-cyan-400">{freqGhz.toFixed(1)} GHz</span>
              </div>
              <input
                type="range"
                min="0.9"
                max="28"
                step="0.5"
                value={freqGhz}
                aria-label="Carrier frequency in GHz"
                onChange={(e) => setFreqGhz(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-muted">Link Distance (d)</span>
                <span className="text-cyan-400">{friisDist} m</span>
              </div>
              <input
                type="range"
                min="5"
                max="500"
                step="5"
                value={friisDist}
                aria-label="Link distance in meters"
                onChange={(e) => setFriisDist(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <label className="rounded-xl bg-bg/65 border border-white/10 p-2">
                <span className="text-[10px] text-muted block">Pt (dBm)</span>
                <input
                  type="number"
                  value={txPower}
                  onChange={(e) => setTxPower(Number(e.target.value))}
                  className="w-full bg-transparent text-ink font-semibold focus:outline-none"
                />
              </label>
              <label className="rounded-xl bg-bg/65 border border-white/10 p-2">
                <span className="text-[10px] text-muted block">Gt (dBi)</span>
                <input
                  type="number"
                  value={txGain}
                  onChange={(e) => setTxGain(Number(e.target.value))}
                  className="w-full bg-transparent text-ink font-semibold focus:outline-none"
                />
              </label>
              <label className="rounded-xl bg-bg/65 border border-white/10 p-2">
                <span className="text-[10px] text-muted block">Gr (dBi)</span>
                <input
                  type="number"
                  value={rxGain}
                  onChange={(e) => setRxGain(Number(e.target.value))}
                  className="w-full bg-transparent text-ink font-semibold focus:outline-none"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="rounded-xl bg-bg/75 border border-white/10 p-3">
              <span className="text-[10px] text-muted block">Path Loss (FSPL)</span>
              <span className="text-lg font-bold text-amber-400">{friis.fspl.toFixed(1)} dB</span>
            </div>
            <div className="rounded-xl bg-bg/75 border border-white/10 p-3">
              <span className="text-[10px] text-muted block">Rx Power (Pr)</span>
              <span className="text-lg font-bold text-cyan-400">{friis.prDbm.toFixed(1)} dBm</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
