import type { BollywoodSongId } from "../types/gift";

interface SongBar {
  chord: [string, string, string, string];
  melody: Array<[string, number]>;
}

interface BollywoodSongArrangement {
  id: BollywoodSongId;
  title: string;
  bpm: number;
  bars: SongBar[];
}

const NOTE_SEMITONES: Record<string, number> = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11
};

function noteToFreq(note: string): number {
  const match = /^([A-G][#b]?)(-?\d)$/.exec(note);
  if (!match) return 440;
  const semitone = NOTE_SEMITONES[match[1]];
  const octave = Number(match[2]);
  const midi = (octave + 1) * 12 + semitone;
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// Smooth, continuous instrumental arrangement of "Kaun Tujhe" (Palak Muchhal / Amaal Mallik)
const KAUN_TUJHE_ARRANGEMENT: BollywoodSongArrangement = {
  id: "kaun-tujhe",
  title: "Kaun Tujhe",
  bpm: 74,
  bars: [
    // Intro sigh
    {
      chord: ["A3", "E4", "A4", "C5"],
      melody: [["E4", 1], ["A4", 1], ["B4", 1], ["C5", 1]]
    },
    {
      chord: ["F3", "C4", "F4", "A4"],
      melody: [["B4", 1], ["A4", 1], ["G4", 1], ["E4", 1]]
    },
    // Tu aata hai seene mein, jab jab saansein bharti hoon
    {
      chord: ["A3", "E4", "A4", "C5"],
      melody: [["E4", 0.5], ["A4", 0.5], ["B4", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["A4", 1.0]]
    },
    {
      chord: ["G3", "B3", "D4", "G4"],
      melody: [["E4", 0.5], ["A4", 0.5], ["B4", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 1.0]]
    },
    // Tere dil ki galiyon se, main har roz guzarti hoon
    {
      chord: ["F3", "C4", "F4", "A4"],
      melody: [["G4", 0.5], ["A4", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 1.0]]
    },
    {
      chord: ["E3", "B3", "E4", "G4"],
      melody: [["D4", 0.5], ["E4", 0.5], ["F4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 0.5], ["E4", 1.0]]
    },
    // Hawa ke jaise chalta hai tu, main ret jaisi udti hoon
    {
      chord: ["F3", "C4", "F4", "A4"],
      melody: [["A4", 0.5], ["B4", 0.5], ["C5", 0.5], ["C5", 0.5], ["D5", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5]]
    },
    {
      chord: ["G3", "B3", "D4", "G4"],
      melody: [["A4", 0.5], ["B4", 0.5], ["C5", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 0.5], ["A4", 1.0]]
    },
    // Kaun tujhe yun pyaar karega, jaise main karti hoon (1st)
    {
      chord: ["A3", "E4", "A4", "C5"],
      melody: [["A4", 1.0], ["B4", 0.5], ["C5", 1.0], ["C5", 0.5], ["D5", 1.0]]
    },
    {
      chord: ["F3", "C4", "F4", "A4"],
      melody: [["C5", 0.5], ["B4", 0.5], ["A4", 1.5], ["G4", 0.75], ["A4", 0.75]]
    },
    {
      chord: ["G3", "B3", "D4", "G4"],
      melody: [["B4", 0.5], ["C5", 0.5], ["B4", 0.5], ["G4", 2.5]]
    },
    // Kaun tujhe yun pyaar karega, jaise main karti hoon (2nd)
    {
      chord: ["A3", "E4", "A4", "C5"],
      melody: [["A4", 1.0], ["B4", 0.5], ["C5", 1.0], ["C5", 0.5], ["D5", 1.0]]
    },
    {
      chord: ["F3", "C4", "F4", "A4"],
      melody: [["C5", 0.5], ["B4", 0.5], ["A4", 1.5], ["G4", 0.75], ["A4", 0.75]]
    },
    {
      chord: ["A3", "E4", "A4", "C5"],
      melody: [["B4", 0.5], ["B4", 0.5], ["G4", 0.5], ["A4", 2.5]]
    },
    // Post-chorus legato bridge
    {
      chord: ["C3", "G3", "C4", "E4"],
      melody: [["C5", 1.0], ["B4", 0.5], ["A4", 1.5], ["G4", 1.0]]
    },
    {
      chord: ["F3", "C4", "F4", "A4"],
      melody: [["A4", 1.0], ["G4", 0.5], ["F4", 1.5], ["E4", 1.0]]
    },
    {
      chord: ["D3", "A3", "D4", "F4"],
      melody: [["F4", 0.5], ["G4", 0.5], ["A4", 1.0], ["G4", 0.5], ["F4", 0.5], ["E4", 1.0]]
    },
    {
      chord: ["A3", "E4", "A4", "C5"],
      melody: [["E4", 2.5], ["A4", 1.5]]
    }
  ]
};

const BLUSH_SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];

class RomanticBollywoodSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private musicWarmFilter: BiquadFilterNode | null = null;
  private musicReverbSend: GainNode | null = null;
  private reverbBus: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private timer: number | null = null;

  private barIdx = 0;
  private nextBarTime = 0;

  private customAudioUrl = "";
  private customAudioEl: HTMLAudioElement | null = null;

  public isMusicPlaying = false;
  public isMuted = false;

  public configure(opts: {
    songId?: BollywoodSongId;
    autoCycle?: boolean;
    customAudioUrl?: string;
    customAudioTitle?: string;
  }) {
    const nextUrl = (opts.customAudioUrl ?? "").trim();
    if (nextUrl !== this.customAudioUrl) {
      this.teardownCustomAudio();
      this.customAudioUrl = nextUrl;
    }
  }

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

      // Warm lowpass filter so instruments sound smooth, mellow, and never shrill
      this.musicWarmFilter = this.ctx.createBiquadFilter();
      this.musicWarmFilter.type = "lowpass";
      this.musicWarmFilter.frequency.value = 1350;
      this.musicWarmFilter.Q.value = 0.45;
      this.musicWarmFilter.connect(this.masterGain);

      // Lush, dark acoustic hall reverb for seamless legato flow
      const delay = this.ctx.createDelay(1.2);
      delay.delayTime.value = 0.38;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.36;
      const wetFilter = this.ctx.createBiquadFilter();
      wetFilter.type = "lowpass";
      wetFilter.frequency.value = 950;
      const wetGain = this.ctx.createGain();
      wetGain.gain.value = 0.42;

      this.reverbBus = this.ctx.createGain();
      this.reverbBus.connect(delay);
      delay.connect(wetFilter);
      wetFilter.connect(feedback);
      feedback.connect(delay);
      wetFilter.connect(wetGain);
      wetGain.connect(this.masterGain);

      this.connectNewMusicBus();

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

  private connectNewMusicBus() {
    if (!this.ctx || !this.musicWarmFilter) return;
    const now = this.ctx.currentTime;
    const bus = this.ctx.createGain();
    bus.gain.setValueAtTime(1, now);
    bus.connect(this.musicWarmFilter);

    if (this.reverbBus) {
      const send = this.ctx.createGain();
      send.gain.setValueAtTime(0.48, now);
      bus.connect(send);
      send.connect(this.reverbBus);
      this.musicReverbSend = send;
    }
    this.musicBus = bus;
  }

  private resetMusicBus() {
    if (!this.ctx || !this.musicWarmFilter) return;
    const prev = this.musicBus;
    const prevSend = this.musicReverbSend;
    const now = this.ctx.currentTime;
    if (prev) {
      prev.gain.setValueAtTime(prev.gain.value, now);
      prev.gain.linearRampToValueAtTime(0.0001, now + 0.08);
      window.setTimeout(() => {
        try {
          prev.disconnect();
          prevSend?.disconnect();
        } catch {
          // ignore already-disconnected node
        }
      }, 110);
    }
    this.connectNewMusicBus();
  }

  private clearMusicTimer() {
    if (this.timer !== null) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private teardownCustomAudio() {
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl.src = "";
      this.customAudioEl = null;
    }
  }

  public unlock() {
    this.ensureContext();
  }

  public async unlockAndResumeMusic(): Promise<void> {
    if (this.customAudioUrl && this.isMusicPlaying) {
      this.playCustomAudio();
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }
    if (this.isMusicPlaying && !this.isMuted && ctx.state === "running" && this.timer === null) {
      this.nextBarTime = ctx.currentTime + 0.06;
      this.scheduleLookahead();
    }
  }

  public setMuted(muted: boolean): boolean {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.06);
    }
    if (this.customAudioEl) {
      this.customAudioEl.muted = muted;
    }
    return this.isMuted;
  }

  public toggleMute(): boolean {
    return this.setMuted(!this.isMuted);
  }

  /**
   * Smooth sustained string-pad chords with overlapping crossfades (no beat plucks).
   */
  private scheduleStringPad(freqs: number[], startTime: number, barDurationSec: number) {
    if (!this.ctx || !this.musicBus || this.isMuted) return;

    const fadeIn = Math.min(0.95, barDurationSec * 0.3);
    const fadeOut = 1.15;
    const endTime = startTime + barDurationSec + fadeOut;

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(0.017, startTime + fadeIn);
    padGain.gain.setValueAtTime(0.016, startTime + barDurationSec);
    padGain.gain.exponentialRampToValueAtTime(0.0001, endTime);
    padGain.connect(this.musicBus);

    for (const freq of freqs) {
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      osc.connect(padGain);
      osc.start(startTime);
      osc.stop(endTime + 0.05);
    }

    // Warm sustained cello/bass root one octave lower for full acoustic depth
    const rootFreq = freqs[0] >= 160 ? freqs[0] * 0.5 : freqs[0];
    const bassOsc = this.ctx.createOscillator();
    const bassGain = this.ctx.createGain();
    bassOsc.type = "sine";
    bassOsc.frequency.setValueAtTime(rootFreq, startTime);
    bassGain.gain.setValueAtTime(0.0001, startTime);
    bassGain.gain.linearRampToValueAtTime(0.018, startTime + fadeIn);
    bassGain.gain.setValueAtTime(0.016, startTime + barDurationSec);
    bassGain.gain.exponentialRampToValueAtTime(0.0001, endTime);
    bassOsc.connect(bassGain);
    bassGain.connect(this.musicBus);
    bassOsc.start(startTime);
    bassOsc.stop(endTime + 0.05);
  }

  /**
   * Smooth legato flute/strings lead voice:
   * steady ADSR hold across the note duration + soft release overlap so notes glide seamlessly.
   */
  private scheduleLegatoLead(freq: number, startTime: number, noteDurationSec: number) {
    if (!this.ctx || !this.musicBus || this.isMuted) return;

    const attack = Math.min(0.095, noteDurationSec * 0.28);
    const release = 0.34;
    const stopTime = startTime + noteDurationSec + release;

    // Warm sine + low-passed triangle blend for acoustic flute/violin richness
    const oscSine = this.ctx.createOscillator();
    const oscWarm = this.ctx.createOscillator();
    const warmGain = this.ctx.createGain();
    const voiceFilter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    oscSine.type = "sine";
    oscSine.frequency.setValueAtTime(freq, startTime);

    oscWarm.type = "triangle";
    oscWarm.frequency.setValueAtTime(freq, startTime);
    warmGain.gain.setValueAtTime(0.22, startTime);

    voiceFilter.type = "lowpass";
    voiceFilter.frequency.setValueAtTime(1080, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.036, startTime + attack);
    env.gain.linearRampToValueAtTime(0.031, startTime + noteDurationSec);
    env.gain.exponentialRampToValueAtTime(0.0001, stopTime);

    oscSine.connect(voiceFilter);
    oscWarm.connect(warmGain);
    warmGain.connect(voiceFilter);
    voiceFilter.connect(env);
    env.connect(this.musicBus);

    oscSine.start(startTime);
    oscWarm.start(startTime);
    oscSine.stop(stopTime + 0.05);
    oscWarm.stop(stopTime + 0.05);
  }

  private scheduleBar(bar: SongBar, barStartTime: number, beatSec: number) {
    const chordFreqs = bar.chord.map(noteToFreq);
    this.scheduleStringPad(chordFreqs, barStartTime, beatSec * 4);

    let beatCursor = 0;
    for (const [noteName, beats] of bar.melody) {
      if (noteName !== "-") {
        this.scheduleLegatoLead(
          noteToFreq(noteName),
          barStartTime + beatCursor * beatSec,
          beats * beatSec
        );
      }
      beatCursor += beats;
    }
  }

  private scheduleLookahead() {
    if (!this.isMusicPlaying || !this.ctx || this.ctx.state !== "running") return;

    const beatSec = 60 / KAUN_TUJHE_ARRANGEMENT.bpm;
    const barDurationSec = beatSec * 4;
    const lookaheadSec = 0.35;

    while (this.nextBarTime < this.ctx.currentTime + lookaheadSec) {
      if (!this.isMuted) {
        const bar =
          KAUN_TUJHE_ARRANGEMENT.bars[this.barIdx % KAUN_TUJHE_ARRANGEMENT.bars.length];
        this.scheduleBar(bar, this.nextBarTime, beatSec);
      }
      this.nextBarTime += barDurationSec;
      this.barIdx = (this.barIdx + 1) % KAUN_TUJHE_ARRANGEMENT.bars.length;
    }

    this.timer = window.setTimeout(() => {
      this.scheduleLookahead();
    }, 180);
  }

  private playCustomAudio(): boolean {
    if (!this.customAudioUrl) return false;
    if (!this.customAudioEl) {
      const audio = new Audio(this.customAudioUrl);
      audio.loop = true;
      audio.volume = 0.65;
      audio.muted = this.isMuted;
      this.customAudioEl = audio;
    }
    this.customAudioEl.muted = this.isMuted;
    void this.customAudioEl.play().catch(() => {
      // Browser autoplay policy will allow play on first user gesture
    });
    return true;
  }

  public startMusic(): boolean {
    if (this.customAudioUrl) {
      this.isMusicPlaying = true;
      this.playCustomAudio();
      return true;
    }
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isMusicPlaying) {
      if (this.timer === null && ctx.state === "running") {
        this.nextBarTime = ctx.currentTime + 0.06;
        this.scheduleLookahead();
      }
      return true;
    }
    this.isMusicPlaying = true;
    this.clearMusicTimer();
    this.resetMusicBus();
    this.nextBarTime = ctx.currentTime + 0.06;
    if (ctx.state === "running") {
      this.scheduleLookahead();
    }
    return true;
  }

  public stopMusic() {
    this.isMusicPlaying = false;
    this.clearMusicTimer();
    this.resetMusicBus();
    if (this.customAudioEl) {
      this.customAudioEl.pause();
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

  private playHarpBellNote(freq: number, peak = 0.032, duration = 1.9, shimmer = false) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2, now);
    overGain.gain.setValueAtTime(shimmer ? 0.1 : 0.06, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.035);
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

  public playBlushTap(stepIndex: number) {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const base = BLUSH_SCALE[stepIndex % BLUSH_SCALE.length];
    this.playHarpBellNote(base, 0.034, 1.4, true);
    window.setTimeout(() => {
      this.playHarpBellNote(base * 1.5, 0.016, 1.2, false);
    }, 95);
  }

  public playGrandCelebration() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const fanfare = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
    fanfare.forEach((freq, i) => {
      window.setTimeout(() => {
        this.playHarpBellNote(freq, 0.034, 2.3, i >= 3);
      }, i * 95);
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

    if (this.noiseBuffer) {
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(isHeart ? 2400 : 1800, now);
      filter.Q.value = 0.8;
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(0.036, now);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.masterGain);
      if (this.reverbBus) nGain.connect(this.reverbBus);
      noise.start(now);
      noise.stop(now + 0.5);
    }

    const sparkleNotes = isHeart ? [783.99, 987.77, 1174.66] : [880.0, 1174.66];
    sparkleNotes.forEach((f, idx) => {
      window.setTimeout(() => {
        this.playHarpBellNote(f, 0.018, 1.3, false);
      }, idx * 60);
    });
  }

  public playKeepsakeChime() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    this.playHarpBellNote(659.25, 0.03, 1.4, false);
    window.setTimeout(() => this.playHarpBellNote(987.77, 0.025, 1.6, true), 85);
  }

  public playLanternRelease() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    [392.0, 587.33, 783.99, 987.77].forEach((freq, i) => {
      window.setTimeout(() => this.playHarpBellNote(freq, 0.028, 2.2, true), i * 115);
    });
  }
}

export const soundEngine = new RomanticBollywoodSoundEngine();
