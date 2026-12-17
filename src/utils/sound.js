/**
 * Offline Web Audio synthesizer for optional UI feedback & gentle ambient lab drone.
 * Off by default; activates only after explicit user opt-in.
 */
class LabAudioEngine {
  constructor() {
    this.enabled = false;
    this.ctx = null;
    this.ambientNodes = null;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setEnabled(next) {
    this.enabled = Boolean(next);
    if (this.enabled) {
      this.playClick(760);
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
    return this.enabled;
  }

  playClick(freq = 640) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.52, now + 0.045);

    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playSuccess() {
    if (!this.enabled) return;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playClick(n), idx * 75);
    });
  }

  startAmbient() {
    if (!this.enabled || this.ambientNodes) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    oscA.type = 'sine';
    oscB.type = 'triangle';
    oscA.frequency.setValueAtTime(55, now); // Low A1 hum
    oscB.frequency.setValueAtTime(110.2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(210, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.02, now + 1.2);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    oscA.start(now);
    oscB.start(now);
    this.ambientNodes = { oscA, oscB, gain };
  }

  stopAmbient() {
    if (!this.ambientNodes || !this.ctx) return;
    const { oscA, oscB, gain } = this.ambientNodes;
    const now = this.ctx.currentTime;
    try {
      gain.gain.linearRampToValueAtTime(0.0001, now + 0.25);
      setTimeout(() => {
        try {
          oscA.stop();
          oscB.stop();
        } catch {
          // ignore already stopped
        }
      }, 280);
    } catch {
      // ignore
    }
    this.ambientNodes = null;
  }
}

export const labAudio = new LabAudioEngine();
