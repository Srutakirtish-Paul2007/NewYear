interface ChordProgressionItem {
  pad: number[];
  arp: number[];
  bell: number[];
}

// Romantic Cmaj9 -> Am9 -> Fmaj9 -> G6 progression with celebratory upper bells
const PROGRESSION: ChordProgressionItem[] = [
  {
    pad: [130.81, 196.0, 246.94, 329.63],
    arp: [261.63, 329.63, 392.0, 493.88, 587.33, 493.88, 659.25, 493.88],
    bell: [1046.5, 1318.5]
  },
  {
    pad: [110.0, 164.81, 220.0, 261.63],
    arp: [220.0, 261.63, 329.63, 392.0, 493.88, 392.0, 523.25, 392.0],
    bell: [880.0, 1318.5]
  },
  {
    pad: [87.31, 174.61, 220.0, 261.63],
    arp: [174.61, 220.0, 261.63, 329.63, 392.0, 523.25, 440.0, 329.63],
    bell: [1046.5, 1396.91]
  },
  {
    pad: [98.0, 196.0, 246.94, 293.66],
    arp: [196.0, 246.94, 293.66, 392.0, 440.0, 493.88, 587.33, 783.99],
    bell: [1174.66, 1567.98]
  }
];

const BLUSH_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];

class RomanticCelebrationSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private timer: number | null = null;
  private stepIdx = 0;

  public isMusicPlaying = false;
  public isMuted = false;

  private ensureContext(): AudioContext | null {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.85;
      this.masterGain.connect(this.ctx.destination);

      // Spacious delay/echo bus for dreamy night-sky ambiance
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.34;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.28;
      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = "lowpass";
      wetFilter.frequency.value = 2100;
      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.32;

      this.reverbBus = this.ctx.createGain();
      this.reverbBus.connect(delay);
      delay.connect(wetFilter);
      wetFilter.connect(feedback);
      feedback.connect(delay);
      wetFilter.connect(wetGain);
      wetGain.connect(this.masterGain);

      // Pre-build noise buffer for soft firework crackle
      const len = Math.floor(this.ctx.sampleRate * 0.65);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
      }
      this.noiseBuffer = buf;
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public async unlockAndResumeMusic(): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }
    if (this.isMusicPlaying && !this.isMuted && ctx.state === "running") {
      this.tickMusicStep();
    }
  }

  public setMuted(muted: boolean): boolean {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.05);
    }
    return this.isMuted;
  }

  public toggleMute(): boolean {
    return this.setMuted(!this.isMuted);
  }

  private playVelvetPad(freqs: number[]) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(850, now);

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.linearRampToValueAtTime(0.032, now + 0.8);
    padGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.3);

    filter.connect(padGain);
    padGain.connect(this.masterGain);

    for (const freq of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 4.4);
    }
  }

  private playHarpBellNote(freq: number, peak = 0.038, duration = 2.0, shimmer = false) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * (shimmer ? 3 : 2), now);
    overGain.gain.setValueAtTime(shimmer ? 0.22 : 0.12, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);

    gain.connect(this.masterGain);
    if (this.reverbBus) gain.connect(this.reverbBus);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.05);
    overtone.stop(now + duration + 0.05);
  }

  private tickMusicStep() {
    if (!this.isMusicPlaying || this.isMuted || !this.ctx || this.ctx.state !== "running") {
      return;
    }
    const barIndex = Math.floor(this.stepIdx / 8) % PROGRESSION.length;
    const posInBar = this.stepIdx % 8;
    const chord = PROGRESSION[barIndex];

    if (posInBar === 0) {
      this.playVelvetPad(chord.pad);
      // Celebratory midnight bell accent on beat 1 of each bar
      this.playHarpBellNote(chord.bell[0], 0.022, 2.6, true);
    }
    if (posInBar === 4) {
      this.playHarpBellNote(chord.bell[1], 0.018, 2.3, true);
    }

    const arpFreq = chord.arp[posInBar];
    this.playHarpBellNote(arpFreq, 0.036, 1.85, false);

    this.stepIdx += 1;
  }

  public startMusic(): boolean {
    if (this.isMusicPlaying) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.isMusicPlaying = true;
    this.tickMusicStep();
    this.timer = window.setInterval(() => {
      this.tickMusicStep();
    }, 520);
    return true;
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  public toggleMusic(): boolean {
    if (this.isMusicPlaying) {
      this.stopMusic();
      return false;
    }
    if (this.isMuted) this.setMuted(false);
    return this.startMusic();
  }

  /* ==========================================================
     INTERACTIVE ROMANTIC & NEW YEAR CELEBRATION SFX
     ========================================================== */

  public playBlushTap(stepIndex: number) {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const base = BLUSH_SCALE[stepIndex % BLUSH_SCALE.length];
    this.playHarpBellNote(base, 0.048, 1.4, true);
    window.setTimeout(() => {
      this.playHarpBellNote(base * 1.5, 0.024, 1.2, true);
    }, 90);
  }

  public playGrandCelebration() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const fanfare = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51, 1567.98];
    fanfare.forEach((freq, i) => {
      window.setTimeout(() => {
        this.playHarpBellNote(freq, 0.045, 2.5, i >= 4);
      }, i * 85);
    });
  }

  public playFireworkLaunch() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.35);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.014, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  public playFireworkBurst(isHeart: boolean) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    // 1. Warm celebration thump
    const bass = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bass.type = "sine";
    bass.frequency.setValueAtTime(115, now);
    bass.frequency.exponentialRampToValueAtTime(42, now + 0.28);
    bassGain.gain.setValueAtTime(0.065, now);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
    bass.connect(bassGain);
    bassGain.connect(this.masterGain);
    bass.start(now);
    bass.stop(now + 0.35);

    // 2. Soft firework sparkle crackle
    if (this.noiseBuffer) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(isHeart ? 2400 : 1800, now);
      filter.Q.value = 0.8;
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.038, now);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.masterGain);
      if (this.reverbBus) nGain.connect(this.reverbBus);
      noise.start(now);
      noise.stop(now + 0.5);
    }

    // 3. Romantic New Year bell shimmer on burst
    const sparkleNotes = isHeart ? [1046.5, 1318.51, 1567.98] : [1174.66, 1567.98];
    sparkleNotes.forEach((f, idx) => {
      window.setTimeout(() => {
        this.playHarpBellNote(f, 0.02, 1.4, true);
      }, idx * 55);
    });
  }

  public playKeepsakeChime() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    this.playHarpBellNote(659.25, 0.035, 1.4, false);
    window.setTimeout(() => this.playHarpBellNote(987.77, 0.03, 1.6, true), 80);
  }

  public playLanternRelease() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    [392.0, 587.33, 783.99, 987.77].forEach((freq, i) => {
      window.setTimeout(() => this.playHarpBellNote(freq, 0.032, 2.2, true), i * 110);
    });
  }
}

export const soundEngine = new RomanticCelebrationSoundEngine();
