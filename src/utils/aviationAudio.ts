/**
 * Subtle, original Web Audio synthesizer for aviation cabin ambience
 * and non-overlapping cockpit-inspired interaction tones.
 * Operates completely silently on failure and never blocks navigation.
 */

class AviationAudioEngine {
  private ctx: AudioContext | null = null;
  private ambienceGain: GainNode | null = null;
  private ambienceStarted = false;
  private startupPlayed = false;
  private activeToneNodes: AudioNode[] = [];
  private lastHoverAt = 0;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private stopActiveTones(): void {
    for (const node of this.activeToneNodes) {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    this.activeToneNodes = [];
  }

  private startCabinAmbience(ctx: AudioContext): void {
    if (this.ambienceStarted) return;
    try {
      this.ambienceStarted = true;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.022, ctx.currentTime + 2.8);
      masterGain.connect(ctx.destination);
      this.ambienceGain = masterGain;

      // Filtered brown-style noise for whisper-soft cabin airflow
      const bufferSize = ctx.sampleRate * 3;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i += 1) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 1.8;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(210, ctx.currentTime);
      lowpass.Q.setValueAtTime(0.6, ctx.currentTime);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.55, ctx.currentTime);

      noiseSource.connect(lowpass);
      lowpass.connect(noiseGain);
      noiseGain.connect(masterGain);
      noiseSource.start();

      // Ultra-subtle distant turbine/prop harmonic hum
      const humOscA = ctx.createOscillator();
      humOscA.type = 'sine';
      humOscA.frequency.setValueAtTime(78, ctx.currentTime);

      const humOscB = ctx.createOscillator();
      humOscB.type = 'sine';
      humOscB.frequency.setValueAtTime(117, ctx.currentTime);

      const humGain = ctx.createGain();
      humGain.gain.setValueAtTime(0.09, ctx.currentTime);

      humOscA.connect(humGain);
      humOscB.connect(humGain);
      humGain.connect(masterGain);

      humOscA.start();
      humOscB.start();
    } catch {
      this.ambienceStarted = false;
    }
  }

  private playStartupChime(ctx: AudioContext): void {
    if (this.startupPlayed) return;
    this.startupPlayed = true;
    try {
      const now = ctx.currentTime + 0.04;
      const notes = [392.0, 523.25];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.14);

        gain.gain.setValueAtTime(0.0001, now + idx * 0.14);
        gain.gain.linearRampToValueAtTime(0.028, now + idx * 0.14 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.65);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.14);
        osc.stop(now + idx * 0.14 + 0.7);
      });
    } catch {
      // Non-critical
    }
  }

  /**
   * Attempt silent initialization on page open (honors autoplay policies).
   */
  public tryAutoStart(): void {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      if (ctx.state === 'running') {
        this.startCabinAmbience(ctx);
        this.playStartupChime(ctx);
      } else {
        void ctx
          .resume()
          .then(() => {
            if (ctx.state === 'running') {
              this.startCabinAmbience(ctx);
              this.playStartupChime(ctx);
            }
          })
          .catch(() => {
            // Browser blocked autoplay; will initialize smoothly on first interaction.
          });
      }
    } catch {
      // Ignore autoplay errors silently
    }
  }

  /**
   * Ensure audio context is running on user interaction without blocking.
   */
  public unlock(): AudioContext | null {
    const ctx = this.getContext();
    if (!ctx) return null;
    try {
      if (ctx.state === 'suspended') {
        void ctx.resume().catch(() => {});
      }
      if (!this.ambienceStarted) {
        this.startCabinAmbience(ctx);
      }
    } catch {
      // Ignore errors
    }
    return ctx;
  }

  /**
   * Step 01: crisp, soft glass-cockpit waypoint confirmation beep.
   */
  public playStepOneConfirm(): void {
    const ctx = this.unlock();
    if (!ctx) return;
    try {
      this.stopActiveTones();
      const now = ctx.currentTime;

      const freqs = [880, 1174.66];
      const offsets = [0, 0.075];

      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + offsets[i]);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2400, now + offsets[i]);

        gain.gain.setValueAtTime(0.0001, now + offsets[i]);
        gain.gain.linearRampToValueAtTime(0.065, now + offsets[i] + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offsets[i] + 0.17);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + offsets[i]);
        osc.stop(now + offsets[i] + 0.19);
        this.activeToneNodes.push(osc, gain, filter);
      });
    } catch {
      // Never impede navigation
    }
  }

  /**
   * Step 02: distinct, gentle cockpit navigation departure confirmation chime.
   */
  public playStepTwoConfirm(): void {
    const ctx = this.unlock();
    if (!ctx) return;
    try {
      this.stopActiveTones();
      const now = ctx.currentTime;

      const freqs = [659.25, 987.77, 1318.51];
      const offsets = [0, 0.07, 0.145];

      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + offsets[i]);

        gain.gain.setValueAtTime(0.0001, now + offsets[i]);
        gain.gain.linearRampToValueAtTime(0.06, now + offsets[i] + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offsets[i] + 0.24);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + offsets[i]);
        osc.stop(now + offsets[i] + 0.26);
        this.activeToneNodes.push(osc, gain);
      });
    } catch {
      // Never impede navigation
    }
  }

  /**
   * Whisper-soft cockpit detent sound on hover (only after context is running).
   */
  public playSubtleDetent(): void {
    const nowMs = Date.now();
    if (nowMs - this.lastHoverAt < 260) return;
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    this.lastHoverAt = nowMs;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(740, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.016, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // Ignore
    }
  }

  public dispose(): void {
    this.stopActiveTones();
    if (this.ambienceGain) {
      try {
        this.ambienceGain.disconnect();
      } catch {
        // Ignore
      }
      this.ambienceGain = null;
    }
    this.ambienceStarted = false;
    if (this.ctx) {
      try {
        void this.ctx.close();
      } catch {
        // Ignore
      }
      this.ctx = null;
    }
  }
}

export const aviationAudio = new AviationAudioEngine();
