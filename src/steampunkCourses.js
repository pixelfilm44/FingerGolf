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
  // HOLE 18: Grand Clockwork Labyrinth (Par 5) — 3-Circuit Intricate Maze!
  // =========================================================================
  {
    id: 18,
    theme: 'steampunk',
    name: 'Grand Clockwork Maze',
    par: 5,
    hint: 'Trace the colored doors through the Grand Clockwork Maze! Each button flips its matching color doors.',
    tee: { x: 0, y: 0, z: 7.8 },
    cup: { x: 0, y: 0, z: -8.0, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.80, distance: 22.8, target: [0, 0.2, -0.1] },
    island: { cx: 0, cz: -0.1, rx: 7.6, rz: 12.6, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: -0.1, w: 8.4, d: 18.4, y0: 0, y1: 0 },
    ],
    walls: [
      // Outer perimeter (x: -4.2..4.2, z: 9.1..-9.3)
      { x1: -4.2, z1: 9.1, x2: 4.2, z2: 9.1, y: 0 },
      { x1: -4.2, z1: 9.1, x2: -4.2, z2: -9.3, y: 0 },
      { x1: 4.2, z1: 9.1, x2: 4.2, z2: -9.3, y: 0 },
      { x1: -4.2, z1: -9.3, x2: 4.2, z2: -9.3, y: 0 },

      // ---- ROW 1 DIVIDER (z = 5.0): Separates South Lobby from 3 Corridors ----
      // Doorways: West [-4.2..-1.6], Center [-1.2..1.2] (blocked by wall), East [1.6..4.2]
      { x1: -1.6, z1: 5.0, x2: 1.6, z2: 5.0, y: 0 },

      // ---- VERTICAL CORRIDOR WALLS (West / Center / East) ----
      // Left spine at x = -1.5 (z = 5.0 to -5.2, with cross-gap at z = -1.4..-3.2)
      { x1: -1.5, z1: 5.0, x2: -1.5, z2: -1.2, y: 0 },
      { x1: -1.5, z1: -3.4, x2: -1.5, z2: -5.4, y: 0 },

      // Right spine at x = 1.5 (z = 5.0 to -5.2, with cross-gap at z = 1.4..-0.6)
      { x1: 1.5, z1: 5.0, x2: 1.5, z2: 1.6, y: 0 },
      { x1: 1.5, z1: -0.6, x2: 1.5, z2: -5.4, y: 0 },

      // ---- INTERNAL MAZE BAFFLES ----
      // West lane mid-divider at z = 1.6 (doorway [-4.2..-1.5] has Cyan Door W2)
      // East lane upper divider at z = -2.0 (doorway [1.5..4.2] has Amber Door E2)
      // Center lane bottom wall at z = 2.0 (seals Center except via side cross-passages)
      { x1: -1.5, z1: 2.0, x2: 1.5, z2: 2.0, y: 0 },

      // ---- ROW 3 DIVIDER (z = -5.4): Separates Maze from North Cup Vault ----
      // Solid flanks [-4.2..-1.5] and [1.5..4.2]; Center doorway [-1.5..1.5] has Violet Vault Door!
      { x1: -4.2, z1: -5.4, x2: -1.5, z2: -5.4, y: 0 },
      { x1: 1.5, z1: -5.4, x2: 4.2, z2: -5.4, y: 0 },

      // Hidden aether maze baffles in the lobby & cup approach (exposed by Light Ball!)
      { x1: -1.4, z1: 6.8, x2: 1.4, z2: 6.8, y: 0, h: 0.56, hidden: true },
    ],
    puzzleGates: [
      // AMBER CIRCUIT (#f59e0b):
      // - Amber West Entry (z=5.0, West): starts CLOSED -> open to enter West lane!
      // - Amber East Exit (z=-2.0, East): starts OPEN -> closes when Amber flips
      { id: 'h18_a1', label: 'Amber West Entry', color: '#f59e0b', kind: 'barrier', x1: -4.1, z1: 5.0, x2: -1.6, z2: 5.0, y: 0, h: 0.68 },
      { id: 'h18_a2', label: 'Amber East Gate', color: '#f59e0b', kind: 'barrier', x1: 1.6, z1: -2.0, x2: 4.1, z2: -2.0, y: 0, h: 0.68, openInitially: true },

      // CYAN CIRCUIT (#38bdf8):
      // - Cyan East Entry (z=5.0, East): starts CLOSED
      // - Cyan West Mid-Door (z=1.6, West): starts OPEN -> lets you reach the Violet Button!
      // - Cyan Cross-Gate (x=1.5, z=1.6..-0.6): starts CLOSED -> shortcut from East to Center
      { id: 'h18_c1', label: 'Cyan East Entry', color: '#38bdf8', kind: 'barrier', x1: 1.6, z1: 5.0, x2: 4.1, z2: 5.0, y: 0, h: 0.68 },
      { id: 'h18_c2', label: 'Cyan West Mid-Door', color: '#38bdf8', kind: 'barrier', x1: -4.1, z1: 1.6, x2: -1.6, z2: 1.6, y: 0, h: 0.68, openInitially: true },
      { id: 'h18_c3', label: 'Cyan East Bridge-Door', color: '#38bdf8', kind: 'barrier', x1: 1.5, z1: 1.5, x2: 1.5, z2: -0.5, y: 0, h: 0.68 },

      // VIOLET CIRCUIT (#a855f7):
      // - Violet West-to-Center Door (x=-1.5, z=-1.3..-3.3): starts CLOSED
      // - Violet Grand Cup Vault (z=-5.4, Center): starts CLOSED
      { id: 'h18_v1', label: 'Violet Center Passage', color: '#a855f7', kind: 'barrier', x1: -1.5, z1: -1.3, x2: -1.5, z2: -3.3, y: 0, h: 0.68 },
      { id: 'h18_v2', label: 'Violet Cup Vault', color: '#a855f7', kind: 'barrier', x1: -1.45, z1: -5.4, x2: 1.45, z2: -5.4, y: 0, h: 0.68 },
    ],
    puzzleNodes: [
      // 1. AMBER BUTTON (South-West Lobby) -> Flips Amber Doors (opens West Entry!)
      {
        kind: 'clockWheel',
        label: 'Amber Button',
        color: '#f59e0b',
        x: -2.8,
        y: 0,
        z: 7.1,
        r: 0.64,
        toggleGateIds: ['h18_a1', 'h18_a2'],
      },
      // 2. CYAN BUTTON (South-East Lobby) -> Flips Cyan Doors (if pressed, opens East Entry & Cross-Gate, closes West Mid-Door — press again to reverse!)
      {
        kind: 'clockWheel',
        label: 'Cyan Button',
        color: '#38bdf8',
        x: 2.8,
        y: 0,
        z: 7.1,
        r: 0.64,
        toggleGateIds: ['h18_c1', 'h18_c2', 'h18_c3'],
      },
      // 3. VIOLET BUTTON (North-West Chamber, reached via West Corridor!) -> Opens Violet Passage into Center & Violet Cup Vault!
      {
        kind: 'clockWheel',
        label: 'Violet Button',
        color: '#a855f7',
        x: -2.85,
        y: 0,
        z: -3.6,
        r: 0.64,
        toggleGateIds: ['h18_v1', 'h18_v2'],
      },
    ],
    runeLines: [
      { color: '#f59e0b', points: [[-2.8, 0, 7.1], [-2.8, 0, 5.0]] },
      { color: '#38bdf8', points: [[2.8, 0, 7.1], [2.8, 0, 5.0]] },
      { color: '#a855f7', points: [[-2.85, 0, -3.6], [-1.5, 0, -2.3], [0, 0, -2.3], [0, 0, -5.4]] },
    ],
    chests: [
      { x: 0, y: 0, z: 5.9, r: 0.5, item: 'light', rot: 0 },
    ],
    steamVents: [
      { x: 0, y: 0, z: -3.8, r: 0.95, freq: 1.5, phase: 0, duty: 0.48, pushX: 4.5, pushY: 11.0, pushZ: 2.2 },
    ],
    bumpers: [
      { x: -1.8, y: 0, z: -7.5, r: 0.4, bounce: 1.25 },
      { x: 1.8, y: 0, z: -7.5, r: 0.4, bounce: 1.25 },
    ],
    movers: [
      { kind: 'gear', x: -2.85, y: 0, z: 3.3, r: 1.1, omega: 2.5, phase: 0 },
      { kind: 'piston', x: -4.0, y: 0, z: -6.8, dirX: 1, dirZ: 0, strokeLen: 2.6, w: 0.68, h: 0.56, d: 0.78, freq: 1.9, phase: 0, kickForce: 11.5 },
    ],
    scenery: [
      { type: 'clockTower', x: -5.6, y: -0.1, z: -8.2, scale: 1.35, rot: 0.3 },
      { type: 'clockTower', x: 5.6, y: -0.1, z: -8.2, scale: 1.35, rot: -0.3 },
      { type: 'smokestack', x: -5.6, y: -0.1, z: 4.5, scale: 1.3 },
      { type: 'smokestack', x: 5.2, y: -0.1, z: 4.5, scale: 1.3 },
      { type: 'pipeArch', x: 0, y: 0.2, z: -1.4, scale: 1.4 },
      { type: 'giantGear', x: -5.0, y: 0.5, z: -1.6, scale: 1.5, rot: 0.4 },
      { type: 'giantGear', x: 5.0, y: 0.5, z: -1.6, scale: 1.5, rot: -0.4 },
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
