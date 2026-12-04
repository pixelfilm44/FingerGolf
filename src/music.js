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
