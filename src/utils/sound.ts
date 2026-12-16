// Synthesized Web Audio sound effects for the 2D Storymode Game and Sorting Sandbox

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

let cachedNoiseBuffer: AudioBuffer | null = null;
let cachedPunchCurve: Float32Array<ArrayBuffer> | null = null;
let cachedCanyonReverb: AudioBuffer | null = null;

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer;
  }
  const length = Math.floor(ctx.sampleRate * 1.1);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  cachedNoiseBuffer = buffer;
  return buffer;
}

function getPunchCurve(): Float32Array<ArrayBuffer> {
  if (cachedPunchCurve) return cachedPunchCurve;
  const samples = 512;
  const buffer = new ArrayBuffer(samples * Float32Array.BYTES_PER_ELEMENT);
  const curve = new Float32Array(buffer);
  const drive = 6.2;
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    // Slight asymmetry gives gritty, realistic ballistic transient bite
    curve[i] = Math.tanh((x + 0.08 * x * x) * drive);
  }
  cachedPunchCurve = curve;
  return curve;
}

/**
 * Generates a realistic 2.4-second stereo outdoor valley/urban canyon reverb impulse response
 * with sharp early slapback reflections and a dark, rolling thunder-like decay tail.
 */
function getCanyonReverbBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedCanyonReverb && cachedCanyonReverb.sampleRate === ctx.sampleRate) {
    return cachedCanyonReverb;
  }
  const sr = ctx.sampleRate;
  const duration = 2.4;
  const length = Math.floor(sr * duration);
  const impulse = ctx.createBuffer(2, length, sr);

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lpState = 0;

    for (let i = 0; i < length; i++) {
      const t = i / sr;
      const white = Math.random() * 2 - 1;

      // Progressively darken the tail like real outdoor air absorption
      const alpha = Math.max(0.035, 0.42 * Math.exp(-t * 1.9));
      lpState += alpha * (white - lpState);

      // Exponential rolling decay with slight atmospheric rumble
      const env = Math.pow(1 - t / duration, 2.35) * Math.exp(-t * 1.25);
      data[i] = lpState * env * 0.85;
    }

    // Distinct early ridge/building slapback reflections (stereo-offset per ear!)
    const reflections =
      ch === 0
        ? [
            { time: 0.042, amp: 0.55 },
            { time: 0.115, amp: 0.38 },
            { time: 0.215, amp: 0.24 },
            { time: 0.36, amp: 0.16 },
          ]
        : [
            { time: 0.056, amp: 0.52 },
            { time: 0.138, amp: 0.35 },
            { time: 0.245, amp: 0.22 },
            { time: 0.41, amp: 0.14 },
          ];

    for (const ref of reflections) {
      const startIdx = Math.floor(ref.time * sr);
      const spread = Math.floor(0.018 * sr);
      for (let k = 0; k < spread && startIdx + k < length; k++) {
        const w = 1 - k / spread;
        data[startIdx + k] += (Math.random() * 2 - 1) * ref.amp * w;
      }
    }
  }

  cachedCanyonReverb = impulse;
  return impulse;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.08,
  delay = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const soundFx = {
  step(muted: boolean) {
    if (muted) return;
    playTone(260, 0.06, 'triangle', 0.04, 0);
  },

  inspect(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.1, 'sine', 0.06, 0);
    playTone(659.25, 0.12, 'sine', 0.05, 0.07);
  },

  goodChoice(muted: boolean) {
    if (muted) return;
    playTone(523.25, 0.14, 'sine', 0.07, 0);
    playTone(659.25, 0.14, 'sine', 0.07, 0.09);
    playTone(783.99, 0.24, 'triangle', 0.08, 0.18);
  },

  badChoice(muted: boolean) {
    if (muted) return;
    playTone(329.63, 0.16, 'triangle', 0.06, 0);
    playTone(261.63, 0.24, 'triangle', 0.06, 0.13);
  },

  victoryBadge(muted: boolean) {
    if (muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      playTone(freq, 0.28, 'triangle', 0.08, idx * 0.11);
    });
  },

  cautionBadge(muted: boolean) {
    if (muted) return;
    const notes = [392.0, 349.23, 311.13, 261.63];
    notes.forEach((freq, idx) => {
      playTone(freq, 0.26, 'sine', 0.06, idx * 0.13);
    });
  },

  scopeToggle(muted: boolean, zoomedIn: boolean) {
    if (muted) return;
    if (zoomedIn) {
      playTone(420, 0.05, 'triangle', 0.05, 0);
      playTone(680, 0.07, 'sine', 0.05, 0.04);
    } else {
      playTone(620, 0.05, 'sine', 0.04, 0);
      playTone(380, 0.07, 'triangle', 0.04, 0.04);
    }
  },

  targetLock(muted: boolean) {
    if (muted) return;
    playTone(880, 0.035, 'square', 0.02, 0);
  },

  sniperShot(muted: boolean) {
    if (muted) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const noiseBuf = getNoiseBuffer(ctx);

    // Master limiter / compressor so the shot sounds HUGE & terrifying without harsh digital clipping
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-10, now);
    comp.knee.setValueAtTime(10, now);
    comp.ratio.setValueAtTime(10, now);
    comp.attack.setValueAtTime(0.001, now);
    comp.release.setValueAtTime(0.18, now);
    comp.connect(ctx.destination);

    // Waveshaper bus for aggressive high-caliber transient punch
    const shaper = ctx.createWaveShaper();
    shaper.curve = getPunchCurve();
    shaper.oversample = '4x';

    const dryBus = ctx.createGain();
    dryBus.gain.setValueAtTime(0.88, now);
    shaper.connect(dryBus);
    dryBus.connect(comp);

    // Real 2.4-second Stereo Outdoor Canyon Convolver Reverb bus!
    const convolver = ctx.createConvolver();
    convolver.buffer = getCanyonReverbBuffer(ctx);
    const reverbFilter = ctx.createBiquadFilter();
    reverbFilter.type = 'lowpass';
    reverbFilter.frequency.setValueAtTime(2200, now);
    reverbFilter.frequency.exponentialRampToValueAtTime(340, now + 2.1);

    const wetBus = ctx.createGain();
    wetBus.gain.setValueAtTime(0.72, now);
    shaper.connect(convolver);
    convolver.connect(reverbFilter);
    reverbFilter.connect(wetBus);
    wetBus.connect(comp);

    // 1. BONE-CHILLING SUPERSONIC WHIP-CRACK (ultra-fast 2ms muzzle transient)
    const crackSrc = ctx.createBufferSource();
    crackSrc.buffer = noiseBuf;
    const crackHp = ctx.createBiquadFilter();
    crackHp.type = 'highpass';
    crackHp.frequency.setValueAtTime(2100, now);
    const crackGain = ctx.createGain();
    crackGain.gain.setValueAtTime(0.001, now);
    crackGain.gain.linearRampToValueAtTime(1.3, now + 0.0015);
    crackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);
    crackSrc.connect(crackHp);
    crackHp.connect(crackGain);
    crackGain.connect(shaper);
    crackSrc.start(now);
    crackSrc.stop(now + 0.06);

    // 2. HEAVY CHEST-RATTLING SUB SHOCKWAVE (dual layered sub pressure drops)
    const sub1 = ctx.createOscillator();
    sub1.type = 'triangle';
    sub1.frequency.setValueAtTime(225, now);
    sub1.frequency.exponentialRampToValueAtTime(28, now + 0.22);
    const sub1Gain = ctx.createGain();
    sub1Gain.gain.setValueAtTime(0.001, now);
    sub1Gain.gain.linearRampToValueAtTime(1.15, now + 0.002);
    sub1Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    sub1.connect(sub1Gain);
    sub1Gain.connect(shaper);
    sub1.start(now);
    sub1.stop(now + 0.3);

    const sub2 = ctx.createOscillator();
    sub2.type = 'sine';
    sub2.frequency.setValueAtTime(112, now);
    sub2.frequency.exponentialRampToValueAtTime(22, now + 0.34);
    const sub2Gain = ctx.createGain();
    sub2Gain.gain.setValueAtTime(0.001, now);
    sub2Gain.gain.linearRampToValueAtTime(0.85, now + 0.004);
    sub2Gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    sub2.connect(sub2Gain);
    sub2Gain.connect(comp);
    sub2.start(now);
    sub2.stop(now + 0.4);

    // 3. THUNDEROUS HIGH-CALIBER MUZZLE DETONATION BLAST (feeds huge stereo reverb tail!)
    const blastSrc = ctx.createBufferSource();
    blastSrc.buffer = noiseBuf;
    const blastLp = ctx.createBiquadFilter();
    blastLp.type = 'lowpass';
    blastLp.frequency.setValueAtTime(4600, now);
    blastLp.frequency.exponentialRampToValueAtTime(150, now + 0.65);
    blastLp.Q.setValueAtTime(1.6, now);
    const blastGain = ctx.createGain();
    blastGain.gain.setValueAtTime(0.001, now);
    blastGain.gain.linearRampToValueAtTime(0.95, now + 0.004);
    blastGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
    blastSrc.connect(blastLp);
    blastLp.connect(blastGain);
    blastGain.connect(shaper);
    blastSrc.start(now);
    blastSrc.stop(now + 0.76);

    // 4. EERIE HIGH-VELOCITY SONIC BOOM / AIR RIP WHIZ (+30ms)
    const ripSrc = ctx.createBufferSource();
    ripSrc.buffer = noiseBuf;
    const ripBp = ctx.createBiquadFilter();
    ripBp.type = 'bandpass';
    ripBp.frequency.setValueAtTime(3400, now + 0.025);
    ripBp.frequency.exponentialRampToValueAtTime(680, now + 0.24);
    ripBp.Q.setValueAtTime(3.2, now + 0.025);
    const ripGain = ctx.createGain();
    ripGain.gain.setValueAtTime(0.0001, now + 0.025);
    ripGain.gain.linearRampToValueAtTime(0.28, now + 0.045);
    ripGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    ripSrc.connect(ripBp);
    ripBp.connect(ripGain);
    ripGain.connect(convolver);
    ripGain.connect(comp);
    ripSrc.start(now + 0.025);
    ripSrc.stop(now + 0.28);

    // 5. COLD HEAVY STEEL BOLT-ACTION CYCLE ("clack — shhhink — CLACK!")
    [
      { delay: 0.42, freq: 2150, q: 6.5, dur: 0.045, peak: 0.16 },
      { delay: 0.5, freq: 1450, q: 3.2, dur: 0.095, peak: 0.12 },
      { delay: 0.63, freq: 2750, q: 7.0, dur: 0.05, peak: 0.17 },
    ].forEach(({ delay, freq, q, dur, peak }) => {
      const boltSrc = ctx.createBufferSource();
      boltSrc.buffer = noiseBuf;
      const boltBp = ctx.createBiquadFilter();
      boltBp.type = 'bandpass';
      boltBp.frequency.setValueAtTime(freq, now + delay);
      boltBp.Q.setValueAtTime(q, now + delay);
      const boltGain = ctx.createGain();
      boltGain.gain.setValueAtTime(0.0001, now + delay);
      boltGain.gain.linearRampToValueAtTime(peak, now + delay + 0.004);
      boltGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      boltSrc.connect(boltBp);
      boltBp.connect(boltGain);
      boltGain.connect(comp);
      boltSrc.start(now + delay);
      boltSrc.stop(now + delay + dur + 0.01);
    });

    // 6. Metallic brass shell casing bouncing twice on stone (+0.74s, +0.84s)
    playTone(4850, 0.055, 'sine', 0.022, 0.74);
    playTone(6240, 0.04, 'triangle', 0.012, 0.742);
    playTone(4920, 0.042, 'sine', 0.013, 0.845);
  },

  hitOffender(muted: boolean) {
    if (muted) return;
    playTone(587.33, 0.09, 'triangle', 0.08, 0.05);
    playTone(880.0, 0.16, 'triangle', 0.08, 0.12);
  },

  hitCitizen(muted: boolean) {
    if (muted) return;
    playTone(230, 0.14, 'sawtooth', 0.07, 0.04);
    playTone(165, 0.22, 'sawtooth', 0.07, 0.14);
  },

  jump(muted: boolean, isDouble = false) {
    if (muted) return;
    const base = isDouble ? 440 : 310;
    playTone(base, 0.06, 'square', 0.045, 0);
    playTone(base * 1.45, 0.09, 'triangle', 0.05, 0.045);
  },

  pickupTrash(muted: boolean) {
    if (muted) return;
    playTone(659.25, 0.07, 'square', 0.045, 0);
    playTone(987.77, 0.12, 'triangle', 0.055, 0.055);
  },

  bonkObstacle(muted: boolean) {
    if (muted) return;
    playTone(170, 0.13, 'sawtooth', 0.08, 0);
    playTone(115, 0.18, 'triangle', 0.08, 0.08);
  },

  reachStation(muted: boolean) {
    if (muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((f, idx) => {
      playTone(f, 0.16, 'triangle', 0.065, idx * 0.075);
    });
  },

  ecoBlast(muted: boolean) {
    if (muted) return;
    playTone(740, 0.035, 'square', 0.018, 0);
  },

  grazeTick(muted: boolean) {
    if (muted) return;
    playTone(1320, 0.025, 'sine', 0.022, 0);
  },

  powerup(muted: boolean) {
    if (muted) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playTone(f, 0.1, 'square', 0.045, idx * 0.045);
    });
  },

  ecoNovaBomb(muted: boolean) {
    if (muted) return;
    playTone(140, 0.45, 'sawtooth', 0.11, 0);
    playTone(280, 0.35, 'triangle', 0.09, 0.04);
    playTone(880, 0.3, 'sine', 0.07, 0.12);
    playTone(1174.66, 0.38, 'triangle', 0.07, 0.22);
  },

  bossPhaseShift(muted: boolean) {
    if (muted) return;
    playTone(120, 0.35, 'sawtooth', 0.1, 0);
    playTone(95, 0.42, 'sawtooth', 0.1, 0.12);
    playTone(440, 0.18, 'square', 0.05, 0.28);
    playTone(587.33, 0.25, 'square', 0.06, 0.38);
  },

  bossDefeat(muted: boolean) {
    if (muted) return;
    playTone(110, 0.4, 'sawtooth', 0.11, 0);
    playTone(85, 0.5, 'sawtooth', 0.11, 0.18);
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, idx) => {
      playTone(f, 0.32, 'triangle', 0.075, 0.45 + idx * 0.09);
    });
  },
};


