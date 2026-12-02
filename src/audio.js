/**
 * Procedural Web Audio Synthesizer & Mobile Haptics
 * Zero external sound assets — synthesizes crisp club thwacks, spin shimmer,
 * continuous grass/sand rolling sound, woody wall tocks, spring bumper boings,
 * water splashes, metallic cup rim clinks, slow-mo tension, and victory fanfares!
 */

export class ProceduralAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.noiseBuffer = null;
    this.rollGain = null;
    this.rollFilter = null;
    this.slowMoGain = null;
    this.slowMoOsc = null;
  }

  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();

    // Pre-generate 2 seconds of white noise buffer for turf, sand, clicks & splashes
    const sr = this.ctx.sampleRate;
    const len = sr * 2;
    this.noiseBuffer = this.ctx.createBuffer(1, len, sr);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    // Continuous rolling turf/sand sound node
    const rollSrc = this.ctx.createBufferSource();
    rollSrc.buffer = this.noiseBuffer;
    rollSrc.loop = true;

    this.rollFilter = this.ctx.createBiquadFilter();
    this.rollFilter.type = 'bandpass';
    this.rollFilter.frequency.value = 520;
    this.rollFilter.Q.value = 1.6;

    this.rollGain = this.ctx.createGain();
    this.rollGain.gain.value = 0;

    rollSrc.connect(this.rollFilter);
    this.rollFilter.connect(this.rollGain);
    this.rollGain.connect(this.ctx.destination);
    rollSrc.start();

    // Subtle rising shimmer pad for dramatic slow-mo cup approach
    this.slowMoOsc = this.ctx.createOscillator();
    this.slowMoOsc.type = 'sine';
    this.slowMoOsc.frequency.value = 293.66; // D4
    this.slowMoGain = this.ctx.createGain();
    this.slowMoGain.gain.value = 0;
    this.slowMoOsc.connect(this.slowMoGain);
    this.slowMoGain.connect(this.ctx.destination);
    this.slowMoOsc.start();
  }

  vibrate(pattern) {
    if (this.muted) return;
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignore unsupported browsers
      }
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (muted && this.rollGain && this.ctx) {
      this.rollGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
      this.slowMoGain?.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
    }
  }

  /** Golf club strike scaled by power01 (0..1) and curved spin */
  playStrike(power01, hasSpin) {
    this.vibrate(Math.round(10 + power01 * 24));
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    // 1. Crisp club-face click transient
    const clickSrc = this.ctx.createBufferSource();
    clickSrc.buffer = this.noiseBuffer;
    const clickFilter = this.ctx.createBiquadFilter();
    clickFilter.type = 'bandpass';
    clickFilter.frequency.value = 1800 + power01 * 1800;
    clickFilter.Q.value = 2.2;
    const clickGain = this.ctx.createGain();
    clickGain.gain.setValueAtTime(0.18 + power01 * 0.28, t);
    clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    clickSrc.connect(clickFilter);
    clickFilter.connect(clickGain);
    clickGain.connect(this.ctx.destination);
    clickSrc.start(t);
    clickSrc.stop(t + 0.05);

    // 2. Resonant wooden/putter body thwack
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    const baseFreq = 190 + power01 * 150;
    osc.frequency.setValueAtTime(baseFreq * 1.45, t);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.58, t + 0.09);
    const oscGain = this.ctx.createGain();
    oscGain.gain.setValueAtTime(0.16 + power01 * 0.25, t);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    osc.connect(oscGain);
    oscGain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.12);

    // 3. Curved-shot magical swoosh shimmer
    if (hasSpin) {
      const spinOsc = this.ctx.createOscillator();
      spinOsc.type = 'sine';
      spinOsc.frequency.setValueAtTime(520, t);
      spinOsc.frequency.exponentialRampToValueAtTime(980, t + 0.22);
      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.09, t);
      sg.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      spinOsc.connect(sg);
      sg.connect(this.ctx.destination);
      spinOsc.start(t);
      spinOsc.stop(t + 0.25);
    }
  }

  /** Update continuous rolling turf/sand sound */
  updateRolling(speed, surfaceType) {
    if (!this.ctx || !this.rollGain || this.muted) return;
    const t = this.ctx.currentTime;
    const norm = Math.min(1, speed / 14);
    const targetGain = speed > 0.2 ? norm * (surfaceType === 'sand' ? 0.11 : 0.045) : 0;
    const targetFreq = surfaceType === 'sand' ? 1100 + norm * 600 : 380 + norm * 480;
    this.rollGain.gain.setTargetAtTime(targetGain, t, 0.05);
    this.rollFilter.frequency.setTargetAtTime(targetFreq, t, 0.05);
  }

  /** Toggle dramatic slow-mo shimmer hum */
  setSlowMo(active) {
    if (!this.ctx || !this.slowMoGain || this.muted) return;
    const t = this.ctx.currentTime;
    this.slowMoGain.gain.setTargetAtTime(active ? 0.055 : 0, t, 0.14);
    this.slowMoOsc.frequency.setTargetAtTime(active ? 440 : 293.66, t, 0.35);
  }

  /** Woody border wall tock */
  playWallBounce(impactSpeed, bouncy = false) {
    const p = Math.min(1, impactSpeed / 12);
    if (p < 0.06) return;
    if (p > 0.25) this.vibrate(8);
    if (this.muted || !this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = bouncy ? 'sine' : 'triangle';
    const f = bouncy ? 340 + p * 220 : 260 + p * 180;
    osc.frequency.setValueAtTime(f, t);
    osc.frequency.exponentialRampToValueAtTime(bouncy ? f * 1.4 : f * 0.65, t + 0.08);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.06 + p * 0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  /** Playful spring bumper boing */
  playBumper(strength01) {
    this.vibrate(18);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(580 + strength01 * 180, t + 0.08);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.22);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.22, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.25);
  }

  /** Metallic cup rim rattle */
  playCupRim(strength01) {
    this.vibrate(10);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1150 + strength01 * 320, t);
    osc.frequency.exponentialRampToValueAtTime(760, t + 0.06);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.12 + strength01 * 0.1, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.08);
  }

  /** Water splash + bubbly plop */
  playSplash() {
    this.vibrate([15, 25, 20]);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, t);
    filter.frequency.exponentialRampToValueAtTime(320, t + 0.35);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.ctx.destination);
    src.start(t);
    src.stop(t + 0.4);

    // Bubble plop tone
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, t);
    osc.frequency.exponentialRampToValueAtTime(140, t + 0.18);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.18, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc.connect(og);
    og.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.22);
  }

  /** Playful rewind chime when a stuck ball is rescued back to the starting tee */
  playMechanismReset() {
    this.vibrate([12, 20, 12]);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const notes = [440, 330, 523.25];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.065;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.14, start + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  }

  /** Satisfying hollow cup drop + celebratory marimba/bell triad! */
  playHoleSunk(isHoleInOne = false, underPar = false) {
    this.vibrate(isHoleInOne ? [20, 40, 25, 40, 60] : [18, 35, 45]);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;

    // 1. Hollow cup plunk
    const plunk = this.ctx.createOscillator();
    plunk.type = 'triangle';
    plunk.frequency.setValueAtTime(380, t);
    plunk.frequency.exponentialRampToValueAtTime(185, t + 0.11);
    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(0.26, t);
    pg.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    plunk.connect(pg);
    pg.connect(this.ctx.destination);
    plunk.start(t);
    plunk.stop(t + 0.14);

    // 2. Celebratory sunlit chime arpeggio
    const notes = isHoleInOne
      ? [523.25, 659.25, 783.99, 1046.5, 1318.5] // C5 E5 G5 C6 E6
      : underPar
      ? [523.25, 659.25, 783.99, 1046.5]
      : [440, 554.37, 659.25];

    notes.forEach((freq, idx) => {
      const start = t + 0.12 + idx * 0.075;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.16, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.55);

      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.58);
    });
  }
}
