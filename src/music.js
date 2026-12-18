/**
 * Procedural Web Audio Adventure Instrumental Score
 * Swashbuckling 6/8 nautical adventure soundtrack in D Dorian / D Minor:
 * - Warm orchestral strings & horn pad
 * - Expressive adventure flute / whistle lead with gentle vibrato
 * - Plucked lute / harp 6/8 arpeggios
 * - Deep cello / upright bass foundation
 * - Soft bodhrán & wooden rim pulse
 * - Warm cove echo send & smooth dynamic ducking behind gameplay SFX
 */

function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 16-bar 6/8 adventure progression (96 eighth-note steps total)
// Each bar has: bass (root, fifth), pad chord tones, and 6-step lute arpeggio
const BARS = [
  // === A SECTION: Sunlit Voyage (Bars 1–8) ===
  { bass: [50, 57], pad: [57, 62, 65], arp: [50, 57, 62, 65, 62, 57] }, // 1: Dm
  { bass: [48, 55], pad: [55, 60, 64], arp: [48, 55, 60, 64, 60, 55] }, // 2: C
  { bass: [50, 57], pad: [57, 62, 65], arp: [50, 57, 62, 65, 69, 65] }, // 3: Dm
  { bass: [45, 52], pad: [57, 61, 64], arp: [45, 52, 57, 61, 64, 61] }, // 4: A
  { bass: [50, 57], pad: [57, 62, 65], arp: [50, 57, 62, 65, 62, 57] }, // 5: Dm
  { bass: [53, 60], pad: [57, 60, 65], arp: [53, 57, 60, 65, 60, 57] }, // 6: F
  { bass: [55, 62], pad: [59, 62, 67], arp: [55, 59, 62, 67, 62, 59] }, // 7: G (Dorian lift!)
  { bass: [45, 52], pad: [57, 61, 64], arp: [45, 52, 57, 64, 61, 57] }, // 8: A

  // === B SECTION: High Seas Horizon (Bars 9–16) ===
  { bass: [46, 53], pad: [58, 62, 65], arp: [46, 53, 58, 62, 65, 62] }, // 9: Bb
  { bass: [48, 55], pad: [55, 60, 64], arp: [48, 55, 60, 64, 67, 64] }, // 10: C
  { bass: [50, 57], pad: [57, 62, 65], arp: [50, 57, 62, 65, 69, 65] }, // 11: Dm
  { bass: [53, 60], pad: [57, 60, 65], arp: [53, 57, 60, 65, 69, 65] }, // 12: F
  { bass: [43, 50], pad: [55, 58, 62], arp: [43, 50, 55, 58, 62, 58] }, // 13: Gm
  { bass: [50, 57], pad: [57, 62, 65], arp: [50, 57, 62, 65, 62, 57] }, // 14: Dm
  { bass: [48, 55], pad: [55, 60, 64], arp: [48, 55, 60, 64, 60, 55] }, // 15: C
  { bass: [45, 52], pad: [57, 61, 64], arp: [45, 52, 57, 61, 64, 61] }, // 16: A7 turnaround
];

// Adventure Flute lead melody: [stepIndex (0..95), midiNote, durationInSteps, velocity]
const MELODY_A = [
  // Bar 1 (Dm): sweeping pickup & motif
  [0, 69, 2, 0.9], [2, 72, 1, 0.78], [3, 74, 3, 1.0],
  // Bar 2 (C)
  [6, 72, 2, 0.88], [8, 69, 1, 0.75], [9, 67, 3, 0.85],
  // Bar 3 (Dm)
  [12, 69, 2, 0.92], [14, 72, 1, 0.82], [15, 74, 2, 0.96], [17, 76, 1, 0.86],
  // Bar 4 (A)
  [18, 73, 4, 0.9], [22, 69, 2, 0.72],
  // Bar 5 (Dm)
  [24, 74, 2, 0.95], [26, 76, 1, 0.86], [27, 77, 3, 1.0],
  // Bar 6 (F)
  [30, 76, 2, 0.88], [32, 74, 1, 0.82], [33, 72, 3, 0.9],
  // Bar 7 (G Dorian brightness!)
  [36, 71, 2, 0.9], [38, 74, 1, 0.84], [39, 76, 2, 0.94], [41, 74, 1, 0.82],
  // Bar 8 (A)
  [42, 73, 5, 0.9],

  // Bar 9 (Bb): soaring horizon phrase
  [48, 77, 3, 1.0], [51, 74, 2, 0.88], [53, 77, 1, 0.84],
  // Bar 10 (C)
  [54, 76, 3, 0.94], [57, 72, 2, 0.85], [59, 76, 1, 0.82],
  // Bar 11 (Dm)
  [60, 74, 2, 0.95], [62, 76, 1, 0.86], [63, 77, 2, 0.96], [65, 79, 1, 0.92],
  // Bar 12 (F): high climax
  [66, 81, 4, 1.0], [70, 77, 2, 0.8],
  // Bar 13 (Gm)
  [72, 79, 2, 0.94], [74, 77, 1, 0.86], [75, 74, 2, 0.9], [77, 70, 1, 0.78],
  // Bar 14 (Dm)
  [78, 74, 3, 0.92], [81, 69, 3, 0.82],
  // Bar 15 (C)
  [84, 72, 2, 0.88], [86, 74, 1, 0.84], [87, 76, 3, 0.92],
  // Bar 16 (A): warm resolution back to Bar 1
  [90, 73, 4, 0.88], [94, 69, 2, 0.74],
];

const MELODY_MAP = new Map(MELODY_A.map(([step, midi, dur, vel]) => [step, { midi, dur, vel }]));

const STEP_DUR = 0.215; // 6/8 sea-adventure lilt (~93 dotted-quarter BPM)
const TOTAL_STEPS = BARS.length * 6; // 96 steps (~20.6s per full 16-bar cycle)

export class AdventureScore {
  constructor(ctx, noiseBuffer) {
    this.ctx = ctx;
    this.noiseBuffer = noiseBuffer;

    this.playing = false;
    this.muted = false;
    this.ducked = false;
    this.baseVolume = 0.24; // Gentle background score level behind gameplay SFX

    this.stepIndex = 0;
    this.nextStepTime = 0;
    this.timerId = null;

    // Master music bus with warm roll-off so SFX sparkle clearly on top
    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.masterFilter = ctx.createBiquadFilter();
    this.masterFilter.type = 'lowpass';
    this.masterFilter.frequency.value = 3400;
    this.masterFilter.Q.value = 0.5;

    // Subtle open-air cove echo bus for flute & lute
    this.echoInput = ctx.createGain();
    this.echoInput.gain.value = 0.24;
    this.echoDelay = ctx.createDelay(1.0);
    this.echoDelay.delayTime.value = STEP_DUR * 1.5; // dotted-eighth cove echo
    this.echoFilter = ctx.createBiquadFilter();
    this.echoFilter.type = 'lowpass';
    this.echoFilter.frequency.value = 1750;
    this.echoFeedback = ctx.createGain();
    this.echoFeedback.gain.value = 0.28;

    this.echoInput.connect(this.echoDelay);
    this.echoDelay.connect(this.echoFilter);
    this.echoFilter.connect(this.echoFeedback);
    this.echoFeedback.connect(this.echoDelay);
    this.echoFilter.connect(this.masterFilter);

    this.masterFilter.connect(this.masterGain);
    this.masterGain.connect(ctx.destination);

    // Pause scheduling cleanly if browser tab is backgrounded
    this._onVisibilityChange = () => {
      if (!this.playing) return;
      if (document.hidden) {
        this._stopTimer();
      } else {
        this.nextStepTime = this.ctx.currentTime + 0.08;
        this._startTimer();
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }
  }

  _updateMasterGain(rampTime = 0.35) {
    const t = this.ctx.currentTime;
    const target = !this.playing || this.muted ? 0.0001 : this.baseVolume * (this.ducked ? 0.38 : 1.0);
    this.masterGain.gain.cancelScheduledValues(t);
    this.masterGain.gain.setTargetAtTime(target, t, rampTime * 0.35);
  }

  start() {
    if (this.playing) {
      this._updateMasterGain(0.35);
      return;
    }
    this.playing = true;
    this.stepIndex = 0;
    this.nextStepTime = this.ctx.currentTime + 0.08;
    this._updateMasterGain(0.6);
    if (typeof document === 'undefined' || !document.hidden) {
      this._startTimer();
    }
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;
    this._stopTimer();
    this._updateMasterGain(0.3);
  }

  setMuted(muted) {
    this.muted = muted;
    this._updateMasterGain(0.15);
  }

  setDucked(ducked) {
    if (this.ducked === ducked) return;
    this.ducked = ducked;
    this._updateMasterGain(0.28);
  }

  _startTimer() {
    if (this.timerId !== null) return;
    this.timerId = window.setInterval(() => this._schedule(), 75);
    this._schedule();
  }

  _stopTimer() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  _schedule() {
    if (!this.playing || this.ctx.state !== 'running') return;
    const lookahead = 0.24;
    // Guard against huge catch-up bursts after tab resume
    if (this.nextStepTime < this.ctx.currentTime - 0.5) {
      this.nextStepTime = this.ctx.currentTime + 0.06;
    }
    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this._scheduleStep(this.stepIndex, this.nextStepTime);
      this.stepIndex = (this.stepIndex + 1) % TOTAL_STEPS;
      this.nextStepTime += STEP_DUR;
    }
  }

  _scheduleStep(step, t) {
    const barIdx = Math.floor(step / 6);
    const beatInBar = step % 6;
    const bar = BARS[barIdx];

    // 1. Warm orchestral strings / French horn pad on downbeat of each bar
    if (beatInBar === 0) {
      this._playPad(bar.pad, t, STEP_DUR * 6.05);
    }

    // 2. Deep cello / upright bass on 6/8 pulses (beats 0 and 3)
    if (beatInBar === 0) {
      this._playBass(bar.bass[0], t, STEP_DUR * 2.8, 0.34);
    } else if (beatInBar === 3) {
      this._playBass(bar.bass[1], t, STEP_DUR * 2.4, 0.24);
    }

    // 3. Plucked lute / harp 6/8 arpeggio
    const arpMidi = bar.arp[beatInBar];
    if (arpMidi !== undefined) {
      const accent = beatInBar === 0 ? 0.16 : beatInBar === 3 ? 0.13 : 0.095;
      this._playLute(arpMidi, t, accent);
    }

    // 4. Soft bodhrán & wooden rim 6/8 adventure pulse
    if (beatInBar === 0) {
      this._playBodhran(t, 0.16, 108);
    } else if (beatInBar === 3) {
      this._playBodhran(t, 0.09, 132);
    } else if (beatInBar === 2 || beatInBar === 5) {
      this._playShaker(t, 0.032);
    }

    // 5. Soaring adventure flute lead
    const mel = MELODY_MAP.get(step);
    if (mel) {
      this._playFlute(mel.midi, t, mel.dur * STEP_DUR * 0.94, mel.vel);
    }
  }

  _playPad(chordMidis, t, dur) {
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(760, t);
    filter.frequency.linearRampToValueAtTime(1020, t + dur * 0.45);
    filter.frequency.linearRampToValueAtTime(720, t + dur);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.095, t + 0.26);
    g.gain.setValueAtTime(0.085, t + dur - 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    filter.connect(g);
    g.connect(this.masterFilter);

    for (const midi of chordMidis) {
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(midiToHz(midi), t);
      osc.connect(filter);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    }
  }

  _playBass(midi, t, dur, amp) {
    const freq = midiToHz(midi - 12); // rich low octave
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(320, t);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterFilter);
    osc.start(t);
    osc.stop(t + dur + 0.03);
  }

  _playLute(midi, t, amp) {
    const freq = midiToHz(midi);
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2200, t);
    filter.frequency.exponentialRampToValueAtTime(620, t + 0.24);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterFilter);
    g.connect(this.echoInput);
    osc.start(t);
    osc.stop(t + 0.36);
  }

  _playFlute(midi, t, dur, vel) {
    const freq = midiToHz(midi);

    // Warm sine fundamental + soft 2nd harmonic
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, t);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, t);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.14;

    // Gentle expressive vibrato on sustained notes
    if (dur > 0.32) {
      const lfo = this.ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 5.1;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(0.0, t);
      lfoGain.gain.linearRampToValueAtTime(freq * 0.007, t + 0.18);
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);
      lfo.start(t);
      lfo.stop(t + dur + 0.04);
    }

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, t);

    const g = this.ctx.createGain();
    const peak = 0.15 * vel;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.045);
    g.gain.setValueAtTime(peak * 0.88, t + Math.max(0.06, dur - 0.09));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(g);
    g.connect(this.masterFilter);
    g.connect(this.echoInput);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + dur + 0.05);
    osc2.stop(t + dur + 0.05);
  }

  _playBodhran(t, amp, pitch) {
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, t);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.52, t + 0.11);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(amp, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

    osc.connect(g);
    g.connect(this.masterFilter);
    osc.start(t);
    osc.stop(t + 0.16);
  }

  _playShaker(t, amp) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 3200;
    filter.Q.value = 1.8;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(amp, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterFilter);
    src.start(t);
    src.stop(t + 0.05);
  }
}

// ============================================================================
// REALM II: GRANDFATHER CLOCK — PROCEDURAL VICTORIAN STEAMPUNK & HOROLOGICAL SCORE
// ============================================================================
// 16-bar 4/4 Victorian Clockwork Gavotte-March in A Harmonic Minor (~108 BPM):
// - Sample-accurate Grandfather Clock Anchor-Escapement TICK–TOCK & mahogany case knock
// - Delicate watchmaker balance-wheel micro-ratchet & pressurized steam-piston chuffs
// - Brass Tuba / Sousaphone "oom-pah" walking bassline
// - Clockwork Harpsichord & Silver Music-Box Celesta interlocking arpeggios
// - Warm Steam Harmonium / Pipe-Organ bellows pad
// - Expressive Victorian Clarinet / Brass Cornet lead & Westminster Belfry tubular chimes

const STEAMPUNK_BARS = [
  // === SECTION A: The Brass Escapement (Bars 1–8) ===
  { bass: [45, 52, 45, 52], pad: [57, 60, 64], arp: [57, 60, 64, 69, 64, 60, 64, 60], chime: 69 }, // 1: Am
  { bass: [50, 57, 50, 53], pad: [57, 62, 65], arp: [57, 62, 65, 69, 65, 62, 65, 62] },            // 2: Dm
  { bass: [52, 56, 47, 52], pad: [56, 59, 64], arp: [56, 59, 64, 68, 64, 59, 62, 59] },            // 3: E7
  { bass: [45, 52, 45, 52], pad: [57, 60, 64], arp: [57, 60, 64, 69, 72, 69, 64, 60] },            // 4: Am
  { bass: [53, 60, 48, 53], pad: [57, 60, 65], arp: [57, 60, 65, 69, 65, 60, 65, 60], chime: 65 }, // 5: F
  { bass: [48, 55, 52, 55], pad: [55, 60, 64], arp: [55, 60, 64, 67, 64, 60, 64, 60] },            // 6: C
  { bass: [50, 57, 53, 50], pad: [57, 62, 65], arp: [57, 62, 65, 69, 65, 62, 59, 62] },            // 7: Dm
  { bass: [52, 47, 52, 56], pad: [56, 59, 64], arp: [56, 59, 64, 68, 71, 68, 64, 59] },            // 8: E7

  // === SECTION B: The Grand Chronometer Ascent (Bars 9–16) ===
  { bass: [53, 60, 48, 53], pad: [57, 60, 65], arp: [57, 60, 65, 69, 72, 69, 65, 60], chime: 65 }, // 9: F
  { bass: [55, 62, 50, 55], pad: [59, 62, 67], arp: [59, 62, 67, 71, 74, 71, 67, 62] },            // 10: G
  { bass: [52, 59, 47, 52], pad: [55, 59, 64], arp: [55, 59, 64, 67, 71, 67, 64, 59] },            // 11: Em
  { bass: [45, 52, 48, 45], pad: [57, 60, 64], arp: [57, 60, 64, 69, 72, 69, 64, 60] },            // 12: Am
  { bass: [50, 57, 45, 50], pad: [57, 62, 65], arp: [57, 62, 65, 69, 74, 69, 65, 62], chime: 62 }, // 13: Dm
  { bass: [47, 54, 47, 51], pad: [57, 59, 63, 66], arp: [59, 63, 66, 69, 71, 69, 66, 63] },        // 14: B7/D#
  { bass: [52, 57, 52, 60], pad: [57, 60, 64], arp: [57, 60, 64, 69, 72, 69, 64, 60] },            // 15: Am/E
  { bass: [52, 56, 59, 52], pad: [56, 59, 62, 68], arp: [56, 59, 62, 68, 71, 68, 64, 56], chime: 64 }, // 16: E7
];

// Victorian Clarinet / Cornet & Music-Box lead: [stepIndex (0..127), midiNote, durationInSteps, velocity, bellDouble]
const STEAMPUNK_MELODY = [
  // Bar 1 (Am): crisp horological motif with D# chromatic grace
  [0, 69, 2, 0.92, true], [2, 72, 1, 0.84, false], [3, 76, 2, 0.96, true], [5, 75, 1, 0.8, false], [6, 76, 2, 0.92, false],
  // Bar 2 (Dm)
  [8, 77, 2, 0.96, true], [10, 74, 2, 0.88, false], [12, 69, 3, 0.86, false], [15, 72, 1, 0.78, false],
  // Bar 3 (E7)
  [16, 71, 2, 0.92, false], [18, 68, 2, 0.88, true], [20, 71, 2, 0.9, false], [22, 74, 2, 0.86, false],
  // Bar 4 (Am)
  [24, 72, 3, 0.94, true], [27, 71, 1, 0.8, false], [28, 69, 3, 0.88, false],
  // Bar 5 (F)
  [32, 77, 2, 0.96, true], [34, 76, 1, 0.85, false], [35, 77, 1, 0.88, false], [36, 81, 3, 1.0, true], [39, 77, 1, 0.84, false],
  // Bar 6 (C)
  [40, 79, 2, 0.95, false], [42, 76, 2, 0.88, false], [44, 72, 3, 0.86, true], [47, 74, 1, 0.8, false],
  // Bar 7 (Dm)
  [48, 77, 2, 0.94, true], [50, 74, 2, 0.88, false], [52, 71, 2, 0.86, false], [54, 74, 2, 0.9, false],
  // Bar 8 (E7): dramatic brass/reed half-cadence
  [56, 76, 5, 0.96, true], [62, 68, 2, 0.82, false],

  // Bar 9 (F): Grand Chronometer soaring theme
  [64, 81, 3, 1.0, true], [67, 77, 1, 0.86, false], [68, 72, 2, 0.88, false], [70, 77, 2, 0.92, false],
  // Bar 10 (G)
  [72, 79, 3, 0.98, true], [75, 74, 1, 0.85, false], [76, 71, 2, 0.86, false], [78, 74, 2, 0.9, false],
  // Bar 11 (Em)
  [80, 76, 3, 0.96, true], [83, 74, 1, 0.84, false], [84, 71, 2, 0.88, false], [86, 79, 2, 0.94, false],
  // Bar 12 (Am)
  [88, 76, 2, 0.94, false], [90, 72, 2, 0.88, true], [92, 69, 4, 0.9, false],
  // Bar 13 (Dm)
  [96, 74, 2, 0.94, false], [98, 77, 2, 0.96, true], [100, 81, 3, 1.0, true], [103, 77, 1, 0.86, false],
  // Bar 14 (B7/D# Victorian secondary dominant!)
  [104, 78, 3, 0.98, true], [107, 75, 1, 0.88, false], [108, 71, 2, 0.9, false], [110, 81, 2, 0.95, false],
  // Bar 15 (Am/E cadential 6/4)
  [112, 76, 2, 0.96, true], [114, 72, 2, 0.9, false], [116, 69, 2, 0.88, false], [118, 72, 2, 0.9, false],
  // Bar 16 (E7 turnaround back to Am)
  [120, 71, 2, 0.94, false], [122, 68, 2, 0.9, true], [124, 76, 3, 0.96, true],
];

const STEAMPUNK_MELODY_MAP = new Map(
  STEAMPUNK_MELODY.map(([step, midi, dur, vel, bell]) => [step, { midi, dur, vel, bell }])
);

const CLOCK_STEP_DUR = 0.2775; // ~108 BPM eighth-note grid (0.555s per quarter-note Grandfather Clock TICK / TOCK!)
const CLOCK_TOTAL_STEPS = STEAMPUNK_BARS.length * 8; // 128 steps (~35.5s per 16-bar cycle)

export class SteampunkClockScore {
  constructor(ctx, noiseBuffer) {
    this.ctx = ctx;
    this.noiseBuffer = noiseBuffer;

    this.playing = false;
    this.muted = false;
    this.ducked = false;
    this.slowMo = false;
    this.zone = 'plinth';
    this.activationLevel = 18;

    this.baseVolume = 0.23; // Balanced instrumental level behind gameplay SFX
    this.tickBaseVolume = 0.25; // Crisp, unmistakable Grandfather Clock Tick-Tock layer

    this.stepIndex = 0;
    this.nextStepTime = 0;
    this.timerId = null;

    // 1. Steampunk Music Bus
    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.masterFilter = ctx.createBiquadFilter();
    this.masterFilter.type = 'lowpass';
    this.masterFilter.frequency.value = 3600;
    this.masterFilter.Q.value = 0.55;

    // Clock-case chamber echo send for celesta, harpsichord & lead
    this.echoInput = ctx.createGain();
    this.echoInput.gain.value = 0.22;
    this.echoDelay = ctx.createDelay(1.0);
    this.echoDelay.delayTime.value = CLOCK_STEP_DUR * 1.5;
    this.echoFilter = ctx.createBiquadFilter();
    this.echoFilter.type = 'lowpass';
    this.echoFilter.frequency.value = 1950;
    this.echoFeedback = ctx.createGain();
    this.echoFeedback.gain.value = 0.26;

    this.echoInput.connect(this.echoDelay);
    this.echoDelay.connect(this.echoFilter);
    this.echoFilter.connect(this.echoFeedback);
    this.echoFeedback.connect(this.echoDelay);
    this.echoFilter.connect(this.masterFilter);

    this.masterFilter.connect(this.masterGain);
    this.masterGain.connect(ctx.destination);

    // 2. Dedicated Grandfather Clock Tick-Tock Bus (stays crisp & alive even when music ducks in slow-mo!)
    this.tickGain = ctx.createGain();
    this.tickGain.gain.value = 0.0001;
    this.tickGain.connect(ctx.destination);

    this._onVisibilityChange = () => {
      if (!this.playing) return;
      if (document.hidden) {
        this._stopTimer();
      } else {
        this.nextStepTime = this.ctx.currentTime + 0.08;
        this._startTimer();
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }
  }

  setZone(zone) {
    if (zone) this.zone = zone;
  }

  setActivationLevel(level) {
    if (typeof level === 'number' && Number.isFinite(level)) {
      this.activationLevel = Math.max(0, Math.min(18, level));
    }
  }

  _updateGains(rampTime = 0.35) {
    const t = this.ctx.currentTime;
    const musicTarget =
      !this.playing || this.muted
        ? 0.0001
        : this.baseVolume * (this.ducked || this.slowMo ? 0.36 : 1.0);
    const tickDuck = this.slowMo ? 0.92 : this.ducked ? 0.62 : 1.0;
    const tickTarget = !this.playing || this.muted ? 0.0001 : this.tickBaseVolume * tickDuck;

    this.masterGain.gain.cancelScheduledValues(t);
    this.masterGain.gain.setTargetAtTime(musicTarget, t, rampTime * 0.35);

    this.tickGain.gain.cancelScheduledValues(t);
    this.tickGain.gain.setTargetAtTime(tickTarget, t, rampTime * 0.35);
  }

  start() {
    if (this.playing) {
      this._updateGains(0.35);
      return;
    }
    this.playing = true;
    this.stepIndex = 0;
    this.nextStepTime = this.ctx.currentTime + 0.08;
    this._updateGains(0.5);
    if (typeof document === 'undefined' || !document.hidden) {
      this._startTimer();
    }
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;
    this._stopTimer();
    this._updateGains(0.28);
  }

  setMuted(muted) {
    this.muted = muted;
    this._updateGains(0.15);
  }

  setDucked(ducked, slowMo = false) {
    if (this.ducked === ducked && this.slowMo === slowMo) return;
    this.ducked = ducked;
    this.slowMo = slowMo;
    this._updateGains(0.26);
  }

  _startTimer() {
    if (this.timerId !== null) return;
    this.timerId = window.setInterval(() => this._schedule(), 75);
    this._schedule();
  }

  _stopTimer() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  _schedule() {
    if (!this.playing || this.ctx.state !== 'running') return;
    const lookahead = 0.24;
    if (this.nextStepTime < this.ctx.currentTime - 0.5) {
      this.nextStepTime = this.ctx.currentTime + 0.06;
    }
    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this._scheduleStep(this.stepIndex, this.nextStepTime);
      this.stepIndex = (this.stepIndex + 1) % CLOCK_TOTAL_STEPS;
      this.nextStepTime += CLOCK_STEP_DUR;
    }
  }

  _scheduleStep(step, t) {
    const barIdx = Math.floor(step / 8);
    const beatInBar = step % 8;
    const bar = STEAMPUNK_BARS[barIdx];

    // 1. GRANDFATHER CLOCK TICK–TOCK & ESCAPEMENT RATCHET (progressively awakens with clock parts!)
    // Quarter-note beats (0, 2, 4, 6) alternate crisp TICK (0, 4) and resonant TOCK (2, 6)
    const lvl = this.activationLevel ?? 18;
    if (beatInBar % 2 === 0) {
      if (lvl >= 7) {
        const isTick = beatInBar === 0 || beatInBar === 4;
        const lvlScale = 0.58 + 0.42 * Math.min(1, (lvl - 7) / 11);
        const accent = (beatInBar === 0 ? 1.0 : beatInBar === 4 ? 0.93 : 0.88) * lvlScale;
        this._playGrandfatherTickTock(t, isTick, accent);
      }
    } else if (lvl >= 1) {
      // Delicate watchmaker hairspring / gear-train micro-ratchet on offbeats
      const ratchetBoost = (this.zone === 'mainspring' || this.zone === 'movement' ? 1.3 : 1.0) * (0.55 + 0.45 * (lvl / 18));
      this._playGearMicroClick(t, 0.024 * ratchetBoost);
    }

    // 2. Steam Harmonium / Pipe-Organ Bellows Pad on downbeat of each bar
    if (beatInBar === 0) {
      this._playSteamOrganPad(bar.pad, t, CLOCK_STEP_DUR * 8.05);
    }

    // 3. Westminster Belfry Tubular Chime at phrase landmarks (awakens at Dial/Belfry, fuller at 18/18!)
    if (beatInBar === 0 && bar.chime && lvl >= 14) {
      const chimeAmp = lvl >= 18 ? 0.16 : this.zone === 'belfryCrown' || this.zone === 'dialHood' ? 0.12 : 0.085;
      this._playWestminsterChime(bar.chime, t, chimeAmp);
    }

    // 4. Brass Tuba / Sousaphone Oom-Pah Bass on quarter beats (0, 2, 4, 6)
    if (beatInBar % 2 === 0) {
      const bassNote = bar.bass[beatInBar / 2];
      const isStrong = beatInBar === 0 || beatInBar === 4;
      this._playTubaBass(
        bassNote,
        t,
        CLOCK_STEP_DUR * (isStrong ? 1.65 : 1.3),
        isStrong ? 0.31 : 0.21
      );
    }

    // 5. Clockwork Harpsichord & Silver Music-Box Celesta Arpeggio
    const arpMidi = bar.arp[beatInBar];
    if (arpMidi !== undefined) {
      const accent = beatInBar === 0 ? 0.145 : beatInBar === 4 ? 0.125 : beatInBar % 2 === 0 ? 0.105 : 0.085;
      this._playClockworkCelesta(arpMidi, t, accent);
    }

    // 6. Boiler Iron Drum & Pressurized Steam-Piston "Chuff" Percussion (awakens at H3/H4!)
    if (lvl >= 3) {
      if (beatInBar === 0) {
        this._playBoilerDrum(t, 0.14, 96);
      } else if (beatInBar === 4) {
        this._playBoilerDrum(t, 0.09, 124);
        if (lvl >= 4 && barIdx % 2 === 1) {
          const steamBoost = this.zone === 'plinth' || this.zone === 'mainspring' ? 1.25 : 1.0;
          this._playSteamChuff(t, 0.052 * steamBoost, barIdx === 7 || barIdx === 15 ? 0.24 : 0.15);
        }
      }
    }

    // 7. Expressive Victorian Clarinet / Brass Cornet Lead (+ optional Music-Box Bell Double)
    const mel = STEAMPUNK_MELODY_MAP.get(step);
    if (mel) {
      this._playVictorianLead(mel.midi, t, mel.dur * CLOCK_STEP_DUR * 0.92, mel.vel, mel.bell);
    }
  }

  /**
   * Authentic 3-layer Grandfather Clock Tick-Tock:
   * 1) Crisp steel pallet-stone transient catch against the escape wheel
   * 2) Brief brass/ruby horological overtone ring
   * 3) Resonant hollow mahogany clock-case knock (higher TICK vs deeper TOCK)
   */
  _playGrandfatherTickTock(t, isTick, accent = 1.0) {
    const isMovementZone = this.zone === 'movement' || this.zone === 'dialHood';
    const isPendulumZone = this.zone === 'pendulumTrunk' || this.zone === 'plinth';

    // Layer 1: Crisp steel pallet-stone click transient
    if (this.noiseBuffer) {
      const click = this.ctx.createBufferSource();
      click.buffer = this.noiseBuffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(isTick ? 2850 : 2150, t);
      bp.Q.value = 3.6;

      const cg = this.ctx.createGain();
      cg.gain.setValueAtTime(0.24 * accent, t);
      cg.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);

      click.connect(bp);
      bp.connect(cg);
      cg.connect(this.tickGain);
      click.start(t);
      click.stop(t + 0.022);
    }

    // Layer 2: Brass escape-wheel metallic tine ring
    const tine = this.ctx.createOscillator();
    tine.type = 'sine';
    const tineFreq = isTick ? (isMovementZone ? 1720 : 1520) : isMovementZone ? 1380 : 1220;
    tine.frequency.setValueAtTime(tineFreq, t);
    tine.frequency.exponentialRampToValueAtTime(tineFreq * 0.62, t + 0.032);

    const tg = this.ctx.createGain();
    const tineAmp = (isMovementZone ? 0.11 : 0.085) * accent;
    tg.gain.setValueAtTime(tineAmp, t);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.036);

    tine.connect(tg);
    tg.connect(this.tickGain);
    tine.start(t);
    tine.stop(t + 0.04);

    // Layer 3: Hollow Mahogany Longcase Resonance Knock
    const wood = this.ctx.createOscillator();
    wood.type = 'triangle';
    const woodStart = isTick ? 345 : 268;
    const woodEnd = isTick ? 178 : 138;
    wood.frequency.setValueAtTime(woodStart, t);
    wood.frequency.exponentialRampToValueAtTime(woodEnd, t + 0.058);

    const woodFilter = this.ctx.createBiquadFilter();
    woodFilter.type = 'lowpass';
    woodFilter.frequency.setValueAtTime(920, t);

    const wg = this.ctx.createGain();
    const woodAmp = (isPendulumZone ? 0.23 : 0.19) * accent;
    wg.gain.setValueAtTime(0.0001, t);
    wg.gain.linearRampToValueAtTime(woodAmp, t + 0.003);
    wg.gain.exponentialRampToValueAtTime(0.0001, t + 0.068);

    wood.connect(woodFilter);
    woodFilter.connect(wg);
    wg.connect(this.tickGain);
    wood.start(t);
    wood.stop(t + 0.075);
  }

  /** Delicate watchmaker gear-train / hairspring micro-click on 8th offbeats */
  _playGearMicroClick(t, amp) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 4300;
    filter.Q.value = 4.2;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(amp, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.014);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.tickGain);
    src.start(t);
    src.stop(t + 0.018);
  }

  /** Warm Steam Harmonium / Pipe-Organ Bellows Chord Pad */
  _playSteamOrganPad(chordMidis, t, dur) {
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, t);
    filter.frequency.linearRampToValueAtTime(1080, t + dur * 0.48);
    filter.frequency.linearRampToValueAtTime(640, t + dur);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.075, t + 0.24);
    g.gain.setValueAtTime(0.068, t + Math.max(0.28, dur - 0.28));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    filter.connect(g);
    g.connect(this.masterFilter);

    chordMidis.forEach((midi, idx) => {
      const osc = this.ctx.createOscillator();
      // Blend reed-organ sawtooth on root with warm flute-pipe triangles on upper chord tones
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(midiToHz(midi), t);
      const voiceGain = this.ctx.createGain();
      voiceGain.gain.value = idx === 0 ? 0.52 : 0.85;
      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start(t);
      osc.stop(t + dur + 0.04);
    });
  }

  /** Staccato Victorian Brass Tuba / Sousaphone Oom-Pah Bass */
  _playTubaBass(midi, t, dur, amp) {
    const freq = midiToHz(midi - 12);

    const brassOsc = this.ctx.createOscillator();
    brassOsc.type = 'sawtooth';
    brassOsc.frequency.setValueAtTime(freq, t);

    const subOsc = this.ctx.createOscillator();
    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq, t);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(460, t);
    filter.frequency.exponentialRampToValueAtTime(210, t + dur * 0.85);
    filter.Q.value = 1.2;

    const brassMix = this.ctx.createGain();
    brassMix.gain.value = 0.48;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.022);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    brassOsc.connect(brassMix);
    brassMix.connect(filter);
    subOsc.connect(filter);
    filter.connect(g);
    g.connect(this.masterFilter);

    brassOsc.start(t);
    subOsc.start(t);
    brassOsc.stop(t + dur + 0.03);
    subOsc.stop(t + dur + 0.03);
  }

  /** Plucked Clockwork Harpsichord + Silver Music-Box Celesta Tine */
  _playClockworkCelesta(midi, t, amp) {
    const freq = midiToHz(midi);

    // Plucked metallic harpsichord body
    const pluck = this.ctx.createOscillator();
    pluck.type = 'sawtooth';
    pluck.frequency.setValueAtTime(freq, t);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2600, t);
    filter.frequency.exponentialRampToValueAtTime(640, t + 0.19);

    const pg = this.ctx.createGain();
    pg.gain.setValueAtTime(0.0001, t);
    pg.gain.linearRampToValueAtTime(amp * 0.65, t + 0.006);
    pg.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);

    pluck.connect(filter);
    filter.connect(pg);
    pg.connect(this.masterFilter);
    pg.connect(this.echoInput);

    // Silver music-box celesta bell overtone (octave + pure fundamental)
    const tine = this.ctx.createOscillator();
    tine.type = 'sine';
    tine.frequency.setValueAtTime(freq * 2, t);

    const tg = this.ctx.createGain();
    tg.gain.setValueAtTime(0.0001, t);
    tg.gain.linearRampToValueAtTime(amp * 0.42, t + 0.004);
    tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);

    tine.connect(tg);
    tg.connect(this.masterFilter);
    tg.connect(this.echoInput);

    pluck.start(t);
    tine.start(t);
    pluck.stop(t + 0.3);
    tine.stop(t + 0.34);
  }

  /** Expressive Victorian Clarinet / Brass Cornet Lead with optional Music-Box Bell Double */
  _playVictorianLead(midi, t, dur, vel, withBell = false) {
    const freq = midiToHz(midi);

    // Woody odd-harmonic clarinet/cornet blend (square + warm sine fundamental)
    const reedOsc = this.ctx.createOscillator();
    reedOsc.type = 'square';
    reedOsc.frequency.setValueAtTime(freq, t);

    const coreOsc = this.ctx.createOscillator();
    coreOsc.type = 'sine';
    coreOsc.frequency.setValueAtTime(freq, t);

    const reedMix = this.ctx.createGain();
    reedMix.gain.value = 0.34;

    if (dur > 0.34) {
      const lfo = this.ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 5.3;
      const lfoGain = this.ctx.createGain();
      lfoGain.gain.setValueAtTime(0.0, t);
      lfoGain.gain.linearRampToValueAtTime(freq * 0.0065, t + 0.16);
      lfo.connect(lfoGain);
      lfoGain.connect(reedOsc.frequency);
      lfoGain.connect(coreOsc.frequency);
      lfo.start(t);
      lfo.stop(t + dur + 0.04);
    }

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, t);
    filter.frequency.linearRampToValueAtTime(2150, t + Math.min(0.12, dur * 0.4));
    filter.frequency.exponentialRampToValueAtTime(1250, t + dur);
    filter.Q.value = 0.9;

    const g = this.ctx.createGain();
    const peak = 0.135 * vel;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.032);
    g.gain.setValueAtTime(peak * 0.86, t + Math.max(0.05, dur - 0.08));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    reedOsc.connect(reedMix);
    reedMix.connect(filter);
    coreOsc.connect(filter);
    filter.connect(g);
    g.connect(this.masterFilter);
    g.connect(this.echoInput);

    reedOsc.start(t);
    coreOsc.start(t);
    reedOsc.stop(t + dur + 0.04);
    coreOsc.stop(t + dur + 0.04);

    // Delicate silver music-box chime double on accented motif notes
    if (withBell) {
      const bell = this.ctx.createOscillator();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(freq * 2, t);
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(0.0001, t);
      bg.gain.linearRampToValueAtTime(0.042 * vel, t + 0.005);
      bg.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.36, dur + 0.08));
      bell.connect(bg);
      bg.connect(this.masterFilter);
      bg.connect(this.echoInput);
      bell.start(t);
      bell.stop(t + Math.min(0.38, dur + 0.1));
    }
  }

  /** Resonant Golden Westminster Belfry Tubular Chime */
  _playWestminsterChime(midi, t, amp) {
    const freq = midiToHz(midi);
    const partials = [
      [1.0, 1.0, 1.35],
      [2.003, 0.36, 0.95],
      [2.756, 0.2, 0.65],
    ];
    for (const [ratio, relAmp, decay] of partials) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * ratio, t);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(amp * relAmp, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + decay);

      osc.connect(g);
      g.connect(this.masterFilter);
      g.connect(this.echoInput);
      osc.start(t);
      osc.stop(t + decay + 0.04);
    }
  }

  /** Muted Cast-Iron Boiler Drum Pulse */
  _playBoilerDrum(t, amp, pitch) {
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, t);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.48, t + 0.1);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(amp, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);

    osc.connect(g);
    g.connect(this.masterFilter);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  /** Pressurized Steam-Valve "Chuff" Exhaust Breath */
  _playSteamChuff(t, amp, dur = 0.15) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1650, t);
    filter.frequency.exponentialRampToValueAtTime(720, t + dur);
    filter.Q.value = 1.5;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(amp, t + 0.018);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterFilter);
    src.start(t);
    src.stop(t + dur + 0.02);
  }
}

const MOUNTAIN_STEP_DUR = 0.28;
const MOUNTAIN_BARS = [
  { bass: [45, 45, 52, 48], arp: [57, 60, 64, 67, 64, 60, 62, 60], pad: [45, 52, 60], bell: 69 },
  { bass: [41, 41, 48, 45], arp: [53, 57, 60, 64, 60, 57, 59, 57], pad: [41, 48, 57], bell: null },
  { bass: [43, 43, 50, 47], arp: [55, 59, 62, 67, 62, 59, 60, 59], pad: [43, 50, 59], bell: 67 },
  { bass: [40, 40, 47, 43], arp: [52, 55, 59, 64, 59, 55, 57, 55], pad: [40, 47, 55], bell: null },
  { bass: [45, 45, 52, 50], arp: [57, 60, 64, 69, 64, 60, 62, 60], pad: [45, 52, 60], bell: 72 },
  { bass: [43, 43, 50, 47], arp: [55, 59, 62, 65, 62, 59, 57, 55], pad: [43, 50, 59], bell: null },
  { bass: [41, 41, 48, 45], arp: [53, 57, 60, 64, 60, 57, 55, 53], pad: [41, 48, 57], bell: 69 },
  { bass: [40, 40, 47, 43], arp: [52, 56, 59, 64, 59, 56, 55, 52], pad: [40, 47, 56], bell: 64 },
];
const MOUNTAIN_TOTAL_STEPS = MOUNTAIN_BARS.length * 8;

export class MountainDungeonScore {
  constructor(ctx, noiseBuffer) {
    this.ctx = ctx;
    this.noiseBuffer = noiseBuffer;
    this.playing = false;
    this.muted = false;
    this.ducked = false;
    this.slowMo = false;
    this.zone = 'snowPeak';
    this.baseVolume = 0.22;
    this.stepIndex = 0;
    this.nextStepTime = 0;
    this.timerId = null;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.masterFilter = ctx.createBiquadFilter();
    this.masterFilter.type = 'lowpass';
    this.masterFilter.frequency.value = 3400;
    this.masterFilter.Q.value = 0.55;

    this.echoInput = ctx.createGain();
    this.echoInput.gain.value = 0.28;
    this.echoDelay = ctx.createDelay(1.0);
    this.echoDelay.delayTime.value = MOUNTAIN_STEP_DUR * 1.5;
    this.echoFilter = ctx.createBiquadFilter();
    this.echoFilter.type = 'lowpass';
    this.echoFilter.frequency.value = 1800;
    this.echoFeedback = ctx.createGain();
    this.echoFeedback.gain.value = 0.3;

    this.echoInput.connect(this.echoDelay);
    this.echoDelay.connect(this.echoFilter);
    this.echoFilter.connect(this.echoFeedback);
    this.echoFeedback.connect(this.echoDelay);
    this.echoFilter.connect(this.masterFilter);

    this.masterFilter.connect(this.masterGain);
    this.masterGain.connect(ctx.destination);

    this._onVisibilityChange = () => {
      if (!this.playing) return;
      if (document.hidden) {
        this._stopTimer();
      } else {
        this.nextStepTime = this.ctx.currentTime + 0.08;
        this._startTimer();
      }
    };
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this._onVisibilityChange);
    }
  }

  setZone(zone) {
    if (zone) this.zone = zone;
  }

  setActivationLevel(level) {
    if (typeof level === 'number' && Number.isFinite(level)) {
      this.activationLevel = Math.max(0, Math.min(18, level));
    }
  }

  _updateGains(rampTime = 0.35) {
    const t = this.ctx.currentTime;
    const target =
      !this.playing || this.muted
        ? 0.0001
        : this.baseVolume * (this.ducked || this.slowMo ? 0.36 : 1.0);
    this.masterGain.gain.cancelScheduledValues(t);
    this.masterGain.gain.setTargetAtTime(target, t, rampTime * 0.35);
  }

  start() {
    if (this.playing) {
      this._updateGains(0.35);
      return;
    }
    this.playing = true;
    this.stepIndex = 0;
    this.nextStepTime = this.ctx.currentTime + 0.08;
    this._updateGains(0.5);
    if (typeof document === 'undefined' || !document.hidden) {
      this._startTimer();
    }
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;
    this._stopTimer();
    this._updateGains(0.28);
  }

  setMuted(muted) {
    this.muted = muted;
    this._updateGains(0.15);
  }

  setDucked(ducked, slowMo = false) {
    if (this.ducked === ducked && this.slowMo === slowMo) return;
    this.ducked = ducked;
    this.slowMo = slowMo;
    this._updateGains(0.26);
  }

  _startTimer() {
    if (this.timerId !== null) return;
    this.timerId = window.setInterval(() => this._schedule(), 75);
    this._schedule();
  }

  _stopTimer() {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  _schedule() {
    if (!this.playing || this.ctx.state !== 'running') return;
    const lookahead = 0.24;
    if (this.nextStepTime < this.ctx.currentTime - 0.5) {
      this.nextStepTime = this.ctx.currentTime + 0.06;
    }
    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this._scheduleStep(this.stepIndex, this.nextStepTime);
      this.stepIndex = (this.stepIndex + 1) % MOUNTAIN_TOTAL_STEPS;
      this.nextStepTime += MOUNTAIN_STEP_DUR;
    }
  }

  _scheduleStep(step, t) {
    const barIdx = Math.floor(step / 8);
    const beatInBar = step % 8;
    const bar = MOUNTAIN_BARS[barIdx];
    const isSnow = this.zone === 'snowPeak';
    const isCore = this.zone === 'magmaCaverns' || this.zone === 'earthCore';

    // Pad chord on bar downbeat
    if (beatInBar === 0) {
      for (const midi of bar.pad) {
        const osc = this.ctx.createOscillator();
        osc.type = isSnow ? 'sine' : isCore ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(midiToHz(midi), t);
        const f = this.ctx.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = isSnow ? 1400 : isCore ? 780 : 950;
        const g = this.ctx.createGain();
        const dur = MOUNTAIN_STEP_DUR * 8;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(isCore ? 0.045 : 0.055, t + 0.35);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(f);
        f.connect(g);
        g.connect(this.masterFilter);
        osc.start(t);
        osc.stop(t + dur + 0.05);
      }
    }

    // Deep stone/magma bass pulse
    if (beatInBar % 2 === 0) {
      const midi = bar.bass[beatInBar / 2] - (isCore ? 12 : 0);
      const osc = this.ctx.createOscillator();
      osc.type = isCore ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(midiToHz(midi), t);
      const f = this.ctx.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = isCore ? 420 : 520;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(beatInBar === 0 ? 0.22 : 0.14, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + MOUNTAIN_STEP_DUR * 1.4);
      osc.connect(f);
      f.connect(g);
      g.connect(this.masterFilter);
      osc.start(t);
      osc.stop(t + MOUNTAIN_STEP_DUR * 1.5);
    }

    // Frost chime / Dungeon harp arpeggio
    const arpMidi = bar.arp[beatInBar];
    if (arpMidi !== undefined) {
      const osc = this.ctx.createOscillator();
      osc.type = isSnow ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(midiToHz(arpMidi + (isSnow ? 12 : 0)), t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(isSnow ? 0.08 : 0.095, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + (isSnow ? 0.55 : 0.36));
      osc.connect(g);
      g.connect(this.echoInput);
      g.connect(this.masterFilter);
      osc.start(t);
      osc.stop(t + 0.6);
    }

    // Cavern / Earth Core drum pulse
    if ((isCore && (beatInBar === 0 || beatInBar === 3 || beatInBar === 4 || beatInBar === 6)) || (!isSnow && beatInBar === 0)) {
      const drum = this.ctx.createOscillator();
      drum.type = 'sine';
      drum.frequency.setValueAtTime(isCore ? 88 : 74, t);
      drum.frequency.exponentialRampToValueAtTime(36, t + 0.14);
      const dg = this.ctx.createGain();
      dg.gain.setValueAtTime(isCore ? 0.2 : 0.12, t);
      dg.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      drum.connect(dg);
      dg.connect(this.masterFilter);
      drum.start(t);
      drum.stop(t + 0.18);
    }

    // Subtle firelight hearth crackle in dungeons
    if (!isSnow && this.noiseBuffer && beatInBar % 3 === 1) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 3200;
      bp.Q.value = 2.8;
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.024, t);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(this.masterFilter);
      src.start(t);
      src.stop(t + 0.04);
    }

    // Frosty summit bell or ominous crypt chime
    if (beatInBar === 0 && bar.bell) {
      const bell = this.ctx.createOscillator();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(midiToHz(bar.bell + (isSnow ? 12 : 0)), t);
      const bg = this.ctx.createGain();
      bg.gain.setValueAtTime(0.0001, t);
      bg.gain.linearRampToValueAtTime(0.075, t + 0.01);
      bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
      bell.connect(bg);
      bg.connect(this.echoInput);
      bell.start(t);
      bell.stop(t + 1.0);
    }
  }
}
