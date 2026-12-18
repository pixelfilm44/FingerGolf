/**
 * 18 Hand-Crafted Mountain Peak -> Firelit Dungeons -> Center of the Earth Holes
 * ("Realm III · Frostpeak Depths")
 *
 * Vertical descent:
 *   - Holes 1–3:   Zone 1 · Snow-Top Mountain Peak (+2400m -> +1900m)
 *   - Holes 4–6:   Zone 2 · Ice Cavern & Firelight Threshold (+1100m -> +400m)
 *   - Holes 7–10:  Zone 3 · Torchlit Stone Dungeons (-350m -> -1200m)
 *   - Holes 11–13: Zone 4 · Obsidian Crypts & First Magma (-2100m -> -3100m)
 *   - Holes 14–16: Zone 5 · Magma Caverns & Lava Rivers (-4200m -> -5400m)
 *   - Holes 17–18: Zone 6 · Center of the Earth (-6100m -> -6371km)
 *
 * Cross-Hole Dungeon Keys:
 *   - frost_key    (Hole 4 hidden door)  -> unlocks Hole 6 (h6_frost_lock)
 *   - ember_key    (Hole 7 hidden door)  -> unlocks Hole 9 (h9_ember_lock)
 *   - obsidian_key (Hole 11 hidden door) -> unlocks Hole 13 (h13_obsidian_lock)
 *   - core_key     (Hole 15 hidden door) -> unlocks Hole 18 (h18_core_lock)
 *   - h8_silver_key (Hole 8 west crypt)  -> unlocks Hole 8 east sanctum
 */

export const DUNGEON_KEY_DEFS = {
  frost_key: {
    id: 'frost_key',
    name: 'Frost Key',
    shortName: 'Frost',
    color: '#38bdf8',
    foundOnHole: 4,
    usedOnHole: 6,
    crossHole: true,
  },
  ember_key: {
    id: 'ember_key',
    name: 'Ember Key',
    shortName: 'Ember',
    color: '#fb923c',
    foundOnHole: 7,
    usedOnHole: 9,
    crossHole: true,
  },
  obsidian_key: {
    id: 'obsidian_key',
    name: 'Obsidian Key',
    shortName: 'Obsidian',
    color: '#c084fc',
    foundOnHole: 11,
    usedOnHole: 13,
    crossHole: true,
  },
  core_key: {
    id: 'core_key',
    name: 'Core Key',
    shortName: 'Core',
    color: '#facc15',
    foundOnHole: 15,
    usedOnHole: 18,
    crossHole: true,
  },
  h8_silver_key: {
    id: 'h8_silver_key',
    name: 'Silver Crypt Key',
    shortName: 'Silver',
    color: '#e2e8f0',
    foundOnHole: 8,
    usedOnHole: 8,
    crossHole: false,
  },
};

export const MOUNTAIN_COURSES = [
  // =========================================================================
  // HOLE 1: Frostpeak Summit (Par 2) — +2400m Snow-Topped Mountain Peak
  // =========================================================================
  {
    id: 1,
    theme: 'mountain',
    name: 'Frostpeak Summit',
    par: 2,
    hint: 'Tee off atop the snowy mountain summit! Glide down the blue glacier chute into the mountain shaft.',
    mountainDungeon: {
      zone: 'snowPeak',
      depthLabel: '+2,400m · Frostpeak Summit',
      chuteStyle: 'iceShaft',
    },
    tee: { x: 0, y: 0, z: 4.8 },
    cup: { x: 0, y: 0, z: -4.6, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 15.0, target: [0, 0.2, 0] },
    island: { cx: 0, cz: 0, rx: 5.0, rz: 7.8, baseY: -0.24 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 4.8, d: 12.2, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: 0.3, w: 1.6, d: 4.6, y0: 0, y1: 0 },
      { type: 'sand', x: -1.65, z: -1.6, w: 1.2, d: 2.2, y0: 0, y1: 0 },
      { type: 'sand', x: 1.65, z: -1.6, w: 1.2, d: 2.2, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.4, z1: 6.1, x2: 2.4, z2: 6.1, y: 0 },
      { x1: -2.4, z1: 6.1, x2: -2.4, z2: -6.1, y: 0 },
      { x1: 2.4, z1: 6.1, x2: 2.4, z2: -6.1, y: 0 },
      { x1: -2.4, z1: -6.1, x2: 2.4, z2: -6.1, y: 0 },
    ],
    bumpers: [
      { x: -1.1, y: 0, z: -3.2, r: 0.38, bounce: 1.22 },
      { x: 1.1, y: 0, z: -3.2, r: 0.38, bounce: 1.22 },
    ],
    movers: [],
    scenery: [
      { type: 'pineTree', x: -3.5, y: -0.1, z: 3.6, scale: 1.1 },
      { type: 'pineTree', x: 3.6, y: -0.1, z: 1.8, scale: 0.95 },
      { type: 'snowRock', x: -3.4, y: -0.1, z: -2.4, scale: 1.2 },
      { type: 'snowRock', x: 3.4, y: -0.1, z: -3.6, scale: 1.1 },
    ],
  },

  // =========================================================================
  // HOLE 2: Glacier Switchback (Par 3) — +2150m Alpine Dogleg & Ice Banks
  // =========================================================================
  {
    id: 2,
    theme: 'mountain',
    name: 'Glacier Switchback',
    par: 3,
    hint: 'Bank off the frosted corner wall across the glacier ice lane while dodging deep snowbanks!',
    mountainDungeon: {
      zone: 'snowPeak',
      depthLabel: '+2,150m · Glacier Ridge',
      chuteStyle: 'iceShaft',
      arrivalStyle: 'iceShaft',
    },
    tee: { x: -3.4, y: 0, z: 4.8 },
    cup: { x: 4.4, y: 0, z: -3.0, radius: 0.36 },
    camera: { yaw: 0.34, pitch: 0.72, distance: 16.4, target: [0.4, 0.2, 0.4] },
    island: { cx: 0.5, cz: 0.5, rx: 7.4, rz: 7.4, baseY: -0.24 },
    surfaces: [
      { type: 'green', x: -3.4, z: 2.0, w: 3.6, d: 8.0, y0: 0, y1: 0 },
      { type: 'green', x: 0.5, z: -3.0, w: 11.4, d: 3.6, y0: 0, y1: 0 },
      { type: 'fast', x: 0.8, z: -3.0, w: 4.8, d: 2.2, y0: 0, y1: 0 },
      { type: 'sand', x: 2.6, z: -1.75, w: 2.0, d: 0.9, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -5.2, z1: 6.0, x2: -1.6, z2: 6.0, y: 0 },
      { x1: -5.2, z1: 6.0, x2: -5.2, z2: -2.6, y: 0 },
      { x1: -5.2, z1: -2.6, x2: -2.8, z2: -4.8, y: 0, bouncy: true },
      { x1: -2.8, z1: -4.8, x2: 6.2, z2: -4.8, y: 0 },
      { x1: 6.2, z1: -4.8, x2: 6.2, z2: -1.2, y: 0 },
      { x1: 6.2, z1: -1.2, x2: -1.6, z2: -1.2, y: 0 },
      { x1: -1.6, z1: -1.2, x2: -1.6, z2: 6.0, y: 0 },
    ],
    bumpers: [
      { x: -1.6, y: 0, z: -3.1, r: 0.4, bounce: 1.24 },
      { x: 2.5, y: 0, z: -3.9, r: 0.36, bounce: 1.2 },
    ],
    movers: [],
    scenery: [
      { type: 'pineTree', x: 1.4, y: -0.1, z: 2.6, scale: 1.15 },
      { type: 'pineTree', x: 4.2, y: -0.1, z: 2.4, scale: 1.0 },
      { type: 'snowRock', x: -5.9, y: -0.1, z: 1.4, scale: 1.25 },
      { type: 'snowRock', x: 2.8, y: -0.1, z: 0.5, scale: 1.1 },
    ],
  },

  // =========================================================================
  // HOLE 3: Avalanche Cavern Gate (Par 3) — +1900m Portal Into the Mountain
  // =========================================================================
  {
    id: 3,
    theme: 'mountain',
    name: 'Avalanche Cavern Gate',
    par: 3,
    hint: 'Grab the Curve Ball from the chest, time the sliding glacier gate, and enter the mountain cavern!',
    mountainDungeon: {
      zone: 'snowPeak',
      depthLabel: '+1,900m · Mountain Mouth',
      chuteStyle: 'iceShaft',
      arrivalStyle: 'iceShaft',
    },
    tee: { x: 0, y: 0, z: 5.6 },
    cup: { x: 0, y: 0, z: -5.4, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 16.6, target: [0, 0.25, 0] },
    island: { cx: 0, cz: 0, rx: 5.6, rz: 9.0, baseY: -0.45 },
    surfaces: [
      { type: 'green', x: 0, z: 4.0, w: 5.4, d: 5.2, y0: 0, y1: 0 },
      { type: 'wood', x: 0, z: 0.0, w: 2.4, d: 3.0, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -4.1, w: 5.4, d: 5.4, y0: 0, y1: 0 },
      { type: 'water', x: -2.4, z: 0.0, w: 2.4, d: 2.8, y0: -0.38, y1: -0.38 },
      { type: 'water', x: 2.4, z: 0.0, w: 2.4, d: 2.8, y0: -0.38, y1: -0.38 },
    ],
    walls: [
      { x1: -2.7, z1: 6.6, x2: 2.7, z2: 6.6, y: 0 },
      { x1: -2.7, z1: 6.6, x2: -2.7, z2: 1.4, y: 0 },
      { x1: 2.7, z1: 6.6, x2: 2.7, z2: 1.4, y: 0 },
      { x1: -2.7, z1: 1.4, x2: -1.2, z2: 1.4, y: 0 },
      { x1: 1.2, z1: 1.4, x2: 2.7, z2: 1.4, y: 0 },
      { x1: -1.2, z1: 1.4, x2: -1.2, z2: -1.4, y: 0 },
      { x1: 1.2, z1: 1.4, x2: 1.2, z2: -1.4, y: 0 },
      { x1: -2.7, z1: -1.4, x2: -1.2, z2: -1.4, y: 0 },
      { x1: 1.2, z1: -1.4, x2: 2.7, z2: -1.4, y: 0 },
      { x1: -2.7, z1: -1.4, x2: -2.7, z2: -6.8, y: 0 },
      { x1: 2.7, z1: -1.4, x2: 2.7, z2: -6.8, y: 0 },
      { x1: -2.7, z1: -6.8, x2: 2.7, z2: -6.8, y: 0 },
    ],
    chests: [{ x: -1.8, y: 0, z: 4.0, r: 0.5, item: 'curve', rot: 0.35 }],
    bumpers: [
      { x: -1.4, y: 0, z: -3.2, r: 0.38, bounce: 1.22 },
      { x: 1.4, y: 0, z: -3.2, r: 0.38, bounce: 1.22 },
    ],
    movers: [
      { kind: 'gate', x1: -1.1, z1: -2.1, x2: 1.1, z2: -2.1, y: 0, w: 1.35, h: 0.55, d: 0.3, freq: 1.65, phase: 0 },
    ],
    scenery: [
      { type: 'pineTree', x: -4.1, y: -0.2, z: 4.5, scale: 1.1 },
      { type: 'pineTree', x: 4.1, y: -0.2, z: 4.2, scale: 1.05 },
      { type: 'snowRock', x: -4.0, y: -0.2, z: -4.4, scale: 1.2 },
      { type: 'snowRock', x: 4.0, y: -0.2, z: -4.6, scale: 1.2 },
    ],
  },

  // =========================================================================
  // HOLE 4: Glacier Threshold (Par 3) — +1100m First Hidden Door + FROST KEY!
  // =========================================================================
  {
    id: 4,
    theme: 'mountain',
    name: 'Glacier Threshold',
    par: 3,
    hint: 'Inside the firelit ice cavern! Strike the glowing-seam Hidden Door on the left wall to uncover the Frost Key for Hole 6.',
    mountainDungeon: {
      zone: 'iceCavern',
      depthLabel: '+1,100m · Ice Cavern',
      chuteStyle: 'iceShaft',
      arrivalStyle: 'iceShaft',
    },
    tee: { x: 0.6, y: 0, z: 5.2 },
    cup: { x: 0.6, y: 0, z: -5.0, radius: 0.36 },
    camera: { yaw: 0.25, pitch: 0.72, distance: 16.8, target: [-0.4, 0.25, 0] },
    island: { cx: -0.4, cz: 0, rx: 6.6, rz: 8.6, baseY: -0.24 },
    surfaces: [
      { type: 'green', x: 0.6, z: 0, w: 4.8, d: 13.0, y0: 0, y1: 0 },
      // Secret firelit alcove on the left (-X) holding the Frost Key!
      { type: 'green', x: -3.55, z: 0.4, w: 3.5, d: 3.6, y0: 0, y1: 0 },
      { type: 'fast', x: 0.6, z: -2.0, w: 1.6, d: 3.2, y0: 0, y1: 0 },
    ],
    walls: [
      // Main hall perimeter with exact 1.8u doorway gap on left wall (z = -0.5..1.3)
      { x1: -1.8, z1: 6.5, x2: 3.0, z2: 6.5, y: 0 },
      { x1: 3.0, z1: 6.5, x2: 3.0, z2: -6.5, y: 0 },
      { x1: -1.8, z1: -6.5, x2: 3.0, z2: -6.5, y: 0 },
      { x1: -1.8, z1: 6.5, x2: -1.8, z2: 1.3, y: 0 },
      { x1: -1.8, z1: -0.5, x2: -1.8, z2: -6.5, y: 0 },
      // Secret alcove enclosing walls
      { x1: -1.8, z1: 2.2, x2: -5.3, z2: 2.2, y: 0 },
      { x1: -5.3, z1: 2.2, x2: -5.3, z2: -1.4, y: 0 },
      { x1: -5.3, z1: -1.4, x2: -1.8, z2: -1.4, y: 0 },
    ],
    puzzleGates: [
      {
        id: 'h4_secret_door',
        kind: 'hiddenDoor',
        revealMode: 'bump',
        minSpeed: 1.2,
        x1: -1.8,
        z1: -0.5,
        x2: -1.8,
        z2: 1.3,
        y: 0,
        h: 0.74,
        thick: 0.28,
        color: '#38bdf8',
      },
    ],
    dungeonKeys: [
      { id: 'frost_key', x: -3.7, y: 0, z: 0.4, r: 0.46, color: '#38bdf8' },
    ],
    bumpers: [
      { x: 1.7, y: 0, z: 1.2, r: 0.4, bounce: 1.22 },
      { x: -0.4, y: 0, z: -3.2, r: 0.36, bounce: 1.2 },
    ],
    movers: [],
    scenery: [
      { type: 'dungeonBrazier', x: -4.4, y: 0, z: 1.4, scale: 0.85 },
      { type: 'dungeonBrazier', x: 4.1, y: 0, z: 3.2, scale: 0.9 },
      { type: 'dungeonBrazier', x: 4.1, y: 0, z: -3.6, scale: 0.9 },
      { type: 'snowRock', x: -3.4, y: -0.1, z: -4.2, scale: 1.1 },
    ],
  },

  // =========================================================================
  // HOLE 5: Frozen Sconce Gallery (Par 3) — +750m Light Ball & Hidden Shortcut
  // =========================================================================
  {
    id: 5,
    theme: 'mountain',
    name: 'Frozen Sconce Gallery',
    par: 3,
    hint: 'Find the Light Ball in the chest to reveal invisible ice wards—and spot the Hidden Door for a straight shot!',
    mountainDungeon: {
      zone: 'iceCavern',
      depthLabel: '+750m · Frozen Sconce Gallery',
      chuteStyle: 'iceShaft',
      arrivalStyle: 'iceShaft',
    },
    tee: { x: 0, y: 0, z: 5.4 },
    cup: { x: 0, y: 0, z: -5.4, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 16.4, target: [0, 0.25, 0] },
    island: { cx: 0, cz: 0, rx: 5.6, rz: 8.6, baseY: -0.24 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 6.0, d: 13.4, y0: 0, y1: 0 },
      { type: 'fast', x: 1.7, z: -2.0, w: 1.6, d: 4.4, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.0, z1: 6.7, x2: 3.0, z2: 6.7, y: 0 },
      { x1: -3.0, z1: 6.7, x2: -3.0, z2: -6.7, y: 0 },
      { x1: 3.0, z1: 6.7, x2: 3.0, z2: -6.7, y: 0 },
      { x1: -3.0, z1: -6.7, x2: 3.0, z2: -6.7, y: 0 },
      // Partition wall with a bump-open hidden door on the right!
      { x1: -3.0, z1: 0.5, x2: 0.8, z2: 0.5, y: 0 },
      // Invisible ice ward walls exposed by Light Ball
      { x1: -0.6, z1: -2.6, x2: 3.0, z2: -2.6, y: 0, h: 0.58, hidden: true },
      { x1: -3.0, z1: 3.0, x2: 0.8, z2: 3.0, y: 0, h: 0.58, hidden: true },
    ],
    puzzleGates: [
      {
        id: 'h5_hidden_door',
        kind: 'hiddenDoor',
        revealMode: 'bump',
        minSpeed: 1.25,
        x1: 0.8,
        z1: 0.5,
        x2: 3.0,
        z2: 0.5,
        y: 0,
        h: 0.72,
        thick: 0.28,
        color: '#fde047',
      },
    ],
    chests: [{ x: -1.9, y: 0, z: 4.4, r: 0.5, item: 'light', rot: 0.4 }],
    bumpers: [{ x: -1.4, y: 0, z: -4.2, r: 0.38, bounce: 1.2 }],
    movers: [],
    scenery: [
      { type: 'dungeonBrazier', x: -3.9, y: 0, z: 3.8, scale: 0.9 },
      { type: 'dungeonBrazier', x: 3.9, y: 0, z: 0.4, scale: 0.9 },
      { type: 'dungeonBrazier', x: -3.9, y: 0, z: -4.2, scale: 0.9 },
    ],
  },

  // =========================================================================
  // HOLE 6: Hall of the Frost Lock (Par 3) — +400m FROST KEY DOOR!
  // =========================================================================
  {
    id: 6,
    theme: 'mountain',
    name: 'Hall of the Frost Lock',
    par: 3,
    hint: 'A Frost-Locked sanctum door seals the cup! Carry the Frost Key found behind Hole 4’s hidden door to unlock it.',
    mountainDungeon: {
      zone: 'iceCavern',
      depthLabel: '+400m · Frost Lock Sanctum',
      chuteStyle: 'stoneShaft',
      arrivalStyle: 'iceShaft',
    },
    tee: { x: 0, y: 0, z: 5.5 },
    cup: { x: 0, y: 0, z: -5.2, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 16.4, target: [0, 0.25, 0] },
    island: { cx: 0, cz: 0, rx: 5.6, rz: 8.6, baseY: -0.24 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 5.8, d: 13.4, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: 2.0, w: 1.8, d: 3.4, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.9, z1: 6.7, x2: 2.9, z2: 6.7, y: 0 },
      { x1: -2.9, z1: 6.7, x2: -2.9, z2: -6.7, y: 0 },
      { x1: 2.9, z1: 6.7, x2: 2.9, z2: -6.7, y: 0 },
      { x1: -2.9, z1: -6.7, x2: 2.9, z2: -6.7, y: 0 },
      // Sanctum partition wall sealing the cup chamber except through the Frost-Locked Door!
      { x1: -2.9, z1: -2.4, x2: -1.1, z2: -2.4, y: 0, h: 0.78 },
      { x1: 1.1, z1: -2.4, x2: 2.9, z2: -2.4, y: 0, h: 0.78 },
    ],
    puzzleGates: [
      {
        id: 'h6_frost_lock',
        kind: 'lockedDoor',
        requiredKey: 'frost_key',
        crossHole: true,
        x1: -1.1,
        z1: -2.4,
        x2: 1.1,
        z2: -2.4,
        y: 0,
        h: 0.82,
        thick: 0.3,
        color: '#38bdf8',
      },
    ],
    bumpers: [
      { x: -1.4, y: 0, z: 0.6, r: 0.4, bounce: 1.24 },
      { x: 1.4, y: 0, z: 0.6, r: 0.4, bounce: 1.24 },
    ],
    movers: [
      { kind: 'turnstile', x: 0, y: 0, z: 2.4, len: 1.5, thick: 0.22, h: 0.5, omega: 0.85, arms: 2, phase: 0 },
    ],
    scenery: [
      { type: 'stoneArch', x: 0, y: 0, z: -2.4, scale: 1.15 },
      { type: 'dungeonBrazier', x: -3.9, y: 0, z: 3.4, scale: 0.95 },
      { type: 'dungeonBrazier', x: 3.9, y: 0, z: 3.4, scale: 0.95 },
      { type: 'dungeonBrazier', x: -3.9, y: 0, z: -4.2, scale: 0.95 },
      { type: 'dungeonBrazier', x: 3.9, y: 0, z: -4.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 7: Torchlit Antechamber (Par 3) — -350m Firelit Stone Dungeon + EMBER KEY!
  // =========================================================================
  {
    id: 7,
    theme: 'mountain',
    name: 'Torchlit Antechamber',
    par: 3,
    hint: 'Roll through the hearth fire pit to ignite your ball, then light the dungeon brazier to slide open the Hidden Door holding the Ember Key!',
    mountainDungeon: {
      zone: 'torchDungeon',
      depthLabel: '-350m · Torchlit Dungeon',
      chuteStyle: 'stoneShaft',
      arrivalStyle: 'stoneShaft',
    },
    tee: { x: -0.6, y: 0, z: 5.4 },
    cup: { x: -0.6, y: 0, z: -5.2, radius: 0.36 },
    camera: { yaw: 0.25, pitch: 0.72, distance: 16.8, target: [0.4, 0.25, 0] },
    island: { cx: 0.4, cz: 0, rx: 6.8, rz: 8.6, baseY: -0.24 },
    surfaces: [
      { type: 'green', x: -0.6, z: 0, w: 4.8, d: 13.2, y0: 0, y1: 0 },
      // East secret vault revealed by the brazier switch
      { type: 'green', x: 3.55, z: -1.4, w: 3.5, d: 3.6, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.0, z1: 6.6, x2: 1.8, z2: 6.6, y: 0 },
      { x1: -3.0, z1: 6.6, x2: -3.0, z2: -6.6, y: 0 },
      { x1: -3.0, z1: -6.6, x2: 1.8, z2: -6.6, y: 0 },
      // East wall with doorway at z = -2.3..-0.5
      { x1: 1.8, z1: 6.6, x2: 1.8, z2: -0.5, y: 0 },
      { x1: 1.8, z1: -2.3, x2: 1.8, z2: -6.6, y: 0 },
      // Secret vault walls
      { x1: 1.8, z1: 0.4, x2: 5.3, z2: 0.4, y: 0 },
      { x1: 5.3, z1: 0.4, x2: 5.3, z2: -3.2, y: 0 },
      { x1: 5.3, z1: -3.2, x2: 1.8, z2: -3.2, y: 0 },
    ],
    puzzleGates: [
      {
        id: 'h7_ember_vault',
        kind: 'hiddenDoor',
        revealMode: 'switch',
        x1: 1.8,
        z1: -2.3,
        x2: 1.8,
        z2: -0.5,
        y: 0,
        h: 0.76,
        thick: 0.28,
        color: '#fb923c',
      },
    ],
    puzzleNodes: [
      { kind: 'firePit', x: -1.5, y: 0, z: 2.6, r: 0.56 },
      {
        kind: 'brazier',
        x: 0.5,
        y: 0,
        z: 0.6,
        r: 0.56,
        lit: false,
        group: 'h7_brazier',
        action: {
          openGateIds: ['h7_ember_vault'],
          message: '🔥 Brazier Lit! A Secret Stone Door slid open!',
        },
      },
    ],
    runeLines: [
      { id: 'h7_rl', color: '#fb923c', points: [[0.5, 0, 0.6], [1.8, 0, -1.4]] },
    ],
    dungeonKeys: [
      { id: 'ember_key', x: 3.7, y: 0, z: -1.4, r: 0.46, color: '#fb923c' },
    ],
    bumpers: [{ x: -1.6, y: 0, z: -2.8, r: 0.38, bounce: 1.2 }],
    movers: [],
    scenery: [
      { type: 'dungeonBrazier', x: -4.1, y: 0, z: 4.2, scale: 0.95 },
      { type: 'dungeonBrazier', x: 4.2, y: 0, z: 2.4, scale: 0.95 },
      { type: 'dungeonBrazier', x: -4.1, y: 0, z: -4.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 8: Keymaster's Labyrinth (Par 4) — -650m Local Silver Key + Cannon Chest
  // =========================================================================
  {
    id: 8,
    theme: 'mountain',
    name: "Keymaster's Labyrinth",
    par: 4,
    hint: 'Find the Silver Crypt Key in the west wing to unlock the sanctum door—or bust the Hidden Door for a Cannon Ball!',
    mountainDungeon: {
      zone: 'torchDungeon',
      depthLabel: "-650m · Keymaster's Labyrinth",
      chuteStyle: 'stoneShaft',
      arrivalStyle: 'stoneShaft',
    },
    tee: { x: 0, y: 0, z: 5.8 },
    cup: { x: 2.5, y: 0, z: -5.0, radius: 0.36 },
    camera: { yaw: 0.22, pitch: 0.74, distance: 17.6, target: [0, 0.25, 0] },
    island: { cx: 0, cz: 0, rx: 6.8, rz: 8.8, baseY: -0.24 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 9.2, d: 13.6, y0: 0, y1: 0 },
      { type: 'sand', x: -0.2, z: -1.5, w: 1.8, d: 2.2, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -4.6, z1: 6.8, x2: 4.6, z2: 6.8, y: 0 },
      { x1: -4.6, z1: 6.8, x2: -4.6, z2: -6.8, y: 0 },
      { x1: 4.6, z1: 6.8, x2: 4.6, z2: -6.8, y: 0 },
      { x1: -4.6, z1: -6.8, x2: 4.6, z2: -6.8, y: 0 },
      // West alcove with bump-open hidden door for Cannon Ball chest
      { x1: -2.0, z1: 6.8, x2: -2.0, z2: 3.6, y: 0 },
      // East sanctum room enclosing the cup behind a local Silver Key Door
      { x1: 0.8, z1: -6.8, x2: 0.8, z2: -3.2, y: 0 },
      { x1: 0.8, z1: -3.2, x2: 2.0, z2: -3.2, y: 0 },
      { x1: 3.8, z1: -3.2, x2: 4.6, z2: -3.2, y: 0 },
    ],
    puzzleGates: [
      {
        id: 'h8_cannon_door',
        kind: 'hiddenDoor',
        revealMode: 'bump',
        minSpeed: 1.25,
        x1: -2.0,
        z1: 3.6,
        x2: -4.6,
        z2: 3.6,
        y: 0,
        h: 0.72,
        thick: 0.28,
        color: '#fb923c',
      },
      {
        id: 'h8_silver_lock',
        kind: 'lockedDoor',
        requiredKey: 'h8_silver_key',
        crossHole: false,
        x1: 2.0,
        z1: -3.2,
        x2: 3.8,
        z2: -3.2,
        y: 0,
        h: 0.8,
        thick: 0.28,
        color: '#e2e8f0',
      },
    ],
    dungeonKeys: [
      { id: 'h8_silver_key', x: -3.3, y: 0, z: -4.6, r: 0.44, color: '#e2e8f0' },
    ],
    chests: [{ x: -3.3, y: 0, z: 5.2, r: 0.5, item: 'cannon', rot: 0.3 }],
    bumpers: [{ x: 2.6, y: 0, z: 1.2, r: 0.42, bounce: 1.24 }],
    movers: [],
    scenery: [
      { type: 'dungeonBrazier', x: -5.4, y: 0, z: 2.0, scale: 0.9 },
      { type: 'dungeonBrazier', x: 5.4, y: 0, z: 2.0, scale: 0.9 },
      { type: 'stoneArch', x: 2.9, y: 0, z: -3.2, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 9: The Brazier Vault (Par 4) — -900m EMBER KEY LOCKED DOOR!
  // =========================================================================
  {
    id: 9,
    theme: 'mountain',
    name: 'The Brazier Vault',
    par: 4,
    hint: 'Use the Ember Key from Hole 7 to unlock the Ember Sanctum Door, then cross the stone drawbridge!',
    mountainDungeon: {
      zone: 'torchDungeon',
      depthLabel: '-900m · The Brazier Vault',
      chuteStyle: 'stoneShaft',
      arrivalStyle: 'stoneShaft',
    },
    tee: { x: 0, y: 0, z: 6.2 },
    cup: { x: 0, y: 0, z: -5.8, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 17.6, target: [0, 0.25, 0] },
    island: { cx: 0, cz: 0, rx: 6.2, rz: 9.2, baseY: -0.45 },
    surfaces: [
      { type: 'green', x: 0, z: 4.6, w: 5.6, d: 5.2, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -0.1, w: 5.6, d: 3.4, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -5.2, w: 5.6, d: 4.0, y0: 0, y1: 0 },
      { type: 'water', x: 0, z: 1.8, w: 5.2, d: 1.2, y0: -0.35, y1: -0.35 },
      { type: 'water', x: 0, z: -2.5, w: 5.2, d: 1.6, y0: -0.35, y1: -0.35 },
      { type: 'wood', x: 0, z: 1.8, w: 2.2, d: 1.3, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.8, z1: 7.2, x2: 2.8, z2: 7.2, y: 0 },
      { x1: -2.8, z1: 7.2, x2: -2.8, z2: 2.0, y: 0 },
      { x1: 2.8, z1: 7.2, x2: 2.8, z2: 2.0, y: 0 },
      { x1: -2.8, z1: 1.6, x2: -2.8, z2: -1.8, y: 0 },
      { x1: 2.8, z1: 1.6, x2: 2.8, z2: -1.8, y: 0 },
      // Ember-locked doorway gating the bridge to the cup
      { x1: -2.8, z1: -1.7, x2: -1.1, z2: -1.7, y: 0, h: 0.78 },
      { x1: 1.1, z1: -1.7, x2: 2.8, z2: -1.7, y: 0, h: 0.78 },
      { x1: -2.8, z1: -3.2, x2: -2.8, z2: -7.2, y: 0 },
      { x1: 2.8, z1: -3.2, x2: 2.8, z2: -7.2, y: 0 },
      { x1: -2.8, z1: -7.2, x2: 2.8, z2: -7.2, y: 0 },
    ],
    puzzleGates: [
      {
        id: 'h9_ember_lock',
        kind: 'lockedDoor',
        requiredKey: 'ember_key',
        crossHole: true,
        x1: -1.1,
        z1: -1.7,
        x2: 1.1,
        z2: -1.7,
        y: 0,
        h: 0.82,
        thick: 0.3,
        color: '#fb923c',
      },
      {
        id: 'h9_bridge',
        kind: 'bridge',
        x: 0,
        z: -2.5,
        w: 2.2,
        d: 1.75,
        y0: 0,
        y1: 0,
        color: '#fb923c',
      },
    ],
    puzzleNodes: [
      {
        kind: 'floorSwitch',
        x: -1.8,
        y: 0,
        z: -0.2,
        r: 0.56,
        color: '#fb923c',
        action: {
          openGateIds: ['h9_bridge'],
          message: '🔥 Stone Bridge Raised Across the Moat!',
        },
      },
    ],
    runeLines: [
      { id: 'h9_rl', color: '#fb923c', points: [[-1.8, 0, -0.2], [0, 0, -2.5]] },
    ],
    movers: [
      { kind: 'turnstile', x: 0, y: 0, z: 4.1, len: 1.55, thick: 0.24, h: 0.52, omega: 0.9, arms: 4, phase: 0.2 },
    ],
    scenery: [
      { type: 'dungeonBrazier', x: -3.8, y: 0, z: 4.8, scale: 0.95 },
      { type: 'dungeonBrazier', x: 3.8, y: 0, z: 4.8, scale: 0.95 },
      { type: 'dungeonBrazier', x: -3.8, y: 0, z: -5.2, scale: 0.95 },
      { type: 'dungeonBrazier', x: 3.8, y: 0, z: -5.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 10: Dungeon Portcullis Keep (Par 4) — -1200m Pendulum, Hidden Door & Golem
  // =========================================================================
  {
    id: 10,
    theme: 'mountain',
    name: 'Dungeon Portcullis Keep',
    par: 4,
    hint: 'Dodge the iron dungeon pendulum and Stone Golem! A Light Ball chest waits inside to expose invisible wards.',
    mountainDungeon: {
      zone: 'torchDungeon',
      depthLabel: '-1,200m · Portcullis Keep',
      chuteStyle: 'coreShaft',
      arrivalStyle: 'stoneShaft',
    },
    tee: { x: 0, y: 0, z: 6.0 },
    cup: { x: 0, y: 0, z: -5.8, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 17.8, target: [0, 0.3, 0] },
    island: { cx: 0, cz: 0, rx: 6.2, rz: 9.2, baseY: -0.24 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 6.4, d: 14.4, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: -1.8, w: 1.8, d: 4.0, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.2, z1: 7.2, x2: 3.2, z2: 7.2, y: 0 },
      { x1: -3.2, z1: 7.2, x2: -3.2, z2: -7.2, y: 0 },
      { x1: 3.2, z1: 7.2, x2: 3.2, z2: -7.2, y: 0 },
      { x1: -3.2, z1: -7.2, x2: 3.2, z2: -7.2, y: 0 },
      { x1: -3.2, z1: 1.4, x2: 0.9, z2: 1.4, y: 0 },
      { x1: -1.0, z1: -2.2, x2: 3.2, z2: -2.2, y: 0, h: 0.58, hidden: true },
    ],
    puzzleGates: [
      {
        id: 'h10_hidden_door',
        kind: 'hiddenDoor',
        revealMode: 'bump',
        minSpeed: 1.25,
        x1: 0.9,
        z1: 1.4,
        x2: 3.2,
        z2: 1.4,
        y: 0,
        h: 0.72,
        thick: 0.28,
        color: '#fde047',
      },
    ],
    chests: [{ x: -2.1, y: 0, z: 4.6, r: 0.5, item: 'light', rot: 0.3 }],
    movers: [
      {
        kind: 'pendulum',
        x: 0,
        y: 0,
        z: 3.2,
        axis: 'x',
        armLen: 2.35,
        pivotHeight: 2.65,
        bobRadius: 0.46,
        maxAngle: 0.88,
        freq: 1.45,
        phase: 0,
        frameSpan: 3.2,
      },
    ],
    scenery: [
      { type: 'dungeonBrazier', x: -4.2, y: 0, z: 4.2, scale: 0.95 },
      { type: 'dungeonBrazier', x: 4.2, y: 0, z: -4.2, scale: 0.95 },
      { type: 'stoneArch', x: 0, y: 0, z: -4.0, scale: 1.2 },
    ],
  },

  // =========================================================================
  // HOLE 11: Obsidian Catacombs (Par 3) — -2100m First Lava + OBSIDIAN KEY!
  // =========================================================================
  {
    id: 11,
    theme: 'mountain',
    name: 'Obsidian Catacombs',
    par: 3,
    hint: 'Molten lava trenches appear! Strike the Hidden Obsidian Door on the left wall for the Obsidian Key (for Hole 13) and a Wing Ball!',
    mountainDungeon: {
      zone: 'obsidianCrypt',
      depthLabel: '-2,100m · Obsidian Catacombs',
      chuteStyle: 'coreShaft',
      arrivalStyle: 'coreShaft',
    },
    tee: { x: 0.6, y: 0, z: 5.6 },
    cup: { x: 0.6, y: 0, z: -5.4, radius: 0.36 },
    camera: { yaw: 0.25, pitch: 0.72, distance: 17.2, target: [-0.3, 0.25, 0] },
    island: { cx: -0.3, cz: 0, rx: 6.8, rz: 8.8, baseY: -0.45 },
    surfaces: [
      { type: 'green', x: 0.6, z: 4.3, w: 5.2, d: 5.0, y0: 0, y1: 0 },
      { type: 'green', x: 0.6, z: 0.2, w: 2.4, d: 3.4, y0: 0, y1: 0 },
      { type: 'green', x: 0.6, z: -4.2, w: 5.2, d: 5.4, y0: 0, y1: 0 },
      { type: 'lava', x: -1.4, z: 0.2, w: 1.6, d: 3.2, y0: -0.35, y1: -0.35 },
      { type: 'lava', x: 2.6, z: 0.2, w: 1.6, d: 3.2, y0: -0.35, y1: -0.35 },
      // West hidden alcove holding Obsidian Key & Wing Ball chest
      { type: 'green', x: -3.7, z: 4.1, w: 3.4, d: 3.6, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.0, z1: 6.8, x2: 3.2, z2: 6.8, y: 0 },
      { x1: 3.2, z1: 6.8, x2: 3.2, z2: -6.9, y: 0 },
      { x1: -2.0, z1: -6.9, x2: 3.2, z2: -6.9, y: 0 },
      { x1: -2.0, z1: 6.8, x2: -2.0, z2: 5.0, y: 0 },
      { x1: -2.0, z1: 3.2, x2: -2.0, z2: -6.9, y: 0 },
      { x1: -2.0, z1: 5.9, x2: -5.4, z2: 5.9, y: 0 },
      { x1: -5.4, z1: 5.9, x2: -5.4, z2: 2.3, y: 0 },
      { x1: -5.4, z1: 2.3, x2: -2.0, z2: 2.3, y: 0 },
    ],
    puzzleGates: [
      {
        id: 'h11_hidden_door',
        kind: 'hiddenDoor',
        revealMode: 'bump',
        minSpeed: 1.25,
        x1: -2.0,
        z1: 3.2,
        x2: -2.0,
        z2: 5.0,
        y: 0,
        h: 0.74,
        thick: 0.28,
        color: '#c084fc',
      },
    ],
    dungeonKeys: [
      { id: 'obsidian_key', x: -3.6, y: 0, z: 3.5, r: 0.44, color: '#c084fc' },
    ],
    chests: [{ x: -4.2, y: 0, z: 4.8, r: 0.5, item: 'wing', rot: 0.3 }],
    bumpers: [{ x: 0.6, y: 0, z: -2.6, r: 0.38, bounce: 1.24 }],
    movers: [],
    scenery: [
      { type: 'dungeonBrazier', x: 4.1, y: 0, z: 4.2, scale: 0.95 },
      { type: 'dungeonBrazier', x: 4.1, y: 0, z: -4.2, scale: 0.95 },
      { type: 'lavaCrystal', x: -3.2, y: -0.1, z: -2.5, scale: 1.2 },
    ],
  },

  // =========================================================================
  // HOLE 12: Magma Conduit Crypt (Par 4) — -2600m First Arcing Fireball + Magic Chest
  // =========================================================================
  {
    id: 12,
    theme: 'mountain',
    name: 'Magma Conduit Crypt',
    par: 4,
    hint: 'Time your shot past the arcing volcanic Fireball! Hit the floor switch to raise the bridge over the lava.',
    mountainDungeon: {
      zone: 'obsidianCrypt',
      depthLabel: '-2,600m · Magma Conduit Crypt',
      chuteStyle: 'coreShaft',
      arrivalStyle: 'coreShaft',
    },
    tee: { x: 0, y: 0, z: 5.8 },
    cup: { x: 0, y: 0, z: -5.6, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 17.4, target: [0, 0.3, 0] },
    island: { cx: 0, cz: 0, rx: 6.2, rz: 9.0, baseY: -0.45 },
    surfaces: [
      { type: 'green', x: 0, z: 4.2, w: 5.6, d: 5.6, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -4.3, w: 5.6, d: 5.4, y0: 0, y1: 0 },
      { type: 'lava', x: 0, z: -0.1, w: 6.2, d: 3.0, y0: -0.42, y1: -0.42 },
    ],
    walls: [
      { x1: -2.8, z1: 7.0, x2: 2.8, z2: 7.0, y: 0 },
      { x1: -2.8, z1: 7.0, x2: -2.8, z2: 1.4, y: 0 },
      { x1: 2.8, z1: 7.0, x2: 2.8, z2: 1.4, y: 0 },
      { x1: -2.8, z1: -1.6, x2: -2.8, z2: -7.0, y: 0 },
      { x1: 2.8, z1: -1.6, x2: 2.8, z2: -7.0, y: 0 },
      { x1: -2.8, z1: -7.0, x2: 2.8, z2: -7.0, y: 0 },
      // Small partition hiding a Magic Ball chest on the left
      { x1: -2.8, z1: 3.8, x2: -1.2, z2: 3.8, y: 0 },
    ],
    puzzleGates: [
      {
        id: 'h12_bridge',
        kind: 'bridge',
        x: 0,
        z: -0.1,
        w: 2.4,
        d: 3.1,
        y0: 0,
        y1: 0,
        color: '#f97316',
      },
      {
        id: 'h12_hidden_door',
        kind: 'hiddenDoor',
        revealMode: 'bump',
        minSpeed: 1.2,
        x1: -1.2,
        z1: 3.8,
        x2: -1.2,
        z2: 7.0,
        y: 0,
        h: 0.72,
        thick: 0.28,
        color: '#34d399',
      },
    ],
    puzzleNodes: [
      {
        kind: 'floorSwitch',
        x: 1.8,
        y: 0,
        z: 2.6,
        r: 0.56,
        color: '#f97316',
        action: {
          openGateIds: ['h12_bridge'],
          message: '🌋 Obsidian Bridge Raised!',
        },
      },
    ],
    runeLines: [
      { id: 'h12_rl', color: '#f97316', points: [[1.8, 0, 2.6], [0, 0, -0.1]] },
    ],
    chests: [{ x: -2.0, y: 0, z: 5.4, r: 0.48, item: 'magic', rot: 0.2 }],
    fireballs: [
      { kind: 'arc', x1: -2.6, y1: -0.4, z1: -0.1, x2: 2.6, y2: -0.4, z2: -0.1, arcHeight: 2.6, period: 3.6, phase: 0, r: 0.36 },
    ],
    bumpers: [{ x: 0, y: 0, z: -3.2, r: 0.4, bounce: 1.22 }],
    movers: [],
    scenery: [
      { type: 'dungeonBrazier', x: -3.8, y: 0, z: 4.5, scale: 0.95 },
      { type: 'dungeonBrazier', x: 3.8, y: 0, z: -4.5, scale: 0.95 },
      { type: 'lavaCrystal', x: 3.6, y: -0.2, z: 0.4, scale: 1.3 },
    ],
  },

  // =========================================================================
  // HOLE 13: The Catacomb Seal (Par 4) — -3100m OBSIDIAN KEY DOOR + Sweeping Fireballs
  // =========================================================================
  {
    id: 13,
    theme: 'mountain',
    name: 'The Catacomb Seal',
    par: 4,
    hint: 'Dodge the sweeping fireballs along the obsidian causeway and unlock the Obsidian Gate with Hole 11’s Obsidian Key!',
    mountainDungeon: {
      zone: 'obsidianCrypt',
      depthLabel: '-3,100m · The Catacomb Seal',
      chuteStyle: 'coreShaft',
      arrivalStyle: 'coreShaft',
    },
    tee: { x: 0, y: 0, z: 5.8 },
    cup: { x: 0, y: 0, z: -5.8, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 17.6, target: [0, 0.25, 0] },
    island: { cx: 0, cz: 0, rx: 6.0, rz: 9.2, baseY: -0.45 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 5.2, d: 14.4, y0: 0, y1: 0 },
      { type: 'lava', x: -3.8, z: 0, w: 2.2, d: 13.0, y0: -0.4, y1: -0.4 },
      { type: 'lava', x: 3.8, z: 0, w: 2.2, d: 13.0, y0: -0.4, y1: -0.4 },
      { type: 'fast', x: 0, z: 1.2, w: 1.8, d: 4.4, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.6, z1: 7.2, x2: 2.6, z2: 7.2, y: 0 },
      { x1: -2.6, z1: 7.2, x2: -2.6, z2: -7.2, y: 0 },
      { x1: 2.6, z1: 7.2, x2: 2.6, z2: -7.2, y: 0 },
      { x1: -2.6, z1: -7.2, x2: 2.6, z2: -7.2, y: 0 },
      { x1: -2.6, z1: -2.6, x2: -1.1, z2: -2.6, y: 0, h: 0.8 },
      { x1: 1.1, z1: -2.6, x2: 2.6, z2: -2.6, y: 0, h: 0.8 },
    ],
    puzzleGates: [
      {
        id: 'h13_obsidian_lock',
        kind: 'lockedDoor',
        requiredKey: 'obsidian_key',
        crossHole: true,
        x1: -1.1,
        z1: -2.6,
        x2: 1.1,
        z2: -2.6,
        y: 0,
        h: 0.84,
        thick: 0.3,
        color: '#c084fc',
      },
    ],
    fireballs: [
      { kind: 'sweep', x1: -2.0, z1: 2.4, x2: 2.0, z2: 2.4, y: 0, freq: 1.55, phase: 0, r: 0.36 },
      { kind: 'sweep', x1: 2.0, z1: -0.4, x2: -2.0, z2: -0.4, y: 0, freq: 1.55, phase: 1.6, r: 0.36 },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'dungeonBrazier', x: -3.2, y: 0, z: 5.5, scale: 0.9 },
      { type: 'dungeonBrazier', x: 3.2, y: 0, z: -5.5, scale: 0.9 },
      { type: 'lavaCrystal', x: -4.2, y: -0.2, z: -2.0, scale: 1.25 },
      { type: 'lavaCrystal', x: 4.2, y: -0.2, z: 2.0, scale: 1.25 },
    ],
  },

  // =========================================================================
  // HOLE 14: Lava Falls Causeway (Par 4) — -4200m Magma Sea & Boost Islands
  // =========================================================================
  {
    id: 14,
    theme: 'mountain',
    name: 'Lava Falls Causeway',
    par: 4,
    hint: 'Surrounded by molten lava! Ride the boost bridges or soar over the magma sea with the Wing Ball.',
    mountainDungeon: {
      zone: 'magmaCaverns',
      depthLabel: '-4,200m · Magma Caverns',
      chuteStyle: 'coreShaft',
      arrivalStyle: 'coreShaft',
    },
    tee: { x: -2.4, y: 0, z: 5.6 },
    cup: { x: 2.4, y: 0, z: -5.6, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.72, distance: 18.0, target: [0, 0.3, 0] },
    island: { cx: 0, cz: 0, rx: 6.6, rz: 9.0, baseY: -0.45 },
    surfaces: [
      { type: 'lava', x: 0, z: 0, w: 12.6, d: 15.6, y0: -0.45, y1: -0.45 },
      { type: 'green', x: -2.4, z: 4.2, w: 3.6, d: 5.2, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: 0, w: 4.0, d: 3.6, y0: 0, y1: 0 },
      { type: 'green', x: 2.4, z: -4.2, w: 3.6, d: 5.2, y0: 0, y1: 0 },
      { type: 'boost', x: -1.2, z: 1.7, w: 1.6, d: 1.8, y0: 0, y1: 0, boostDir: [0.55, -0.83], boostForce: 11.5 },
      { type: 'boost', x: 1.2, z: -1.7, w: 1.6, d: 1.8, y0: 0, y1: 0, boostDir: [0.55, -0.83], boostForce: 11.5 },
    ],
    walls: [
      { x1: -4.2, z1: 6.8, x2: -0.6, z2: 6.8, y: 0 },
      { x1: -4.2, z1: 6.8, x2: -4.2, z2: 1.6, y: 0 },
      { x1: -0.6, z1: 6.8, x2: -0.6, z2: 2.4, y: 0 },
      { x1: 0.6, z1: -6.8, x2: 4.2, z2: -6.8, y: 0 },
      { x1: 4.2, z1: -1.6, x2: 4.2, z2: -6.8, y: 0 },
      { x1: 0.6, z1: -2.4, x2: 0.6, z2: -6.8, y: 0 },
    ],
    chests: [{ x: -3.2, y: 0, z: 2.6, r: 0.48, item: 'wing', rot: 0.35 }],
    fireballs: [
      { kind: 'arc', x1: -3.6, y1: -0.45, z1: 0, x2: 3.6, y2: -0.45, z2: 0, arcHeight: 2.8, period: 3.6, phase: 0, r: 0.36 },
      { kind: 'arc', x1: 3.6, y1: -0.45, z1: -3.4, x2: -1.6, y2: -0.45, z2: -3.4, arcHeight: 2.7, period: 3.9, phase: 1.8, r: 0.36 },
    ],
    bumpers: [{ x: 0, y: 0, z: 0, r: 0.42, bounce: 1.2 }],
    movers: [],
    scenery: [
      { type: 'lavaCrystal', x: -4.6, y: -0.2, z: -2.4, scale: 1.35 },
      { type: 'lavaCrystal', x: 4.6, y: -0.2, z: 2.4, scale: 1.35 },
      { type: 'dungeonBrazier', x: 3.4, y: 0, z: -5.8, scale: 0.9 },
    ],
  },

  // =========================================================================
  // HOLE 15: River of Fire (Par 4) — -4800m CORE KEY behind Hidden Crag Door!
  // =========================================================================
  {
    id: 15,
    theme: 'mountain',
    name: 'River of Fire',
    par: 4,
    hint: 'Cross the twin basalt bridges past the fireballs—and smash the Hidden Door on the right crag to claim the Core Key for Hole 18!',
    mountainDungeon: {
      zone: 'magmaCaverns',
      depthLabel: '-4,800m · River of Fire',
      chuteStyle: 'coreShaft',
      arrivalStyle: 'coreShaft',
    },
    tee: { x: 0, y: 0, z: 6.0 },
    cup: { x: 0, y: 0, z: -6.0, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 18.2, target: [0.3, 0.25, 0] },
    island: { cx: 0.3, cz: 0, rx: 7.0, rz: 9.2, baseY: -0.45 },
    surfaces: [
      { type: 'lava', x: 0, z: 0, w: 13.4, d: 15.8, y0: -0.45, y1: -0.45 },
      { type: 'green', x: 0, z: 5.0, w: 5.2, d: 4.0, y0: 0, y1: 0 },
      { type: 'green', x: -1.5, z: 0, w: 2.0, d: 6.4, y0: 0, y1: 0 },
      { type: 'green', x: 1.5, z: 0, w: 2.0, d: 6.4, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -5.0, w: 5.2, d: 4.0, y0: 0, y1: 0 },
      // East secret crag holding Core Key
      { type: 'green', x: 4.3, z: 0.2, w: 3.6, d: 3.4, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.6, z1: 7.0, x2: 2.6, z2: 7.0, y: 0 },
      { x1: -2.6, z1: 7.0, x2: -2.6, z2: 3.0, y: 0 },
      { x1: 2.6, z1: 7.0, x2: 2.6, z2: 3.0, y: 0 },
      { x1: -2.6, z1: -3.0, x2: -2.6, z2: -7.0, y: 0 },
      { x1: 2.6, z1: -3.0, x2: 2.6, z2: -7.0, y: 0 },
      { x1: -2.6, z1: -7.0, x2: 2.6, z2: -7.0, y: 0 },
      // East secret alcove perimeter
      { x1: 2.5, z1: 1.9, x2: 6.1, z2: 1.9, y: 0 },
      { x1: 6.1, z1: 1.9, x2: 6.1, z2: -1.5, y: 0 },
      { x1: 6.1, z1: -1.5, x2: 2.5, z2: -1.5, y: 0 },
      { x1: 2.5, z1: 1.1, x2: 2.5, z2: 1.9, y: 0 },
      { x1: 2.5, z1: -1.5, x2: 2.5, z2: -0.7, y: 0 },
    ],
    puzzleGates: [
      {
        id: 'h15_core_secret_door',
        kind: 'hiddenDoor',
        revealMode: 'bump',
        minSpeed: 1.25,
        x1: 2.5,
        z1: -0.7,
        x2: 2.5,
        z2: 1.1,
        y: 0,
        h: 0.74,
        thick: 0.28,
        color: '#facc15',
      },
    ],
    dungeonKeys: [
      { id: 'core_key', x: 4.5, y: 0, z: 0.2, r: 0.46, color: '#facc15' },
    ],
    fireballs: [
      { kind: 'sweep', x1: -2.4, z1: 1.5, x2: 2.4, z2: 1.5, y: 0, freq: 1.5, phase: 0, r: 0.36 },
      { kind: 'arc', x1: -3.5, z1: -1.6, x2: 3.5, y2: -0.45, z2: -1.6, y1: -0.45, arcHeight: 2.7, period: 3.7, phase: 1.1, r: 0.36 },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'dungeonBrazier', x: 5.2, y: 0, z: 1.1, scale: 0.85 },
      { type: 'lavaCrystal', x: -4.2, y: -0.2, z: 0, scale: 1.35 },
    ],
  },

  // =========================================================================
  // HOLE 16: Caldera Gauntlet (Par 4) — -5400m Orbiting Fireballs & Cracked Basalt
  // =========================================================================
  {
    id: 16,
    theme: 'mountain',
    name: 'Caldera Gauntlet',
    par: 4,
    hint: 'Orbiting fireballs circle the caldera! Grab the Cannon Ball to blast straight through the cracked magma wall.',
    mountainDungeon: {
      zone: 'magmaCaverns',
      depthLabel: '-5,400m · Caldera Gauntlet',
      chuteStyle: 'coreShaft',
      arrivalStyle: 'coreShaft',
    },
    tee: { x: 0, y: 0, z: 5.8 },
    cup: { x: 0, y: 0, z: -5.8, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 18.0, target: [0, 0.3, 0] },
    island: { cx: 0, cz: 0, rx: 6.4, rz: 9.2, baseY: -0.45 },
    surfaces: [
      { type: 'lava', x: 0, z: 0, w: 13.0, d: 16.0, y0: -0.45, y1: -0.45 },
      { type: 'green', x: 0, z: 0, w: 6.0, d: 14.2, y0: 0, y1: 0 },
      { type: 'sand', x: -2.0, z: -2.8, w: 1.6, d: 2.0, y0: 0, y1: 0 },
      { type: 'sand', x: 2.0, z: -2.8, w: 1.6, d: 2.0, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.0, z1: 7.1, x2: 3.0, z2: 7.1, y: 0 },
      { x1: -3.0, z1: 7.1, x2: -3.0, z2: -7.1, y: 0 },
      { x1: 3.0, z1: 7.1, x2: 3.0, z2: -7.1, y: 0 },
      { x1: -3.0, z1: -7.1, x2: 3.0, z2: -7.1, y: 0 },
      { x1: -3.0, z1: -3.4, x2: -1.1, z2: -3.4, y: 0 },
      { x1: 1.1, z1: -3.4, x2: 3.0, z2: -3.4, y: 0 },
    ],
    puzzleGates: [
      {
        id: 'h16_cracked',
        kind: 'crackedWall',
        x1: -1.1,
        z1: -3.4,
        x2: 1.1,
        z2: -3.4,
        y: 0,
        h: 0.72,
        thick: 0.3,
      },
    ],
    chests: [{ x: -2.0, y: 0, z: 4.5, r: 0.5, item: 'cannon', rot: 0.25 }],
    fireballs: [
      { kind: 'sweep', cx: 0, cz: 0.4, orbitR: 2.2, omega: 1.45, phase: 0, y: 0, r: 0.36 },
      { kind: 'sweep', cx: 0, cz: 0.4, orbitR: 2.2, omega: 1.45, phase: Math.PI, y: 0, r: 0.36 },
    ],
    bumpers: [{ x: 0, y: 0, z: 0.4, r: 0.45, bounce: 1.25 }],
    movers: [],
    scenery: [
      { type: 'lavaCrystal', x: -4.2, y: -0.2, z: 3.0, scale: 1.35 },
      { type: 'lavaCrystal', x: 4.2, y: -0.2, z: -3.0, scale: 1.35 },
      { type: 'dungeonBrazier', x: 3.8, y: 0, z: 5.0, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 17: Mantle Crucible (Par 4) — -6100m Center of the Earth Approach
  // =========================================================================
  {
    id: 17,
    theme: 'mountain',
    name: 'Mantle Crucible',
    par: 4,
    hint: 'Approaching the Center of the Earth! Lava surrounds the crucible and fireballs crisscross the arena. A Magic Ball chest hides behind the left Hidden Door!',
    mountainDungeon: {
      zone: 'earthCore',
      depthLabel: '-6,100m · Mantle Crucible',
      chuteStyle: 'coreShaft',
      arrivalStyle: 'coreShaft',
    },
    tee: { x: 0, y: 0, z: 6.2 },
    cup: { x: 0, y: 0, z: -6.0, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 18.6, target: [0, 0.35, 0] },
    island: { cx: 0, cz: 0, rx: 6.6, rz: 9.4, baseY: -0.45 },
    surfaces: [
      { type: 'lava', x: 0, z: 0, w: 14.0, d: 17.0, y0: -0.45, y1: -0.45 },
      { type: 'green', x: 0, z: 0, w: 5.6, d: 14.6, y0: 0, y1: 0 },
      { type: 'green', x: -4.1, z: 3.6, w: 2.8, d: 3.2, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: -2.0, w: 2.0, d: 3.8, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.8, z1: 7.3, x2: 2.8, z2: 7.3, y: 0 },
      { x1: 2.8, z1: 7.3, x2: 2.8, z2: -7.3, y: 0 },
      { x1: -2.8, z1: -7.3, x2: 2.8, z2: -7.3, y: 0 },
      { x1: -2.8, z1: 7.3, x2: -2.8, z2: 4.5, y: 0 },
      { x1: -2.8, z1: 2.7, x2: -2.8, z2: -7.3, y: 0 },
      { x1: -2.8, z1: 5.2, x2: -5.5, z2: 5.2, y: 0 },
      { x1: -5.5, z1: 5.2, x2: -5.5, z2: 2.0, y: 0 },
      { x1: -5.5, z1: 2.0, x2: -2.8, z2: 2.0, y: 0 },
    ],
    puzzleGates: [
      {
        id: 'h17_magic_door',
        kind: 'hiddenDoor',
        revealMode: 'bump',
        minSpeed: 1.2,
        x1: -2.8,
        z1: 2.7,
        x2: -2.8,
        z2: 4.5,
        y: 0,
        h: 0.74,
        thick: 0.28,
        color: '#34d399',
      },
    ],
    chests: [{ x: -4.15, y: 0, z: 3.6, r: 0.48, item: 'magic', rot: 0.3 }],
    fireballs: [
      { kind: 'sweep', x1: -2.3, z1: 1.6, x2: 2.3, z2: 1.6, y: 0, freq: 1.65, phase: 0, r: 0.36 },
      { kind: 'sweep', x1: 2.3, z1: -1.4, x2: -2.3, z2: -1.4, y: 0, freq: 1.65, phase: 1.2, r: 0.36 },
      { kind: 'arc', x1: -3.6, y1: -0.45, z1: -3.8, x2: 3.6, y2: -0.45, z2: -3.8, arcHeight: 2.8, period: 3.5, phase: 0.4, r: 0.36 },
    ],
    bumpers: [
      { x: -1.2, y: 0, z: -4.4, r: 0.38, bounce: 1.22 },
      { x: 1.2, y: 0, z: -4.4, r: 0.38, bounce: 1.22 },
    ],
    movers: [],
    scenery: [
      { type: 'lavaCrystal', x: 4.1, y: -0.2, z: 3.5, scale: 1.4 },
      { type: 'lavaCrystal', x: -4.3, y: -0.2, z: -3.5, scale: 1.4 },
      { type: 'dungeonBrazier', x: 3.5, y: 0, z: -5.8, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 18: Heart of the Earth (Par 5) — -6,371km CENTER OF THE EARTH FINALE!
  // =========================================================================
  {
    id: 18,
    theme: 'mountain',
    name: 'Heart of the Earth',
    par: 5,
    hint: 'The Center of the Earth! Dodge the fireballs over the lava sea, raise the obsidian bridge, and unlock the Core Door with Hole 15’s Core Key!',
    mountainDungeon: {
      zone: 'earthCore',
      depthLabel: '-6,371km · Center of the Earth',
      chuteStyle: 'coreAltar',
      arrivalStyle: 'coreShaft',
    },
    tee: { x: 0, y: 0, z: 7.4 },
    cup: { x: 0, y: 0.8, z: -7.4, radius: 0.38 },
    camera: { yaw: 0.24, pitch: 0.70, distance: 20.4, target: [0, 0.4, -0.2] },
    island: { cx: 0, cz: 0, rx: 7.2, rz: 10.6, baseY: -0.48 },
    surfaces: [
      { type: 'lava', x: 0, z: 0, w: 16.0, d: 20.0, y0: -0.48, y1: -0.48 },
      // Tier 1: Entry basalt terrace
      { type: 'green', x: 0, z: 6.2, w: 5.4, d: 4.4, y0: 0, y1: 0 },
      // Ramp up to Tier 2 (z=4.0 at y=0 -> z=1.6 at y=0.4)
      { type: 'green', x: 0, z: 2.8, w: 3.2, d: 2.4, y0: 0.4, y1: 0, slopeAxis: 'z' },
      // Tier 2: Fireball Core Arena
      { type: 'green', x: 0, z: -0.4, w: 5.8, d: 4.0, y0: 0.4, y1: 0.4 },
      // Ramp up to Tier 3 Sanctum (z=-4.4 at y=0.4 -> z=-6.0 at y=0.8)
      { type: 'green', x: 0, z: -5.2, w: 3.2, d: 1.6, y0: 0.8, y1: 0.4, slopeAxis: 'z' },
      // Tier 3: Center of the Earth Sanctum
      { type: 'green', x: 0, z: -7.3, w: 5.6, d: 2.8, y0: 0.8, y1: 0.8 },
    ],
    walls: [
      // Tier 1 walls
      { x1: -2.7, z1: 8.4, x2: 2.7, z2: 8.4, y: 0 },
      { x1: -2.7, z1: 8.4, x2: -2.7, z2: 4.0, y: 0 },
      { x1: 2.7, z1: 8.4, x2: 2.7, z2: 4.0, y: 0 },
      // Tier 2 walls
      { x1: -2.9, z1: 1.6, x2: -2.9, z2: -2.4, y: 0.4 },
      { x1: 2.9, z1: 1.6, x2: 2.9, z2: -2.4, y: 0.4 },
      // Tier 3 walls + Core-Locked Sanctum Door at z = -6.0
      { x1: -2.8, z1: -6.0, x2: -1.1, z2: -6.0, y: 0.8, h: 0.82 },
      { x1: 1.1, z1: -6.0, x2: 2.8, z2: -6.0, y: 0.8, h: 0.82 },
      { x1: -2.8, z1: -6.0, x2: -2.8, z2: -8.7, y: 0.8 },
      { x1: 2.8, z1: -6.0, x2: 2.8, z2: -8.7, y: 0.8 },
      { x1: -2.8, z1: -8.7, x2: 2.8, z2: -8.7, y: 0.8 },
    ],
    puzzleGates: [
      {
        id: 'h18_bridge',
        kind: 'bridge',
        x: 0,
        z: -3.4,
        w: 2.4,
        d: 2.2,
        y0: 0.4,
        y1: 0.4,
        color: '#facc15',
      },
      {
        id: 'h18_core_lock',
        kind: 'lockedDoor',
        requiredKey: 'core_key',
        crossHole: true,
        x1: -1.1,
        z1: -6.0,
        x2: 1.1,
        z2: -6.0,
        y: 0.8,
        h: 0.86,
        thick: 0.3,
        color: '#facc15',
      },
    ],
    puzzleNodes: [
      {
        kind: 'floorSwitch',
        x: -2.0,
        y: 0.4,
        z: -0.4,
        r: 0.56,
        color: '#facc15',
        action: {
          openGateIds: ['h18_bridge'],
          message: '🔥 Heart Bridge Forged Over the Magma!',
        },
      },
    ],
    runeLines: [
      { id: 'h18_rl', color: '#facc15', points: [[-2.0, 0.4, -0.4], [0, 0.4, -3.4]] },
    ],
    fireballs: [
      { kind: 'arc', x1: -3.8, y1: -0.45, z1: 4.8, x2: 3.8, y2: -0.45, z2: 4.8, arcHeight: 2.8, period: 3.6, phase: 0, r: 0.36 },
      { kind: 'sweep', cx: 0, cz: -0.4, orbitR: 1.85, omega: 1.5, phase: 0, y: 0.4, r: 0.36 },
      { kind: 'sweep', cx: 0, cz: -0.4, orbitR: 1.85, omega: 1.5, phase: Math.PI, y: 0.4, r: 0.36 },
    ],
    bumpers: [{ x: 0, y: 0.4, z: -0.4, r: 0.4, bounce: 1.24 }],
    movers: [],
    scenery: [
      { type: 'lavaCrystal', x: -4.4, y: -0.2, z: 5.5, scale: 1.4 },
      { type: 'lavaCrystal', x: 4.4, y: -0.2, z: 5.5, scale: 1.4 },
      { type: 'dungeonBrazier', x: -3.4, y: 0.8, z: -7.5, scale: 1.0 },
      { type: 'dungeonBrazier', x: 3.4, y: 0.8, z: -7.5, scale: 1.0 },
    ],
  },
];

// Elevation, lighting & subterranean atmosphere across all 18 Frostpeak Depths chambers
const MOUNTAIN_WEATHER = {
  1:  { timeOfDay: 'alpine_summit',     condition: 'snow',    icon: '❄️', label: '+2,400m · Frostpeak Summit',    rain: 0, snow: 0.72, embers: 0,    lightning: false, wind: { x: 0.4,  z: 0.2,  mph: 4 } },
  2:  { timeOfDay: 'alpine_summit',     condition: 'snow',    icon: '🏔️', label: '+2,150m · Glacier Ridge',       rain: 0, snow: 0.80, embers: 0,    lightning: false, wind: { x: 0.7,  z: -0.3, mph: 6 } },
  3:  { timeOfDay: 'alpine_blizzard',   condition: 'snow',    icon: '🌨️', label: '+1,900m · Mountain Mouth',      rain: 0, snow: 1.00, embers: 0,    lightning: false, wind: { x: -0.8, z: 0.3,  mph: 9 } },
  4:  { timeOfDay: 'ice_cavern',        condition: 'clear',   icon: '🗝️', label: '+1,100m · Ice Cavern',          rain: 0, snow: 0,    embers: 0,    lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  5:  { timeOfDay: 'ice_cavern',        condition: 'clear',   icon: '🔦', label: '+750m · Frozen Sconce Gallery', rain: 0, snow: 0,    embers: 0,    lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  6:  { timeOfDay: 'ice_cavern',        condition: 'clear',   icon: '🔒', label: '+400m · Frost Lock Sanctum',    rain: 0, snow: 0,    embers: 0,    lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  7:  { timeOfDay: 'dungeon_firelight', condition: 'firelit', icon: '🔥', label: '-350m · Torchlit Dungeon',      rain: 0, snow: 0,    embers: 0.35, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  8:  { timeOfDay: 'dungeon_firelight', condition: 'firelit', icon: '🗝️', label: "-650m · Keymaster's Labyrinth", rain: 0, snow: 0,    embers: 0.35, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  9:  { timeOfDay: 'dungeon_firelight', condition: 'firelit', icon: '🔒', label: '-900m · The Brazier Vault',     rain: 0, snow: 0,    embers: 0.42, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  10: { timeOfDay: 'dungeon_firelight', condition: 'firelit', icon: '🪨', label: '-1,200m · Portcullis Keep',     rain: 0, snow: 0,    embers: 0.42, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  11: { timeOfDay: 'obsidian_crypt',    condition: 'embers',  icon: '🗝️', label: '-2,100m · Obsidian Catacombs',  rain: 0, snow: 0,    embers: 0.62, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  12: { timeOfDay: 'obsidian_crypt',    condition: 'embers',  icon: '☄️', label: '-2,600m · Magma Conduit Crypt', rain: 0, snow: 0,    embers: 0.68, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  13: { timeOfDay: 'obsidian_crypt',    condition: 'embers',  icon: '🔒', label: '-3,100m · The Catacomb Seal',   rain: 0, snow: 0,    embers: 0.72, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  14: { timeOfDay: 'magma_core',        condition: 'magma',   icon: '🌋', label: '-4,200m · Magma Caverns',       rain: 0, snow: 0,    embers: 0.85, lightning: false, wind: { x: 0.4,  z: -0.3, mph: 4 } },
  15: { timeOfDay: 'magma_core',        condition: 'magma',   icon: '🗝️', label: '-4,800m · River of Fire',       rain: 0, snow: 0,    embers: 0.90, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  16: { timeOfDay: 'magma_core',        condition: 'magma',   icon: '☄️', label: '-5,400m · Caldera Gauntlet',    rain: 0, snow: 0,    embers: 0.92, lightning: false, wind: { x: -0.5, z: 0.3,  mph: 5 } },
  17: { timeOfDay: 'magma_core',        condition: 'core',    icon: '🔥', label: '-6,100m · Mantle Crucible',     rain: 0, snow: 0,    embers: 1.00, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  18: { timeOfDay: 'magma_core',        condition: 'core',    icon: '🌋', label: '-6,371km · Center of Earth',    rain: 0, snow: 0,    embers: 1.00, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
};

// Stone & Ember Dungeon Golems patrolling deeper halls
const DUNGEON_GOLEMS = {
  8:  [{ x: -1.4, y: 0, z: -0.4, aggroRadius: 6.2, speed: 0.82 }],
  10: [{ x: 1.5,  y: 0, z: -3.2, aggroRadius: 6.4, speed: 0.84 }],
  14: [{ x: 0,    y: 0, z: -0.9, aggroRadius: 6.0, speed: 0.82 }],
  16: [{ x: 1.5,  y: 0, z: -1.6, aggroRadius: 6.5, speed: 0.85 }],
};

MOUNTAIN_COURSES.forEach((c) => {
  const w = MOUNTAIN_WEATHER[c.id] || MOUNTAIN_WEATHER[1];
  const wLen = Math.hypot(w.wind.x, w.wind.z);
  c.weather = {
    ...w,
    wind: {
      x: wLen > 0.001 ? w.wind.x / wLen : 0,
      z: wLen > 0.001 ? w.wind.z / wLen : 0,
      mph: w.wind.mph,
    },
  };
  c.pirates = DUNGEON_GOLEMS[c.id] || [];
});

export const MOUNTAIN_TOTAL_PAR = MOUNTAIN_COURSES.reduce((acc, c) => acc + c.par, 0);
