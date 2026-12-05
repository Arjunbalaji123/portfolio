/**
 * Spatial Audio Synthesizer using Web Audio API.
 * Disabled / muted by default to respect accessibility and user preference.
 * Gracefully degrades when Web Audio API is unavailable.
 */
class SpatialAudioSynthesizer {
  private ctx: AudioContext | null = null;
  private muted: boolean = true;
  private supported: boolean = false;
  private lastScrollToneAt: number = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      this.supported = Boolean(AudioCtx);
    }
  }

  public isSupported(): boolean {
    return this.supported;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(mute: boolean): boolean {
    this.muted = mute;
    if (!this.muted) {
      this.ensureContext();
      this.playTone(523.25, 0.08, 0.035, 0, 'sine');
    }
    return this.muted;
  }

  public toggleMute(): boolean {
    return this.setMuted(!this.muted);
  }

  private ensureContext(): AudioContext | null {
    if (!this.supported || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      this.supported = false;
      return null;
    }
  }

  private playTone(
    frequency: number,
    durationSec: number,
    peakGain: number,
    pan: number = 0,
    wave: OscillatorType = 'sine'
  ): void {
    if (this.muted || !this.supported) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = wave;
      osc.frequency.setValueAtTime(frequency, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      if (typeof ctx.createStereoPanner === 'function') {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(Math.max(-0.8, Math.min(0.8, pan)), now);
        osc.connect(gain);
        gain.connect(panner);
        panner.connect(ctx.destination);
      } else {
        osc.connect(gain);
        gain.connect(ctx.destination);
      }

      osc.start(now);
      osc.stop(now + durationSec + 0.02);
    } catch {
      // Silently ignore audio errors
    }
  }

  public playNavigationTone(index: number): void {
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const freq = scale[index % scale.length];
    const pan = ((index / Math.max(1, scale.length - 1)) * 2 - 1) * 0.5;
    this.playTone(freq, 0.14, 0.03, pan, 'triangle');
  }

  public playScrollMilestoneTone(sectionIndex: number): void {
    const now = Date.now();
    if (now - this.lastScrollToneAt < 450) return;
    this.lastScrollToneAt = now;
    const scale = [220.0, 246.94, 293.66, 329.63, 392.0, 440.0, 493.88, 523.25];
    const freq = scale[sectionIndex % scale.length];
    this.playTone(freq, 0.12, 0.02, 0, 'sine');
  }

  public playProjectTone(): void {
    this.playTone(440.0, 0.12, 0.03, -0.2, 'sine');
    setTimeout(() => {
      this.playTone(659.25, 0.16, 0.028, 0.25, 'triangle');
    }, 55);
  }

  public playSceneDragTone(delta: number): void {
    const now = Date.now();
    if (now - this.lastScrollToneAt < 180) return;
    this.lastScrollToneAt = now;
    const clamped = Math.max(-1, Math.min(1, delta / 40));
    const freq = 340 + Math.abs(clamped) * 180;
    this.playTone(freq, 0.07, 0.015, clamped * 0.6, 'sine');
  }
}

export const audioSynth = new SpatialAudioSynthesizer();
