import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

/**
 * Interactive Signal Generator & Real-time FFT Spectrum Canvas
 */
export function OscilloscopeLab() {
  const waveCanvasRef = useRef(null);
  const fftCanvasRef = useRef(null);
  const [waveType, setWaveType] = useState('sine');
  const [freq, setFreq] = useState(6);
  const [amp, setAmp] = useState(3.3);
  const [noise, setNoise] = useState(false);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    const waveCanvas = waveCanvasRef.current;
    const fftCanvas = fftCanvasRef.current;
    if (!waveCanvas || !fftCanvas) return undefined;

    const wCtx = waveCanvas.getContext('2d');
    const fCtx = fftCanvas.getContext('2d');
    let phase = 0;
    let raf = 0;

    const sampleSignal = (xNorm, ph) => {
      const angle = 2 * Math.PI * freq * xNorm + ph;
      let val = 0;
      if (waveType === 'sine') {
        val = Math.sin(angle);
      } else if (waveType === 'square') {
        val = Math.sin(angle) >= 0 ? 1 : -1;
      } else {
        // Triangle wave
        val = (2 / Math.PI) * Math.asin(Math.sin(angle));
      }
      if (noise) {
        val += (Math.random() - 0.5) * 0.28;
      }
      return val * amp;
    };

    const draw = () => {
      if (running) phase += 0.06;

      // Time-Domain Canvas
      const W = waveCanvas.width;
      const H = waveCanvas.height;
      wCtx.fillStyle = '#041018';
      wCtx.fillRect(0, 0, W, H);

      // Phosphor graticule
      wCtx.strokeStyle = 'rgba(34, 211, 238, 0.14)';
      wCtx.lineWidth = 1;
      for (let x = 0; x <= W; x += W / 10) {
        wCtx.beginPath();
        wCtx.moveTo(x, 0);
        wCtx.lineTo(x, H);
        wCtx.stroke();
      }
      for (let y = 0; y <= H; y += H / 6) {
        wCtx.beginPath();
        wCtx.moveTo(0, y);
        wCtx.lineTo(W, y);
        wCtx.stroke();
      }

      // Draw waveform & store N=64 samples for DFT
      const N = 64;
      const samples = new Float32Array(N);
      for (let i = 0; i < N; i += 1) {
        samples[i] = sampleSignal(i / N, phase);
      }

      wCtx.strokeStyle = '#22d3ee';
      wCtx.lineWidth = 2.5;
      wCtx.shadowColor = '#22d3ee';
      wCtx.shadowBlur = 8;
      wCtx.beginPath();
      for (let px = 0; px < W; px += 2) {
        const v = sampleSignal(px / W, phase);
        const py = H / 2 - (v / 5.5) * (H * 0.42);
        if (px === 0) wCtx.moveTo(px, py);
        else wCtx.lineTo(px, py);
      }
      wCtx.stroke();
      wCtx.shadowBlur = 0;

      // Compute Real-Time Magnitude DFT Spectrum (bins 1..30)
      const FW = fftCanvas.width;
      const FH = fftCanvas.height;
      fCtx.fillStyle = '#060c18';
      fCtx.fillRect(0, 0, FW, FH);

      const bins = 30;
      const mags = [];
      for (let k = 1; k <= bins; k += 1) {
        let re = 0;
        let im = 0;
        for (let n = 0; n < N; n += 1) {
          const theta = (2 * Math.PI * k * n) / N;
          re += samples[n] * Math.cos(theta);
          im -= samples[n] * Math.sin(theta);
        }
        mags.push(Math.sqrt(re * re + im * im) / (N / 2));
      }

      const barW = (FW - 28) / bins;
      mags.forEach((m, idx) => {
        const norm = Math.min(1, m / 5.0);
        const bh = norm * (FH - 28);
        const x = 14 + idx * barW;
        const y = FH - 18 - bh;
        const grad = fCtx.createLinearGradient(x, y, x, FH - 18);
        grad.addColorStop(0, '#a855f7');
        grad.addColorStop(1, '#22d3ee');
        fCtx.fillStyle = grad;
        fCtx.fillRect(x + 2, y, Math.max(3, barW - 4), bh);
      });

      fCtx.fillStyle = '#94a3b8';
      fCtx.font = '10px monospace';
      fCtx.fillText('FFT MAGNITUDE SPECTRUM (HARMONICS k=1..30 Hz)', 14, 14);

      if (running) {
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, [waveType, freq, amp, noise, running]);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        {/* Controls */}
        <div className="lg:col-span-4 space-y-4 rounded-2xl border border-white/10 bg-surface/65 p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">Function Generator</span>
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[11px] text-ink"
            >
              {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              {running ? 'Freeze' : 'Run'}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {['sine', 'square', 'triangle'].map((w) => (
              <button
                key={w}
                type="button"
                onClick={() => setWaveType(w)}
                className={`rounded-lg py-1.5 font-mono text-xs capitalize border transition-colors ${
                  waveType === w ? 'border-accent bg-accent text-slate-950 font-semibold' : 'border-white/10 text-muted hover:text-ink'
                }`}
              >
                {w}
              </button>
            ))}
          </div>

          <div>
            <div className="flex justify-between font-mono text-xs mb-1">
              <span className="text-muted">Frequency</span>
              <span className="text-accent">{freq} Hz</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={freq}
              aria-label="Signal frequency in Hertz"
              onChange={(e) => setFreq(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>

          <div>
            <div className="flex justify-between font-mono text-xs mb-1">
              <span className="text-muted">Amplitude (Vp)</span>
              <span className="text-accent">{amp.toFixed(1)} V</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="5.0"
              step="0.1"
              value={amp}
              aria-label="Signal amplitude in Volts"
              onChange={(e) => setAmp(Number(e.target.value))}
              className="w-full accent-cyan-400"
            />
          </div>

          <label className="flex items-center justify-between font-mono text-xs text-muted cursor-pointer">
            <span>AWGN Channel Noise</span>
            <input
              type="checkbox"
              checked={noise}
              onChange={(e) => setNoise(e.target.checked)}
              className="h-4 w-4 accent-cyan-400"
            />
          </label>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-[11px]">
            <div className="rounded-lg bg-bg/70 p-2">
              <span className="text-muted block">Vpp</span>
              <span className="text-ink font-semibold">{(amp * 2).toFixed(1)} V</span>
            </div>
            <div className="rounded-lg bg-bg/70 p-2">
              <span className="text-muted block">Period (T)</span>
              <span className="text-ink font-semibold">{(1000 / freq).toFixed(1)} ms</span>
            </div>
          </div>
        </div>

        {/* Oscilloscope + FFT Views */}
        <div className="lg:col-span-8 space-y-3">
          <canvas
            ref={waveCanvasRef}
            width={680}
            height={210}
            className="w-full h-44 sm:h-52 rounded-2xl border border-accent/30"
            aria-label="Time-domain oscilloscope display"
          />
          <canvas
            ref={fftCanvasRef}
            width={680}
            height={130}
            className="w-full h-28 sm:h-32 rounded-2xl border border-white/10"
            aria-label="Real-time FFT harmonic spectrum display"
          />
        </div>
      </div>
    </div>
  );
}
