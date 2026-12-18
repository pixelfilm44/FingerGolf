/**
 * Procedural Web Audio Synthesizer & Mobile Haptics
 * Zero external sound assets — synthesizes crisp club thwacks, spin shimmer,
 * continuous grass/sand rolling sound, woody wall tocks, spring bumper boings,
 * water splashes, metallic cup rim clinks, slow-mo tension, and victory fanfares!
 */

import { AdventureScore, SteampunkClockScore, MountainDungeonScore } from './music.js';

export class ProceduralAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.noiseBuffer = null;
    this.music = null;
    this.pirateMusic = null;
    this.steampunkMusic = null;
    this.mountainMusic = null;
    this._musicTheme = 'pirate';
    this._clockZone = 'plinth';
    this._clockActivation = 18;
    this._mountainZone = 'snowPeak';
    this._musicWanted = false;
    this._musicDucked = false;
    this._slowMoActive = false;
    this.rollGain = null;
    this.rollFilter = null;
    this.slowMoGain = null;
    this.slowMoOsc = null;
    this.rainGain = null;
    this.windGain = null;
    this.windFilter = null;
    this.ambientWeather = { rain: 0, windMph: 0 };
    this._iosHapticLabel = null;
    this._lastIosHapticMs = 0;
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

    // Soft ambient rain patter noise bed
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = this.noiseBuffer;
    rainSrc.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1850;
    rainFilter.Q.value = 0.65;
    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.value = 0;
    rainSrc.connect(rainFilter);
    rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.ctx.destination);
    rainSrc.start();

    // Soft ambient ocean wind whoosh bed
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = this.noiseBuffer;
    windSrc.loop = true;
    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 340;
    this.windFilter.Q.value = 2.4;
    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0;
    windSrc.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.ctx.destination);
    windSrc.start();

    this.pirateMusic = new AdventureScore(this.ctx, this.noiseBuffer);
    this.steampunkMusic = new SteampunkClockScore(this.ctx, this.noiseBuffer);
    this.steampunkMusic.setZone(this._clockZone);
    this.steampunkMusic.setActivationLevel(this._clockActivation);
    this.mountainMusic = new MountainDungeonScore(this.ctx, this.noiseBuffer);
    this.mountainMusic.setZone(this._mountainZone);
    this.pirateMusic.setMuted(this.muted);
    this.steampunkMusic.setMuted(this.muted);
    this.mountainMusic.setMuted(this.muted);
    this._syncMusicDucking();
    this.music =
      this._musicTheme === 'steampunk'
        ? this.steampunkMusic
        : this._musicTheme === 'mountain'
        ? this.mountainMusic
        : this.pirateMusic;
    if (this._musicWanted) {
      this.music.start();
    }

    this.applyAmbientWeather();
  }

  /** Lazily create hidden <input type="checkbox" switch> for iOS 17.4+ Safari Taptic taps */
  _ensureIosHapticSwitch() {
    if (this._iosHapticLabel || typeof document === 'undefined' || !document.body) {
      return this._iosHapticLabel;
    }
    const label = document.createElement('label');
    label.setAttribute('aria-hidden', 'true');
    label.style.cssText =
      'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0.001;pointer-events:none;overflow:hidden;';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.setAttribute('switch', '');
    input.tabIndex = -1;
    label.appendChild(input);
    document.body.appendChild(label);
    this._iosHapticLabel = label;
    return label;
  }

  vibrate(pattern) {
    if (this.muted) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
        return;
      } catch {
        // Fall through to iOS switch fallback
      }
    }
    // iOS 17.4+ Safari fallback: toggling a native switch input during a user gesture triggers a subtle Taptic click
    const now = performance.now();
    if (now - this._lastIosHapticMs < 45) return;
    const label = this._ensureIosHapticSwitch();
    if (label) {
      this._lastIosHapticMs = now;
      try {
        label.click();
      } catch {
        // Ignore unsupported browsers
      }
    }
  }

  _syncMusicDucking() {
    this.pirateMusic?.setDucked(this._musicDucked || this._slowMoActive);
    this.steampunkMusic?.setDucked(this._musicDucked, this._slowMoActive);
    this.mountainMusic?.setDucked(this._musicDucked, this._slowMoActive);
  }

  /** Switch background music & soundscape between 'pirate', 'steampunk', and 'mountain' */
  setMusicTheme(theme = 'pirate', zone = null) {
    const nextTheme =
      theme === 'steampunk' ? 'steampunk' : theme === 'mountain' ? 'mountain' : 'pirate';
    if (zone) {
      if (nextTheme === 'mountain') {
        this._mountainZone = zone;
        this.mountainMusic?.setZone(zone);
      } else {
        this._clockZone = zone;
        this.steampunkMusic?.setZone(zone);
      }
    }
    const pickScore = () =>
      this._musicTheme === 'steampunk'
        ? this.steampunkMusic
        : this._musicTheme === 'mountain'
        ? this.mountainMusic
        : this.pirateMusic;

    if (nextTheme === this._musicTheme) {
      if (this.ctx) {
        this.music = pickScore();
      }
      return;
    }

    const prevMusic = this.music;
    this._musicTheme = nextTheme;
    prevMusic?.stop();

    if (this.ctx) {
      this.music = pickScore();
      this.music.setMuted(this.muted);
      this._syncMusicDucking();
      if (this._musicWanted) {
        this.music.start();
      }
    }
  }

  /** Set active clock part count (0..18) so clockwork music layers awaken progressively */
  setClockActivation(level = 18) {
    this._clockActivation = Math.max(0, Math.min(18, Number(level) || 0));
    this.steampunkMusic?.setActivationLevel?.(this._clockActivation);
  }

  setMuted(muted) {
    this.muted = muted;
    this.pirateMusic?.setMuted(muted);
    this.steampunkMusic?.setMuted(muted);
    this.mountainMusic?.setMuted(muted);
    if (muted && this.ctx) {
      this.rollGain?.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
      this.slowMoGain?.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
      this.rainGain?.gain.setTargetAtTime(0, this.ctx.currentTime, 0.06);
      this.windGain?.gain.setTargetAtTime(0, this.ctx.currentTime, 0.06);
    } else if (!muted) {
      this.applyAmbientWeather();
    }
  }

  /** Start the active realm's background instrumental score */
  startMusic() {
    this._musicWanted = true;
    this.unlock();
    this.music =
      this._musicTheme === 'steampunk'
        ? this.steampunkMusic
        : this._musicTheme === 'mountain'
        ? this.mountainMusic
        : this.pirateMusic;
    if (this.music) {
      this.music.setMuted(this.muted);
      this._syncMusicDucking();
      this.music.start();
    }
  }

  /** Smoothly stop the background score */
  stopMusic() {
    this._musicWanted = false;
    this.pirateMusic?.stop();
    this.steampunkMusic?.stop();
    this.mountainMusic?.stop();
  }

  /** Duck the score volume gently during modals, pause, or victory fanfares */
  setMusicDucked(ducked) {
    this._musicDucked = ducked;
    this._syncMusicDucking();
  }

  /** Set ambient rain & wind levels for the current hole */
  setWeatherAmbience(rain = 0, windMph = 0) {
    this.ambientWeather = { rain, windMph };
    this.applyAmbientWeather();
  }

  applyAmbientWeather() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const { rain, windMph } = this.ambientWeather;
    const targetRain = this.muted ? 0 : Math.min(1, rain) * 0.042;
    const targetWind = this.muted ? 0 : Math.min(1, windMph / 16) * 0.036;
    this.rainGain?.gain.setTargetAtTime(targetRain, t, 0.25);
    this.windGain?.gain.setTargetAtTime(targetWind, t, 0.3);
    if (this.windFilter) {
      this.windFilter.frequency.setTargetAtTime(240 + Math.min(16, windMph) * 26, t, 0.3);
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
    this._slowMoActive = active;
    this._syncMusicDucking();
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

  /** Gleaming pirate treasure chest unlock chime */
  playTreasureOpen() {
    this.vibrate([18, 28, 22, 32]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    // Wooden latch pop
    const pop = this.ctx.createOscillator();
    pop.type = 'triangle';
    pop.frequency.setValueAtTime(280, t);
    pop.frequency.exponentialRampToValueAtTime(620, t + 0.07);
    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(0.22, t);
    pg.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    pop.connect(pg);
    pg.connect(this.ctx.destination);
    pop.start(t);
    pop.stop(t + 0.1);

    // Sparkling golden treasure arpeggio
    const notes = [587.33, 739.99, 880, 1174.66, 1479.98];
    notes.forEach((freq, idx) => {
      const start = t + 0.06 + idx * 0.055;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.16, start + 0.014);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.45);
    });
  }

  /** Heavy iron Cannon Ball firing boom */
  playCannonStrike(power01) {
    this.vibrate([30, 20, 40]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    // Deep sub-bass thump
    const boom = this.ctx.createOscillator();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(145 + power01 * 45, t);
    boom.frequency.exponentialRampToValueAtTime(34, t + 0.34);
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.36 + power01 * 0.14, t);
    bg.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    boom.connect(bg);
    bg.connect(this.ctx.destination);
    boom.start(t);
    boom.stop(t + 0.4);

    // Gunpowder crack noise burst
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, t);
    filter.frequency.exponentialRampToValueAtTime(220, t + 0.28);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.32, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    src.connect(filter);
    filter.connect(ng);
    ng.connect(this.ctx.destination);
    src.start(t);
    src.stop(t + 0.32);
  }

  /** Explosive obstacle smash when Cannon Ball blasts through a bumper or mechanism */
  playCannonSmash() {
    this.vibrate([25, 18, 35]);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(840, t);
    filter.frequency.exponentialRampToValueAtTime(190, t + 0.32);
    filter.Q.value = 0.9;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.34, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    src.connect(filter);
    filter.connect(ng);
    ng.connect(this.ctx.destination);
    src.start(t);
    src.stop(t + 0.36);

    const thud = this.ctx.createOscillator();
    thud.type = 'sawtooth';
    thud.frequency.setValueAtTime(130, t);
    thud.frequency.exponentialRampToValueAtTime(42, t + 0.2);
    const tg = this.ctx.createGain();
    tg.gain.setValueAtTime(0.22, t);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    thud.connect(tg);
    tg.connect(this.ctx.destination);
    thud.start(t);
    thud.stop(t + 0.24);
  }

  /** Tactile equip sound when toggling a special ball */
  playBallEquip(type) {
    this.vibrate(10);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = type === 'cannon' ? 'triangle' : 'sine';
    if (type === 'curve') {
      osc.frequency.setValueAtTime(440, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.14);
    } else if (type === 'cannon') {
      osc.frequency.setValueAtTime(220, t);
      osc.frequency.exponentialRampToValueAtTime(95, t + 0.12);
    } else if (type === 'magic') {
      osc.frequency.setValueAtTime(523.25, t);
      osc.frequency.exponentialRampToValueAtTime(1046.5, t + 0.18);
    } else {
      osc.frequency.setValueAtTime(520, t);
      osc.frequency.exponentialRampToValueAtTime(360, t + 0.08);
    }
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.14, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.17);
  }

  /** Rising electric static hum during telegraphed lightning warning */
  playLightningCharge() {
    this.vibrate(10);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, t);
    osc.frequency.exponentialRampToValueAtTime(740, t + 1.35);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, t);
    filter.frequency.exponentialRampToValueAtTime(2600, t + 1.35);
    filter.Q.value = 3.0;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.065, t + 1.25);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.45);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 1.48);
  }

  /** Rolling storm thunderclap (distant rumble or close direct crack!) */
  playThunder(close = false) {
    if (close) this.vibrate([45, 25, 55]);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;

    // Sharp crack on close lightning strikes
    if (close) {
      const crack = this.ctx.createBufferSource();
      crack.buffer = this.noiseBuffer;
      const cf = this.ctx.createBiquadFilter();
      cf.type = 'highpass';
      cf.frequency.value = 950;
      const cg = this.ctx.createGain();
      cg.gain.setValueAtTime(0.32, t);
      cg.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
      crack.connect(cf);
      cf.connect(cg);
      cg.connect(this.ctx.destination);
      crack.start(t);
      crack.stop(t + 0.26);
    }

    // Deep rolling sub-bass thunder rumble
    const rumble = this.ctx.createBufferSource();
    rumble.buffer = this.noiseBuffer;
    rumble.loop = true;
    const rf = this.ctx.createBiquadFilter();
    rf.type = 'lowpass';
    rf.frequency.setValueAtTime(close ? 260 : 165, t);
    rf.frequency.exponentialRampToValueAtTime(68, t + (close ? 1.7 : 1.35));

    const rg = this.ctx.createGain();
    rg.gain.setValueAtTime(0.001, t);
    rg.gain.linearRampToValueAtTime(close ? 0.34 : 0.14, t + 0.08);
    rg.gain.exponentialRampToValueAtTime(0.001, t + (close ? 1.85 : 1.45));

    rumble.connect(rf);
    rf.connect(rg);
    rg.connect(this.ctx.destination);
    rumble.start(t);
    rumble.stop(t + (close ? 1.9 : 1.5));
  }

  /** Electric zap when lightning strikes the golf ball */
  playLightningZap() {
    this.vibrate([50, 20, 60, 20, 70]);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1450, t);
    osc.frequency.exponentialRampToValueAtTime(110, t + 0.28);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.32);

    this.playThunder(true);
  }

  /** Playful descending hollow creak when opening an empty decoy chest */
  playEmptyChest() {
    this.vibrate([12, 30, 18]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const notes = [330, 277.18, 220];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.11;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.88, start + 0.12);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.14, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.16);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.18);
    });
  }

  /** Shimmering emerald-gold arcane chime for Magic Ball strike / storm shield */
  playMagicShimmer() {
    this.vibrate([14, 18, 22]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const notes = [659.25, 880, 1174.66, 1567.98];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.045;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.12, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.36);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  /** Heavy splintering timber crash when haunted ship wreckage slams onto the deck */
  playWreckageCrash() {
    this.vibrate([22, 18, 30]);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;

    // Low hollow wooden deck thud
    const thud = this.ctx.createOscillator();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(140, t);
    thud.frequency.exponentialRampToValueAtTime(44, t + 0.22);
    const tg = this.ctx.createGain();
    tg.gain.setValueAtTime(0.28, t);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
    thud.connect(tg);
    tg.connect(this.ctx.destination);
    thud.start(t);
    thud.stop(t + 0.26);

    // Splintering wood crack noise
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(720, t);
    filter.frequency.exponentialRampToValueAtTime(240, t + 0.22);
    filter.Q.value = 1.2;
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.26, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    src.connect(filter);
    filter.connect(ng);
    ng.connect(this.ctx.destination);
    src.start(t);
    src.stop(t + 0.26);
  }

  /** Ascending crystalline chime when collecting a gem on the green */
  playGemCollect(collectedCount = 1, totalCount = 6) {
    this.vibrate(14);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const idx = Math.max(0, Math.min(scale.length - 1, collectedCount - 1));
    const rootFreq = scale[idx];

    [rootFreq, rootFreq * 1.5, rootFreq * 2].forEach((freq, i) => {
      const start = t + i * 0.032;
      const osc = this.ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(i === 0 ? 0.16 : 0.08, start + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.36);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  /** Mystical shimmering chord when the hidden hole reveals itself */
  playCupReveal() {
    this.vibrate([18, 25, 22, 30, 45]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77, 1174.66];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.055;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.14, start + 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.72);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.75);
    });
  }

  /** Iconic Zelda-inspired "Puzzle Solved / Secret Discovered" 8-note chime! */
  playZeldaSecret() {
    this.vibrate([15, 22, 15, 22, 40]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;
    // G5, F#5, D#5, A4, G#4, E5, G#5, C6
    const notes = [783.99, 739.99, 622.25, 440.0, 415.3, 659.25, 830.61, 1046.5];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.088;
      const isLast = idx === notes.length - 1;
      const dur = isLast ? 0.65 : 0.22;

      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      const shimmer = this.ctx.createOscillator();
      shimmer.type = 'sine';
      shimmer.frequency.setValueAtTime(freq * 2, start);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(isLast ? 0.2 : 0.14, start + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, start + dur);

      const sg = this.ctx.createGain();
      sg.gain.setValueAtTime(0.001, start);
      sg.gain.linearRampToValueAtTime(isLast ? 0.08 : 0.045, start + 0.012);
      sg.gain.exponentialRampToValueAtTime(0.001, start + dur * 0.85);

      osc.connect(g);
      shimmer.connect(sg);
      g.connect(this.ctx.destination);
      sg.connect(this.ctx.destination);

      osc.start(start);
      shimmer.start(start);
      osc.stop(start + dur + 0.04);
      shimmer.stop(start + dur + 0.04);
    });
  }

  /** Heavy stone floor switch click + golden ping */
  playSwitchClick() {
    this.vibrate(14);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const thud = this.ctx.createOscillator();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(210, t);
    thud.frequency.exponentialRampToValueAtTime(95, t + 0.09);
    const tg = this.ctx.createGain();
    tg.gain.setValueAtTime(0.22, t);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    thud.connect(tg);
    tg.connect(this.ctx.destination);
    thud.start(t);
    thud.stop(t + 0.12);

    const ping = this.ctx.createOscillator();
    ping.type = 'sine';
    ping.frequency.setValueAtTime(659.25, t + 0.03);
    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(0.14, t + 0.03);
    pg.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    ping.connect(pg);
    pg.connect(this.ctx.destination);
    ping.start(t + 0.03);
    ping.stop(t + 0.34);
  }

  /** Crystalline ping when toggling Red/Blue Crystal Switch */
  playCrystalToggle(isRed = false) {
    this.vibrate(12);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const notes = isRed ? [587.33, 880] : [659.25, 987.77];
    notes.forEach((f, idx) => {
      const start = t + idx * 0.045;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.15, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.32);
    });
  }

  /** Fiery whoosh + warm chime when igniting a pirate brazier or Fire Ball */
  playBrazierLight() {
    this.vibrate(14);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(480, t);
    filter.frequency.exponentialRampToValueAtTime(1400, t + 0.22);
    const ng = this.ctx.createGain();
    ng.gain.setValueAtTime(0.18, t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    src.connect(filter);
    filter.connect(ng);
    ng.connect(this.ctx.destination);
    src.start(t);
    src.stop(t + 0.3);

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, t);
    osc.frequency.exponentialRampToValueAtTime(783.99, t + 0.18);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.36);
  }

  /** Resonant brass ship bell for Hole 15 musical sequence */
  playBellNote(order = 1) {
    this.vibrate(14);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const freqs = [523.25, 659.25, 783.99];
    const f = freqs[Math.max(0, Math.min(2, order - 1))];
    [f, f * 2.02, f * 3.01].forEach((hf, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hf, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(idx === 0 ? 0.18 : 0.06, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + (idx === 0 ? 0.65 : 0.32));
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.68);
    });
  }

  /** Muted dissonant clank when ship bells are struck out of order */
  playBellWrong() {
    this.vibrate([18, 25, 18]);
    if (this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    [220, 207.65].forEach((f) => {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.82, t + 0.25);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.3);
    });
  }

  /** Wind Waker–inspired sweeping breeze & flute motif */
  playWindShift() {
    this.vibrate([12, 20, 18]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const notes = [440, 587.33, 659.25, 880];
    notes.forEach((f, idx) => {
      const start = t + idx * 0.075;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.13, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.44);
    });
  }

  /** Ghostly crystalline shatter when breaking a Cursed Seal */
  playSealBreak() {
    this.vibrate([18, 16, 24]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [987.77, 1318.5, 1567.98].forEach((f, idx) => {
      const start = t + idx * 0.035;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, start);
      osc.frequency.exponentialRampToValueAtTime(f * 0.72, start + 0.28);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.15, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.3);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.32);
    });
  }

  /** Playful cartoon bonk + descending whistle when knocking over a mini-pirate */
  playPirateBonk() {
    this.vibrate(14);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const bonk = this.ctx.createOscillator();
    bonk.type = 'triangle';
    bonk.frequency.setValueAtTime(340, t);
    bonk.frequency.exponentialRampToValueAtTime(110, t + 0.14);
    const bg = this.ctx.createGain();
    bg.gain.setValueAtTime(0.24, t);
    bg.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    bonk.connect(bg);
    bg.connect(this.ctx.destination);
    bonk.start(t);
    bonk.stop(t + 0.18);

    const slip = this.ctx.createOscillator();
    slip.type = 'sine';
    slip.frequency.setValueAtTime(760, t + 0.05);
    slip.frequency.exponentialRampToValueAtTime(240, t + 0.3);
    const sg = this.ctx.createGain();
    sg.gain.setValueAtTime(0.11, t + 0.05);
    sg.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    slip.connect(sg);
    sg.connect(this.ctx.destination);
    slip.start(t + 0.05);
    slip.stop(t + 0.34);
  }

  /** Urgent playful two-tone alert chirp when a mini-pirate winds up to grab your ball */
  playPirateWarning() {
    this.vibrate(10);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const notes = [520, 740];
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.08;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.12, start + 0.065);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.14, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.075);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.08);
    });
  }

  /** Cheeky ascending boing/fling when a mini-pirate tosses your ball away */
  playPirateThrow() {
    this.vibrate([16, 20, 16]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(260, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.24);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.18, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.3);
  }

  /** Crisp billiard-ball clack (+ optional cannon boom) for VS Mode ball-to-ball hits */
  playBallClack(impactSpeed = 6, cannonBoost = false) {
    this.vibrate(cannonBoost ? [24, 14, 30] : 16);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const norm = Math.min(1, Math.max(0.2, impactSpeed / 14));

    // High resonant billiard clack
    const clack = this.ctx.createOscillator();
    clack.type = 'triangle';
    clack.frequency.setValueAtTime(1950 + norm * 550, t);
    clack.frequency.exponentialRampToValueAtTime(520, t + 0.055);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.32 * norm, t);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
    clack.connect(cg);
    cg.connect(this.ctx.destination);
    clack.start(t);
    clack.stop(t + 0.07);

    // Metallic overtone ping
    const ping = this.ctx.createOscillator();
    ping.type = 'sine';
    ping.frequency.setValueAtTime(3200, t);
    ping.frequency.exponentialRampToValueAtTime(1400, t + 0.045);
    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(0.18 * norm, t);
    pg.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    ping.connect(pg);
    pg.connect(this.ctx.destination);
    ping.start(t);
    ping.stop(t + 0.055);

    if (cannonBoost) {
      const boom = this.ctx.createOscillator();
      boom.type = 'sawtooth';
      boom.frequency.setValueAtTime(150, t);
      boom.frequency.exponentialRampToValueAtTime(42, t + 0.24);
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(0.28, t);
      bg.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      boom.connect(bg);
      bg.connect(this.ctx.destination);
      boom.start(t);
      boom.stop(t + 0.28);
    }
  }

  /** Hollow metallic/timber chute clatter as the ball spirals down a ship tube */
  playTubeRattle(stepIdx = 0) {
    this.vibrate(6);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const base = Math.max(240, 740 - stepIdx * 95);
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(base * 1.35, t);
    osc.frequency.exponentialRampToValueAtTime(base * 0.65, t + 0.085);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.16, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.095);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  /** Comical brass scupper clank & "ptooey!" pop when Over Par spits the ball overboard */
  playScupperSpit() {
    this.vibrate([16, 22, 28]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Clank slam
    const clank = this.ctx.createOscillator();
    clank.type = 'square';
    clank.frequency.setValueAtTime(320, t);
    clank.frequency.exponentialRampToValueAtTime(110, t + 0.11);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.16, t);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
    clank.connect(cg);
    cg.connect(this.ctx.destination);
    clank.start(t);
    clank.stop(t + 0.13);

    // Cartoon brass horn "ptooey" spit 0.24s later
    const pop = this.ctx.createOscillator();
    pop.type = 'sawtooth';
    pop.frequency.setValueAtTime(190, t + 0.24);
    pop.frequency.exponentialRampToValueAtTime(520, t + 0.34);
    pop.frequency.exponentialRampToValueAtTime(145, t + 0.52);
    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(0.001, t);
    pg.gain.setValueAtTime(0.2, t + 0.24);
    pg.gain.exponentialRampToValueAtTime(0.001, t + 0.54);
    pop.connect(pg);
    pg.connect(this.ctx.destination);
    pop.start(t + 0.24);
    pop.stop(t + 0.56);
  }

  /** Pressurized steam hiss + ascending hydraulic cylinder whine for Grandfather Clock ball lifts */
  playHydraulicLift(step = 0) {
    this.vibrate(10);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // 1. Crisp pressurized steam burst
    if (this.noiseBuffer) {
      const hiss = this.ctx.createBufferSource();
      hiss.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2400 + step * 550, t);
      filter.Q.value = 1.8;
      const hg = this.ctx.createGain();
      hg.gain.setValueAtTime(0.11, t);
      hg.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      hiss.connect(filter);
      filter.connect(hg);
      hg.connect(this.ctx.destination);
      hiss.start(t);
      hiss.stop(t + 0.18);
    }

    // 2. Ascending brass hydraulic ram servo pitch
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    const f0 = 230 + step * 115;
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f0 * 1.48, t + 0.14);
    const og = this.ctx.createGain();
    og.gain.setValueAtTime(0.13, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    osc.connect(og);
    og.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.16);
  }

  /** Redlined steam-whistle screech & pressure blowoff clank when Over Par ejects out the clock horn */
  playSteamBlowoff() {
    this.vibrate([18, 20, 30]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Valve clank
    const clank = this.ctx.createOscillator();
    clank.type = 'square';
    clank.frequency.setValueAtTime(410, t);
    clank.frequency.exponentialRampToValueAtTime(135, t + 0.1);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(0.15, t);
    cg.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    clank.connect(cg);
    cg.connect(this.ctx.destination);
    clank.start(t);
    clank.stop(t + 0.12);

    // Two-tone brass steam whistle + hiss 0.18s later
    for (const ratio of [1.0, 1.24]) {
      const w = this.ctx.createOscillator();
      w.type = 'sawtooth';
      w.frequency.setValueAtTime(680 * ratio, t + 0.18);
      w.frequency.exponentialRampToValueAtTime(510 * ratio, t + 0.54);
      const wg = this.ctx.createGain();
      wg.gain.setValueAtTime(0.001, t);
      wg.gain.setValueAtTime(0.09, t + 0.19);
      wg.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      w.connect(wg);
      wg.connect(this.ctx.destination);
      w.start(t + 0.18);
      w.stop(t + 0.56);
    }
  }

  /** Brass ratchet wind-up & ascending horological chime when a Grandfather Clock part starts running */
  playClockPartStart(partNumber = 1) {
    this.vibrate([12, 18, 14]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // 3 quick brass ratchet clicks
    for (let i = 0; i < 3; i++) {
      const start = t + i * 0.055;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520 + i * 160, start);
      osc.frequency.exponentialRampToValueAtTime(220, start + 0.04);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.11, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.045);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.05);
    }

    // Warm ascending brass chime pair scaled gently by progress
    const baseFreq = 440 * Math.pow(2, Math.min(12, partNumber) / 24);
    [1, 1.5].forEach((ratio, idx) => {
      const start = t + 0.15 + idx * 0.11;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * ratio, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.14, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.52);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.55);
    });
  }

  /** Harmonic Westminster / brass chord flourish when an entire Clock Zone comes online */
  playClockZoneOnline(zoneIndex = 1) {
    this.vibrate([16, 22, 18, 22, 26]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    const base = 329.63 * Math.pow(2, Math.min(5, Math.max(0, zoneIndex - 1)) / 12);
    const ratios = [1, 1.25, 1.5, 2.0];
    ratios.forEach((ratio, idx) => {
      const start = t + idx * 0.085;
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(base * ratio, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(idx === 3 ? 0.16 : 0.13, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.68);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.72);
    });
  }

  /** Heavy floor plate slam + spring-loaded brass lid pop-off SFX (Hole 3) */
  playLidPop() {
    this.vibrate([24, 18, 28]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Deep brass floor impact thud
    const thud = this.ctx.createOscillator();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(165, t);
    thud.frequency.exponentialRampToValueAtTime(48, t + 0.16);
    const tg = this.ctx.createGain();
    tg.gain.setValueAtTime(0.28, t);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    thud.connect(tg);
    tg.connect(this.ctx.destination);
    thud.start(t);
    thud.stop(t + 0.2);

    // Spring-loaded lid pop-off upward whoop + steam hiss
    const pop = this.ctx.createOscillator();
    pop.type = 'triangle';
    pop.frequency.setValueAtTime(240, t + 0.07);
    pop.frequency.exponentialRampToValueAtTime(790, t + 0.22);
    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(0.001, t);
    pg.gain.setValueAtTime(0.18, t + 0.07);
    pg.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    pop.connect(pg);
    pg.connect(this.ctx.destination);
    pop.start(t + 0.07);
    pop.stop(t + 0.3);

    if (this.noiseBuffer) {
      const hiss = this.ctx.createBufferSource();
      hiss.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2900, t + 0.06);
      bp.Q.value = 1.6;
      const hg = this.ctx.createGain();
      hg.gain.setValueAtTime(0.12, t + 0.06);
      hg.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      hiss.connect(bp);
      bp.connect(hg);
      hg.connect(this.ctx.destination);
      hiss.start(t + 0.06);
      hiss.stop(t + 0.28);
    }
  }

  /** Grand Westminster Quarters + Midnight Gong when all 18/18 Grandfather Clock parts awaken! */
  playClockGrandFinale() {
    this.vibrate([20, 30, 20, 30, 45]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    // Westminster Quarters melody: E5 -> D5 -> C5 -> G4, then resonant Midnight C4+C5 gong!
    const notes = [
      { freq: 659.25, offset: 0.0, dur: 0.55, amp: 0.14 },
      { freq: 587.33, offset: 0.24, dur: 0.55, amp: 0.14 },
      { freq: 523.25, offset: 0.48, dur: 0.55, amp: 0.14 },
      { freq: 392.0, offset: 0.72, dur: 0.85, amp: 0.16 },
      { freq: 261.63, offset: 1.08, dur: 1.6, amp: 0.22 },
      { freq: 523.25, offset: 1.08, dur: 1.4, amp: 0.15 },
    ];
    for (const n of notes) {
      const start = t + n.offset;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, start);
      const overtone = this.ctx.createOscillator();
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(n.freq * 2.0, start);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(n.amp, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.001, start + n.dur);

      const og = this.ctx.createGain();
      og.gain.setValueAtTime(0.001, start);
      og.gain.linearRampToValueAtTime(n.amp * 0.28, start + 0.01);
      og.gain.exponentialRampToValueAtTime(0.001, start + n.dur * 0.55);

      osc.connect(g);
      overtone.connect(og);
      g.connect(this.ctx.destination);
      og.connect(this.ctx.destination);
      osc.start(start);
      overtone.start(start);
      osc.stop(start + n.dur + 0.04);
      overtone.stop(start + n.dur * 0.6 + 0.04);
    }
  }

  /** Tactile realm-card preview chime on the Title Screen (Tick-Tock + Westminster Bell vs Ship's Bell) */
  playRealmSelect(theme = 'pirate') {
    this.vibrate(10);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;

    if (theme === 'steampunk') {
      // Crisp Grandfather Clock TICK -> TOCK + warm Westminster brass chime
      [0, 0.22].forEach((offset, idx) => {
        const start = t + offset;
        const isTick = idx === 0;
        if (this.noiseBuffer) {
          const click = this.ctx.createBufferSource();
          click.buffer = this.noiseBuffer;
          const bp = this.ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(isTick ? 2800 : 2100, start);
          bp.Q.value = 3.5;
          const cg = this.ctx.createGain();
          cg.gain.setValueAtTime(0.2, start);
          cg.gain.exponentialRampToValueAtTime(0.001, start + 0.02);
          click.connect(bp);
          bp.connect(cg);
          cg.connect(this.ctx.destination);
          click.start(start);
          click.stop(start + 0.024);
        }
        const wood = this.ctx.createOscillator();
        wood.type = 'triangle';
        wood.frequency.setValueAtTime(isTick ? 340 : 265, start);
        wood.frequency.exponentialRampToValueAtTime(isTick ? 175 : 136, start + 0.06);
        const wg = this.ctx.createGain();
        wg.gain.setValueAtTime(0.18, start);
        wg.gain.exponentialRampToValueAtTime(0.001, start + 0.07);
        wood.connect(wg);
        wg.connect(this.ctx.destination);
        wood.start(start);
        wood.stop(start + 0.075);
      });

      // Golden Westminster chime A4 -> E5
      [440, 659.25].forEach((freq, idx) => {
        const start = t + 0.04 + idx * 0.18;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, start);
        g.gain.linearRampToValueAtTime(0.12, start + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, start + 0.55);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.58);
      });
    } else if (theme === 'mountain') {
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const start = t + idx * 0.08;
        const osc = this.ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, start);
        g.gain.linearRampToValueAtTime(0.14, start + 0.012);
        g.gain.exponentialRampToValueAtTime(0.001, start + 0.5);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.55);
      });
    } else {
      // Nautical wooden helm tock + gleaming ship's bell D5
      const helm = this.ctx.createOscillator();
      helm.type = 'triangle';
      helm.frequency.setValueAtTime(280, t);
      helm.frequency.exponentialRampToValueAtTime(145, t + 0.08);
      const hg = this.ctx.createGain();
      hg.gain.setValueAtTime(0.18, t);
      hg.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      helm.connect(hg);
      hg.connect(this.ctx.destination);
      helm.start(t);
      helm.stop(t + 0.1);

      [587.33, 880].forEach((freq, idx) => {
        const start = t + 0.05 + idx * 0.09;
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, start);
        g.gain.linearRampToValueAtTime(0.13, start + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      });
    }
  }

  playLavaSplash() {
    this.vibrate([25, 30, 40]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, t);
    osc.frequency.exponentialRampToValueAtTime(48, t + 0.45);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.24, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.52);
  }

  playFireballBlast() {
    this.vibrate([30, 20, 45]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, t);
    osc.frequency.exponentialRampToValueAtTime(44, t + 0.36);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.28, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + 0.42);
  }

  playKeyPickup() {
    this.vibrate([12, 18, 20]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [783.99, 987.77, 1174.66, 1567.98].forEach((freq, i) => {
      const start = t + i * 0.065;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.14, start + 0.008);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.38);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.4);
    });
  }

  playDoorUnlock() {
    this.vibrate([20, 25, 30]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [392, 523.25, 659.25, 783.99].forEach((freq, i) => {
      const start = t + i * 0.075;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.16, start + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.44);
    });
  }

  playDoorLocked() {
    this.vibrate(25);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    [180, 145].forEach((freq, i) => {
      const start = t + i * 0.09;
      const osc = this.ctx.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, start);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.11, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.08);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(start);
      osc.stop(start + 0.09);
    });
  }

  playHiddenDoor() {
    this.vibrate([18, 22, 26]);
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const rumble = this.ctx.createOscillator();
    rumble.type = 'triangle';
    rumble.frequency.setValueAtTime(110, t);
    rumble.frequency.exponentialRampToValueAtTime(52, t + 0.42);
    const rg = this.ctx.createGain();
    rg.gain.setValueAtTime(0.22, t);
    rg.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    rumble.connect(rg);
    rg.connect(this.ctx.destination);
    rumble.start(t);
    rumble.stop(t + 0.48);
  }
}
