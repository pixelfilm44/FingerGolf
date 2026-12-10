/**
 * 18 Hand-Crafted Steampunk Alley 3D Diorama Mini-Golf Holes
 * Front 9: Brassworks Promenade (Holes 1–9)
 * Back 9: Clockwork Citadel & Aether Foundry (Holes 10–18)
 *
 * Features:
 * - Interlocking floor gears (mover kind: 'gear')
 * - Conveyor belts (surface type: 'conveyor')
 * - Spring-loaded steam pistons (mover kind: 'piston')
 * - Timed steam vent geysers (course.steamVents)
 * - Pneumatic brass tubes / teleporters (course.tubes)
 * - Invisible aether walls (wall.hidden: true) revealed by the Light Ball (item: 'light')
 * - Classic clockwork gates, turnstiles, pendulums, turbines, pressure valves & drawbridges
 */

export const STEAMPUNK_COURSES = [
  // =========================================================================
  // HOLE 1: Brassworks Gate (Par 2) — Warm gaslit alley intro with a floor gear
  // =========================================================================
  {
    id: 1,
    theme: 'steampunk',
    name: 'Brassworks Gate',
    par: 2,
    hint: 'Welcome to Steampunk Alley! Ride the spinning brass floor gear toward the cup.',
    tee: { x: 0, y: 0, z: 4.4 },
    cup: { x: 0, y: 0, z: -4.2, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 14.2, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 4.8, rz: 7.6, baseY: -0.22 },
    surfaces: [
      {
        type: 'green',
        x: 0,
        z: 0,
        w: 4.6,
        d: 11.4,
        y0: 0,
        y1: 0,
        poly: [
          [-2.3, 5.7],
          [2.3, 5.7],
          [2.3, -2.6],
          [1.5, -5.7],
          [-1.5, -5.7],
          [-2.3, -2.6],
        ],
      },
    ],
    walls: [
      { x1: -2.3, z1: 5.7, x2: -2.3, z2: -2.6, y: 0 },
      { x1: 2.3, z1: 5.7, x2: 2.3, z2: -2.6, y: 0 },
      { x1: -2.3, z1: 5.7, x2: 2.3, z2: 5.7, y: 0 },
      { x1: -2.3, z1: -2.6, x2: -1.5, z2: -5.7, y: 0 },
      { x1: 2.3, z1: -2.6, x2: 1.5, z2: -5.7, y: 0 },
      { x1: -1.5, z1: -5.7, x2: 1.5, z2: -5.7, y: 0 },
    ],
    bumpers: [
      { x: -1.1, y: 0, z: -2.2, r: 0.4, bounce: 1.25 },
      { x: 1.1, y: 0, z: -2.2, r: 0.4, bounce: 1.25 },
    ],
    movers: [
      { kind: 'gear', x: 0, y: 0, z: 0.5, r: 1.75, omega: 2.6, phase: 0 },
    ],
    scenery: [
      { type: 'gaslamp', x: -3.0, y: -0.05, z: 4.6, scale: 1.05 },
      { type: 'gaslamp', x: 3.0, y: -0.05, z: -4.2, scale: 1.05 },
      { type: 'smokestack', x: -3.5, y: -0.1, z: -3.4, scale: 1.1 },
      { type: 'boiler', x: 3.4, y: -0.1, z: 2.8, scale: 1.0, rot: -0.5 },
      { type: 'giantGear', x: 3.3, y: 0.4, z: -0.8, scale: 1.15, rot: 0.4 },
      { type: 'pipeArch', x: 0, y: 0, z: 2.6, scale: 1.05 },
    ],
  },

  // =========================================================================
  // HOLE 2: Conveyor Alley (Par 3) — Iron conveyor belts + bouncy brass rail
  // =========================================================================
  {
    id: 2,
    theme: 'steampunk',
    name: 'Conveyor Alley',
    par: 3,
    hint: 'Iron conveyor belts pull your ball! Use the brass bounce-rail to bank around the bend.',
    tee: { x: -3.2, y: 0, z: 4.6 },
    cup: { x: 4.5, y: 0, z: -2.6, radius: 0.36 },
    camera: { yaw: 0.34, pitch: 0.74, distance: 16.0, target: [0.4, 0.2, 0.5] },
    island: { cx: 0.5, cz: 0.6, rx: 7.6, rz: 7.4, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: -3.2, z: 2.2, w: 3.6, d: 7.6, y0: 0, y1: 0 },
      { type: 'green', x: 0.6, z: -2.6, w: 11.2, d: 3.6, y0: 0, y1: 0 },
      { type: 'conveyor', x: -3.2, z: 0.8, w: 2.6, d: 3.8, y0: 0, y1: 0, conveyorDir: [0, -1], conveyorSpeed: 6.2 },
      { type: 'conveyor', x: 1.2, z: -2.6, w: 4.4, d: 2.4, y0: 0, y1: 0, conveyorDir: [0, 1], conveyorSpeed: 5.8 },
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
      { x: 2.6, y: 0, z: -3.3, r: 0.42, bounce: 1.25 },
      { x: -1.6, y: 0, z: -2.6, r: 0.38, bounce: 1.2 },
    ],
    movers: [],
    scenery: [
      { type: 'smokestack', x: 2.2, y: -0.1, z: 2.4, scale: 1.2 },
      { type: 'boiler', x: -6.0, y: -0.1, z: -2.4, scale: 1.05, rot: 0.7 },
      { type: 'gaslamp', x: -0.8, y: -0.05, z: 1.8, scale: 1.0 },
      { type: 'gaslamp', x: 5.8, y: -0.05, z: -5.0, scale: 1.0 },
      { type: 'giantGear', x: 0.8, y: 0.35, z: 2.8, scale: 1.1, rot: 1.2 },
    ],
  },

  // =========================================================================
  // HOLE 3: Phantom Blueprint (Par 3) — FIRST LIGHT BALL & INVISIBLE WALLS!
  // =========================================================================
  {
    id: 3,
    theme: 'steampunk',
    name: 'Phantom Blueprint',
    par: 3,
    hint: 'Hit the glowing brass chest for the Light Ball — equip it to expose hidden aether walls!',
    tee: { x: 0, y: 0, z: 5.0 },
    cup: { x: 0, y: 0, z: -5.0, radius: 0.36 },
    camera: { yaw: 0.25, pitch: 0.74, distance: 15.8, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 5.6, rz: 8.6, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 6.0, d: 13.0, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.0, z1: 6.5, x2: 3.0, z2: 6.5, y: 0 },
      { x1: -3.0, z1: 6.5, x2: -3.0, z2: -6.5, y: 0 },
      { x1: 3.0, z1: 6.5, x2: 3.0, z2: -6.5, y: 0 },
      { x1: -3.0, z1: -6.5, x2: 3.0, z2: -6.5, y: 0 },
      // Invisible aether chicane walls — revealed by Light Ball!
      { x1: -3.0, z1: 2.0, x2: 1.5, z2: 2.0, y: 0, h: 0.58, hidden: true },
      { x1: -1.5, z1: -0.5, x2: 3.0, z2: -0.5, y: 0, h: 0.58, hidden: true },
      { x1: -3.0, z1: -3.0, x2: 1.3, z2: -3.0, y: 0, h: 0.58, hidden: true },
    ],
    chests: [
      { x: -1.85, y: 0, z: 3.5, r: 0.52, item: 'light', rot: 0.4 },
    ],
    bumpers: [
      { x: 1.8, y: 0, z: -4.2, r: 0.38, bounce: 1.2 },
    ],
    movers: [],
    scenery: [
      { type: 'gaslamp', x: -3.6, y: -0.05, z: 5.2, scale: 1.05 },
      { type: 'gaslamp', x: 3.6, y: -0.05, z: -5.2, scale: 1.05 },
      { type: 'clockTower', x: -4.1, y: -0.1, z: -3.6, scale: 1.0, rot: 0.3 },
      { type: 'boiler', x: 4.0, y: -0.1, z: 2.2, scale: 1.0, rot: -0.8 },
      { type: 'giantGear', x: 4.0, y: 0.4, z: -2.0, scale: 1.2, rot: 0.2 },
    ],
  },

  // =========================================================================
  // HOLE 4: Piston Press (Par 3) — Spring-loaded steam pistons punching across
  // =========================================================================
  {
    id: 4,
    theme: 'steampunk',
    name: 'Piston Press',
    par: 3,
    hint: 'Time your shot past the spring-loaded steam pistons — or let them kick you around!',
    tee: { x: 0, y: 0, z: 5.2 },
    cup: { x: 0, y: 0, z: -5.2, radius: 0.36 },
    camera: { yaw: 0.26, pitch: 0.72, distance: 16.0, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 5.4, rz: 8.6, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 5.2, d: 13.4, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: 0, w: 2.0, d: 6.4, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.6, z1: 6.7, x2: 2.6, z2: 6.7, y: 0 },
      { x1: -2.6, z1: 6.7, x2: -2.6, z2: -6.7, y: 0 },
      { x1: 2.6, z1: 6.7, x2: 2.6, z2: -6.7, y: 0 },
      { x1: -2.6, z1: -6.7, x2: 2.6, z2: -6.7, y: 0 },
    ],
    bumpers: [],
    movers: [
      { kind: 'piston', x: -2.4, y: 0, z: 2.6, dirX: 1, dirZ: 0, strokeLen: 3.3, w: 0.78, h: 0.56, d: 0.85, freq: 2.05, phase: 0, kickForce: 12.2 },
      { kind: 'piston', x: 2.4, y: 0, z: 0.0, dirX: -1, dirZ: 0, strokeLen: 3.3, w: 0.78, h: 0.56, d: 0.85, freq: 2.05, phase: 2.1, kickForce: 12.2 },
      { kind: 'piston', x: -2.4, y: 0, z: -2.6, dirX: 1, dirZ: 0, strokeLen: 3.3, w: 0.78, h: 0.56, d: 0.85, freq: 2.05, phase: 4.2, kickForce: 12.2 },
    ],
    scenery: [
      { type: 'smokestack', x: -3.8, y: -0.1, z: 1.8, scale: 1.15 },
      { type: 'smokestack', x: 3.8, y: -0.1, z: -1.6, scale: 1.15 },
      { type: 'boiler', x: -3.6, y: -0.1, z: -4.4, scale: 1.0, rot: 0.4 },
      { type: 'gaslamp', x: 3.3, y: -0.05, z: 4.8, scale: 1.0 },
      { type: 'gaslamp', x: -3.3, y: -0.05, z: -5.4, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 5: Pneumatic Express (Par 3) — Brass pneumatic tube teleporter over chasm
  // =========================================================================
  {
    id: 5,
    theme: 'steampunk',
    name: 'Pneumatic Express',
    par: 3,
    hint: 'Roll into the glowing brass pneumatic tube to blast across the aether canal!',
    tee: { x: 0, y: 0, z: 5.0 },
    cup: { x: 0, y: 0.6, z: -5.2, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.70, distance: 16.5, target: [0, 0.25, -0.2] },
    island: { cx: 0, cz: -0.2, rx: 6.2, rz: 9.0, baseY: -0.75 },
    surfaces: [
      { type: 'water', x: 0, z: 0.2, w: 9.8, d: 5.2, y0: -0.5, y1: -0.5 },
      { type: 'green', x: 0, z: 4.5, w: 5.2, d: 3.8, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -4.6, w: 5.8, d: 5.0, y0: 0.6, y1: 0.6 },
    ],
    walls: [
      { x1: -2.6, z1: 6.4, x2: 2.6, z2: 6.4, y: 0 },
      { x1: -2.6, z1: 6.4, x2: -2.6, z2: 2.6, y: 0 },
      { x1: 2.6, z1: 6.4, x2: 2.6, z2: 2.6, y: 0 },
      { x1: -2.6, z1: 2.6, x2: -0.8, z2: 2.6, y: 0 },
      { x1: 2.6, z1: 2.6, x2: 0.8, z2: 2.6, y: 0 },
      // Upper deck
      { x1: -2.9, z1: -2.1, x2: -2.9, z2: -7.1, y: 0.6 },
      { x1: 2.9, z1: -2.1, x2: 2.9, z2: -7.1, y: 0.6 },
      { x1: -2.9, z1: -7.1, x2: 2.9, z2: -7.1, y: 0.6 },
      { x1: -2.9, z1: -2.1, x2: 2.9, z2: -2.1, y: 0.6 },
    ],
    tubes: [
      {
        id: 'tube_5a',
        inX: 0,
        inY: 0,
        inZ: 3.1,
        outX: 0,
        outY: 0.6,
        outZ: -2.7,
        outDir: [0, -1],
        launchSpeed: 5.8,
        r: 0.56,
        color: '#38bdf8',
      },
    ],
    bumpers: [
      { x: -1.1, y: 0.6, z: -4.0, r: 0.42, bounce: 1.25 },
      { x: 1.1, y: 0.6, z: -4.0, r: 0.42, bounce: 1.25 },
      { x: 0, y: 0.6, z: -3.5, r: 0.36, bounce: 1.25 },
    ],
    movers: [
      { kind: 'gear', x: 0, y: 0, z: 4.1, r: 1.15, omega: 2.5, phase: 0 },
    ],
    scenery: [
      { type: 'pipeArch', x: 0, y: -0.1, z: 0.2, scale: 1.35 },
      { type: 'boiler', x: -4.1, y: -0.1, z: 4.5, scale: 1.05, rot: 0.3 },
      { type: 'smokestack', x: 4.2, y: 0.2, z: -4.8, scale: 1.2 },
      { type: 'gaslamp', x: -3.5, y: 0.55, z: -6.4, scale: 1.0 },
      { type: 'gaslamp', x: 3.5, y: 0.55, z: -6.4, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 6: Steam Vent Walk (Par 3) — Timed steam geysers + valve shutoff
  // =========================================================================
  {
    id: 6,
    theme: 'steampunk',
    name: 'Steam Vent Walk',
    par: 3,
    hint: 'Watch the brass vents hiss before they erupt — or hit the pressure valve to shut them off!',
    tee: { x: 0, y: 0, z: 5.2 },
    cup: { x: 0, y: 0, z: -5.2, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 16.0, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 5.6, rz: 8.6, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 5.6, d: 13.4, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.8, z1: 6.7, x2: 2.8, z2: 6.7, y: 0 },
      { x1: -2.8, z1: 6.7, x2: -2.8, z2: -6.7, y: 0 },
      { x1: 2.8, z1: 6.7, x2: 2.8, z2: -6.7, y: 0 },
      { x1: -2.8, z1: -6.7, x2: 2.8, z2: -6.7, y: 0 },
    ],
    steamVents: [
      { x: -1.1, y: 0, z: 1.6, r: 1.28, freq: 1.35, phase: 0, duty: 0.58, pushX: 6.2, pushY: 11.4, pushZ: 3.2, offGateId: 'h6_vents' },
      { x: 1.1, y: 0, z: -0.6, r: 1.28, freq: 1.35, phase: 1.8, duty: 0.58, pushX: -6.2, pushY: 11.4, pushZ: 3.2, offGateId: 'h6_vents' },
      { x: 0, y: 0, z: -3.0, r: 1.35, freq: 1.35, phase: 3.6, duty: 0.62, pushX: 5.5, pushY: 11.8, pushZ: 4.2, offGateId: 'h6_vents' },
    ],
    puzzleNodes: [
      {
        kind: 'floorSwitch',
        x: -2.05,
        y: 0,
        z: 3.6,
        r: 0.52,
        action: { openGateIds: ['h6_vents'], message: '⚙️ Pressure Valve Closed! Steam Vents Shut Off!' },
      },
    ],
    runeLines: [
      { color: '#f59e0b', points: [[-2.05, 0, 3.6], [-1.1, 0, 1.6], [1.1, 0, -0.6], [0, 0, -3.0]] },
    ],
    bumpers: [
      { x: 1.6, y: 0, z: 2.4, r: 0.4, bounce: 1.2 },
      { x: -1.6, y: 0, z: -1.8, r: 0.4, bounce: 1.2 },
    ],
    movers: [],
    scenery: [
      { type: 'boiler', x: -3.9, y: -0.1, z: 0.5, scale: 1.15, rot: 0.2 },
      { type: 'smokestack', x: 3.9, y: -0.1, z: -2.4, scale: 1.2 },
      { type: 'gaslamp', x: -3.4, y: -0.05, z: -5.4, scale: 1.0 },
      { type: 'gaslamp', x: 3.4, y: -0.05, z: 5.2, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 7: Clockwork Interlock (Par 3) — 3 interlocking counter-rotating gears
  // =========================================================================
  {
    id: 7,
    theme: 'steampunk',
    name: 'Clockwork Interlock',
    par: 3,
    hint: 'Three interlocking brass gears mesh across the alley — ride their spin to the green!',
    tee: { x: 0, y: 0, z: 5.4 },
    cup: { x: 0, y: 0, z: -5.4, radius: 0.36 },
    camera: { yaw: 0.22, pitch: 0.74, distance: 16.4, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 6.2, rz: 8.8, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 6.4, d: 13.8, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.2, z1: 6.9, x2: 3.2, z2: 6.9, y: 0 },
      { x1: -3.2, z1: 6.9, x2: -3.2, z2: -6.9, y: 0 },
      { x1: 3.2, z1: 6.9, x2: 3.2, z2: -6.9, y: 0 },
      { x1: -3.2, z1: -6.9, x2: 3.2, z2: -6.9, y: 0 },
    ],
    chests: [
      { x: 2.1, y: 0, z: 4.0, r: 0.52, item: 'curve', rot: -0.4 },
    ],
    bumpers: [],
    movers: [
      { kind: 'gear', x: -1.1, y: 0, z: 2.2, r: 1.65, omega: 2.8, phase: 0 },
      { kind: 'gear', x: 1.1, y: 0, z: 0.0, r: 1.65, omega: -2.8, phase: 0.4 },
      { kind: 'gear', x: -1.1, y: 0, z: -2.2, r: 1.65, omega: 2.8, phase: 0.8 },
    ],
    scenery: [
      { type: 'giantGear', x: -4.4, y: 0.5, z: 0.0, scale: 1.45, rot: 0.3 },
      { type: 'giantGear', x: 4.4, y: 0.5, z: -2.5, scale: 1.25, rot: 0.9 },
      { type: 'clockTower', x: 4.4, y: -0.1, z: 3.4, scale: 1.05, rot: -0.4 },
      { type: 'gaslamp', x: -3.8, y: -0.05, z: -5.8, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 8: Glass-Wall Labyrinth (Par 4) — Hidden aether maze + Light Ball chest
  // =========================================================================
  {
    id: 8,
    theme: 'steampunk',
    name: 'Aether Labyrinth',
    par: 4,
    hint: 'Grab the Light Ball to illuminate the invisible brass labyrinth guarding the cup!',
    tee: { x: -2.2, y: 0, z: 5.4 },
    cup: { x: 2.2, y: 0, z: -5.4, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.76, distance: 17.0, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 6.4, rz: 9.0, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 7.0, d: 13.8, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.5, z1: 6.9, x2: 3.5, z2: 6.9, y: 0 },
      { x1: -3.5, z1: 6.9, x2: -3.5, z2: -6.9, y: 0 },
      { x1: 3.5, z1: 6.9, x2: 3.5, z2: -6.9, y: 0 },
      { x1: -3.5, z1: -6.9, x2: 3.5, z2: -6.9, y: 0 },
      // Invisible maze walls
      { x1: -3.5, z1: 2.8, x2: 1.4, z2: 2.8, y: 0, h: 0.56, hidden: true },
      { x1: -1.4, z1: 0.2, x2: 3.5, z2: 0.2, y: 0, h: 0.56, hidden: true },
      { x1: -3.5, z1: -2.4, x2: 1.6, z2: -2.4, y: 0, h: 0.56, hidden: true },
      { x1: 0.0, z1: -2.4, x2: 0.0, z2: -5.2, y: 0, h: 0.56, hidden: true },
    ],
    chests: [
      { x: 1.9, y: 0, z: 5.0, r: 0.52, item: 'light', rot: -0.5 },
    ],
    bumpers: [
      { x: 2.3, y: 0, z: 1.5, r: 0.36, bounce: 1.15 },
      { x: -2.3, y: 0, z: -1.1, r: 0.36, bounce: 1.15 },
    ],
    movers: [],
    scenery: [
      { type: 'clockTower', x: -4.8, y: -0.1, z: -4.6, scale: 1.1, rot: 0.4 },
      { type: 'smokestack', x: 4.8, y: -0.1, z: 3.8, scale: 1.15 },
      { type: 'gaslamp', x: -4.1, y: -0.05, z: 5.6, scale: 1.0 },
      { type: 'gaslamp', x: 4.1, y: -0.05, z: -5.6, scale: 1.0 },
      { type: 'boiler', x: -4.7, y: -0.1, z: 0.8, scale: 1.0, rot: 0.7 },
    ],
  },

  // =========================================================================
  // HOLE 9: Grand Turbine Mill (Par 4) — Uphill turbine + swinging pendulum
  // =========================================================================
  {
    id: 9,
    theme: 'steampunk',
    name: 'Grand Turbine Mill',
    par: 4,
    hint: 'Climb the foundry ramp past the spinning brass turbine and clockwork pendulum!',
    tee: { x: 0, y: 0, z: 5.4 },
    cup: { x: 0, y: 0.85, z: -5.2, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.68, distance: 16.8, target: [0, 0.5, -0.2] },
    island: { cx: 0, cz: -0.2, rx: 5.8, rz: 9.0, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 4.6, w: 5.0, d: 4.4, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: 0.8, w: 5.0, d: 3.2, y0: 0.85, y1: 0, slopeAxis: 'z' },
      { type: 'green', x: 0, z: -3.8, w: 5.8, d: 6.0, y0: 0.85, y1: 0.85 },
      { type: 'boost', x: 0, z: 1.2, w: 1.6, d: 2.0, y0: 0.85, y1: 0, slopeAxis: 'z', boostDir: [0, -1], boostForce: 8.5 },
    ],
    walls: [
      { x1: -2.5, z1: 6.8, x2: 2.5, z2: 6.8, y: 0 },
      { x1: -2.5, z1: 6.8, x2: -2.5, z2: 2.4, y: 0 },
      { x1: 2.5, z1: 6.8, x2: 2.5, z2: 2.4, y: 0 },
      { x1: -2.5, z1: 2.4, x2: -2.5, z2: -0.8, y: 0, h: 1.35 },
      { x1: 2.5, z1: 2.4, x2: 2.5, z2: -0.8, y: 0, h: 1.35 },
      { x1: -2.5, z1: -0.8, x2: -2.9, z2: -0.8, y: 0.85 },
      { x1: 2.5, z1: -0.8, x2: 2.9, z2: -0.8, y: 0.85 },
      { x1: -2.9, z1: -0.8, x2: -2.9, z2: -6.8, y: 0.85 },
      { x1: 2.9, z1: -0.8, x2: 2.9, z2: -6.8, y: 0.85 },
      { x1: -2.9, z1: -6.8, x2: 2.9, z2: -6.8, y: 0.85 },
    ],
    chests: [
      { x: -1.65, y: 0, z: 3.6, r: 0.52, item: 'cannon', rot: 0.5 },
    ],
    bumpers: [],
    movers: [
      { kind: 'windmill', x: 0, y: 0.85, z: -1.2, bladeLen: 1.55, bladeW: 0.34, omega: 1.25, phase: 0 },
      { kind: 'pendulum', x: 0, y: 0.85, z: -3.5, axis: 'x', armLen: 2.3, pivotHeight: 2.55, bobR: 0.44, maxAngle: 0.85, freq: 1.5, phase: 0.7 },
    ],
    scenery: [
      { type: 'clockTower', x: -4.2, y: 0.3, z: -5.2, scale: 1.15, rot: 0.3 },
      { type: 'smokestack', x: 4.2, y: 0.3, z: -4.6, scale: 1.2 },
      { type: 'boiler', x: -3.9, y: -0.1, z: 3.8, scale: 1.0, rot: 0.5 },
      { type: 'gaslamp', x: 3.4, y: 0.8, z: -6.2, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 10: Dual Conveyors (Par 2) — Opposing conveyor lanes + pressure switch
  // =========================================================================
  {
    id: 10,
    theme: 'steampunk',
    name: 'Dual Conveyors',
    par: 2,
    hint: 'Hit the brass floor valve to flip the headwind conveyor into a turbo tailwind!',
    tee: { x: 0, y: 0, z: 5.5 },
    cup: { x: 0, y: 0, z: -5.5, radius: 0.36 },
    camera: { yaw: 0.26, pitch: 0.74, distance: 16.6, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 6.0, rz: 9.0, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 6.2, d: 14.0, y0: 0, y1: 0 },
      { type: 'conveyor', x: -1.65, z: 0.2, w: 2.5, d: 7.2, y0: 0, y1: 0, conveyorDir: [0, 1], conveyorSpeed: 6.4, reversibleId: 'h10_rev' },
      { type: 'conveyor', x: 1.65, z: 0.2, w: 2.5, d: 7.2, y0: 0, y1: 0, conveyorDir: [0, 1], conveyorSpeed: 6.4, reversibleId: 'h10_rev' },
    ],
    walls: [
      { x1: -3.1, z1: 7.0, x2: 3.1, z2: 7.0, y: 0 },
      { x1: -3.1, z1: 7.0, x2: -3.1, z2: -7.0, y: 0 },
      { x1: 3.1, z1: 7.0, x2: 3.1, z2: -7.0, y: 0 },
      { x1: -3.1, z1: -7.0, x2: 3.1, z2: -7.0, y: 0 },
      { x1: 0, z1: 3.2, x2: 0, z2: -2.8, y: 0 },
    ],
    puzzleNodes: [
      {
        kind: 'floorSwitch',
        x: 2.1,
        y: 0,
        z: 4.6,
        r: 0.56,
        action: { openGateIds: ['h10_rev'], message: '⚙️ Gear Reversed! Conveyors Now Push Forward!' },
      },
    ],
    runeLines: [
      { color: '#f59e0b', points: [[2.1, 0, 4.6], [1.65, 0, 3.6], [-1.65, 0, 3.6]] },
    ],
    bumpers: [],
    movers: [
      { kind: 'gate', x1: -2.4, z1: -3.9, x2: 2.4, z2: -3.9, y: 0, w: 1.5, h: 0.56, d: 0.36, freq: 1.55, phase: 0 },
    ],
    scenery: [
      { type: 'boiler', x: -4.4, y: -0.1, z: 2.2, scale: 1.1, rot: 0.4 },
      { type: 'smokestack', x: 4.4, y: -0.1, z: -2.6, scale: 1.2 },
      { type: 'giantGear', x: -4.3, y: 0.4, z: -3.5, scale: 1.25, rot: 0.6 },
      { type: 'gaslamp', x: 3.7, y: -0.05, z: 5.8, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 11: Twin Tubes & Hidden Wall (Par 3) — Two pneumatic routes, one blocked invisibly
  // =========================================================================
  {
    id: 11,
    theme: 'steampunk',
    name: 'Shadow Conduit',
    par: 3,
    hint: 'One pneumatic tube exits into an invisible barrier — use the Light Ball to spot the clear path!',
    tee: { x: 0, y: 0, z: 5.4 },
    cup: { x: 0, y: 0.5, z: -5.5, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.72, distance: 17.0, target: [0, 0.25, -0.2] },
    island: { cx: 0, cz: -0.2, rx: 6.8, rz: 9.2, baseY: -0.75 },
    surfaces: [
      { type: 'water', x: 0, z: 0.2, w: 10.6, d: 4.8, y0: -0.5, y1: -0.5 },
      { type: 'green', x: 0, z: 4.6, w: 6.4, d: 4.0, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -4.8, w: 6.8, d: 5.2, y0: 0.5, y1: 0.5 },
    ],
    walls: [
      { x1: -3.2, z1: 6.6, x2: 3.2, z2: 6.6, y: 0 },
      { x1: -3.2, z1: 6.6, x2: -3.2, z2: 2.6, y: 0 },
      { x1: 3.2, z1: 6.6, x2: 3.2, z2: 2.6, y: 0 },
      { x1: -3.2, z1: 2.6, x2: 3.2, z2: 2.6, y: 0 },
      // Upper island
      { x1: -3.4, z1: -2.2, x2: 3.4, z2: -2.2, y: 0.5 },
      { x1: -3.4, z1: -2.2, x2: -3.4, z2: -7.4, y: 0.5 },
      { x1: 3.4, z1: -2.2, x2: 3.4, z2: -7.4, y: 0.5 },
      { x1: -3.4, z1: -7.4, x2: 3.4, z2: -7.4, y: 0.5 },
      // Invisible aether cage around left exit & angled deflector on right
      { x1: -3.4, z1: -4.2, x2: -0.7, z2: -4.2, y: 0.5, h: 0.58, hidden: true },
      { x1: -0.7, z1: -2.2, x2: -0.7, z2: -4.2, y: 0.5, h: 0.58, hidden: true },
      { x1: 0.8, z1: -4.6, x2: 3.4, z2: -3.6, y: 0.5, h: 0.58, hidden: true },
    ],
    chests: [
      { x: 0, y: 0, z: 3.9, r: 0.52, item: 'light', rot: 0 },
    ],
    tubes: [
      {
        id: 'tube_11L',
        inX: -2.0,
        inY: 0,
        inZ: 3.2,
        outX: -2.0,
        outY: 0.5,
        outZ: -2.8,
        outDir: [0, -1],
        launchSpeed: 5.5,
        r: 0.54,
        color: '#f59e0b',
      },
      {
        id: 'tube_11R',
        inX: 2.0,
        inY: 0,
        inZ: 3.2,
        outX: 2.0,
        outY: 0.5,
        outZ: -2.8,
        outDir: [-0.25, -0.96],
        launchSpeed: 6.0,
        r: 0.54,
        color: '#38bdf8',
      },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'pipeArch', x: -2.0, y: -0.1, z: 0.2, scale: 1.2 },
      { type: 'pipeArch', x: 2.0, y: -0.1, z: 0.2, scale: 1.2 },
      { type: 'clockTower', x: -4.8, y: 0.2, z: -5.4, scale: 1.1, rot: 0.5 },
      { type: 'boiler', x: 4.8, y: 0.2, z: -4.5, scale: 1.05, rot: -0.5 },
    ],
  },

  // =========================================================================
  // HOLE 12: Piston Pinball (Par 3) — Brass bumpers + dual wall pistons + gear
  // =========================================================================
  {
    id: 12,
    theme: 'steampunk',
    name: 'Piston Pinball',
    par: 3,
    hint: 'Thread the brass bumpers and ride the center gear past the twin pistons!',
    tee: { x: 0, y: 0, z: 5.4 },
    cup: { x: 0, y: 0, z: -5.4, radius: 0.36 },
    camera: { yaw: 0.26, pitch: 0.74, distance: 16.4, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 6.0, rz: 9.0, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 6.2, d: 13.8, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.1, z1: 6.9, x2: 3.1, z2: 6.9, y: 0 },
      { x1: -3.1, z1: 6.9, x2: -3.1, z2: -6.9, y: 0 },
      { x1: 3.1, z1: 6.9, x2: 3.1, z2: -6.9, y: 0 },
      { x1: -3.1, z1: -6.9, x2: 3.1, z2: -6.9, y: 0 },
    ],
    bumpers: [
      { x: -1.35, y: 0, z: 2.3, r: 0.42, bounce: 1.25 },
      { x: 1.35, y: 0, z: 2.3, r: 0.42, bounce: 1.25 },
      { x: -1.35, y: 0, z: -2.4, r: 0.42, bounce: 1.25 },
      { x: 1.35, y: 0, z: -2.4, r: 0.42, bounce: 1.25 },
    ],
    movers: [
      { kind: 'gear', x: 0, y: 0, z: 0, r: 1.75, omega: -2.9, phase: 0 },
      { kind: 'piston', x: -2.9, y: 0, z: 0, dirX: 1, dirZ: 0, strokeLen: 2.6, w: 0.72, h: 0.56, d: 0.82, freq: 2.1, phase: 0, kickForce: 12.0 },
      { kind: 'piston', x: 2.9, y: 0, z: 0, dirX: -1, dirZ: 0, strokeLen: 2.6, w: 0.72, h: 0.56, d: 0.82, freq: 2.1, phase: 3.14, kickForce: 12.0 },
    ],
    scenery: [
      { type: 'smokestack', x: -4.4, y: -0.1, z: 0, scale: 1.2 },
      { type: 'smokestack', x: 4.4, y: -0.1, z: 0, scale: 1.2 },
      { type: 'gaslamp', x: -3.8, y: -0.05, z: 5.8, scale: 1.0 },
      { type: 'gaslamp', x: 3.8, y: -0.05, z: -5.8, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 13: Boiler Bridge (Par 3) — Drawbridge switch + steam vents + wing chest
  // =========================================================================
  {
    id: 13,
    theme: 'steampunk',
    name: 'Boiler Drawbridge',
    par: 3,
    hint: 'Hit the brass switch to raise the iron drawbridge — or fly over with the Wing Ball!',
    tee: { x: 0, y: 0, z: 5.4 },
    cup: { x: 0, y: 0, z: -5.5, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.72, distance: 17.0, target: [0, 0.2, -0.2] },
    island: { cx: 0, cz: -0.2, rx: 6.4, rz: 9.2, baseY: -0.78 },
    surfaces: [
      { type: 'water', x: 0, z: 0.2, w: 10.0, d: 4.8, y0: -0.52, y1: -0.52 },
      { type: 'green', x: 0, z: 4.8, w: 5.8, d: 4.2, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -4.9, w: 5.8, d: 5.0, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.9, z1: 6.9, x2: 2.9, z2: 6.9, y: 0 },
      { x1: -2.9, z1: 6.9, x2: -2.9, z2: 2.7, y: 0 },
      { x1: 2.9, z1: 6.9, x2: 2.9, z2: 2.7, y: 0 },
      { x1: -2.9, z1: 2.7, x2: -1.1, z2: 2.7, y: 0 },
      { x1: 2.9, z1: 2.7, x2: 1.1, z2: 2.7, y: 0 },
      { x1: -2.9, z1: -2.4, x2: -1.1, z2: -2.4, y: 0 },
      { x1: 2.9, z1: -2.4, x2: 1.1, z2: -2.4, y: 0 },
      { x1: -2.9, z1: -2.4, x2: -2.9, z2: -7.4, y: 0 },
      { x1: 2.9, z1: -2.4, x2: 2.9, z2: -7.4, y: 0 },
      { x1: -2.9, z1: -7.4, x2: 2.9, z2: -7.4, y: 0 },
    ],
    puzzleGates: [
      { id: 'h13_bridge', kind: 'bridge', x: 0, z: 0.15, w: 2.2, d: 5.3, y0: 0, y1: 0 },
    ],
    puzzleNodes: [
      {
        kind: 'floorSwitch',
        x: -1.9,
        y: 0,
        z: 3.9,
        r: 0.56,
        action: { openGateIds: ['h13_bridge'], message: '⚙️ Gears Engaged! Iron Drawbridge Raised!' },
      },
    ],
    runeLines: [
      { color: '#f59e0b', points: [[-1.9, 0, 3.9], [-1.0, 0, 2.7], [0, 0, 2.7]] },
    ],
    chests: [
      { x: 1.9, y: 0, z: 3.9, r: 0.52, item: 'wing', rot: -0.4 },
    ],
    steamVents: [
      { x: 0, y: 0, z: -3.7, r: 1.25, freq: 1.45, phase: 0.6, duty: 0.58, pushX: 5.8, pushY: 11.2, pushZ: 3.2 },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'boiler', x: -4.4, y: -0.1, z: 4.4, scale: 1.1, rot: 0.4 },
      { type: 'clockTower', x: 4.6, y: -0.1, z: -5.2, scale: 1.15, rot: -0.3 },
      { type: 'giantGear', x: -4.5, y: 0.2, z: -0.4, scale: 1.35, rot: 0.2 },
    ],
  },

  // =========================================================================
  // HOLE 14: The Clockwork Turnstile (Par 4) — Spinning cross-turnstiles + hidden walls
  // =========================================================================
  {
    id: 14,
    theme: 'steampunk',
    name: 'Chronometer Vault',
    par: 4,
    hint: 'Use the Light Ball to see the hidden vault partitions between the spinning clock hands!',
    tee: { x: 0, y: 0, z: 5.8 },
    cup: { x: 0, y: 0, z: -5.8, radius: 0.36 },
    camera: { yaw: 0.26, pitch: 0.74, distance: 17.2, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 6.4, rz: 9.4, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 6.6, d: 14.4, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.3, z1: 7.2, x2: 3.3, z2: 7.2, y: 0 },
      { x1: -3.3, z1: 7.2, x2: -3.3, z2: -7.2, y: 0 },
      { x1: 3.3, z1: 7.2, x2: 3.3, z2: -7.2, y: 0 },
      { x1: -3.3, z1: -7.2, x2: 3.3, z2: -7.2, y: 0 },
      // Hidden vault dividers
      { x1: -3.3, z1: 0, x2: -1.1, z2: 0, y: 0, h: 0.56, hidden: true },
      { x1: 1.1, z1: 0, x2: 3.3, z2: 0, y: 0, h: 0.56, hidden: true },
      { x1: -1.3, z1: -3.6, x2: 1.3, z2: -3.6, y: 0, h: 0.56, hidden: true },
    ],
    chests: [
      { x: -2.1, y: 0, z: 4.5, r: 0.52, item: 'light', rot: 0.5 },
    ],
    bumpers: [],
    movers: [
      { kind: 'turnstile', x: 0, y: 0, z: 2.3, armLen: 1.65, armThick: 0.24, h: 0.54, omega: 1.2, phase: 0 },
      { kind: 'turnstile', x: 0, y: 0, z: -2.0, armLen: 1.55, armThick: 0.24, h: 0.54, omega: -1.35, phase: 0.8 },
    ],
    scenery: [
      { type: 'clockTower', x: -4.8, y: -0.1, z: 0, scale: 1.25, rot: 0.2 },
      { type: 'giantGear', x: 4.8, y: 0.6, z: 2.2, scale: 1.35, rot: 0.5 },
      { type: 'giantGear', x: 4.8, y: 0.6, z: -2.5, scale: 1.2, rot: 1.1 },
      { type: 'gaslamp', x: -4.0, y: -0.05, z: -6.2, scale: 1.0 },
    ],
  },

  // =========================================================================
  // HOLE 15: Aether Foundry (Par 4) — Conveyors + Steam Vents + Magic Ball chest
  // =========================================================================
  {
    id: 15,
    theme: 'steampunk',
    name: 'Aether Foundry',
    par: 4,
    hint: 'Cross-conveyors and steam vents guard the furnace floor — grab the Magic Ball to cut through wind!',
    tee: { x: 0, y: 0, z: 5.8 },
    cup: { x: 0, y: 0.75, z: -5.8, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.70, distance: 17.4, target: [0, 0.4, -0.2] },
    island: { cx: 0, cz: -0.2, rx: 6.4, rz: 9.4, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 4.6, w: 6.0, d: 4.6, y0: 0, y1: 0 },
      { type: 'conveyor', x: 0, z: 2.8, w: 5.6, d: 2.2, y0: 0, y1: 0, conveyorDir: [1, 0], conveyorSpeed: 6.2 },
      { type: 'green', x: 0, z: 0.6, w: 6.0, d: 3.4, y0: 0.75, y1: 0, slopeAxis: 'z' },
      { type: 'green', x: 0, z: -4.2, w: 6.4, d: 6.2, y0: 0.75, y1: 0.75 },
      { type: 'conveyor', x: 0, z: -2.6, w: 6.0, d: 2.2, y0: 0.75, y1: 0.75, conveyorDir: [-1, 0], conveyorSpeed: 6.5 },
    ],
    walls: [
      { x1: -3.0, z1: 6.9, x2: 3.0, z2: 6.9, y: 0 },
      { x1: -3.0, z1: 6.9, x2: -3.0, z2: 2.3, y: 0 },
      { x1: 3.0, z1: 6.9, x2: 3.0, z2: 2.3, y: 0 },
      { x1: -3.0, z1: 2.3, x2: -3.0, z2: -1.1, y: 0, h: 1.25 },
      { x1: 3.0, z1: 2.3, x2: 3.0, z2: -1.1, y: 0, h: 1.25 },
      { x1: -3.0, z1: -1.1, x2: -3.2, z2: -1.1, y: 0.75 },
      { x1: 3.0, z1: -1.1, x2: 3.2, z2: -1.1, y: 0.75 },
      { x1: -3.2, z1: -1.1, x2: -3.2, z2: -7.3, y: 0.75 },
      { x1: 3.2, z1: -1.1, x2: 3.2, z2: -7.3, y: 0.75 },
      { x1: -3.2, z1: -7.3, x2: 3.2, z2: -7.3, y: 0.75 },
    ],
    chests: [
      { x: -2.0, y: 0, z: 4.8, r: 0.52, item: 'magic', rot: 0.4 },
    ],
    steamVents: [
      { x: -1.2, y: 0.75, z: -4.4, r: 1.2, freq: 1.5, phase: 0, duty: 0.56, pushX: 6.0, pushY: 11.2, pushZ: 2.8 },
      { x: 1.2, y: 0.75, z: -4.4, r: 1.2, freq: 1.5, phase: 2.6, duty: 0.56, pushX: -6.0, pushY: 11.2, pushZ: 2.8 },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'smokestack', x: -4.6, y: 0.2, z: -4.2, scale: 1.35 },
      { type: 'smokestack', x: 4.6, y: 0.2, z: -4.2, scale: 1.35 },
      { type: 'boiler', x: -4.4, y: -0.1, z: 3.6, scale: 1.15, rot: 0.3 },
      { type: 'pipeArch', x: 0, y: 0.75, z: -1.4, scale: 1.25 },
    ],
  },

  // =========================================================================
  // HOLE 16: Phantom Switchback (Par 4) — Hidden diagonal bank walls + pneumatic tube
  // =========================================================================
  {
    id: 16,
    theme: 'steampunk',
    name: 'Phantom Switchback',
    par: 4,
    hint: 'Expose the invisible diagonal bank walls with the Light Ball to line up the pneumatic tube!',
    tee: { x: -2.2, y: 0, z: 5.6 },
    cup: { x: 2.2, y: 0.6, z: -5.6, radius: 0.36 },
    camera: { yaw: 0.30, pitch: 0.74, distance: 17.5, target: [0, 0.3, 0.0] },
    island: { cx: 0, cz: 0, rx: 6.8, rz: 9.4, baseY: -0.75 },
    surfaces: [
      { type: 'water', x: 0, z: -0.4, w: 10.4, d: 4.2, y0: -0.5, y1: -0.5 },
      { type: 'green', x: 0, z: 4.4, w: 6.8, d: 5.4, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: -4.9, w: 6.8, d: 4.8, y0: 0.6, y1: 0.6 },
    ],
    walls: [
      { x1: -3.4, z1: 7.1, x2: 3.4, z2: 7.1, y: 0 },
      { x1: -3.4, z1: 7.1, x2: -3.4, z2: 1.7, y: 0 },
      { x1: 3.4, z1: 7.1, x2: 3.4, z2: 1.7, y: 0 },
      { x1: -3.4, z1: 1.7, x2: 3.4, z2: 1.7, y: 0 },
      // Upper deck
      { x1: -3.4, z1: -2.5, x2: 3.4, z2: -2.5, y: 0.6 },
      { x1: -3.4, z1: -2.5, x2: -3.4, z2: -7.3, y: 0.6 },
      { x1: 3.4, z1: -2.5, x2: 3.4, z2: -7.3, y: 0.6 },
      { x1: -3.4, z1: -7.3, x2: 3.4, z2: -7.3, y: 0.6 },
      // Invisible diagonal baffles on both decks
      { x1: -3.4, z1: 3.8, x2: 0.9, z2: 3.8, y: 0, h: 0.56, hidden: true },
      { x1: 0.2, z1: 5.4, x2: 0.2, z2: 1.7, y: 0, h: 0.56, hidden: true },
      { x1: -1.4, z1: -4.8, x2: 1.4, z2: -3.4, y: 0.6, h: 0.56, hidden: true },
      { x1: -0.4, z1: -5.4, x2: 3.4, z2: -4.4, y: 0.6, h: 0.56, hidden: true },
    ],
    chests: [
      { x: -2.2, y: 0, z: 4.5, r: 0.52, item: 'light', rot: 0.4 },
    ],
    tubes: [
      {
        id: 'tube_16',
        inX: 2.1,
        inY: 0,
        inZ: 2.4,
        outX: -2.1,
        outY: 0.6,
        outZ: -3.2,
        outDir: [0.35, -0.94],
        launchSpeed: 5.4,
        r: 0.54,
        color: '#a855f7',
      },
    ],
    bumpers: [],
    movers: [
      { kind: 'piston', x: -3.2, y: 0.6, z: -5.6, dirX: 1, dirZ: 0, strokeLen: 3.1, w: 0.72, h: 0.56, d: 0.82, freq: 2.0, phase: 0, kickForce: 12.0 },
    ],
    scenery: [
      { type: 'pipeArch', x: 0, y: -0.1, z: -0.4, scale: 1.3 },
      { type: 'clockTower', x: -4.9, y: 0.2, z: -5.6, scale: 1.15, rot: 0.4 },
      { type: 'giantGear', x: 4.9, y: 0.4, z: 3.5, scale: 1.3, rot: 0.2 },
    ],
  },

  // =========================================================================
  // HOLE 17: Clockwork Maze (Par 4) — Color-Coded 2-Button Branching Maze Tease
  // =========================================================================
  {
    id: 17,
    theme: 'steampunk',
    name: 'Clockwork Maze',
    par: 4,
    hint: 'Amber button flips Amber doors; Cyan button flips Cyan doors! Press again to reverse.',
    tee: { x: 0, y: 0, z: 6.4 },
    cup: { x: 0, y: 0, z: -6.6, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.78, distance: 19.2, target: [0, 0.2, -0.1] },
    island: { cx: 0, cz: -0.1, rx: 6.6, rz: 10.6, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: -0.1, w: 7.0, d: 15.6, y0: 0, y1: 0 },
    ],
    walls: [
      // Outer perimeter
      { x1: -3.5, z1: 7.7, x2: 3.5, z2: 7.7, y: 0 },
      { x1: -3.5, z1: 7.7, x2: -3.5, z2: -7.9, y: 0 },
      { x1: 3.5, z1: 7.7, x2: 3.5, z2: -7.9, y: 0 },
      { x1: -3.5, z1: -7.9, x2: 3.5, z2: -7.9, y: 0 },

      // Maze horizontal divider 1 (separates South Entry from Middle Corridors at z = 3.4)
      // Left doorway: [-3.5..-1.2], Right doorway: [1.2..3.5], Center solid wall: [-1.2..1.2]
      { x1: -1.2, z1: 3.4, x2: 1.2, z2: 3.4, y: 0 },

      // Central spine dividing West & East corridors (z = 3.4 down to z = -2.2)
      { x1: 0.0, z1: 3.4, x2: 0.0, z2: -2.2, y: 0 },

      // West corridor inner baffle (makes West lane zig-zag cleanly)
      { x1: -3.5, z1: 0.8, x2: -1.7, z2: 0.8, y: 0 },

      // East corridor inner baffle
      { x1: 1.7, z1: 0.8, x2: 3.5, z2: 0.8, y: 0 },

      // Maze horizontal divider 2 (separates Middle Corridors from North Cup Vault at z = -2.2)
      // Left doorway: [-3.5..-1.2], Right doorway: [1.2..3.5], Center solid wall: [-1.2..1.2]
      { x1: -1.2, z1: -2.2, x2: 1.2, z2: -2.2, y: 0 },

      // Inner Cup Vault funnel walls
      { x1: -3.5, z1: -4.8, x2: -1.3, z2: -4.8, y: 0 },
      { x1: 1.3, z1: -4.8, x2: 3.5, z2: -4.8, y: 0 },
    ],
    puzzleGates: [
      // AMBER CIRCUIT (#f59e0b): West Entry starts CLOSED, East Entry starts OPEN
      { id: 'h17_a1', label: 'Amber West Door', color: '#f59e0b', kind: 'barrier', x1: -3.4, z1: 3.4, x2: -1.25, z2: 3.4, y: 0, h: 0.65 },
      { id: 'h17_a2', label: 'Amber East Door', color: '#f59e0b', kind: 'barrier', x1: 1.25, z1: 3.4, x2: 3.4, z2: 3.4, y: 0, h: 0.65, openInitially: true },

      // CYAN CIRCUIT (#38bdf8): West Exit to Cup starts CLOSED, East Exit starts CLOSED
      { id: 'h17_c1', label: 'Cyan West Vault', color: '#38bdf8', kind: 'barrier', x1: -3.4, z1: -2.2, x2: -1.25, z2: -2.2, y: 0, h: 0.65 },
      { id: 'h17_c2', label: 'Cyan East Vault', color: '#38bdf8', kind: 'barrier', x1: 1.25, z1: -2.2, x2: 3.4, z2: -2.2, y: 0, h: 0.65 },
    ],
    puzzleNodes: [
      // Amber Button in South Entry -> Opens Amber West Door (closes Amber East Door)
      {
        kind: 'clockWheel',
        label: 'Amber Button',
        color: '#f59e0b',
        x: -2.2,
        y: 0,
        z: 5.2,
        r: 0.64,
        toggleGateIds: ['h17_a1', 'h17_a2'],
      },
      // Cyan Button inside West Corridor -> Opens Cyan Vault Doors to reach the Cup!
      {
        kind: 'clockWheel',
        label: 'Cyan Button',
        color: '#38bdf8',
        x: -2.1,
        y: 0,
        z: -0.6,
        r: 0.64,
        toggleGateIds: ['h17_c1', 'h17_c2'],
      },
    ],
    runeLines: [
      { color: '#f59e0b', points: [[-2.2, 0, 5.2], [-2.2, 0, 3.4], [2.2, 0, 3.4]] },
      { color: '#38bdf8', points: [[-2.1, 0, -0.6], [-2.1, 0, -2.2], [2.1, 0, -2.2]] },
    ],
    steamVents: [
      { x: 0, y: 0, z: -4.8, r: 1.0, freq: 1.45, phase: 0.5, duty: 0.48, pushX: 5.0, pushY: 10.8, pushZ: 2.2 },
    ],
    bumpers: [
      { x: 2.2, y: 0, z: -0.6, r: 0.42, bounce: 1.2 },
    ],
    movers: [
      { kind: 'gear', x: 0, y: 0, z: 5.2, r: 1.2, omega: 2.4, phase: 0 },
    ],
    scenery: [
      { type: 'clockTower', x: -5.0, y: -0.1, z: -6.4, scale: 1.25, rot: 0.3 },
      { type: 'smokestack', x: 5.0, y: -0.1, z: -5.4, scale: 1.3 },
      { type: 'boiler', x: -4.9, y: -0.1, z: 4.4, scale: 1.15, rot: 0.5 },
      { type: 'giantGear', x: 4.9, y: 0.5, z: 2.0, scale: 1.4, rot: 0.8 },
    ],
  },

  // =========================================================================
  // HOLE 18: The Grand Chronometer (Par 10) — 4-Level Monumental Clocktower!
  // Ascend from the Pendulum Vault (y=0) -> Escapement Mezzanine (y=1.6)
  // -> The Great Clock Face Dial (y=3.2) -> The Belfry Crown (y=4.8)
  // using color-coded clock switches, fuse kegs, sequential midnight chimes,
  // invisible watch-crystal walls, drawbridges, and 4 hidden clockwork tunnels!
  // =========================================================================
  {
    id: 18,
    theme: 'steampunk',
    name: 'The Grand Chronometer',
    par: 10,
    grandClock: true,
    cupSealed: true,
    hint: 'Ascend all 4 levels of the Grand Clock! Flip colored gear-switches, grab the Light Ball to expose hidden tunnels & walls, and chime Bells I-II-III at the Clock Face to unseal the Belfry Cup!',
    tee: { x: 0, y: 0, z: 16.8 },
    cup: { x: 0, y: 4.8, z: -23.7, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.66, distance: 25.0, target: [0, 3.0, -11.5] },
    cameraIntro: {
      holdDuration: 1.15,
      twistDuration: 1.85,
      endYaw: 0.22,
      endPitch: 0.72,
      endDistance: 21.5,
      endLook: [0, 0.4, 13.4],
    },
    island: { cx: 0, cz: -3.2, rx: 9.0, rz: 24.5, baseY: -0.9 },
    surfaces: [
      // ---- ABYSSAL COOLANT & GEAR SUMP (beneath Tier 1->2 & Tier 2->3 chasms) ----
      { type: 'water', x: 0, z: 7.5, w: 13.6, d: 3.4, y0: -0.55, y1: -0.55 },
      { type: 'water', x: 0, z: -5.0, w: 13.6, d: 4.4, y0: -0.55, y1: -0.55 },
      { type: 'water', x: 0, z: -19.1, w: 10.6, d: 3.8, y0: -0.55, y1: -0.55 },

      // ---- LEVEL 1: THE PENDULUM VAULT (y = 0.0, z: 9.0..18.2) ----
      { type: 'green', x: 0, z: 13.6, w: 10.8, d: 9.2, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: 13.2, w: 2.3, d: 4.6, y0: 0, y1: 0 },

      // ---- LEVEL 1 -> LEVEL 2 WEST CLOCKWORK ESCALATOR RAMP (y: 0.0 -> 1.6) ----
      { type: 'wood', x: -4.2, z: 7.5, w: 2.4, d: 3.0, y0: 1.6, y1: 0, slopeAxis: 'z' },
      {
        type: 'boost',
        x: -4.2,
        z: 7.5,
        w: 1.9,
        d: 3.0,
        y0: 1.6,
        y1: 0,
        slopeAxis: 'z',
        boostDir: [0, -1],
        boostForce: 15.2,
      },

      // ---- LEVEL 2: THE ESCAPEMENT GEARWORKS MEZZANINE (y = 1.6, z: -3.0..6.0) ----
      // West Wing (Mainspring Foundry)
      { type: 'green', x: -4.2, z: 1.5, w: 4.0, d: 9.0, y0: 1.6, y1: 1.6 },
      {
        type: 'conveyor',
        label: 'West Conveyor',
        x: -4.7,
        z: 1.5,
        w: 2.2,
        d: 3.8,
        y0: 1.6,
        y1: 1.6,
        conveyorDir: [0, 1],
        conveyorSpeed: 5.8,
        reversibleId: 'h18_cyan_conv',
      },
      // Center Chamber (Escapement Axle)
      { type: 'green', x: 0, z: 0.8, w: 4.4, d: 7.6, y0: 1.6, y1: 1.6 },
      // East Wing (Piston & Foundry Gallery)
      { type: 'green', x: 4.2, z: 1.5, w: 4.0, d: 9.0, y0: 1.6, y1: 1.6 },
      { type: 'fast', x: 4.2, z: 1.8, w: 1.7, d: 4.4, y0: 1.6, y1: 1.6 },

      // ---- LEVEL 2 -> LEVEL 3 CENTER ESCALATOR RAMP (y: 1.6 -> 3.2, after Violet Bridge) ----
      { type: 'wood', x: 0, z: -5.6, w: 2.4, d: 2.8, y0: 3.2, y1: 1.6, slopeAxis: 'z' },
      {
        type: 'boost',
        x: 0,
        z: -5.6,
        w: 1.9,
        d: 2.8,
        y0: 3.2,
        y1: 1.6,
        slopeAxis: 'z',
        boostDir: [0, -1],
        boostForce: 15.6,
      },

      // ---- LEVEL 3: THE GREAT CLOCK FACE DIAL (y = 3.2, Regular Octagon centered at (0, -12.2)) ----
      {
        type: 'green',
        x: 0,
        z: -12.2,
        w: 10.4,
        d: 10.4,
        y0: 3.2,
        y1: 3.2,
        poly: [
          [-2.15, -7.0],
          [2.15, -7.0],
          [5.2, -10.05],
          [5.2, -14.35],
          [2.15, -17.4],
          [-2.15, -17.4],
          [-5.2, -14.35],
          [-5.2, -10.05],
        ],
      },

      // ---- LEVEL 3 -> LEVEL 4 GOLDEN BELFRY ESCALATOR RAMP (y: 3.2 -> 4.8, after Golden Bridge) ----
      { type: 'wood', x: 0, z: -19.6, w: 2.4, d: 2.4, y0: 4.8, y1: 3.2, slopeAxis: 'z' },
      {
        type: 'boost',
        x: 0,
        z: -19.6,
        w: 1.9,
        d: 2.4,
        y0: 4.8,
        y1: 3.2,
        slopeAxis: 'z',
        boostDir: [0, -1],
        boostForce: 16.5,
      },

      // ---- LEVEL 4: THE BELFRY CROWN SANCTUARY (y = 4.8, z: -25.0..-20.8) ----
      {
        type: 'green',
        x: 0,
        z: -22.9,
        w: 7.2,
        d: 4.2,
        y0: 4.8,
        y1: 4.8,
        poly: [
          [-3.6, -20.8],
          [3.6, -20.8],
          [3.6, -23.4],
          [1.8, -25.0],
          [-1.8, -25.0],
          [-3.6, -23.4],
        ],
      },
    ],
    walls: [
      // ==================== LEVEL 1: PENDULUM VAULT (y = 0) ====================
      { x1: -5.4, z1: 18.2, x2: 5.4, z2: 18.2, y: 0 },
      { x1: -5.4, z1: 18.2, x2: -5.4, z2: 9.0, y: 0 },
      { x1: 5.4, z1: 18.2, x2: 5.4, z2: 9.0, y: 0 },
      // North retaining wall (leaves West Ramp doorway [-5.4..-3.0] open behind Amber Gate)
      { x1: -3.0, z1: 9.0, x2: 5.4, z2: 9.0, y: 0 },
      // West ramp guide divider
      { x1: -2.8, z1: 12.2, x2: -2.8, z2: 9.0, y: 0 },
      // Small framing rib near SW Light Ball nook
      { x1: -5.4, z1: 14.6, x2: -3.8, z2: 14.6, y: 0 },
      // Level 1 INVISIBLE AETHER WALLS guarding Hidden Tunnel #1 (exposed by Light Ball!)
      { x1: 2.6, z1: 13.4, x2: 2.6, z2: 10.9, y: 0, h: 0.58, hidden: true },
      { x1: 2.6, z1: 13.4, x2: 4.2, z2: 13.4, y: 0, h: 0.58, hidden: true },

      // West Escalator Ramp tall side walls (y: 0..2.15)
      { x1: -5.4, z1: 9.0, x2: -5.4, z2: 6.0, y: 0, h: 2.15 },
      { x1: -3.0, z1: 9.0, x2: -3.0, z2: 6.0, y: 0, h: 2.15 },

      // ==================== LEVEL 2: ESCAPEMENT MEZZANINE (y = 1.6) ====================
      // Outer perimeter
      { x1: -6.2, z1: 6.0, x2: -6.2, z2: -3.0, y: 1.6 },
      { x1: -6.2, z1: 6.0, x2: -5.4, z2: 6.0, y: 1.6 },
      { x1: -3.0, z1: 6.0, x2: -2.2, z2: 6.0, y: 1.6 },
      { x1: -2.2, z1: 6.0, x2: -2.2, z2: 4.6, y: 1.6 },
      { x1: -2.2, z1: 4.6, x2: 2.2, z2: 4.6, y: 1.6 },
      { x1: 2.2, z1: 4.6, x2: 2.2, z2: 6.0, y: 1.6 },
      { x1: 2.2, z1: 6.0, x2: 6.2, z2: 6.0, y: 1.6 },
      { x1: 6.2, z1: 6.0, x2: 6.2, z2: -3.0, y: 1.6 },
      // North retaining wall (leaves center Violet Bridge doorway [-1.2..+1.2])
      { x1: -6.2, z1: -3.0, x2: -1.2, z2: -3.0, y: 1.6 },
      { x1: 1.2, z1: -3.0, x2: 6.2, z2: -3.0, y: 1.6 },
      // West-to-Center spine (doorway at z: 2.0..0.0 gated by Cyan West Door)
      { x1: -2.2, z1: 4.6, x2: -2.2, z2: 2.0, y: 1.6 },
      { x1: -2.2, z1: 0.0, x2: -2.2, z2: -3.0, y: 1.6 },
      // East-to-Center spine (doorway at z: 2.0..0.0 gated by Amber East Door)
      { x1: 2.2, z1: 4.6, x2: 2.2, z2: 2.0, y: 1.6 },
      { x1: 2.2, z1: 0.0, x2: 2.2, z2: -3.0, y: 1.6 },
      // Level 2 INVISIBLE AETHER BAFFLE shielding NW Violet Alcove (angled cleanly toward East lane!)
      { x1: -6.2, z1: -1.2, x2: -3.7, z2: -0.7, y: 1.6, h: 0.58, hidden: true },

      // Center Escalator Ramp tall side walls (y: 1.6..3.75)
      { x1: -1.2, z1: -4.2, x2: -1.2, z2: -7.0, y: 1.6, h: 2.15 },
      { x1: 1.2, z1: -4.2, x2: 1.2, z2: -7.0, y: 1.6, h: 2.15 },

      // ==================== LEVEL 3: THE GREAT CLOCK FACE (y = 3.2) ====================
      // South 6-o'clock rim (leaves escalator opening [-1.2..1.2])
      { x1: -2.15, z1: -7.0, x2: -1.2, z2: -7.0, y: 3.2 },
      { x1: 1.2, z1: -7.0, x2: 2.15, z2: -7.0, y: 3.2 },
      // Bouncy brass diagonal clock bezel walls + cardinal walls
      { x1: 2.15, z1: -7.0, x2: 5.2, z2: -10.05, y: 3.2, bouncy: true },
      { x1: 5.2, z1: -10.05, x2: 5.2, z2: -14.35, y: 3.2 },
      { x1: 5.2, z1: -14.35, x2: 2.15, z2: -17.4, y: 3.2, bouncy: true },
      // North 12-o'clock rim (leaves Golden Belfry opening [-1.2..1.2])
      { x1: 2.15, z1: -17.4, x2: 1.2, z2: -17.4, y: 3.2 },
      { x1: -1.2, z1: -17.4, x2: -2.15, z2: -17.4, y: 3.2 },
      { x1: -2.15, z1: -17.4, x2: -5.2, z2: -14.35, y: 3.2, bouncy: true },
      { x1: -5.2, z1: -14.35, x2: -5.2, z2: -10.05, y: 3.2 },
      { x1: -5.2, z1: -10.05, x2: -2.15, z2: -7.0, y: 3.2, bouncy: true },
      // Level 3 INVISIBLE WATCH-CRYSTAL PARTITIONS (exposed by Light Ball!)
      { x1: -3.2, z1: -9.8, x2: -1.8, z2: -9.8, y: 3.2, h: 0.56, hidden: true },
      { x1: 1.8, z1: -9.8, x2: 3.2, z2: -9.8, y: 3.2, h: 0.56, hidden: true },
      { x1: -1.35, z1: -14.7, x2: 1.35, z2: -14.7, y: 3.2, h: 0.56, hidden: true },

      // Golden Belfry Escalator tall side walls (y: 3.2..5.35)
      { x1: -1.2, z1: -18.4, x2: -1.2, z2: -20.8, y: 3.2, h: 2.15 },
      { x1: 1.2, z1: -18.4, x2: 1.2, z2: -20.8, y: 3.2, h: 2.15 },

      // ==================== LEVEL 4: THE BELFRY CROWN SANCTUARY (y = 4.8) ====================
      { x1: -3.6, z1: -20.8, x2: -1.2, z2: -20.8, y: 4.8 },
      { x1: 1.2, z1: -20.8, x2: 3.6, z2: -20.8, y: 4.8 },
      { x1: -3.6, z1: -20.8, x2: -3.6, z2: -23.4, y: 4.8 },
      { x1: 3.6, z1: -20.8, x2: 3.6, z2: -23.4, y: 4.8 },
      { x1: -3.6, z1: -23.4, x2: -1.8, z2: -25.0, y: 4.8, bouncy: true },
      { x1: 3.6, z1: -23.4, x2: 1.8, z2: -25.0, y: 4.8, bouncy: true },
      { x1: -1.8, z1: -25.0, x2: 1.8, z2: -25.0, y: 4.8 },
    ],
    puzzleGates: [
      // AMBER CIRCUIT (#f59e0b): West Ramp Gate starts CLOSED; Level 2 East Door starts OPEN
      {
        id: 'h18_amber_ramp',
        label: 'Amber Ramp Gate',
        color: '#f59e0b',
        kind: 'barrier',
        x1: -5.3,
        z1: 9.0,
        x2: -3.1,
        z2: 9.0,
        y: 0,
        h: 0.68,
      },
      {
        id: 'h18_amber_east2',
        label: 'Amber East Door',
        color: '#f59e0b',
        kind: 'barrier',
        x1: 2.2,
        z1: 1.95,
        x2: 2.2,
        z2: 0.05,
        y: 1.6,
        h: 0.68,
        openInitially: true,
      },

      // CYAN CIRCUIT (#38bdf8): Level 2 West-to-Center Door starts CLOSED (+ reverses West Conveyor!)
      {
        id: 'h18_cyan_wdoor',
        label: 'Cyan West Door',
        color: '#38bdf8',
        kind: 'barrier',
        x1: -2.2,
        z1: 1.95,
        x2: -2.2,
        z2: 0.05,
        y: 1.6,
        h: 0.68,
      },

      // CRACKED BRASS BULKHEAD in Level 2 East Foundry (blast with Fuse Keg or Cannon Ball!)
      {
        id: 'h18_east_crack',
        label: 'Foundry Bulkhead',
        kind: 'crackedWall',
        x1: 2.3,
        z1: -0.7,
        x2: 6.1,
        z2: -0.7,
        y: 1.6,
        h: 0.68,
      },

      // VIOLET CIRCUIT (#a855f7): Level 2 -> Level 3 Grand Drawbridge & Archway Gate
      {
        id: 'h18_violet_gate',
        label: 'Violet Clock Gate',
        color: '#a855f7',
        kind: 'barrier',
        x1: -1.15,
        z1: -3.0,
        x2: 1.15,
        z2: -3.0,
        y: 1.6,
        h: 0.68,
      },
      {
        id: 'h18_violet_bridge',
        label: 'Violet Drawbridge',
        color: '#a855f7',
        kind: 'bridge',
        x: 0,
        z: -3.6,
        w: 2.4,
        d: 1.28,
        y0: 1.6,
        y1: 1.6,
      },

      // GOLDEN MIDNIGHT CIRCUIT (#facc15): Level 3 -> Level 4 Belfry Crown Gate & Drawbridge
      {
        id: 'h18_belfry_gate',
        label: 'Belfry Crown Gate',
        color: '#facc15',
        kind: 'barrier',
        x1: -1.15,
        z1: -17.4,
        x2: 1.15,
        z2: -17.4,
        y: 3.2,
        h: 0.72,
      },
      {
        id: 'h18_belfry_bridge',
        label: 'Golden Belfry Bridge',
        color: '#facc15',
        kind: 'bridge',
        x: 0,
        z: -17.9,
        w: 2.4,
        d: 1.08,
        y0: 3.2,
        y1: 3.2,
      },
    ],
    puzzleNodes: [
      // 0. AMBER WHEEL (Level 1 SE) -> Opens West Ramp Gate up to Level 2!
      {
        kind: 'clockWheel',
        label: 'Amber Gear-Switch',
        color: '#f59e0b',
        x: 4.0,
        y: 0,
        z: 16.0,
        r: 0.64,
        toggleGateIds: ['h18_amber_ramp', 'h18_amber_east2'],
      },
      // 1. CYAN WHEEL #1 (Level 2 West Landing) -> Reverses West Conveyor & opens Cyan West Door!
      {
        kind: 'clockWheel',
        label: 'Cyan Gear-Switch',
        color: '#38bdf8',
        x: -5.0,
        y: 1.6,
        z: 4.7,
        r: 0.62,
        toggleGateIds: ['h18_cyan_conv', 'h18_cyan_wdoor'],
      },
      // 2. CYAN WHEEL #2 (Level 2 Center Chamber) -> Paired Cyan control from Center/East side!
      {
        kind: 'clockWheel',
        label: 'Cyan Relay Switch',
        color: '#38bdf8',
        x: 0.0,
        y: 1.6,
        z: 3.4,
        r: 0.58,
        toggleGateIds: ['h18_cyan_conv', 'h18_cyan_wdoor'],
      },
      // 3. AMBER WHEEL #2 (Level 2 East Gallery) -> Paired Amber control so East arrivals can never lock out!
      {
        kind: 'clockWheel',
        label: 'Amber Relay Switch',
        color: '#f59e0b',
        x: 3.2,
        y: 1.6,
        z: 4.6,
        r: 0.58,
        toggleGateIds: ['h18_amber_ramp', 'h18_amber_east2'],
      },
      // 4. VIOLET MAINSPRING PLATE (Level 2 NW Alcove) -> Permanently Opens Violet Clock Gate & Raises Violet Drawbridge to Level 3!
      {
        kind: 'floorSwitch',
        label: 'Violet Mainspring Switch',
        color: '#a855f7',
        x: -3.2,
        y: 1.6,
        z: -2.0,
        r: 0.64,
        action: {
          openGateIds: ['h18_violet_gate', 'h18_violet_bridge'],
          message: '⚙️ Violet Mainspring Engaged! Grand Clock Drawbridge Raised!',
        },
      },
      // 5. FUSE KEG (Level 2 East Foundry) -> Blasts open Cracked Brass Bulkhead to Hidden Tunnel #2 & Cannon Chest!
      {
        kind: 'fuseKeg',
        x: 4.8,
        y: 1.6,
        z: 0.25,
        r: 0.48,
        action: {
          openGateIds: ['h18_east_crack'],
          wallShatter: true,
          message: '💥 Foundry Bulkhead Blasted! Secret Chute & Cannon Chest Exposed!',
        },
      },
      // 6-8. THREE CLOCKTOWER CHIME BELLS (Level 3 Great Clock Face: 9 -> 3 -> 12 o'clock!)
      {
        kind: 'bell',
        order: 1,
        group: 'h18_midnight_chime',
        x: -3.7,
        y: 3.2,
        z: -12.2,
        r: 0.56,
      },
      {
        kind: 'bell',
        order: 2,
        group: 'h18_midnight_chime',
        x: 3.7,
        y: 3.2,
        z: -12.2,
        r: 0.56,
      },
      {
        kind: 'bell',
        order: 3,
        group: 'h18_midnight_chime',
        x: 0.0,
        y: 3.2,
        z: -15.9,
        r: 0.56,
        action: {
          openGateIds: ['h18_belfry_gate', 'h18_belfry_bridge'],
          freezeMoverIndices: [5],
          unsealCup: true,
          message: '🔔 MIDNIGHT CHIME! Clock Hands Frozen & Belfry Crown Unsealed!',
        },
      },
      // 9. EMERALD PRESSURE VALVE (Level 4 West Belfry Ledge) -> Shuts off Belfry Steam Vent!
      {
        kind: 'floorSwitch',
        color: '#10b981',
        x: -2.7,
        y: 4.8,
        z: -21.8,
        r: 0.52,
        action: {
          openGateIds: ['h18_belfry_valve'],
          message: '⚙️ Belfry Steam Valve Closed! Clear Shot to the Cup!',
        },
      },
    ],
    runeLines: [
      // Amber circuit trace (Level 1)
      { color: '#f59e0b', points: [[4.0, 0, 16.0], [1.6, 0, 14.5], [-4.2, 0, 14.5], [-4.2, 0, 9.0]] },
      // Cyan circuit trace (Level 2)
      { color: '#38bdf8', points: [[-5.0, 1.6, 4.7], [-4.7, 1.6, 3.8], [-2.2, 1.6, 1.0], [0.0, 1.6, 3.4]] },
      // Violet circuit trace (Level 2 NW -> Center Drawbridge)
      { color: '#a855f7', points: [[-3.2, 1.6, -2.0], [-2.2, 1.6, -1.0], [-2.2, 1.6, 1.0], [0, 1.6, -3.0]] },
      // Midnight Chime sequence trace (Level 3 Clock Face: I -> II -> III -> Belfry Gate)
      {
        color: '#facc15',
        points: [
          [-3.7, 3.2, -12.2],
          [0, 3.2, -9.2],
          [3.7, 3.2, -12.2],
          [0, 3.2, -15.9],
          [0, 3.2, -17.4],
        ],
      },
      // Emerald steam valve trace (Level 4)
      { color: '#10b981', points: [[-2.7, 4.8, -21.8], [0, 4.8, -22.5]] },
    ],
    tubes: [
      // HIDDEN TUNNEL #1: Level 1 East Secret Alcove (behind invisible walls!) -> Level 2 East Wing
      {
        id: 'tube_secret_e1',
        label: 'Hidden Pendulum Bypass',
        hidden: true,
        inX: 4.3,
        inY: 0,
        inZ: 10.1,
        outX: 4.8,
        outY: 1.6,
        outZ: 5.2,
        outDir: [0, -1],
        launchSpeed: 5.0,
        r: 0.54,
        color: '#10b981',
        arcY: 2.2,
      },
      // HIDDEN TUNNEL #2: Level 2 NE Secret Room (behind Cracked Brass Bulkhead!) -> Level 3 Clock Face (4 o'clock)
      {
        id: 'tube_secret_2to3',
        label: 'Mainspring Foundry Chute',
        showPipe: true,
        inX: 4.9,
        inY: 1.6,
        inZ: -1.9,
        outX: 4.0,
        outY: 3.2,
        outZ: -10.6,
        outDir: [-0.94, 0.34],
        launchSpeed: 4.5,
        r: 0.54,
        color: '#f97316',
        arcX: 6.4,
        arcY: 2.9,
      },
      // HIDDEN TUNNEL #3: Level 3 Watchmaker's Cross-Dial Shortcut (9:30 behind Bell I -> 2:30 straight into Bell II!)
      {
        id: 'tube_dial_cross',
        label: "Watchmaker's Cross-Dial Tunnel",
        hidden: true,
        inX: -4.35,
        inY: 3.2,
        inZ: -13.95,
        outX: 4.35,
        outY: 3.2,
        outZ: -13.95,
        outDir: [-0.28, 0.96],
        launchSpeed: 4.6,
        r: 0.48,
        color: '#fde047',
        arcY: 1.6,
      },
      // HIDDEN TUNNEL #4: Gated Belfry Spire Express (Level 3 11-o'clock, unlocked at Midnight! -> Level 4 East Belfry Ledge)
      {
        id: 'tube_belfry_express',
        label: 'Secret Belfry Spire Conduit',
        hidden: true,
        requiresGateId: 'h18_belfry_gate',
        inX: -2.9,
        inY: 3.2,
        inZ: -15.6,
        outX: 2.6,
        outY: 4.8,
        outZ: -21.7,
        outDir: [-0.62, -0.78],
        launchSpeed: 4.6,
        r: 0.5,
        color: '#a855f7',
        arcY: 5.8,
      },
    ],
    chests: [
      // Level 1 SW: Light Ball to reveal all invisible watch-crystal walls & hidden tunnels!
      { x: -4.1, y: 0, z: 16.4, r: 0.52, item: 'light', rot: 0.45 },
      // Level 2 NW: Curve Ball for bending around the Clock Face & Bells!
      { x: -5.1, y: 1.6, z: -2.1, r: 0.5, item: 'curve', rot: 0.4 },
      // Level 2 NE Secret Vault (behind Cracked Wall): Cannon Ball!
      { x: 3.2, y: 1.6, z: -1.9, r: 0.5, item: 'cannon', rot: -0.4 },
      // Level 3 SW Dial: Light Ball Recharge for the Great Clock Face!
      { x: -2.4, y: 3.2, z: -8.5, r: 0.48, item: 'light', rot: 0.3 },
    ],
    steamVents: [
      // Level 2 West Wing timed vent (skirt east edge or time it — tuned to stay inside Level 2!)
      { x: -5.5, y: 1.6, z: 0.1, r: 0.85, freq: 1.35, phase: 0.3, duty: 0.44, pushX: 3.4, pushY: 5.6, pushZ: 2.2 },
      // Level 4 Belfry Crown final guard vent (shut off by Emerald Valve at West ledge!)
      {
        x: 0,
        y: 4.8,
        z: -22.5,
        r: 0.88,
        freq: 1.45,
        phase: 0.5,
        duty: 0.48,
        pushX: 4.2,
        pushY: 6.2,
        pushZ: 3.0,
        offGateId: 'h18_belfry_valve',
      },
    ],
    bumpers: [
      // Level 1 twin brass pendulum flankers
      { x: -2.2, y: 0, z: 15.2, r: 0.38, bounce: 1.25 },
      { x: 2.2, y: 0, z: 15.2, r: 0.38, bounce: 1.25 },
      // Level 4 Belfry Crown final cup guards
      { x: -1.55, y: 4.8, z: -22.5, r: 0.38, bounce: 1.25 },
      { x: 1.55, y: 4.8, z: -22.5, r: 0.38, bounce: 1.25 },
    ],
    movers: [
      // 0: Level 1 Grand Brass Clock Pendulum
      {
        kind: 'pendulum',
        x: 0,
        y: 0,
        z: 13.2,
        axis: 'x',
        armLen: 2.4,
        pivotHeight: 2.68,
        bobRadius: 0.45,
        maxAngle: 0.9,
        freq: 1.35,
        phase: 0,
        frameSpan: 3.1,
      },
      // 1: Level 1 Mainspring Floor Gear
      { kind: 'gear', x: 0, y: 0, z: 10.7, r: 1.25, omega: 2.3, phase: 0 },
      // 2 & 3: Level 2 Center Counter-Rotating Escapement Gears
      { kind: 'gear', x: -0.9, y: 1.6, z: 1.2, r: 1.15, omega: 2.4, phase: 0 },
      { kind: 'gear', x: 0.9, y: 1.6, z: -0.4, r: 1.15, omega: -2.4, phase: 0.4 },
      // 4: Level 2 East Gallery Spring-Loaded Steam Piston
      {
        kind: 'piston',
        x: 5.95,
        y: 1.6,
        z: 2.2,
        dirX: -1,
        dirZ: 0,
        strokeLen: 2.55,
        w: 0.68,
        h: 0.56,
        d: 0.78,
        freq: 1.85,
        phase: 0.4,
        kickForce: 11.2,
      },
      // 5: Level 3 Great Clock Face Giant Cathedral Clock Hands (frozen at 45° X when Midnight Chime rings!)
      {
        kind: 'turnstile',
        style: 'clockHands',
        x: 0,
        y: 3.2,
        z: -12.2,
        len: 2.35,
        thick: 0.26,
        h: 0.54,
        omega: 0.78,
        arms: 4,
        phase: 0.35,
      },
    ],
    scenery: [
      { type: 'smokestack', x: -7.4, y: -0.4, z: 14.5, scale: 1.25 },
      { type: 'smokestack', x: 7.4, y: -0.4, z: 14.5, scale: 1.25 },
      { type: 'boiler', x: -7.8, y: 1.0, z: 1.4, scale: 1.15, rot: 0.4 },
      { type: 'boiler', x: 7.8, y: 1.0, z: 1.4, scale: 1.15, rot: -0.4 },
      { type: 'pipeArch', x: 0, y: 1.6, z: -3.0, scale: 1.15 },
      { type: 'pipeArch', x: 0, y: 3.2, z: -17.4, scale: 1.15 },
      { type: 'gaslamp', x: -4.2, y: 4.8, z: -24.5, scale: 1.0 },
      { type: 'gaslamp', x: 4.2, y: 4.8, z: -24.5, scale: 1.0 },
    ],
  },
];

// Atmospheric Steampunk Alley weather & lighting progression across all 18 holes
const STEAMPUNK_WEATHER = {
  1:  { timeOfDay: 'brass_dusk',      condition: 'clear',  icon: '⚙️', label: 'Brassworks Dusk',    rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  2:  { timeOfDay: 'brass_dusk',      condition: 'breeze', icon: '💨', label: 'Steam Draft',        rain: 0.0,  lightning: false, wind: { x: 0.6, z: -0.4, mph: 5 } },
  3:  { timeOfDay: 'gaslight',        condition: 'clear',  icon: '🏮', label: 'Gaslight Alley',     rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  4:  { timeOfDay: 'foundry',         condition: 'clear',  icon: '🔥', label: 'Piston Foundry',     rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  5:  { timeOfDay: 'aether_dawn',     condition: 'breeze', icon: '🌬️', label: 'Canal Draft',        rain: 0.0,  lightning: false, wind: { x: -0.7, z: -0.3, mph: 6 } },
  6:  { timeOfDay: 'foundry',         condition: 'clear',  icon: '♨️', label: 'Boiler Mist',        rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  7:  { timeOfDay: 'brass_dusk',      condition: 'clear',  icon: '⚙️', label: 'Clockwork Glow',     rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  8:  { timeOfDay: 'clockwork_night', condition: 'clear',  icon: '🔦', label: 'Aether Midnight',    rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  9:  { timeOfDay: 'foundry',         condition: 'breeze', icon: '🌬️', label: 'Turbine Gale',       rain: 0.0,  lightning: false, wind: { x: 0.8, z: 0.2, mph: 8 } },
  10: { timeOfDay: 'brass_dusk',      condition: 'rain',   icon: '🌧️', label: 'Soot Drizzle',       rain: 0.35, lightning: false, wind: { x: 0.4, z: 0.4, mph: 5 } },
  11: { timeOfDay: 'clockwork_night', condition: 'clear',  icon: '🏮', label: 'Shadow Conduit',     rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  12: { timeOfDay: 'foundry',         condition: 'clear',  icon: '⚡', label: 'Spark Chamber',      rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  13: { timeOfDay: 'aether_dawn',     condition: 'rain',   icon: '🌧️', label: 'Canal Showers',      rain: 0.45, lightning: false, wind: { x: -0.6, z: 0.5, mph: 7 } },
  14: { timeOfDay: 'clockwork_night', condition: 'clear',  icon: '🔦', label: 'Chronometer Vault',  rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  15: { timeOfDay: 'foundry',         condition: 'wind',   icon: '💨', label: 'Furnace Updraft',    rain: 0.0,  lightning: false, wind: { x: 0.9, z: 0.1, mph: 11 } },
  16: { timeOfDay: 'gaslight',        condition: 'clear',  icon: '🏮', label: 'Phantom Alley',      rain: 0.0,  lightning: false, wind: { x: 0, z: 0, mph: 0 } },
  17: { timeOfDay: 'foundry',         condition: 'storm',  icon: '⚡', label: 'Tesla Squall',       rain: 0.6,  lightning: true,  wind: { x: -0.7, z: 0.5, mph: 9 } },
  18: { timeOfDay: 'clockwork_night', condition: 'storm',  icon: '🕰️', label: 'Grand Clocktower',   rain: 0.0,  lightning: true,  wind: { x: 0, z: 0, mph: 0 } },
};

STEAMPUNK_COURSES.forEach((c) => {
  const w = STEAMPUNK_WEATHER[c.id] || STEAMPUNK_WEATHER[1];
  const wLen = Math.hypot(w.wind.x, w.wind.z);
  c.weather = {
    ...w,
    wind: {
      x: wLen > 0.001 ? w.wind.x / wLen : 0,
      z: wLen > 0.001 ? w.wind.z / wLen : 0,
      mph: w.wind.mph,
    },
  };
  c.pirates = [];
});

export const STEAMPUNK_TOTAL_PAR = STEAMPUNK_COURSES.reduce((acc, c) => acc + c.par, 0);
