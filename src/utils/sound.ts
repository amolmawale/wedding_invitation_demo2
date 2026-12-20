// Pure Web Audio API royal harmonic soundscape & temple chimes.
// Works offline with zero external audio asset failures.

class RoyalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private droneOscs: OscillatorNode[] = [];
  private chimeTimer: number | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public startAmbient(): boolean {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.16, now + 1.4);

    // Warm Tanpura-inspired D-major / Yaman drone (D3, A3, D4, F#4 shimmer)
    const freqs = [146.83, 220.0, 293.66, 369.99];
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 680;
    filter.connect(this.masterGain);

    this.droneOscs = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1.5) * 3.5;
      oscGain.gain.value = idx === 3 ? 0.045 : 0.09 / (idx + 1);
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start();
      return osc;
    });

    // Gentle meditative sitar/bell pentatonic notes every few seconds
    const yamanNotes = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66];
    let step = 0;
    const scheduleChime = () => {
      if (!this.isPlaying) return;
      const freq = yamanNotes[(step * 3 + Math.floor(Math.random() * 2)) % yamanNotes.length];
      this.playPluck(freq, 0.055, 2.8);
      step += 1;
      this.chimeTimer = window.setTimeout(scheduleChime, 2600 + Math.random() * 1800);
    };
    this.chimeTimer = window.setTimeout(scheduleChime, 900);

    return true;
  }

  public stopAmbient(): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    this.isPlaying = false;
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    const oscsToStop = [...this.droneOscs];
    this.droneOscs = [];
    window.setTimeout(() => {
      oscsToStop.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore already stopped
        }
      });
    }, 650);
  }

  public toggleAmbient(): boolean {
    if (this.isPlaying) {
      this.stopAmbient();
      return false;
    }
    return this.startAmbient();
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public playPluck(freq = 587.33, volume = 0.08, duration = 2.0): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const hGain = ctx.createGain();
    hGain.gain.value = 0.22;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  public playCelebrationChord(): void {
    const chord = [587.33, 739.99, 880.0, 1174.66];
    chord.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playPluck(freq, 0.07, 2.4);
      }, idx * 95);
    });
  }
}

export const royalAudio = new RoyalAudioEngine();
