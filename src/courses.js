/**
 * 18 Hand-Crafted Pirate Cove 3D Diorama Mini-Golf Holes
 * Front 9: Buccaneer's Harbor (Holes 1–9)
 * Back 9: Skull Reef & Blackbeard's Fortress (Holes 10–18)
 * Shared source of truth for both procedural 3D mesh generation and deterministic physics.
 */

export const COURSES = [
  // =========================================================================
  // HOLE 1: Smuggler's Cove (Par 2) — Sunlit pirate straightaway with funnel
  // =========================================================================
  {
    id: 1,
    name: "Smuggler's Cove",
    par: 2,
    hint: 'Pull back to set power • Slide left/right to aim • Release to shoot',
    tee: { x: 0, y: 0, z: 4.1 },
    cup: { x: 0, y: 0, z: -4.0, radius: 0.36 },
    camera: { yaw: 0.22, pitch: 0.72, distance: 13.8, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 4.6, rz: 7.5, baseY: -0.22 },
    surfaces: [
      {
        type: 'green',
        x: 0,
        z: 0,
        w: 4.4,
        d: 11.2,
        y0: 0,
        y1: 0,
        poly: [
          [-2.2, 5.6],
          [2.2, 5.6],
          [2.2, -2.6],
          [1.35, -5.6],
          [-1.35, -5.6],
          [-2.2, -2.6],
        ],
      },
    ],
    walls: [
      { x1: -2.2, z1: 5.6, x2: -2.2, z2: -2.6, y: 0 },
      { x1: 2.2, z1: 5.6, x2: 2.2, z2: -2.6, y: 0 },
      { x1: -2.2, z1: 5.6, x2: 2.2, z2: 5.6, y: 0 },
      { x1: -2.2, z1: -2.6, x2: -1.35, z2: -5.6, y: 0 },
      { x1: 2.2, z1: -2.6, x2: 1.35, z2: -5.6, y: 0 },
      { x1: -1.35, z1: -5.6, x2: 1.35, z2: -5.6, y: 0 },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'palm', x: -3.5, y: -0.1, z: -4.1, scale: 1.15, variant: 0 },
      { type: 'palm', x: 3.4, y: -0.1, z: -3.2, scale: 1.0, variant: 1 },
      { type: 'barrel', x: -3.1, y: -0.12, z: 3.4, scale: 1.05 },
      { type: 'torch', x: -2.6, y: -0.1, z: -4.9, scale: 0.95 },
      { type: 'torch', x: 2.6, y: -0.1, z: 4.5, scale: 0.95 },
      { type: 'bush', x: 3.3, y: -0.1, z: 2.4, scale: 1.05 },
      { type: 'anchor', x: -3.2, y: -0.12, z: -0.4, scale: 0.95, rot: 0.8 },
    ],
  },

  // =========================================================================
  // HOLE 2: Cutlass Bend (Par 3) — Dogleg right with powder-keg corner bank
  // =========================================================================
  {
    id: 2,
    name: 'Cutlass Bend',
    par: 3,
    hint: 'Hit the glowing chest for a Curve Ball — or bank off the powder wall!',
    tee: { x: -3.2, y: 0, z: 4.5 },
    cup: { x: 4.5, y: 0, z: -2.6, radius: 0.36 },
    camera: { yaw: 0.32, pitch: 0.74, distance: 15.8, target: [0.3, 0.2, 0.5] },
    island: { cx: 0.4, cz: 0.6, rx: 7.5, rz: 7.4, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: -3.2, z: 2.2, w: 3.6, d: 7.6, y0: 0, y1: 0 },
      { type: 'green', x: 0.6, z: -2.6, w: 11.2, d: 3.6, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -5.0, z1: 6.0, x2: -1.4, z2: 6.0, y: 0 },
      { x1: -5.0, z1: 6.0, x2: -5.0, z2: -2.0, y: 0 },
      { x1: -5.0, z1: -2.0, x2: -2.6, z2: -4.4, y: 0, bouncy: true },
      { x1: -2.6, z1: -4.4, x2: 6.2, z2: -4.4, y: 0 },
      { x1: 6.2, z1: -4.4, x2: 6.2, z2: -0.8, y: 0 },
      { x1: 6.2, z1: -0.8, x2: -1.4, z2: -0.8, y: 0 },
      { x1: -1.4, z1: -0.8, x2: -1.4, z2: 6.0, y: 0 },
    ],
    bumpers: [
      { x: -2.9, y: 0, z: -2.6, r: 0.42, bounce: 1.15 },
    ],
    chests: [
      { x: -4.05, y: 0, z: 0.4, r: 0.52, item: 'curve', rot: 0.5 },
    ],
    movers: [],
    scenery: [
      { type: 'palm', x: 1.8, y: -0.1, z: 2.6, scale: 1.2, variant: 1 },
      { type: 'cannon', x: 3.6, y: -0.12, z: 2.2, scale: 1.1, rot: -2.5 },
      { type: 'shipwreck', x: -6.2, y: -0.2, z: -3.6, scale: 0.95, rot: 0.4 },
      { type: 'barrel', x: 0.5, y: -0.12, z: 1.0, scale: 1.0 },
      { type: 'skullRock', x: -6.0, y: -0.15, z: 3.2, scale: 0.95, rot: 0.9 },
      { type: 'bush', x: 2.6, y: -0.1, z: 4.2, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 3: Twin Sandbars (Par 4) — Uphill dune ramp & Caribbean sand traps
  // =========================================================================
  {
    id: 3,
    name: 'Twin Sandbars',
    par: 4,
    hint: 'Roll over both Sun Switches in the sandbars to lower the stone barrier!',
    tee: { x: 0, y: 0, z: 4.7 },
    cup: { x: 0, y: 0.9, z: -4.9, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 15.6, target: [0, 0.45, -0.3] },
    island: { cx: 0, cz: -0.3, rx: 5.6, rz: 8.3, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 4.4, w: 5.2, d: 3.2, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: 1.4, w: 5.2, d: 2.8, y0: 0.9, y1: 0, slopeAxis: 'z' },
      { type: 'green', x: 0, z: -3.2, w: 6.4, d: 6.4, y0: 0.9, y1: 0.9 },
      { type: 'sand', x: -2.05, z: -2.1, w: 2.0, d: 2.7, y0: 0.9, y1: 0.9 },
      { type: 'sand', x: 2.05, z: -2.1, w: 2.0, d: 2.7, y0: 0.9, y1: 0.9 },
      { type: 'fast', x: 0, z: -2.1, w: 1.45, d: 2.7, y0: 0.9, y1: 0.9 },
    ],
    walls: [
      { x1: -2.6, z1: 6.0, x2: 2.6, z2: 6.0, y: 0 },
      { x1: -2.6, z1: 6.0, x2: -2.6, z2: 2.8, y: 0 },
      { x1: 2.6, z1: 6.0, x2: 2.6, z2: 2.8, y: 0 },
      { x1: -2.6, z1: 2.8, x2: -2.6, z2: 0.0, y: 0, h: 1.38 },
      { x1: 2.6, z1: 2.8, x2: 2.6, z2: 0.0, y: 0, h: 1.38 },
      { x1: -2.6, z1: 0.0, x2: -3.2, z2: 0.0, y: 0.9 },
      { x1: 2.6, z1: 0.0, x2: 3.2, z2: 0.0, y: 0.9 },
      { x1: -3.2, z1: 0.0, x2: -3.2, z2: -6.4, y: 0.9 },
      { x1: 3.2, z1: 0.0, x2: 3.2, z2: -6.4, y: 0.9 },
      { x1: -3.2, z1: -6.4, x2: 3.2, z2: -6.4, y: 0.9 },
    ],
    puzzleGates: [
      { id: 'h3_barrier', kind: 'barrier', x1: -3.1, z1: -3.7, x2: 3.1, z2: -3.7, y: 0.9, h: 0.65 },
    ],
    puzzleNodes: [
      {
        kind: 'floorSwitch',
        x: -2.05,
        y: 0.9,
        z: -2.1,
        r: 0.6,
        group: 'h3_sun',
        action: { openGateIds: ['h3_barrier'], message: '☀️ Sun Seals Activated! Stone Gate Lowered!' },
      },
      {
        kind: 'floorSwitch',
        x: 2.05,
        y: 0.9,
        z: -2.1,
        r: 0.6,
        group: 'h3_sun',
        action: { openGateIds: ['h3_barrier'], message: '☀️ Sun Seals Activated! Stone Gate Lowered!' },
      },
    ],
    runeLines: [
      { color: '#38bdf8', points: [[-2.05, 0.9, -2.1], [-2.05, 0.9, -3.7], [0, 0.9, -3.7]] },
      { color: '#38bdf8', points: [[2.05, 0.9, -2.1], [2.05, 0.9, -3.7], [0, 0.9, -3.7]] },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'palm', x: -4.2, y: 0.4, z: -5.4, scale: 1.2, variant: 2 },
      { type: 'palm', x: 4.3, y: 0.4, z: -4.5, scale: 1.05, variant: 0 },
      { type: 'palm', x: 3.8, y: -0.05, z: 3.9, scale: 0.95, variant: 1 },
      { type: 'skullRock', x: -4.2, y: 0.25, z: -1.4, scale: 1.0, rot: 0.8 },
      { type: 'barrel', x: 4.1, y: 0.25, z: -0.8, scale: 1.0 },
      { type: 'torch', x: -3.6, y: 0.45, z: -6.1, scale: 0.9 },
      { type: 'torch', x: 3.6, y: 0.45, z: -6.1, scale: 0.9 },
    ],
  },

  // =========================================================================
  // HOLE 4: Walk the Plank (Par 4) — Ship gangplank + 6-gem hidden cup island
  // =========================================================================
  {
    id: 4,
    name: 'Walk the Plank',
    par: 4,
    hint: 'Cross the ship plank and collect all 6 gems to reveal the hidden cup!',
    hiddenCup: true,
    tee: { x: 0, y: 0, z: 5.1 },
    cup: { x: 0, y: 0, z: -5.2, radius: 0.36 },
    gems: [
      { x: -1.7, y: 0, z: -3.7, r: 0.34, color: '#ff4d6d' },
      { x: 1.7, y: 0, z: -3.7, r: 0.34, color: '#4cc9f0' },
      { x: -1.9, y: 0, z: -5.1, r: 0.34, color: '#2ec4b6' },
      { x: 1.9, y: 0, z: -5.1, r: 0.34, color: '#ffd166' },
      { x: -1.4, y: 0, z: -6.3, r: 0.34, color: '#c77dff' },
      { x: 1.4, y: 0, z: -6.3, r: 0.34, color: '#ff9f1c' },
    ],
    camera: { yaw: 0.28, pitch: 0.72, distance: 16.5, target: [0, 0.1, -0.2] },
    island: { cx: 0, cz: -0.2, rx: 6.3, rz: 9.1, baseY: -0.78 },
    surfaces: [
      { type: 'water', x: 0, z: 0.2, w: 9.6, d: 6.2, y0: -0.52, y1: -0.52 },
      { type: 'green', x: 0, z: 4.8, w: 4.8, d: 3.4, y0: 0, y1: 0 },
      { type: 'wood', x: 0, z: 0.2, w: 2.2, d: 6.0, y0: 0, y1: 0 },
      { type: 'boost', x: 0, z: 1.7, w: 1.4, d: 1.7, y0: 0, y1: 0, boostDir: [0, -1], boostForce: 9.5 },
      { type: 'green', x: 0, z: -4.9, w: 5.6, d: 4.6, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.4, z1: 6.5, x2: 2.4, z2: 6.5, y: 0 },
      { x1: -2.4, z1: 6.5, x2: -2.4, z2: 3.1, y: 0 },
      { x1: 2.4, z1: 6.5, x2: 2.4, z2: 3.1, y: 0 },
      { x1: -2.4, z1: 3.1, x2: -1.1, z2: 3.1, y: 0 },
      { x1: 2.4, z1: 3.1, x2: 1.1, z2: 3.1, y: 0 },
      { x1: -1.1, z1: 3.1, x2: -1.1, z2: 1.1, y: 0, h: 0.34 },
      { x1: 1.1, z1: 3.1, x2: 1.1, z2: 1.1, y: 0, h: 0.34 },
      { x1: -1.1, z1: -1.0, x2: -1.1, z2: -2.6, y: 0, h: 0.34 },
      { x1: 1.1, z1: -1.0, x2: 1.1, z2: -2.6, y: 0, h: 0.34 },
      { x1: -2.8, z1: -2.6, x2: -1.1, z2: -2.6, y: 0 },
      { x1: 2.8, z1: -2.6, x2: 1.1, z2: -2.6, y: 0 },
      { x1: -2.8, z1: -2.6, x2: -2.8, z2: -7.2, y: 0 },
      { x1: 2.8, z1: -2.6, x2: 2.8, z2: -7.2, y: 0 },
      { x1: -2.8, z1: -7.2, x2: 2.8, z2: -7.2, y: 0 },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'palm', x: -4.1, y: -0.1, z: -5.8, scale: 1.15, variant: 0 },
      { type: 'palm', x: 4.1, y: -0.1, z: -4.4, scale: 1.0, variant: 2 },
      { type: 'shipwreck', x: -3.7, y: -0.55, z: 0.3, scale: 1.0, rot: 0.6 },
      { type: 'skullRock', x: 3.6, y: -0.48, z: -0.5, scale: 1.1, rot: -0.8 },
      { type: 'cannon', x: -3.7, y: -0.12, z: 4.9, scale: 1.0, rot: 0.5 },
      { type: 'barrel', x: 3.5, y: -0.12, z: 5.1, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 5: Galleon Mill (Par 3) — Pirate Fort Windmill straddling the ramp
  // =========================================================================
  {
    id: 5,
    name: 'Galleon Mill',
    par: 3,
    hint: 'Hit the glowing chest for a Cannon Ball — or time the spinning mill sails!',
    tee: { x: 0, y: 0, z: 4.9 },
    cup: { x: 0, y: 0.75, z: -4.6, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.68, distance: 15.8, target: [0, 0.55, -0.3] },
    island: { cx: 0, cz: -0.2, rx: 5.4, rz: 8.3, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 4.2, w: 4.8, d: 4.4, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: 0.5, w: 4.8, d: 3.0, y0: 0.75, y1: 0, slopeAxis: 'z' },
      { type: 'green', x: 0, z: -3.6, w: 5.2, d: 5.2, y0: 0.75, y1: 0.75 },
    ],
    walls: [
      { x1: -2.4, z1: 6.4, x2: 2.4, z2: 6.4, y: 0 },
      { x1: -2.4, z1: 6.4, x2: -2.4, z2: 2.0, y: 0 },
      { x1: 2.4, z1: 6.4, x2: 2.4, z2: 2.0, y: 0 },
      { x1: -2.4, z1: 2.0, x2: -2.4, z2: -1.0, y: 0, h: 1.25 },
      { x1: 2.4, z1: 2.0, x2: 2.4, z2: -1.0, y: 0, h: 1.25 },
      { x1: -2.6, z1: -1.0, x2: -0.95, z2: -1.0, y: 0.75, h: 1.2 },
      { x1: 2.6, z1: -1.0, x2: 0.95, z2: -1.0, y: 0.75, h: 1.2 },
      { x1: -2.6, z1: -1.0, x2: -2.6, z2: -6.2, y: 0.75 },
      { x1: 2.6, z1: -1.0, x2: 2.6, z2: -6.2, y: 0.75 },
      { x1: -2.6, z1: -6.2, x2: 2.6, z2: -6.2, y: 0.75 },
    ],
    bumpers: [],
    chests: [
      { x: 1.55, y: 0, z: 3.1, r: 0.52, item: 'cannon', rot: -0.45 },
    ],
    movers: [
      {
        kind: 'windmill',
        x: 0,
        y: 0.75,
        z: -0.85,
        hubHeight: 1.55,
        bladeLen: 1.48,
        bladeWidth: 0.34,
        omega: 1.15,
      },
    ],
    scenery: [
      { type: 'palm', x: -4.0, y: 0.3, z: -4.2, scale: 1.2, variant: 1 },
      { type: 'palm', x: 4.0, y: 0.3, z: -5.0, scale: 1.1, variant: 0 },
      { type: 'cannon', x: -3.6, y: -0.05, z: 3.8, scale: 1.0, rot: 0.6 },
      { type: 'barrel', x: 3.6, y: -0.05, z: 4.4, scale: 1.05 },
      { type: 'torch', x: -3.2, y: 0.55, z: -1.3, scale: 0.95 },
      { type: 'torch', x: 3.2, y: 0.55, z: -1.3, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 6: Powder Keg Alley (Par 3) — Bouncy rum-barrel bumpers & fort walls
  // =========================================================================
  {
    id: 6,
    name: 'Powder Keg Alley',
    par: 3,
    hint: 'Hit a glowing Fuse Keg (or use a Cannon Ball) to blast open the Cracked Wall!',
    tee: { x: 0, y: 0, z: 4.5 },
    cup: { x: 0, y: 0, z: -4.4, radius: 0.36 },
    camera: { yaw: 0.18, pitch: 0.76, distance: 16.0, target: [0, 0.2, 0] },
    island: { cx: 0, cz: 0, rx: 5.9, rz: 7.9, baseY: -0.22 },
    surfaces: [
      {
        type: 'green',
        x: 0,
        z: 0,
        w: 7.4,
        d: 11.4,
        y0: 0,
        y1: 0,
        poly: [
          [-2.2, 5.7],
          [2.2, 5.7],
          [3.7, 4.0],
          [3.7, -4.0],
          [2.0, -5.7],
          [-2.0, -5.7],
          [-3.7, -4.0],
          [-3.7, 4.0],
        ],
      },
      { type: 'fast', x: 0, z: -0.2, w: 4.6, d: 5.2, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.2, z1: 5.7, x2: 2.2, z2: 5.7, y: 0 },
      { x1: -3.7, z1: 4.0, x2: -2.2, z2: 5.7, y: 0, bouncy: true },
      { x1: 3.7, z1: 4.0, x2: 2.2, z2: 5.7, y: 0, bouncy: true },
      { x1: -3.7, z1: 4.0, x2: -3.7, z2: -4.0, y: 0 },
      { x1: 3.7, z1: 4.0, x2: 3.7, z2: -4.0, y: 0 },
      { x1: -3.7, z1: -4.0, x2: -2.0, z2: -5.7, y: 0, bouncy: true },
      { x1: 3.7, z1: -4.0, x2: 2.0, z2: -5.7, y: 0, bouncy: true },
      { x1: -2.0, z1: -5.7, x2: 2.0, z2: -5.7, y: 0 },
    ],
    bumpers: [
      { x: -1.65, y: 0, z: 1.5, r: 0.46, bounce: 1.32 },
      { x: 1.65, y: 0, z: 1.5, r: 0.46, bounce: 1.32 },
      { x: 0, y: 0, z: -0.25, r: 0.54, bounce: 1.38 },
    ],
    puzzleGates: [
      { id: 'h6_cracked', kind: 'crackedWall', x1: -3.55, z1: -3.3, x2: 3.55, z2: -3.3, y: 0, h: 0.72 },
    ],
    puzzleNodes: [
      {
        kind: 'fuseKeg',
        x: -1.75,
        y: 0,
        z: -2.2,
        r: 0.48,
        action: { openGateIds: ['h6_cracked'], wallShatter: true, message: '💥 Fuse Keg Detonated! Cracked Wall Shattered!' },
      },
      {
        kind: 'fuseKeg',
        x: 1.75,
        y: 0,
        z: -2.2,
        r: 0.48,
        action: { openGateIds: ['h6_cracked'], wallShatter: true, message: '💥 Fuse Keg Detonated! Cracked Wall Shattered!' },
      },
    ],
    runeLines: [
      { color: '#fb923c', points: [[-1.75, 0, -2.2], [-1.75, 0, -3.3], [0, 0, -3.3]] },
      { color: '#fb923c', points: [[1.75, 0, -2.2], [1.75, 0, -3.3], [0, 0, -3.3]] },
    ],
    movers: [],
    scenery: [
      { type: 'palm', x: -4.6, y: -0.1, z: -4.6, scale: 1.15, variant: 0 },
      { type: 'palm', x: 4.6, y: -0.1, z: -4.4, scale: 1.05, variant: 2 },
      { type: 'cannon', x: -4.7, y: -0.1, z: 0.0, scale: 1.05, rot: 1.5 },
      { type: 'cannon', x: 4.7, y: -0.1, z: 0.0, scale: 1.05, rot: -1.5 },
      { type: 'barrel', x: -4.5, y: -0.1, z: 4.3, scale: 1.05 },
    ],
  },

  // =========================================================================
  // HOLE 7: Portcullis Passage (Par 3) — S-curve canyon with twin iron gates
  // =========================================================================
  {
    id: 7,
    name: 'Portcullis Passage',
    par: 3,
    hint: 'Strike the Crystal Switches to flip the Blue & Red Portcullis Gates!',
    tee: { x: -3.0, y: 0, z: 4.4 },
    cup: { x: 3.0, y: 0, z: -4.4, radius: 0.36 },
    camera: { yaw: 0.22, pitch: 0.76, distance: 16.5, target: [0, 0.2, 0] },
    island: { cx: 0, cz: 0, rx: 6.5, rz: 8.1, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: -1.3, z: 4.4, w: 6.0, d: 3.2, y0: 0, y1: 0 },
      { type: 'wood', x: 0.0, z: 0.0, w: 3.4, d: 6.0, y0: 0, y1: 0 },
      { type: 'green', x: 1.3, z: -4.4, w: 6.0, d: 3.2, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -4.3, z1: 6.0, x2: 1.7, z2: 6.0, y: 0 },
      { x1: -4.3, z1: 6.0, x2: -4.3, z2: 2.8, y: 0 },
      { x1: -4.3, z1: 2.8, x2: -1.7, z2: 2.8, y: 0 },
      { x1: 1.7, z1: 6.0, x2: 1.7, z2: -2.8, y: 0 },
      { x1: -1.7, z1: 2.8, x2: -1.7, z2: -6.0, y: 0 },
      { x1: -1.7, z1: -6.0, x2: 4.3, z2: -6.0, y: 0 },
      { x1: 4.3, z1: -6.0, x2: 4.3, z2: -2.8, y: 0 },
      { x1: 4.3, z1: -2.8, x2: 1.7, z2: -2.8, y: 0 },
    ],
    bumpers: [
      { x: 0.9, y: 0, z: 5.1, r: 0.38, bounce: 1.18 },
      { x: -0.9, y: 0, z: -5.1, r: 0.38, bounce: 1.18 },
    ],
    puzzleNodes: [
      { kind: 'crystalSwitch', x: -1.1, y: 0, z: 3.45, r: 0.42 },
      { kind: 'crystalSwitch', x: 1.15, y: 0, z: 0.0, r: 0.42 },
    ],
    runeLines: [
      { color: '#38bdf8', points: [[-1.1, 0, 3.45], [0, 0, 3.45], [0, 0, 1.25]] },
      { color: '#f43f5e', points: [[1.15, 0, 0.0], [0, 0, 0.0], [0, 0, -1.25]] },
    ],
    movers: [
      {
        kind: 'gate',
        crystalColor: 'blue',
        x1: -0.85,
        z1: 1.25,
        x2: 0.85,
        z2: 1.25,
        y: 0,
        w: 1.35,
        d: 0.38,
        h: 0.56,
        freq: 1.35,
        phase: 0,
      },
      {
        kind: 'gate',
        crystalColor: 'red',
        x1: -0.85,
        z1: -1.25,
        x2: 0.85,
        z2: -1.25,
        y: 0,
        w: 1.35,
        d: 0.38,
        h: 0.56,
        freq: 1.35,
        phase: Math.PI,
      },
    ],
    scenery: [
      { type: 'palm', x: -3.7, y: -0.1, z: -1.6, scale: 1.2, variant: 2 },
      { type: 'palm', x: 3.7, y: -0.1, z: 1.8, scale: 1.15, variant: 0 },
      { type: 'skullRock', x: -3.6, y: -0.15, z: -4.2, scale: 1.1, rot: 0.6 },
      { type: 'torch', x: -2.4, y: -0.05, z: 0.0, scale: 0.95 },
      { type: 'torch', x: 2.4, y: -0.05, z: 0.0, scale: 0.95 },
      { type: 'barrel', x: 3.4, y: -0.1, z: 4.1, scale: 1.05 },
      { type: 'anchor', x: -3.6, y: -0.1, z: 0.8, scale: 1.0, rot: -0.5 },
    ],
  },

  // =========================================================================
  // HOLE 8: Cannonball Leap (Par 4) — Turbo ramp over lagoon + safe gangplank
  // =========================================================================
  {
    id: 8,
    name: 'Cannonball Leap',
    par: 4,
    hint: 'Blast up the cursed-gold ramp to leap the lagoon — or take the side plank!',
    tee: { x: 0, y: 0, z: 5.2 },
    cup: { x: -0.3, y: 0.5, z: -5.1, radius: 0.36 },
    camera: { yaw: 0.34, pitch: 0.68, distance: 17.5, target: [0.4, 0.3, -0.3] },
    island: { cx: 0.4, cz: -0.2, rx: 6.9, rz: 9.3, baseY: -0.78 },
    surfaces: [
      { type: 'water', x: 0.2, z: -0.3, w: 10.2, d: 6.6, y0: -0.52, y1: -0.52 },
      { type: 'green', x: 0.6, z: 5.0, w: 6.4, d: 3.6, y0: 0, y1: 0 },
      { type: 'green', x: -0.4, z: 1.8, w: 2.6, d: 2.8, y0: 1.12, y1: 0, slopeAxis: 'z' },
      {
        type: 'boost',
        x: -0.4,
        z: 1.9,
        w: 1.8,
        d: 2.0,
        y0: 1.0,
        y1: 0.2,
        slopeAxis: 'z',
        boostDir: [0, -1],
        boostForce: 17.5,
      },
      { type: 'wood', x: 2.95, z: 0.7, w: 1.7, d: 5.0, y0: 0.5, y1: 0.0, slopeAxis: 'z' },
      { type: 'green', x: 0.6, z: -4.4, w: 6.4, d: 5.2, y0: 0.5, y1: 0.5 },
      { type: 'sand', x: -1.7, z: -3.2, w: 1.6, d: 2.0, y0: 0.5, y1: 0.5 },
    ],
    walls: [
      { x1: -2.6, z1: 6.8, x2: 3.8, z2: 6.8, y: 0 },
      { x1: -2.6, z1: 6.8, x2: -2.6, z2: 3.2, y: 0 },
      { x1: 3.8, z1: 6.8, x2: 3.8, z2: 3.2, y: 0 },
      { x1: -2.6, z1: 3.2, x2: -1.7, z2: 3.2, y: 0 },
      { x1: 0.9, z1: 3.2, x2: 2.1, z2: 3.2, y: 0 },
      { x1: -1.7, z1: 3.2, x2: -1.7, z2: 0.4, y: 0, h: 1.48 },
      { x1: 0.9, z1: 3.2, x2: 0.9, z2: 0.4, y: 0, h: 1.48 },
      { x1: 3.8, z1: 3.2, x2: 3.8, z2: -1.8, y: 0, h: 0.85 },
      { x1: -2.6, z1: -1.8, x2: -2.6, z2: -7.0, y: 0.5 },
      { x1: 3.8, z1: -1.8, x2: 3.8, z2: -7.0, y: 0.5 },
      { x1: -2.6, z1: -7.0, x2: 3.8, z2: -7.0, y: 0.5 },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'palm', x: -4.2, y: 0.1, z: -5.8, scale: 1.2, variant: 1 },
      { type: 'palm', x: 5.0, y: 0.1, z: -5.2, scale: 1.1, variant: 0 },
      { type: 'cannon', x: -3.7, y: -0.05, z: 4.8, scale: 1.15, rot: 2.9 },
      { type: 'shipwreck', x: -3.9, y: -0.55, z: -0.4, scale: 1.05, rot: 0.9 },
      { type: 'torch', x: -3.2, y: 0.3, z: -2.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 9: Capstan Courtyard (Par 6) — Front-9 Finale with fire-pit torches
  // =========================================================================
  {
    id: 9,
    name: 'Capstan Courtyard',
    par: 5,
    hint: 'Roll through the fire pit to ignite your ball, then light both unlit torches!',
    tee: { x: -3.2, y: 0, z: 5.4 },
    cup: { x: 2.3, y: 0.1, z: -7.6, radius: 0.36 },
    camera: { yaw: 0.3, pitch: 0.72, distance: 18.8, target: [-0.3, 0.35, -1.2] },
    island: { cx: -0.2, cz: -1.3, rx: 7.5, rz: 10.7, baseY: -0.78 },
    surfaces: [
      { type: 'water', x: -1.8, z: -5.8, w: 6.0, d: 5.2, y0: -0.52, y1: -0.52 },
      { type: 'green', x: -3.2, z: 5.0, w: 3.8, d: 3.4, y0: 0, y1: 0 },
      { type: 'green', x: -3.2, z: 2.1, w: 3.8, d: 2.4, y0: 0.7, y1: 0, slopeAxis: 'z' },
      { type: 'green', x: -0.6, z: -1.5, w: 9.0, d: 4.8, y0: 0.7, y1: 0.7 },
      { type: 'sand', x: -0.2, z: 0.0, w: 2.1, d: 1.6, y0: 0.7, y1: 0.7 },
      { type: 'wood', x: 2.3, z: -5.0, w: 2.8, d: 2.2, y0: 0.1, y1: 0.7, slopeAxis: 'z' },
      { type: 'green', x: 2.3, z: -7.7, w: 4.6, d: 3.4, y0: 0.1, y1: 0.1 },
    ],
    walls: [
      { x1: -5.1, z1: 6.7, x2: -1.3, z2: 6.7, y: 0 },
      { x1: -5.1, z1: 6.7, x2: -5.1, z2: 3.3, y: 0 },
      { x1: -1.3, z1: 6.7, x2: -1.3, z2: 3.3, y: 0 },
      { x1: -5.1, z1: 3.3, x2: -5.1, z2: 0.9, y: 0, h: 1.15 },
      { x1: -1.3, z1: 3.3, x2: -1.3, z2: 0.9, y: 0, h: 1.15 },
      { x1: -5.1, z1: 0.9, x2: -5.1, z2: -2.3, y: 0.7 },
      { x1: -5.1, z1: -2.3, x2: -3.5, z2: -3.9, y: 0.7, bouncy: true },
      { x1: -3.5, z1: -3.9, x2: 0.9, z2: -3.9, y: 0.7 },
      { x1: -1.3, z1: 0.9, x2: 3.9, z2: 0.9, y: 0.7 },
      { x1: 3.9, z1: 0.9, x2: 3.9, z2: -3.9, y: 0.7 },
      { x1: 3.9, z1: -3.9, x2: 3.7, z2: -3.9, y: 0.7 },
      { x1: 0.9, z1: -3.9, x2: 0.9, z2: -6.1, y: 0.1, h: 0.95 },
      { x1: 3.7, z1: -3.9, x2: 3.7, z2: -6.1, y: 0.1, h: 0.95 },
      { x1: 0.0, z1: -6.0, x2: 0.9, z2: -6.0, y: 0.1 },
      { x1: 3.7, z1: -6.0, x2: 4.6, z2: -6.0, y: 0.1 },
      { x1: 0.0, z1: -6.0, x2: 0.0, z2: -9.4, y: 0.1 },
      { x1: 4.6, z1: -6.0, x2: 4.6, z2: -9.4, y: 0.1 },
      { x1: 0.0, z1: -9.4, x2: 4.6, z2: -9.4, y: 0.1 },
    ],
    bumpers: [
      { x: 2.3, y: 0.7, z: -1.6, r: 0.44, bounce: 1.22 },
    ],
    puzzleGates: [
      { id: 'h9_barrier', kind: 'barrier', x1: 0.95, z1: -6.0, x2: 3.65, z2: -6.0, y: 0.1, h: 0.68 },
    ],
    puzzleNodes: [
      { kind: 'firePit', x: -0.2, y: 0.7, z: -2.55, r: 0.68 },
      {
        kind: 'brazier',
        x: 2.85,
        y: 0.7,
        z: -0.35,
        r: 0.55,
        lit: false,
        group: 'h9_fire',
        action: { openGateIds: ['h9_barrier'], message: '🔥 All Torches Lit! Treasure Gate Opened!' },
      },
      {
        kind: 'brazier',
        x: 2.85,
        y: 0.7,
        z: -2.9,
        r: 0.55,
        lit: false,
        group: 'h9_fire',
        action: { openGateIds: ['h9_barrier'], message: '🔥 All Torches Lit! Treasure Gate Opened!' },
      },
    ],
    runeLines: [
      { color: '#ff922b', points: [[2.85, 0.7, -0.35], [2.3, 0.7, -3.9], [2.3, 0.1, -6.0]] },
      { color: '#ff922b', points: [[2.85, 0.7, -2.9], [2.3, 0.7, -3.9]] },
    ],
    movers: [
      {
        kind: 'turnstile',
        x: -2.1,
        y: 0.7,
        z: -1.6,
        len: 1.55,
        thick: 0.28,
        h: 0.55,
        omega: 1.1,
      },
    ],
    scenery: [
      { type: 'palm', x: 1.4, y: -0.05, z: 3.8, scale: 1.25, variant: 0 },
      { type: 'palm', x: 5.6, y: -0.05, z: -8.2, scale: 1.1, variant: 1 },
      { type: 'skullRock', x: -3.2, y: -0.42, z: -6.4, scale: 1.25, rot: 0.5 },
      { type: 'cannon', x: -5.8, y: 0.2, z: -4.2, scale: 1.1, rot: 0.8 },
      { type: 'barrel', x: 5.1, y: 0.25, z: -1.4, scale: 1.05 },
      { type: 'torch', x: -0.5, y: 0.05, z: -9.0, scale: 0.95 },
      { type: 'torch', x: 5.1, y: 0.05, z: -9.0, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 10: Anchor's Away (Par 3) — Back-9 opener with swinging ship anchor
  // =========================================================================
  {
    id: 10,
    name: "Anchor's Away",
    par: 3,
    hint: 'Time your drive under the swinging iron ship anchor!',
    tee: { x: 0, y: 0, z: 4.9 },
    cup: { x: 0, y: 0, z: -4.8, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.7, distance: 15.8, target: [0, 0.35, -0.1] },
    island: { cx: 0, cz: 0, rx: 5.4, rz: 8.4, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 4.4, w: 4.8, d: 3.6, y0: 0, y1: 0 },
      { type: 'wood', x: 0, z: 0.4, w: 4.4, d: 4.4, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -4.0, w: 5.6, d: 4.4, y0: 0, y1: 0 },
      { type: 'sand', x: -1.95, z: -3.5, w: 1.4, d: 2.2, y0: 0, y1: 0 },
      { type: 'sand', x: 1.95, z: -3.5, w: 1.4, d: 2.2, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.4, z1: 6.2, x2: 2.4, z2: 6.2, y: 0 },
      { x1: -2.4, z1: 6.2, x2: -2.4, z2: 2.6, y: 0 },
      { x1: 2.4, z1: 6.2, x2: 2.4, z2: 2.6, y: 0 },
      { x1: -2.4, z1: 2.6, x2: -2.2, z2: 2.6, y: 0 },
      { x1: 2.4, z1: 2.6, x2: 2.2, z2: 2.6, y: 0 },
      { x1: -2.2, z1: 2.6, x2: -2.2, z2: -1.8, y: 0 },
      { x1: 2.2, z1: 2.6, x2: 2.2, z2: -1.8, y: 0 },
      { x1: -2.2, z1: -1.8, x2: -2.8, z2: -1.8, y: 0 },
      { x1: 2.2, z1: -1.8, x2: 2.8, z2: -1.8, y: 0 },
      { x1: -2.8, z1: -1.8, x2: -2.8, z2: -6.2, y: 0 },
      { x1: 2.8, z1: -1.8, x2: 2.8, z2: -6.2, y: 0 },
      { x1: -2.8, z1: -6.2, x2: 2.8, z2: -6.2, y: 0 },
    ],
    bumpers: [],
    movers: [
      {
        kind: 'pendulum',
        x: 0,
        y: 0,
        z: 0.4,
        axis: 'x',
        pivotHeight: 2.65,
        armLen: 2.38,
        bobRadius: 0.44,
        maxAngle: 0.85,
        freq: 1.55,
        phase: 0,
        frameSpan: 2.35,
      },
    ],
    scenery: [
      { type: 'palm', x: -3.9, y: -0.1, z: -4.8, scale: 1.2, variant: 0 },
      { type: 'palm', x: 3.9, y: -0.1, z: -4.6, scale: 1.1, variant: 2 },
      { type: 'anchor', x: -3.4, y: -0.1, z: 3.8, scale: 1.15, rot: 0.5 },
      { type: 'barrel', x: 3.4, y: -0.1, z: 4.2, scale: 1.05 },
      { type: 'torch', x: -3.2, y: -0.05, z: -5.9, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 11: Ricochet Brig (Par 4) — Z-corridor with 45° bouncy powder banks
  // =========================================================================
  {
    id: 11,
    name: 'Ricochet Brig',
    par: 4,
    hint: 'Bank off the 45° crimson wall to strike the Golden Eye Switch and lower the brig gate!',
    tee: { x: 2.8, y: 0, z: 4.8 },
    cup: { x: -2.8, y: 0, z: -4.8, radius: 0.36 },
    camera: { yaw: -0.22, pitch: 0.76, distance: 16.8, target: [0, 0.2, 0] },
    island: { cx: 0, cz: 0, rx: 6.8, rz: 8.2, baseY: -0.22 },
    surfaces: [
      {
        type: 'green',
        x: 0,
        z: 0,
        w: 9.0,
        d: 12.4,
        y0: 0,
        y1: 0,
        poly: [
          [1.1, 6.2],
          [4.5, 6.2],
          [4.5, 0.1],
          [2.7, -1.7],
          [-1.1, -1.7],
          [-1.1, -6.2],
          [-4.5, -6.2],
          [-4.5, -0.1],
          [-2.7, 1.7],
          [1.1, 1.7],
        ],
      },
      { type: 'fast', x: 0, z: 0, w: 5.0, d: 2.6, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: 1.1, z1: 6.2, x2: 4.5, z2: 6.2, y: 0 },
      { x1: 4.5, z1: 6.2, x2: 4.5, z2: 0.1, y: 0 },
      { x1: 4.5, z1: 0.1, x2: 2.7, z2: -1.7, y: 0, bouncy: true },
      { x1: 2.7, z1: -1.7, x2: -1.1, z2: -1.7, y: 0 },
      { x1: -1.1, z1: -1.7, x2: -1.1, z2: -6.2, y: 0 },
      { x1: -1.1, z1: -6.2, x2: -4.5, z2: -6.2, y: 0 },
      { x1: -4.5, z1: -6.2, x2: -4.5, z2: -0.1, y: 0 },
      { x1: -4.5, z1: -0.1, x2: -2.7, z2: 1.7, y: 0, bouncy: true },
      { x1: -2.7, z1: 1.7, x2: 1.1, z2: 1.7, y: 0 },
      { x1: 1.1, z1: 1.7, x2: 1.1, z2: 6.2, y: 0 },
    ],
    bumpers: [
      { x: 0.7, y: 0, z: -0.55, r: 0.4, bounce: 1.25 },
      { x: -0.7, y: 0, z: 0.55, r: 0.4, bounce: 1.25 },
    ],
    chests: [
      { x: 3.6, y: 0, z: 2.0, r: 0.52, item: 'magic', rot: -0.5 },
    ],
    puzzleGates: [
      { id: 'h11_eye_gate', kind: 'barrier', x1: -4.45, z1: -2.8, x2: -1.15, z2: -2.8, y: 0, h: 0.68 },
    ],
    puzzleNodes: [
      {
        kind: 'eyeSwitch',
        x: 2.35,
        y: 0,
        z: -1.05,
        r: 0.48,
        action: { openGateIds: ['h11_eye_gate'], message: '👁️ Golden Eye Struck! Brig Gate Lowered!' },
      },
    ],
    runeLines: [
      { color: '#fbbf24', points: [[2.35, 0, -1.05], [-2.8, 0, -1.05], [-2.8, 0, -2.8]] },
    ],
    movers: [],
    scenery: [
      { type: 'palm', x: -3.2, y: -0.1, z: 4.2, scale: 1.2, variant: 1 },
      { type: 'palm', x: 3.3, y: -0.1, z: -4.2, scale: 1.15, variant: 0 },
      { type: 'cannon', x: -1.6, y: -0.1, z: 3.8, scale: 1.05, rot: 0.4 },
      { type: 'skullRock', x: 4.9, y: -0.15, z: -3.0, scale: 1.0, rot: -1.0 },
      { type: 'barrel', x: -4.9, y: -0.12, z: 3.1, scale: 1.0 },
      { type: 'torch', x: 0.3, y: -0.1, z: 4.6, scale: 0.9 },
      { type: 'torch', x: -0.3, y: -0.1, z: -4.6, scale: 0.9 },
    ],
  },

  // =========================================================================
  // HOLE 12: Dead Man's Split (Par 4) — Twin forked gangplanks over lagoon
  // =========================================================================
  {
    id: 12,
    name: "Dead Man's Split",
    par: 4,
    hint: 'Risk the narrow left boost plank at the flag, or time the right gate!',
    tee: { x: 0, y: 0, z: 5.2 },
    cup: { x: -1.6, y: 0, z: -5.4, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 17.2, target: [0, 0.1, -0.2] },
    island: { cx: 0, cz: -0.1, rx: 6.8, rz: 9.4, baseY: -0.78 },
    surfaces: [
      { type: 'water', x: 0, z: 0.0, w: 10.6, d: 6.4, y0: -0.52, y1: -0.52 },
      { type: 'green', x: 0, z: 5.0, w: 6.6, d: 3.6, y0: 0, y1: 0 },
      // Left daring boost plank
      { type: 'wood', x: -2.1, z: 0.0, w: 1.7, d: 6.6, y0: 0, y1: 0 },
      { type: 'boost', x: -2.1, z: 1.2, w: 1.15, d: 2.2, y0: 0, y1: 0, boostDir: [0, -1], boostForce: 11.5 },
      // Right wider gated plank
      { type: 'wood', x: 2.0, z: 0.0, w: 2.4, d: 6.6, y0: 0, y1: 0 },
      // Landing green
      { type: 'green', x: 0, z: -5.1, w: 6.6, d: 3.8, y0: 0, y1: 0 },
    ],
    walls: [
      // Tee island
      { x1: -3.3, z1: 6.8, x2: 3.3, z2: 6.8, y: 0 },
      { x1: -3.3, z1: 6.8, x2: -3.3, z2: 3.2, y: 0 },
      { x1: 3.3, z1: 6.8, x2: 3.3, z2: 3.2, y: 0 },
      { x1: -3.3, z1: 3.2, x2: -2.95, z2: 3.2, y: 0 },
      { x1: -1.25, z1: 3.2, x2: 0.8, z2: 3.2, y: 0 },
      { x1: 3.2, z1: 3.2, x2: 3.3, z2: 3.2, y: 0 },
      // Left plank partial rails
      { x1: -2.95, z1: 3.2, x2: -2.95, z2: 1.2, y: 0, h: 0.34 },
      { x1: -2.95, z1: -1.2, x2: -2.95, z2: -3.2, y: 0, h: 0.34 },
      // Right plank rails
      { x1: 0.8, z1: 3.2, x2: 0.8, z2: -3.2, y: 0, h: 0.36 },
      { x1: 3.2, z1: 3.2, x2: 3.2, z2: -3.2, y: 0, h: 0.36 },
      // Landing green with bouncy bank on back-right
      { x1: -3.3, z1: -3.2, x2: -2.95, z2: -3.2, y: 0 },
      { x1: -1.25, z1: -3.2, x2: 0.8, z2: -3.2, y: 0 },
      { x1: 3.2, z1: -3.2, x2: 3.3, z2: -3.2, y: 0 },
      { x1: -3.3, z1: -3.2, x2: -3.3, z2: -7.0, y: 0 },
      { x1: -3.3, z1: -7.0, x2: 1.5, z2: -7.0, y: 0 },
      { x1: 1.5, z1: -7.0, x2: 3.3, z2: -5.2, y: 0, bouncy: true },
      { x1: 3.3, z1: -5.2, x2: 3.3, z2: -3.2, y: 0 },
    ],
    bumpers: [],
    chests: [
      { x: 2.1, y: 0, z: -4.4, r: 0.52, item: 'empty', rot: -0.55 },
    ],
    movers: [
      {
        kind: 'gate',
        x1: 1.38,
        z1: 0.0,
        x2: 2.62,
        z2: 0.0,
        y: 0,
        w: 0.96,
        d: 0.36,
        h: 0.52,
        freq: 1.4,
        phase: 0,
      },
    ],
    scenery: [
      { type: 'palm', x: -4.8, y: -0.1, z: -5.8, scale: 1.2, variant: 2 },
      { type: 'palm', x: 4.8, y: -0.1, z: 5.4, scale: 1.1, variant: 0 },
      { type: 'skullRock', x: -0.25, y: -0.45, z: 0.0, scale: 1.05, rot: 0.1 },
      { type: 'shipwreck', x: -4.7, y: -0.55, z: 0.4, scale: 1.0, rot: 0.7 },
      { type: 'barrel', x: -4.4, y: -0.1, z: 5.5, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 13: Crosswind Ramparts (Par 4) — Climb east + 4-arm spinning capstan
  // =========================================================================
  {
    id: 13,
    name: 'Crosswind Ramparts',
    par: 4,
    hint: 'Strike the Wind Vane on the east bastion to shift the gale & halt the 4-arm capstan!',
    tee: { x: -3.6, y: 0, z: 4.5 },
    cup: { x: -2.4, y: 0.75, z: -4.1, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.74, distance: 17.6, target: [0.4, 0.4, 0.2] },
    cameraIntro: {
      holdDuration: 1.0,
      twistDuration: 1.55,
      endYaw: -1.48,
      endPitch: 0.62,
      endDistance: 14.5,
    },
    island: { cx: 0.4, cz: 0.2, rx: 7.4, rz: 8.4, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: -3.6, z: 4.5, w: 3.4, d: 3.6, y0: 0, y1: 0 },
      { type: 'wood', x: -0.2, z: 4.5, w: 3.4, d: 3.6, y0: 0.0, y1: 0.75, slopeAxis: 'x' },
      { type: 'green', x: 3.5, z: 0.2, w: 4.0, d: 12.2, y0: 0.75, y1: 0.75 },
      { type: 'sand', x: 2.35, z: 1.3, w: 1.5, d: 2.4, y0: 0.75, y1: 0.75 },
      { type: 'green', x: -1.2, z: -4.1, w: 5.4, d: 3.6, y0: 0.75, y1: 0.75 },
    ],
    walls: [
      // Tee & X-ramp south/west/north walls
      { x1: -5.3, z1: 6.3, x2: -5.3, z2: 2.7, y: 0 },
      { x1: -5.3, z1: 6.3, x2: -1.9, z2: 6.3, y: 0 },
      { x1: -5.3, z1: 2.7, x2: -1.9, z2: 2.7, y: 0 },
      { x1: -1.9, z1: 6.3, x2: 1.5, z2: 6.3, y: 0, h: 1.25 },
      { x1: -1.9, z1: 2.7, x2: 1.5, z2: 2.7, y: 0, h: 1.25 },
      // East upper bastion with twin bouncy 45° corners
      { x1: 1.5, z1: 6.3, x2: 3.7, z2: 6.3, y: 0.75 },
      { x1: 3.7, z1: 6.3, x2: 5.5, z2: 4.5, y: 0.75, bouncy: true },
      { x1: 5.5, z1: 4.5, x2: 5.5, z2: -4.1, y: 0.75 },
      { x1: 5.5, z1: -4.1, x2: 3.7, z2: -5.9, y: 0.75, bouncy: true },
      { x1: 3.7, z1: -5.9, x2: -3.9, z2: -5.9, y: 0.75 },
      // Cup wing west & inner U walls
      { x1: -3.9, z1: -5.9, x2: -3.9, z2: -2.3, y: 0.75 },
      { x1: -3.9, z1: -2.3, x2: 1.5, z2: -2.3, y: 0.75 },
      { x1: 1.5, z1: -2.3, x2: 1.5, z2: 2.7, y: 0.75 },
    ],
    bumpers: [],
    puzzleNodes: [
      {
        kind: 'windVane',
        x: 4.55,
        y: 0.75,
        z: 3.6,
        r: 0.5,
        newWind: { x: -0.92, z: -0.38, mph: 14 },
        action: { freezeMoverIndices: [0], message: '🌬️ Wind Shifted! Tailwind & Capstan Halted!' },
      },
    ],
    runeLines: [
      { color: '#38bdf8', points: [[4.55, 0.75, 3.6], [4.55, 0.75, -1.6], [3.5, 0.75, -1.6]] },
    ],
    movers: [
      {
        kind: 'turnstile',
        x: 3.5,
        y: 0.75,
        z: -1.6,
        len: 1.55,
        thick: 0.24,
        h: 0.55,
        omega: 1.05,
        arms: 4,
      },
    ],
    scenery: [
      { type: 'palm', x: -1.4, y: 0.0, z: 0.2, scale: 1.25, variant: 1 },
      { type: 'cannon', x: -3.4, y: 0.0, z: 0.3, scale: 1.1, rot: 1.6 },
      { type: 'palm', x: 6.2, y: 0.25, z: -5.2, scale: 1.1, variant: 0 },
      { type: 'barrel', x: -4.8, y: 0.25, z: -4.8, scale: 1.05 },
      { type: 'torch', x: 6.0, y: 0.3, z: 0.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 14: Double-Deck Galleon (Par 3) — Multi-tier pirate ship decks
  // =========================================================================
  {
    id: 14,
    name: 'Double-Deck Galleon',
    par: 3,
    hint: 'Climb to the upper ship deck, dodge the kegs & gate, then drop to the bow!',
    tee: { x: 0, y: 0, z: 6.6 },
    cup: { x: 0, y: 0.15, z: -7.5, radius: 0.36 },
    camera: { yaw: 0.34, pitch: 0.68, distance: 19.2, target: [0, 0.4, -0.5] },
    island: { cx: 0, cz: -0.5, rx: 5.8, rz: 10.6, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 6.4, w: 4.8, d: 3.2, y0: 0, y1: 0 },
      { type: 'wood', x: 0, z: 3.6, w: 3.2, d: 2.4, y0: 0.85, y1: 0, slopeAxis: 'z' },
      { type: 'wood', x: 0, z: -0.2, w: 5.6, d: 5.2, y0: 0.85, y1: 0.85 },
      { type: 'wood', x: 0, z: -3.9, w: 3.0, d: 2.2, y0: 0.15, y1: 0.85, slopeAxis: 'z' },
      { type: 'green', x: 0, z: -7.1, w: 5.2, d: 4.2, y0: 0.15, y1: 0.15 },
    ],
    walls: [
      // Aft deck
      { x1: -2.4, z1: 8.0, x2: 2.4, z2: 8.0, y: 0 },
      { x1: -2.4, z1: 8.0, x2: -2.4, z2: 4.8, y: 0 },
      { x1: 2.4, z1: 8.0, x2: 2.4, z2: 4.8, y: 0 },
      { x1: -2.4, z1: 4.8, x2: -1.6, z2: 4.8, y: 0 },
      { x1: 2.4, z1: 4.8, x2: 1.6, z2: 4.8, y: 0 },
      // Uphill plank rails
      { x1: -1.6, z1: 4.8, x2: -1.6, z2: 2.4, y: 0, h: 1.32 },
      { x1: 1.6, z1: 4.8, x2: 1.6, z2: 2.4, y: 0, h: 1.32 },
      // Upper mid-deck
      { x1: -2.8, z1: 2.4, x2: -1.6, z2: 2.4, y: 0.85 },
      { x1: 2.8, z1: 2.4, x2: 1.6, z2: 2.4, y: 0.85 },
      { x1: -2.8, z1: 2.4, x2: -2.8, z2: -2.8, y: 0.85 },
      { x1: 2.8, z1: 2.4, x2: 2.8, z2: -2.8, y: 0.85 },
      { x1: -2.8, z1: -2.8, x2: -1.5, z2: -2.8, y: 0.85 },
      { x1: 2.8, z1: -2.8, x2: 1.5, z2: -2.8, y: 0.85 },
      // Downhill bow plank rails
      { x1: -1.5, z1: -2.8, x2: -1.5, z2: -5.0, y: 0.15, h: 1.18 },
      { x1: 1.5, z1: -2.8, x2: 1.5, z2: -5.0, y: 0.15, h: 1.18 },
      // Bow green
      { x1: -2.6, z1: -5.0, x2: -1.5, z2: -5.0, y: 0.15 },
      { x1: 2.6, z1: -5.0, x2: 1.5, z2: -5.0, y: 0.15 },
      { x1: -2.6, z1: -5.0, x2: -2.6, z2: -9.2, y: 0.15 },
      { x1: 2.6, z1: -5.0, x2: 2.6, z2: -9.2, y: 0.15 },
      { x1: -2.6, z1: -9.2, x2: 2.6, z2: -9.2, y: 0.15 },
    ],
    bumpers: [
      { x: -1.4, y: 0.85, z: 0.85, r: 0.44, bounce: 1.25 },
      { x: 1.4, y: 0.85, z: 0.85, r: 0.44, bounce: 1.25 },
    ],
    chests: [
      { x: 1.55, y: 0, z: 5.5, r: 0.52, item: 'empty', rot: -0.5 },
    ],
    movers: [
      {
        kind: 'gate',
        x1: -1.45,
        z1: -1.35,
        x2: 1.45,
        z2: -1.35,
        y: 0.85,
        w: 1.45,
        d: 0.36,
        h: 0.55,
        freq: 1.4,
        phase: 0,
      },
    ],
    scenery: [
      { type: 'shipwreck', x: -4.2, y: 0.25, z: -0.2, scale: 1.15, rot: 0.2 },
      { type: 'cannon', x: 4.1, y: 0.25, z: 0.4, scale: 1.1, rot: -1.5 },
      { type: 'cannon', x: 4.1, y: 0.25, z: -1.2, scale: 1.1, rot: -1.5 },
      { type: 'palm', x: -3.9, y: -0.1, z: -7.8, scale: 1.15, variant: 0 },
      { type: 'palm', x: 3.9, y: -0.1, z: 6.4, scale: 1.1, variant: 2 },
      { type: 'barrel', x: -3.7, y: -0.1, z: 6.4, scale: 1.05 },
    ],
  },

  // =========================================================================
  // HOLE 15: Twin Anchors (Par 4) — Counter-swinging anchor gauntlet
  // =========================================================================
  {
    id: 15,
    name: 'Twin Anchors',
    par: 4,
    cupSealed: true,
    hint: 'Ring the Brass Bells in order (I → II → III) to unseal the cup, then time the Twin Anchors!',
    tee: { x: 0, y: 0, z: 6.0 },
    cup: { x: 0, y: 0, z: -6.8, radius: 0.36 },
    camera: { yaw: 0.26, pitch: 0.7, distance: 18.6, target: [0, 0.35, -0.5] },
    island: { cx: 0, cz: -0.5, rx: 5.8, rz: 10.2, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 5.8, w: 5.0, d: 3.2, y0: 0, y1: 0 },
      { type: 'wood', x: 0, z: 0.2, w: 4.4, d: 8.0, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: 0.2, w: 2.0, d: 7.4, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -6.2, w: 6.4, d: 4.8, y0: 0, y1: 0 },
      { type: 'sand', x: -2.2, z: -5.1, w: 1.6, d: 2.0, y0: 0, y1: 0 },
      { type: 'sand', x: 2.2, z: -5.1, w: 1.6, d: 2.0, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.5, z1: 7.4, x2: 2.5, z2: 7.4, y: 0 },
      { x1: -2.5, z1: 7.4, x2: -2.5, z2: 4.2, y: 0 },
      { x1: 2.5, z1: 7.4, x2: 2.5, z2: 4.2, y: 0 },
      { x1: -2.5, z1: 4.2, x2: -2.2, z2: 4.2, y: 0 },
      { x1: 2.5, z1: 4.2, x2: 2.2, z2: 4.2, y: 0 },
      { x1: -2.2, z1: 4.2, x2: -2.2, z2: -3.8, y: 0 },
      { x1: 2.2, z1: 4.2, x2: 2.2, z2: -3.8, y: 0 },
      { x1: -2.2, z1: -3.8, x2: -3.2, z2: -3.8, y: 0 },
      { x1: 2.2, z1: -3.8, x2: 3.2, z2: -3.8, y: 0 },
      { x1: -3.2, z1: -3.8, x2: -3.2, z2: -8.6, y: 0 },
      { x1: 3.2, z1: -3.8, x2: 3.2, z2: -8.6, y: 0 },
      { x1: -3.2, z1: -8.6, x2: 3.2, z2: -8.6, y: 0 },
    ],
    bumpers: [
      { x: -1.05, y: 0, z: -5.3, r: 0.4, bounce: 1.25 },
      { x: 1.05, y: 0, z: -5.3, r: 0.4, bounce: 1.25 },
    ],
    puzzleNodes: [
      {
        kind: 'bell',
        x: -1.65,
        y: 0,
        z: 4.95,
        r: 0.44,
        order: 1,
        group: 'h15_bells',
        action: { unsealCup: true, message: '🔔 Melody Complete! Cup Unsealed!' },
      },
      {
        kind: 'bell',
        x: 1.65,
        y: 0,
        z: 4.95,
        r: 0.44,
        order: 2,
        group: 'h15_bells',
        action: { unsealCup: true, message: '🔔 Melody Complete! Cup Unsealed!' },
      },
      {
        kind: 'bell',
        x: -1.45,
        y: 0,
        z: 0.2,
        r: 0.44,
        order: 3,
        group: 'h15_bells',
        action: { unsealCup: true, message: '🔔 Melody Complete! Cup Unsealed!' },
      },
    ],
    runeLines: [
      { color: '#fbbf24', points: [[-1.65, 0, 4.95], [1.65, 0, 4.95], [-1.45, 0, 0.2], [0, 0, -1.6], [0, 0, -6.8]] },
    ],
    movers: [
      {
        kind: 'pendulum',
        x: 0,
        y: 0,
        z: 2.2,
        axis: 'x',
        pivotHeight: 2.6,
        armLen: 2.35,
        bobRadius: 0.46,
        maxAngle: 0.88,
        freq: 1.95,
        phase: 0,
        frameSpan: 2.35,
      },
      {
        kind: 'pendulum',
        x: 0,
        y: 0,
        z: -1.2,
        axis: 'x',
        pivotHeight: 2.6,
        armLen: 2.35,
        bobRadius: 0.46,
        maxAngle: 0.88,
        freq: 1.95,
        phase: Math.PI,
        frameSpan: 2.35,
      },
      {
        kind: 'pendulum',
        x: 0,
        y: 0,
        z: -3.5,
        axis: 'x',
        pivotHeight: 2.6,
        armLen: 2.35,
        bobRadius: 0.45,
        maxAngle: 0.86,
        freq: 2.05,
        phase: Math.PI * 0.5,
        frameSpan: 2.35,
      },
    ],
    scenery: [
      { type: 'palm', x: -4.2, y: -0.1, z: -7.4, scale: 1.2, variant: 1 },
      { type: 'palm', x: 4.2, y: -0.1, z: -7.0, scale: 1.1, variant: 0 },
      { type: 'anchor', x: -3.7, y: -0.1, z: 0.2, scale: 1.15, rot: 0.9 },
      { type: 'anchor', x: 3.7, y: -0.1, z: 0.2, scale: 1.15, rot: -0.9 },
      { type: 'torch', x: -3.5, y: -0.05, z: 4.8, scale: 0.95 },
      { type: 'torch', x: 3.5, y: -0.05, z: 4.8, scale: 0.95 },
      { type: 'skullRock', x: -4.1, y: -0.12, z: 6.2, scale: 1.0, rot: 0.7 },
    ],
  },

  // =========================================================================
  // HOLE 16: Skull Lagoon (Par 3) — Horseshoe bay with turbo lagoon leap!
  // =========================================================================
  {
    id: 16,
    name: 'Skull Lagoon',
    par: 3,
    hint: 'Launch straight across Skull Lagoon — or loop around the capstan boardwalk!',
    tee: { x: -2.4, y: 0, z: 5.0 },
    cup: { x: -2.4, y: 0, z: -5.4, radius: 0.36 },
    camera: { yaw: 0.32, pitch: 0.72, distance: 18.6, target: [0.2, 0.2, -0.2] },
    island: { cx: 0.2, cz: -0.2, rx: 7.4, rz: 9.6, baseY: -0.78 },
    surfaces: [
      { type: 'water', x: -0.6, z: -0.2, w: 6.6, d: 6.2, y0: -0.52, y1: -0.52 },
      // South tee & loop base
      { type: 'green', x: -0.2, z: 4.8, w: 9.6, d: 3.6, y0: 0, y1: 0 },
      // Turbo jump ramp across the lagoon!
      { type: 'green', x: -2.4, z: 1.7, w: 2.4, d: 2.6, y0: 1.05, y1: 0, slopeAxis: 'z' },
      {
        type: 'boost',
        x: -2.4,
        z: 1.8,
        w: 1.7,
        d: 2.0,
        y0: 0.95,
        y1: 0.15,
        slopeAxis: 'z',
        boostDir: [0, -1],
        boostForce: 17.0,
      },
      // East safe boardwalk around lagoon
      { type: 'wood', x: 3.2, z: 0.0, w: 3.2, d: 6.4, y0: 0, y1: 0 },
      // North treasure green (starts at z=-2.5 for clean lagoon landing!)
      { type: 'green', x: -0.2, z: -5.0, w: 9.6, d: 5.0, y0: 0, y1: 0 },
      { type: 'sand', x: 0.3, z: -4.2, w: 2.0, d: 2.2, y0: 0, y1: 0 },
      { type: 'sand', x: -2.4, z: -6.8, w: 3.2, d: 1.1, y0: 0, y1: 0 },
    ],
    walls: [
      // South outer walls
      { x1: -5.0, z1: 6.6, x2: 3.0, z2: 6.6, y: 0 },
      { x1: 3.0, z1: 6.6, x2: 4.8, z2: 4.8, y: 0, bouncy: true },
      { x1: -5.0, z1: 6.6, x2: -5.0, z2: 3.0, y: 0 },
      { x1: -5.0, z1: 3.0, x2: -3.6, z2: 3.0, y: 0 },
      { x1: -1.2, z1: 3.0, x2: 1.6, z2: 3.0, y: 0 },
      // Jump ramp side rails
      { x1: -3.6, z1: 3.0, x2: -3.6, z2: 0.4, y: 0, h: 1.42 },
      { x1: -1.2, z1: 3.0, x2: -1.2, z2: 0.4, y: 0, h: 1.42 },
      // East boardwalk walls
      { x1: 4.8, z1: 4.8, x2: 4.8, z2: -5.7, y: 0 },
      { x1: 1.6, z1: 3.0, x2: 1.6, z2: -2.5, y: 0 },
      // North green walls (front open over lagoon for jump landing!)
      { x1: 4.8, z1: -5.7, x2: 3.0, z2: -7.5, y: 0, bouncy: true },
      { x1: 3.0, z1: -7.5, x2: -5.0, z2: -7.5, y: 0 },
      { x1: -5.0, z1: -7.5, x2: -5.0, z2: -2.5, y: 0 },
    ],
    bumpers: [
      { x: -1.0, y: 0, z: -5.0, r: 0.42, bounce: 1.25 },
      { x: -3.8, y: 0, z: -4.4, r: 0.42, bounce: 1.25 },
    ],
    movers: [
      {
        kind: 'turnstile',
        x: 3.2,
        y: 0,
        z: 1.7,
        len: 1.25,
        thick: 0.24,
        h: 0.52,
        omega: -1.65,
      },
      {
        kind: 'turnstile',
        x: 3.2,
        y: 0,
        z: -0.9,
        len: 1.25,
        thick: 0.24,
        h: 0.52,
        omega: 1.75,
      },
      {
        kind: 'gate',
        x1: -4.0,
        z1: -3.6,
        x2: -0.8,
        z2: -3.6,
        y: 0,
        w: 1.45,
        d: 0.36,
        h: 0.55,
        freq: 1.75,
        phase: 0,
      },
    ],
    scenery: [
      { type: 'skullRock', x: 0.1, y: -0.45, z: -0.3, scale: 1.35, rot: -0.4 },
      { type: 'palm', x: -5.8, y: -0.1, z: -6.4, scale: 1.2, variant: 0 },
      { type: 'palm', x: 5.9, y: -0.1, z: -5.6, scale: 1.1, variant: 2 },
      { type: 'palm', x: -5.8, y: -0.1, z: 5.6, scale: 1.05, variant: 1 },
      { type: 'shipwreck', x: -5.4, y: -0.5, z: -0.5, scale: 1.05, rot: 0.5 },
      { type: 'torch', x: -4.4, y: -0.05, z: -2.9, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 17: Bastion Windmill (Par 4) — Triple Fortress Gauntlet before Hole 18!
  // =========================================================================
  {
    id: 17,
    name: 'Bastion Windmill',
    par: 4,
    hint: 'Slip past the portcullis to hit the Storm Conduit — or brave the windmill, lightning, and anchor!',
    tee: { x: 0, y: 0, z: 6.6 },
    cup: { x: 0, y: 0.8, z: -6.4, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.68, distance: 18.8, target: [0, 0.55, -0.4] },
    island: { cx: 0, cz: -0.2, rx: 5.8, rz: 10.2, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 5.2, w: 5.2, d: 5.6, y0: 0, y1: 0 },
      { type: 'wood', x: 0, z: 1.0, w: 4.8, d: 2.8, y0: 0.8, y1: 0, slopeAxis: 'z' },
      { type: 'green', x: 0, z: -4.2, w: 5.6, d: 7.6, y0: 0.8, y1: 0.8 },
      { type: 'sand', x: -1.9, z: -2.2, w: 1.5, d: 2.0, y0: 0.8, y1: 0.8 },
      { type: 'sand', x: 1.9, z: -2.2, w: 1.5, d: 2.0, y0: 0.8, y1: 0.8 },
    ],
    walls: [
      { x1: -2.6, z1: 8.0, x2: 2.6, z2: 8.0, y: 0 },
      { x1: -2.6, z1: 8.0, x2: -2.6, z2: 2.4, y: 0 },
      { x1: 2.6, z1: 8.0, x2: 2.6, z2: 2.4, y: 0 },
      { x1: -2.6, z1: 2.4, x2: -2.4, z2: 2.4, y: 0 },
      { x1: 2.6, z1: 2.4, x2: 2.4, z2: 2.4, y: 0 },
      { x1: -2.4, z1: 2.4, x2: -2.4, z2: -0.4, y: 0, h: 1.3 },
      { x1: 2.4, z1: 2.4, x2: 2.4, z2: -0.4, y: 0, h: 1.3 },
      // Windmill arch piers narrowing entrance to central tunnel (-0.95..0.95)
      { x1: -2.8, z1: -0.4, x2: -0.95, z2: -0.4, y: 0.8, h: 1.2 },
      { x1: 2.8, z1: -0.4, x2: 0.95, z2: -0.4, y: 0.8, h: 1.2 },
      // Upper bastion enclosure
      { x1: -2.8, z1: -0.4, x2: -2.8, z2: -8.0, y: 0.8 },
      { x1: 2.8, z1: -0.4, x2: 2.8, z2: -8.0, y: 0.8 },
      { x1: -2.8, z1: -8.0, x2: 2.8, z2: -8.0, y: 0.8 },
    ],
    bumpers: [
      { x: -1.5, y: 0.8, z: -5.4, r: 0.44, bounce: 1.28 },
      { x: 1.5, y: 0.8, z: -5.4, r: 0.44, bounce: 1.28 },
    ],
    chests: [
      { x: 0.0, y: 0.8, z: -5.0, r: 0.52, item: 'wing', rot: 0, dropOnAllPiratesKnocked: true },
    ],
    puzzleNodes: [
      {
        kind: 'stormConduit',
        x: -1.75,
        y: 0,
        z: 2.95,
        r: 0.48,
        action: {
          freezeMoverIndices: [0, 1, 2],
          clearLightning: true,
        },
      },
    ],
    runeLines: [
      { color: '#74c0fc', points: [[-1.75, 0, 2.95], [-1.75, 0, 2.4], [0, 0.8, -0.4], [0, 0.8, -4.4]] },
    ],
    movers: [
      {
        kind: 'gate',
        x1: -1.5,
        z1: 4.4,
        x2: 1.5,
        z2: 4.4,
        y: 0,
        w: 1.65,
        d: 0.36,
        h: 0.55,
        freq: 1.85,
        phase: 0,
      },
      {
        kind: 'windmill',
        x: 0,
        y: 0.8,
        z: -0.4,
        hubHeight: 1.55,
        bladeLen: 1.48,
        bladeWidth: 0.34,
        omega: -1.85,
      },
      {
        kind: 'pendulum',
        x: 0,
        y: 0.8,
        z: -4.4,
        axis: 'x',
        pivotHeight: 2.55,
        armLen: 2.3,
        bobRadius: 0.44,
        maxAngle: 0.86,
        freq: 1.8,
        phase: 0.7,
        frameSpan: 2.6,
      },
    ],
    scenery: [
      { type: 'palm', x: -4.2, y: 0.35, z: -6.4, scale: 1.2, variant: 2 },
      { type: 'palm', x: 4.2, y: 0.35, z: -6.6, scale: 1.15, variant: 0 },
      { type: 'cannon', x: -4.0, y: -0.05, z: 5.8, scale: 1.1, rot: 0.5 },
      { type: 'cannon', x: 4.0, y: -0.05, z: 5.8, scale: 1.1, rot: -0.5 },
      { type: 'torch', x: -3.5, y: 0.55, z: -1.2, scale: 0.95 },
      { type: 'torch', x: 3.5, y: 0.55, z: -1.2, scale: 0.95 },
      { type: 'barrel', x: -4.0, y: 0.35, z: -3.5, scale: 1.05 },
    ],
  },

  // =========================================================================
  // HOLE 18: The Ghost Galleon (Par 9) — Inside a Haunted Ship!
  // Wreckage crashes down from the rafters after every stroke, tightening
  // the deck while always preserving a navigable path to the captain's cup!
  // =========================================================================
  {
    id: 18,
    name: 'The Ghost Galleon',
    par: 9,
    hauntedShip: true,
    cupSealed: true,
    hint: "Break all 4 emerald Cursed Seals across the haunted decks to unseal the Captain's Cup!",
    tee: { x: 0, y: 0, z: 16.4 },
    cup: { x: 0, y: 1.5, z: -17.8, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 23.0, target: [0.0, 0.5, 9.5] },
    island: { cx: 0.0, cz: -0.5, rx: 6.8, rz: 21.5, baseY: -0.35 },
    surfaces: [
      // Stage 1: Aft Cargo Hold (Tee)
      { type: 'wood', x: 0, z: 14.75, w: 6.4, d: 6.5, y0: 0, y1: 0 },
      // Stage 2: Split Twin Gangways over the Flooded Bilge
      { type: 'water', x: 0, z: 8.0, w: 2.2, d: 7.0, y0: -0.22, y1: -0.22 },
      { type: 'wood', x: -2.15, z: 8.0, w: 2.1, d: 7.0, y0: 0, y1: 0 },
      { type: 'boost', x: -2.15, z: 8.0, w: 1.2, d: 3.4, y0: 0, y1: 0, boostDir: [0, -1], boostForce: 11.0 },
      { type: 'wood', x: 2.15, z: 8.0, w: 2.1, d: 7.0, y0: 0, y1: 0 },
      { type: 'sand', x: 2.15, z: 6.6, w: 1.6, d: 2.2, y0: 0, y1: 0 },
      // Stage 3: Main Gun Deck + fast timber center runner
      { type: 'wood', x: 0, z: 0.5, w: 7.2, d: 8.0, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: 0.5, w: 2.2, d: 6.2, y0: 0, y1: 0 },
      // Stage 4: Mid-Ship Companionway Ramp (0 -> 0.9)
      { type: 'wood', x: 0, z: -5.0, w: 4.6, d: 3.0, y0: 0.9, y1: 0, slopeAxis: 'z' },
      // Stage 5: Upper Foredeck & Swinging Anchor Alley (y = 0.9)
      { type: 'wood', x: 0, z: -9.5, w: 6.8, d: 6.0, y0: 0.9, y1: 0.9 },
      { type: 'sand', x: -2.1, z: -8.2, w: 1.7, d: 2.2, y0: 0.9, y1: 0.9 },
      // Stage 5b: Quarterdeck Stair Ramp (0.9 -> 1.5)
      { type: 'wood', x: 0, z: -13.5, w: 3.8, d: 2.0, y0: 1.5, y1: 0.9, slopeAxis: 'z' },
      // Stage 6: Captain's Bow Sanctuary (Tapered Ship Prow, y = 1.5)
      {
        type: 'green',
        x: 0,
        z: -17.0,
        w: 6.4,
        d: 5.0,
        y0: 1.5,
        y1: 1.5,
        poly: [
          [-3.2, -14.5],
          [3.2, -14.5],
          [3.2, -17.5],
          [1.5, -19.5],
          [-1.5, -19.5],
          [-3.2, -17.5],
        ],
      },
    ],
    walls: [
      // Aft Cargo Hold & Twin Gangways outer gunwales
      { x1: -3.2, z1: 18.0, x2: 3.2, z2: 18.0, y: 0 },
      { x1: -3.2, z1: 18.0, x2: -3.2, z2: 4.5, y: 0 },
      { x1: 3.2, z1: 18.0, x2: 3.2, z2: 4.5, y: 0 },
      // Step-out shoulders to Main Gun Deck
      { x1: -3.2, z1: 4.5, x2: -3.6, z2: 4.5, y: 0 },
      { x1: 3.2, z1: 4.5, x2: 3.6, z2: 4.5, y: 0 },
      // Main Gun Deck gunwales
      { x1: -3.6, z1: 4.5, x2: -3.6, z2: -3.5, y: 0 },
      { x1: 3.6, z1: 4.5, x2: 3.6, z2: -3.5, y: 0 },
      // Step-in bulkheads to Mid-Ship Companionway Ramp
      { x1: -3.6, z1: -3.5, x2: -2.3, z2: -3.5, y: 0 },
      { x1: 3.6, z1: -3.5, x2: 2.3, z2: -3.5, y: 0 },
      // Mid-Ship Companionway Ramp tall timber walls
      { x1: -2.3, z1: -3.5, x2: -2.3, z2: -6.5, y: 0, h: 1.4 },
      { x1: 2.3, z1: -3.5, x2: 2.3, z2: -6.5, y: 0, h: 1.4 },
      // Upper Foredeck entry shoulders
      { x1: -3.4, z1: -6.5, x2: -2.3, z2: -6.5, y: 0.9 },
      { x1: 2.3, z1: -6.5, x2: 3.4, z2: -6.5, y: 0.9 },
      // Upper Foredeck gunwales
      { x1: -3.4, z1: -6.5, x2: -3.4, z2: -12.5, y: 0.9 },
      { x1: 3.4, z1: -6.5, x2: 3.4, z2: -12.5, y: 0.9 },
      // Step-in bulkheads to Quarterdeck Stair Ramp
      { x1: -3.4, z1: -12.5, x2: -1.9, z2: -12.5, y: 0.9 },
      { x1: 3.4, z1: -12.5, x2: 1.9, z2: -12.5, y: 0.9 },
      // Quarterdeck Stair Ramp walls
      { x1: -1.9, z1: -12.5, x2: -1.9, z2: -14.5, y: 0.9, h: 1.1 },
      { x1: 1.9, z1: -12.5, x2: 1.9, z2: -14.5, y: 0.9, h: 1.1 },
      // Captain's Bow Sanctuary entry shoulders
      { x1: -3.2, z1: -14.5, x2: -1.9, z2: -14.5, y: 1.5 },
      { x1: 1.9, z1: -14.5, x2: 3.2, z2: -14.5, y: 1.5 },
      // Captain's Bow Sanctuary gunwales + bouncy tapered bow timbers
      { x1: -3.2, z1: -14.5, x2: -3.2, z2: -17.5, y: 1.5 },
      { x1: 3.2, z1: -14.5, x2: 3.2, z2: -17.5, y: 1.5 },
      { x1: -3.2, z1: -17.5, x2: -1.5, z2: -19.5, y: 1.5, bouncy: true },
      { x1: 3.2, z1: -17.5, x2: 1.5, z2: -19.5, y: 1.5, bouncy: true },
      { x1: -1.5, z1: -19.5, x2: 1.5, z2: -19.5, y: 1.5 },
    ],
    bumpers: [
      { x: -1.35, y: 0, z: 13.8, r: 0.42, bounce: 1.4 },
      { x: 1.35, y: 0, z: 13.8, r: 0.42, bounce: 1.4 },
      { x: 2.0, y: 0.9, z: -11.0, r: 0.44, bounce: 1.4 },
      { x: -1.45, y: 1.5, z: -16.0, r: 0.42, bounce: 1.4 },
      { x: 1.45, y: 1.5, z: -16.0, r: 0.42, bounce: 1.4 },
    ],
    puzzleNodes: [
      {
        kind: 'cursedSeal',
        x: -2.2,
        y: 0,
        z: 14.4,
        r: 0.5,
        group: 'h18_seals',
        action: { unsealCup: true, message: "👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!" },
      },
      {
        kind: 'cursedSeal',
        x: 2.15,
        y: 0,
        z: 9.6,
        r: 0.5,
        group: 'h18_seals',
        action: { unsealCup: true, message: "👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!" },
      },
      {
        kind: 'cursedSeal',
        x: -2.6,
        y: 0,
        z: 0.4,
        r: 0.5,
        group: 'h18_seals',
        action: { unsealCup: true, message: "👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!" },
      },
      {
        kind: 'cursedSeal',
        x: 2.4,
        y: 0.9,
        z: -8.2,
        r: 0.5,
        group: 'h18_seals',
        action: { unsealCup: true, message: "👻 All 4 Cursed Seals Broken! Captain's Cup Unsealed!" },
      },
    ],
    runeLines: [
      {
        color: '#2dd4bf',
        points: [
          [-2.2, 0, 14.4],
          [0, 0, 12.0],
          [2.15, 0, 9.6],
          [2.15, 0, 4.5],
          [-2.6, 0, 0.4],
          [0, 0, -3.5],
          [0, 0.9, -6.5],
          [2.4, 0.9, -8.2],
          [0, 0.9, -12.5],
          [0, 1.5, -14.5],
          [0, 1.5, -17.8],
        ],
      },
    ],
    movers: [
      {
        kind: 'gate',
        x1: -2.0,
        z1: 2.2,
        x2: 2.0,
        z2: 2.2,
        y: 0,
        w: 1.45,
        d: 0.36,
        h: 0.56,
        freq: 1.15,
        phase: 0,
      },
      {
        kind: 'turnstile',
        x: 0,
        y: 0,
        z: -1.2,
        len: 1.75,
        thick: 0.26,
        h: 0.55,
        omega: 1.15,
      },
      {
        kind: 'pendulum',
        x: 0,
        y: 0.9,
        z: -9.5,
        axis: 'x',
        pivotHeight: 2.65,
        armLen: 2.38,
        bobRadius: 0.44,
        maxAngle: 0.88,
        freq: 1.5,
        phase: 0.5,
        frameSpan: 3.2,
      },
    ],
    // Staggered haunted ship wreckage that crashes onto the decks after each stroke!
    // Guaranteed >= 1.5u clear path through every section even when all 12 have fallen.
    fallingObstacles: [
      { kind: 'barrel', label: 'Rum Barrels', x: -1.1, y: 0, z: 12.2, r: 0.48 },
      { kind: 'beam', label: 'Mast Beam', x1: 0.85, z1: 3.8, x2: 2.85, z2: 2.8, y: 0, thick: 0.34, h: 0.52 },
      { kind: 'crate', label: 'Cursed Crate', x: -1.8, y: 0, z: -2.4, w: 1.2, d: 1.0, h: 0.72 },
      { kind: 'keg', label: 'Powder Keg', x: 1.2, y: 0.9, z: -7.2, r: 0.46, bounce: 1.35 },
      { kind: 'beam', label: 'Broken Spar', x1: -2.8, z1: -11.4, x2: -0.9, z2: -10.5, y: 0.9, thick: 0.34, h: 0.52 },
      { kind: 'barrel', label: 'Grog Barrels', x: 0.0, y: 1.5, z: -15.4, r: 0.46 },
      { kind: 'crate', label: 'Cargo Crate', x: 1.85, y: 0, z: 15.2, w: 1.15, d: 1.0, h: 0.72 },
      { kind: 'keg', label: 'Powder Keg', x: -1.9, y: 0, z: 3.4, r: 0.46, bounce: 1.35 },
      { kind: 'barrel', label: 'Salt Barrels', x: 2.2, y: 0, z: -0.4, r: 0.48 },
      { kind: 'crate', label: 'Gunner Crate', x: -0.95, y: 0.9, z: -7.1, w: 1.1, d: 0.95, h: 0.72 },
      { kind: 'keg', label: 'Powder Keg', x: 1.7, y: 0, z: 12.4, r: 0.46, bounce: 1.35 },
      { kind: 'beam', label: 'Yardarm Timber', x1: 0.9, z1: -16.8, x2: 2.55, z2: -17.4, y: 1.5, thick: 0.32, h: 0.5 },
    ],
    scenery: [
      { type: 'cannon', x: -4.2, y: 0.05, z: 3.0, scale: 1.05, rot: 1.55 },
      { type: 'cannon', x: 4.2, y: 0.05, z: -0.6, scale: 1.05, rot: -1.55 },
      { type: 'cannon', x: -4.0, y: 0.95, z: -8.6, scale: 1.0, rot: 1.55 },
      { type: 'cannon', x: 4.0, y: 0.95, z: -10.6, scale: 1.0, rot: -1.55 },
      { type: 'barrel', x: -4.1, y: 0.0, z: 14.8, scale: 1.05 },
      { type: 'skullRock', x: 0, y: 1.5, z: -20.6, scale: 0.95, rot: 0 },
      { type: 'shipwreck', x: -5.0, y: -0.35, z: 8.2, scale: 1.1, rot: 0.3 },
      { type: 'shipwreck', x: 5.0, y: -0.35, z: -4.8, scale: 1.05, rot: -0.4 },
    ],
  },
];

/**
 * Hand-crafted 18-hole Voyage Weather & Time-of-Day Arc:
 * Holes 1–6: Crisp Sunlit Morning (calm & dry so players master core play + chests)
 * Holes 7–9: Golden Sunset & Rising Gales / Dusk Sunshower
 * Holes 10–12: Overcast Downpour & Stormy Skies (slippery wet greens)
 * Holes 13–15: Moonlit Haunted Cove (starry night, bioluminescent water, wind & drizzle)
 * Holes 16–18: Midnight Tempest Finale (Hole 17 features the Charged Lightning Strike Crater!)
 */
const VOYAGE_WEATHER = {
  1:  { timeOfDay: 'morning',  condition: 'clear',  icon: '☀️', label: 'Sunlit Morning',   rain: 0.0,  lightning: false, wind: { x: 0,    z: 0,     mph: 0 } },
  2:  { timeOfDay: 'morning',  condition: 'clear',  icon: '☀️', label: 'Sunlit Morning',   rain: 0.0,  lightning: false, wind: { x: 0,    z: 0,     mph: 0 } },
  3:  { timeOfDay: 'morning',  condition: 'clear',  icon: '☀️', label: 'Sunlit Morning',   rain: 0.0,  lightning: false, wind: { x: 0,    z: 0,     mph: 0 } },
  4:  { timeOfDay: 'morning',  condition: 'clear',  icon: '☀️', label: 'Sunlit Morning',   rain: 0.0,  lightning: false, wind: { x: 0,    z: 0,     mph: 0 } },
  5:  { timeOfDay: 'morning',  condition: 'clear',  icon: '☀️', label: 'Sunlit Morning',   rain: 0.0,  lightning: false, wind: { x: 0,    z: 0,     mph: 0 } },
  6:  { timeOfDay: 'morning',  condition: 'clear',  icon: '☀️', label: 'Sunlit Morning',   rain: 0.0,  lightning: false, wind: { x: 0,    z: 0,     mph: 0 } },
  7:  { timeOfDay: 'sunset',   condition: 'breezy', icon: '🌅', label: 'Golden Sunset',    rain: 0.0,  lightning: false, wind: { x: 0.9,  z: 0.35,  mph: 9 } },
  8:  { timeOfDay: 'sunset',   condition: 'windy',  icon: '🌅', label: 'Sunset Gale',      rain: 0.0,  lightning: false, wind: { x: -1,   z: -0.2,  mph: 13 } },
  9:  { timeOfDay: 'sunset',   condition: 'clear',  icon: '🌅', label: 'Amber Dusk',       rain: 0.0,  lightning: false, wind: { x: 0,    z: 0,     mph: 0 } },
  10: { timeOfDay: 'morning',  condition: 'breezy', icon: '⛅', label: 'Harbor Breeze',    rain: 0.0,  lightning: false, wind: { x: -0.9, z: 0.3,   mph: 10 } },
  11: { timeOfDay: 'overcast', condition: 'storm',  icon: '⛈️', label: 'Thunder Squall',   rain: 0.85, lightning: true,  wind: { x: 0.85, z: -0.5,  mph: 9 } },
  12: { timeOfDay: 'overcast', condition: 'storm',  icon: '⛈️', label: 'Stormy Reef',      rain: 0.9,  lightning: true,  wind: { x: -0.95, z: -0.25, mph: 12 } },
  13: { timeOfDay: 'moonlit',  condition: 'windy',  icon: '🌙', label: 'Moonlit Gale',     rain: 0.0,  lightning: false, wind: { x: -0.6, z: -0.8,  mph: 14 } },
  14: { timeOfDay: 'moonlit',  condition: 'breezy', icon: '🌙', label: 'Moonlit Galleon',  rain: 0.0,  lightning: false, wind: { x: 0.9,  z: -0.35, mph: 8 } },
  15: { timeOfDay: 'moonlit',  condition: 'rain',   icon: '🌙', label: 'Midnight Drizzle', rain: 0.68, lightning: false, wind: { x: -0.85, z: -0.45, mph: 11 } },
  16: { timeOfDay: 'tempest',  condition: 'storm',  icon: '⛈️', label: 'Haunted Tempest',  rain: 0.88, lightning: true,  wind: { x: 0.95, z: -0.3,  mph: 13 } },
  17: {
    timeOfDay: 'tempest',
    condition: 'storm',
    icon: '⚡',
    label: 'Lightning Bastion',
    rain: 0.92,
    lightning: true,
    wind: { x: 0, z: 0, mph: 0 },
    lightningSpot: { x: 0.0, y: 0.8, z: -3.2, r: 1.2 },
  },
  18: {
    timeOfDay: 'tempest',
    condition: 'storm',
    icon: '👻',
    label: 'Haunted Galleon',
    rain: 0.0,
    lightning: true,
    sheltered: true,
    wind: { x: 0, z: 0, mph: 0 },
  },
};

// Cute circular mini-pirate guards protecting the holes starting at Hole 10!
const HOLE_PIRATES = {
  10: [{ x: 1.3, y: 0, z: -3.5, aggroRadius: 7.0, speed: 0.82 }],
  11: [{ x: -1.6, y: 0, z: -3.6, aggroRadius: 7.0, speed: 0.85 }],
  12: [{ x: 0.4, y: 0, z: -4.4, aggroRadius: 7.2, speed: 0.85 }],
  13: [{ x: -0.8, y: 0.75, z: -3.4, aggroRadius: 7.2, speed: 0.85 }],
  14: [{ x: 1.2, y: 0.15, z: -6.2, aggroRadius: 7.5, speed: 0.88 }],
  15: [
    { x: -1.4, y: 0, z: -5.2, aggroRadius: 7.5, speed: 0.88 },
    { x: 1.4, y: 0, z: -5.2, aggroRadius: 7.5, speed: 0.84 },
  ],
  16: [
    { x: -0.9, y: 0, z: -4.2, aggroRadius: 7.5, speed: 0.9 },
    { x: 1.6, y: 0, z: -5.2, aggroRadius: 7.5, speed: 0.85 },
  ],
  17: [
    { x: 1.4, y: 0.8, z: -5.2, aggroRadius: 7.5, speed: 0.9 },
    { x: -1.4, y: 0.8, z: -5.2, aggroRadius: 7.5, speed: 0.86 },
  ],
  18: [
    { x: 1.8, y: 0, z: 0.6, aggroRadius: 7.2, speed: 0.88 },
    { x: -1.3, y: 0.9, z: -10.4, aggroRadius: 7.2, speed: 0.88 },
    { x: 1.1, y: 1.5, z: -16.8, aggroRadius: 7.5, speed: 0.92 },
  ],
};

COURSES.forEach((c) => {
  const w = VOYAGE_WEATHER[c.id] || VOYAGE_WEATHER[1];
  const isFireLitCourse = Boolean(
    c.puzzleNodes?.some((n) => n.kind === 'brazier' || n.kind === 'firePit')
  );
  const wLen = Math.hypot(w.wind.x, w.wind.z);
  c.weather = {
    ...w,
    rain: isFireLitCourse ? 0 : w.rain,
    wind: {
      x: wLen > 0.001 ? w.wind.x / wLen : 0,
      z: wLen > 0.001 ? w.wind.z / wLen : 0,
      mph: w.wind.mph,
    },
  };
  c.pirates = HOLE_PIRATES[c.id] || [];
});

import { STEAMPUNK_COURSES, STEAMPUNK_TOTAL_PAR } from './steampunkCourses.js';

export const TOTAL_PAR = COURSES.reduce((acc, c) => acc + c.par, 0);

export const REALMS = {
  pirate: {
    id: 'pirate',
    numeral: 'REALM I',
    name: 'Pirate Cove',
    eyebrow: 'REALM I · PIRATE COVE · 18 HOLES',
    subtitle: 'Caribbean Islands & Treasure',
    scorecardKicker: '18-HOLE PIRATE VOYAGE',
    scorecardTitle: "Captain's Scorecard",
    front9Label: "FRONT 9 · BUCCANEER'S HARBOR",
    back9Label: "BACK 9 · SKULL REEF & FORTRESS",
    resetBtnLabel: 'NEW VOYAGE',
    completeKicker: '18-HOLE VOYAGE COMPLETE',
    completeTitle: 'PIRATE KING!',
    rivalName: 'Capt. Blackputt',
    rivalShort: 'CAPT',
    rivalIcon: '🏴‍☠️',
    vsModalTitle: 'PIRATE DUEL',
    vsStartLabel: 'CHALLENGE THE CAPTAIN',
    storageKey: 'finger_golf_pirate_18_v1',
    courses: COURSES,
    totalPar: TOTAL_PAR,
  },
  steampunk: {
    id: 'steampunk',
    numeral: 'REALM II',
    name: 'Steampunk Alley',
    eyebrow: 'REALM II · STEAMPUNK ALLEY · 18 HOLES',
    subtitle: 'Clockwork Gears & Hidden Walls',
    scorecardKicker: '18-HOLE CLOCKWORK CIRCUIT',
    scorecardTitle: "Artificer's Ledger",
    front9Label: 'FRONT 9 · BRASSWORKS PROMENADE',
    back9Label: 'BACK 9 · CLOCKWORK CITADEL',
    resetBtnLabel: 'NEW CIRCUIT',
    completeKicker: '18-HOLE CIRCUIT COMPLETE',
    completeTitle: 'GRAND ARTIFICER!',
    rivalName: 'Baron Gearputt',
    rivalShort: 'BARON',
    rivalIcon: '⚙️',
    vsModalTitle: 'CLOCKWORK DUEL',
    vsStartLabel: 'CHALLENGE THE BARON',
    storageKey: 'finger_golf_steampunk_18_v1',
    courses: STEAMPUNK_COURSES,
    totalPar: STEAMPUNK_TOTAL_PAR,
  },
};
