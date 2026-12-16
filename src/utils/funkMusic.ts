/**
 * Synthesized 8-bit Web Audio Funky Chiptune Music Engine for Trash Dash!
 * 116 BPM E-Dorian slap-bass groove, clavinet off-beat chord stabs, crisp drums,
 * and a bouncy retro synth lead — zero external MP3 dependencies.
 */

type FunkMode = 'run' | 'sort' | 'boss' | 'epilogue';

// MIDI note -> frequency (Hz)
function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 16-step funky slap-bass pattern (E minor / Dorian groove, 2 bars = 32 steps)
const BASS_PATTERN: (number | null)[] = [
  // Bar 1: Em7 funk vamp
  40, null, 52, 40, null, 43, 45, null, 47, null, 50, null, 47, 45, 43, null,
  // Bar 2: A9 / B7 turnaround groove
  45, null, 57, 45, null, 43, 40, null, 47, null, 52, 50, 47, null, 45, 43,
];

// Bouncy funk synth lead melody (32 steps = 2 bars)
const LEAD_PATTERN: (number | null)[] = [
  76, null, 79, null, 76, 74, 71, null, 74, null, 76, null, 79, null, 81, 79,
  76, null, 74, 71, 69, null, 71, 74, 76, null, 79, 76, 74, null, 71, null,
];

// Syncopated funk clavinet chord stabs (off-beats)
const CHORD_STEPS: Record<number, number[]> = {
  2: [64, 67, 71, 74],  // Em7
  6: [64, 67, 71, 74],
  11: [64, 67, 69, 74], // Em11
  14: [62, 66, 69, 72], // D7
  18: [64, 69, 73, 76], // A7
  22: [64, 69, 73, 76],
  26: [64, 67, 71, 74], // Em7
  30: [62, 67, 69, 71], // G6/9
};

// High-intensity 148 BPM Bullet-Hell Boss Battle (D Phrygian / Harmonic Minor)
const BOSS_BASS_PATTERN: (number | null)[] = [
  38, 50, 38, 38, 50, 38, 41, 38, 45, 38, 44, 38, 41, 40, 38, 50,
  34, 46, 34, 34, 46, 34, 36, 48, 33, 45, 33, 45, 37, 49, 45, 40,
];

const BOSS_LEAD_PATTERN: (number | null)[] = [
  74, 77, 81, 74, 82, 81, 77, 76, 74, 77, 81, 86, 85, 81, 77, 76,
  70, 74, 77, 82, 81, 79, 77, 74, 73, 76, 81, 85, 88, 85, 81, 76,
];

const BOSS_CHORDS: Record<number, number[]> = {
  0: [62, 65, 69],  // Dm
  8: [62, 65, 69, 74],
  16: [58, 62, 65], // Bb
  24: [57, 61, 64, 69], // A7
};

// Uplifting 92 BPM RPG Finale Epilogue Theme (G Major)
const EPILOGUE_BASS: (number | null)[] = [
  43, null, null, null, 43, null, 47, null, 40, null, null, null, 40, null, 43, null,
  48, null, null, null, 48, null, 50, null, 50, null, null, null, 45, null, 50, null,
];

const EPILOGUE_LEAD: (number | null)[] = [
  71, null, 74, 79, null, 78, 74, null, 71, null, 74, 76, null, 74, 71, null,
  72, null, 76, 79, null, 81, 79, null, 78, null, 74, 76, 74, null, null, null,
];

const EPILOGUE_CHORDS: Record<number, number[]> = {
  0: [59, 62, 67],  // G
  8: [59, 64, 67],  // Em
  16: [60, 64, 67], // C
  24: [62, 66, 69], // D
};

class FunkMusicPlayer {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private timerId: number | null = null;
  private nextStepTime = 0;
  private currentStep = 0;
  private isPlaying = false;
  private isMuted = false;
  private mode: FunkMode = 'run';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && !this.noiseBuffer) {
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.15);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  public start(mode: FunkMode = 'run', muted = false) {
    this.mode = mode;
    this.isMuted = muted;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.currentStep = 0;
    this.nextStepTime = ctx.currentTime + 0.05;

    const scheduleAhead = 0.14;
    const tick = () => {
      if (!this.isPlaying || !this.ctx) return;
      const bpm =
        this.mode === 'boss'
          ? 148
          : this.mode === 'epilogue'
            ? 92
            : this.mode === 'run'
              ? 118
              : 104;
      const stepDuration = 60 / bpm / 4; // 16th note

      while (this.nextStepTime < this.ctx.currentTime + scheduleAhead) {
        if (!this.isMuted) {
          this.scheduleStep(this.ctx, this.currentStep, this.nextStepTime, stepDuration);
        }
        this.nextStepTime += stepDuration;
        this.currentStep = (this.currentStep + 1) % 32;
      }
    };

    tick();
    this.timerId = window.setInterval(tick, 30);
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public setMode(mode: FunkMode) {
    this.mode = mode;
  }

  private scheduleStep(ctx: AudioContext, step: number, time: number, stepDur: number) {
    const stepInBar = step % 16;

    if (this.mode === 'boss') {
      // Driving double-kick boss percussion
      if (stepInBar === 0 || stepInBar === 2 || stepInBar === 6 || stepInBar === 8 || stepInBar === 10 || stepInBar === 14) {
        this.playKick(ctx, time);
      }
      if (stepInBar === 4 || stepInBar === 12 || step === 31) {
        this.playSnare(ctx, time);
      }
      this.playHiHat(ctx, time, stepInBar === 7 || stepInBar === 15);

      const bass = BOSS_BASS_PATTERN[step];
      if (bass !== null) {
        this.playSlapBass(ctx, midiToFreq(bass), time, stepDur * 1.1);
      }
      const chord = BOSS_CHORDS[step];
      if (chord) {
        this.playFunkChord(ctx, chord, time, stepDur * 3.2);
      }
      const lead = BOSS_LEAD_PATTERN[step];
      if (lead !== null) {
        this.playLead(ctx, midiToFreq(lead), time, stepDur * 0.95);
      }
      return;
    }

    if (this.mode === 'epilogue') {
      // Gentle cinematic RPG victory ballad
      if (stepInBar === 0 || stepInBar === 8) {
        this.playKick(ctx, time);
      }
      const bass = EPILOGUE_BASS[step];
      if (bass !== null) {
        this.playSlapBass(ctx, midiToFreq(bass), time, stepDur * 3.2);
      }
      const chord = EPILOGUE_CHORDS[step];
      if (chord) {
        this.playFunkChord(ctx, chord, time, stepDur * 6.5);
      }
      const lead = EPILOGUE_LEAD[step];
      if (lead !== null) {
        this.playLead(ctx, midiToFreq(lead), time, stepDur * 2.1);
      }
      return;
    }

    // 1. Punchy Funk Kick (beats 1, 2-and, 3, and syncopated 4-e)
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 8 || stepInBar === 14) {
      this.playKick(ctx, time);
    }

    // 2. Snappy Backbeat Snare (beats 2 and 4)
    if (stepInBar === 4 || stepInBar === 12) {
      this.playSnare(ctx, time);
    }

    // 3. Funky 16th-note Hi-Hat groove
    if (stepInBar % 2 === 0 || stepInBar === 15) {
      const open = stepInBar === 10;
      this.playHiHat(ctx, time, open);
    }

    // 4. Slap-Bass Funk Line
    const bassNote = BASS_PATTERN[step];
    if (bassNote !== null) {
      this.playSlapBass(ctx, midiToFreq(bassNote), time, stepDur * 1.45);
    }

    // 5. Off-beat Funk Clavinet / Organ Chord Stabs
    const chord = CHORD_STEPS[step];
    if (chord) {
      this.playFunkChord(ctx, chord, time, stepDur * 1.15);
    }

    // 6. Bouncy Retro Synth Lead (active during platformer run; chill during bin sorting)
    if (this.mode === 'run') {
      const leadNote = LEAD_PATTERN[step];
      if (leadNote !== null) {
        this.playLead(ctx, midiToFreq(leadNote), time, stepDur * 1.3);
      }
    }
  }

  private playKick(ctx: AudioContext, time: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.09);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.16, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.13);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + 0.14);
  }

  private playSnare(ctx: AudioContext, time: number) {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(1350, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.075, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(time);
    src.stop(time + 0.12);
  }

  private playHiHat(ctx: AudioContext, time: number, open: boolean) {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6800, time);

    const dur = open ? 0.09 : 0.032;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(open ? 0.038 : 0.024, time + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(time);
    src.stop(time + dur + 0.01);
  }

  private playSlapBass(ctx: AudioContext, freq: number, time: number, dur: number) {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    // Classic funk envelope filter pop ("bwap!")
    filter.type = 'lowpass';
    filter.Q.setValueAtTime(5, time);
    filter.frequency.setValueAtTime(1100, time);
    filter.frequency.exponentialRampToValueAtTime(220, time + dur);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.095, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  private playFunkChord(ctx: AudioContext, notes: number[], time: number, dur: number) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, time);
    filter.Q.setValueAtTime(1.6, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.034, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    filter.connect(gain);
    gain.connect(ctx.destination);

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToFreq(n), time);
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + dur + 0.015);
    });
  }

  private playLead(ctx: AudioContext, freq: number, time: number, dur: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.032, time + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(time);
    osc.stop(time + dur + 0.02);
  }
}

export const funkMusic = new FunkMusicPlayer();
