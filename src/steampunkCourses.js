/**
 * 18 Hand-Crafted Steampunk Grandfather Clock 3D Cutaway Mini-Golf Holes ("The Grand Chronometer")
 * A continuous bottom-to-top vertical ascent inside a colossal Steam-Driven Grandfather Clock:
 *   - Holes 1–3:   Zone 1 · Boiler Plinth & Hydraulic Oil Sump (0m -> +7m)
 *   - Holes 4–7:   Zone 2 · Steam-Piston Weight Shaft & Pendulum Waist (+12m -> +23m)
 *   - Holes 8–10:  Zone 3 · Mainspring Foundry & Fusee Steam Belts (+27m -> +35m)
 *   - Holes 11–13: Zone 4 · Ruby-Jeweled Movement & Pneumatic Conduits (+38m -> +45m)
 *   - Holes 14–16: Zone 5 · Behind the Roman Dial & Moon-Phase Steam Lifts (+48m -> +54m)
 *   - Holes 17–18: Zone 6 · Tesla Chime Belfry & Astral Finial Crown (+58m -> +64m)
 *
 * Every hole has a single normal hole cup whose hydraulic piston launches the ball UP
 * to the next level's tee — no level-skipping shortcut lifts!
 */

export const STEAMPUNK_COURSES = [
  // =========================================================================
  // HOLE 1: Boiler Plinth Sump (Par 2) — 0m Base of the Steam Grandfather Clock!
  // =========================================================================
  {
    id: 1,
    theme: 'steampunk',
    name: 'Boiler Plinth Sump',
    par: 2,
    hint: 'Start in the boiler room at the base of the Grandfather Clock! Ride the brass floor gear into the hydraulic cup.',
    grandfatherClock: {
      zone: 'plinth',
      floorLabel: '0m · Boiler Plinth Base',
      liftStyle: 'hydraulicRam',
    },
    tee: { x: 0, y: 0, z: 4.4 },
    cup: { x: 0, y: 0, z: -4.2, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.72, distance: 14.4, target: [0, 0.2, 0.0] },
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
      { type: 'fast', x: 0, z: 2.7, w: 1.5, d: 2.0, y0: 0, y1: 0 },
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
      { kind: 'gear', x: 0, y: 0, z: 0.4, r: 1.75, omega: 2.6, phase: 0 },
    ],
    scenery: [
      { type: 'pipeArch', x: 0, y: 0, z: 2.7, scale: 1.06 },
      { type: 'boiler', x: 3.45, y: -0.05, z: 2.6, scale: 1.0, rot: -0.5 },
      { type: 'smokestack', x: -3.55, y: -0.05, z: -2.8, scale: 1.1 },
      { type: 'giantGear', x: 3.4, y: 0.45, z: -1.1, scale: 1.15, rot: 0.35 },
      { type: 'gaslamp', x: -3.15, y: -0.05, z: 4.8, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 2: Steam-Pump Conveyors (Par 3) — +3.5m Boiler Dogleg & Corner Gear
  // =========================================================================
  {
    id: 2,
    theme: 'steampunk',
    name: 'Steam-Pump Conveyors',
    par: 3,
    hint: 'Iron conveyor belts and a corner brass gear drive your ball around the steam-boiler bend!',
    grandfatherClock: {
      zone: 'plinth',
      floorLabel: '+3.5m · Steam-Pump Sump',
      liftStyle: 'hydraulicRam',
      arrivalStyle: 'hydraulicRam',
    },
    tee: { x: -3.2, y: 0, z: 4.6 },
    cup: { x: 4.5, y: 0, z: -2.6, radius: 0.36 },
    camera: { yaw: 0.34, pitch: 0.74, distance: 16.0, target: [0.4, 0.2, 0.5] },
    island: { cx: 0.5, cz: 0.6, rx: 7.6, rz: 7.4, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: -3.2, z: 2.2, w: 3.6, d: 7.6, y0: 0, y1: 0 },
      { type: 'green', x: 0.6, z: -2.6, w: 11.2, d: 3.6, y0: 0, y1: 0 },
      { type: 'conveyor', x: -3.2, z: 1.2, w: 2.5, d: 3.4, y0: 0, y1: 0, conveyorDir: [0, -1], conveyorSpeed: 6.2 },
      { type: 'conveyor', x: 1.4, z: -2.6, w: 4.2, d: 2.4, y0: 0, y1: 0, conveyorDir: [0, 1], conveyorSpeed: 5.8 },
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
      { x: -1.3, y: 0, z: -2.6, r: 0.38, bounce: 1.2 },
    ],
    movers: [
      { kind: 'gear', x: -3.1, y: 0, z: -2.3, r: 1.25, omega: -2.7, phase: 0 },
    ],
    scenery: [
      { type: 'boiler', x: 1.8, y: -0.05, z: 2.6, scale: 1.1, rot: -0.4 },
      { type: 'smokestack', x: 4.4, y: -0.05, z: 2.4, scale: 1.2 },
      { type: 'giantGear', x: -0.1, y: 0.4, z: 2.8, scale: 1.15, rot: 1.1 },
      { type: 'pipeArch', x: -3.2, y: 0, z: 2.4, scale: 0.85 },
      { type: 'gaslamp', x: -5.5, y: -0.05, z: 3.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 3: Aether Blueprint (Par 3) — +7m Plinth Crown & First Light Ball!
  // =========================================================================
  {
    id: 3,
    theme: 'steampunk',
    name: 'Aether Blueprint',
    par: 3,
    hint: 'Hit the brass chest for the Light Ball — equip it to illuminate hidden aether-crystal baffles!',
    grandfatherClock: {
      zone: 'plinth',
      floorLabel: '+7m · Aether Boiler Crown',
      liftStyle: 'hydraulicRam',
      arrivalStyle: 'hydraulicRam',
    },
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
      // Invisible aether-crystal chicane walls — revealed by Light Ball!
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
      { type: 'pipeArch', x: 0, y: 0, z: 3.4, scale: 1.32 },
      { type: 'boiler', x: 4.1, y: -0.05, z: 2.0, scale: 1.0, rot: -0.8 },
      { type: 'smokestack', x: -4.1, y: -0.05, z: -2.4, scale: 1.15 },
      { type: 'giantGear', x: 4.05, y: 0.45, z: -2.2, scale: 1.2, rot: 0.25 },
      { type: 'gaslamp', x: -3.65, y: -0.05, z: 5.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 4: Steam-Piston Press (Par 3) — +12m Weight Shaft & Brushed-Brass Runner!
  // =========================================================================
  {
    id: 4,
    theme: 'steampunk',
    name: 'Steam-Piston Press',
    par: 3,
    hint: 'Inside the glass counterweight shaft! Speed down the brushed-brass plate past three steam pistons.',
    grandfatherClock: {
      zone: 'pendulumTrunk',
      floorLabel: '+12m · Lower Weight Shaft',
      liftStyle: 'hydraulicRam',
      arrivalStyle: 'hydraulicRam',
    },
    tee: { x: 0, y: 0, z: 5.2 },
    cup: { x: 0, y: 0, z: -5.2, radius: 0.36 },
    camera: { yaw: 0.26, pitch: 0.72, distance: 16.0, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 5.4, rz: 8.6, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 5.2, d: 13.4, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: 0, w: 2.0, d: 6.8, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -2.6, z1: 6.7, x2: 2.6, z2: 6.7, y: 0 },
      { x1: -2.6, z1: 6.7, x2: -2.6, z2: -6.7, y: 0 },
      { x1: 2.6, z1: 6.7, x2: 2.6, z2: -6.7, y: 0 },
      { x1: -2.6, z1: -6.7, x2: 2.6, z2: -6.7, y: 0 },
    ],
    bumpers: [
      { x: -1.45, y: 0, z: -4.1, r: 0.38, bounce: 1.2 },
      { x: 1.45, y: 0, z: -4.1, r: 0.38, bounce: 1.2 },
    ],
    movers: [
      { kind: 'piston', x: -2.4, y: 0, z: 2.6, dirX: 1, dirZ: 0, strokeLen: 3.3, w: 0.78, h: 0.56, d: 0.85, freq: 2.05, phase: 0, kickForce: 12.2 },
      { kind: 'piston', x: 2.4, y: 0, z: 0.0, dirX: -1, dirZ: 0, strokeLen: 3.3, w: 0.78, h: 0.56, d: 0.85, freq: 2.05, phase: 2.1, kickForce: 12.2 },
      { kind: 'piston', x: -2.4, y: 0, z: -2.6, dirX: 1, dirZ: 0, strokeLen: 3.3, w: 0.78, h: 0.56, d: 0.85, freq: 2.05, phase: 4.2, kickForce: 12.2 },
    ],
    scenery: [
      { type: 'pipeArch', x: 0, y: 0, z: 4.0, scale: 1.15 },
      { type: 'smokestack', x: -3.85, y: -0.05, z: 1.8, scale: 1.15 },
      { type: 'smokestack', x: 3.85, y: -0.05, z: -1.6, scale: 1.15 },
      { type: 'boiler', x: -3.75, y: -0.05, z: -4.2, scale: 1.0, rot: 0.4 },
    ],
  },

  // =========================================================================
  // HOLE 5: Hydraulic Steam-Lift (Par 3) — +16m Center Hydraulic Elevator Platform!
  // =========================================================================
  {
    id: 5,
    theme: 'steampunk',
    name: 'Hydraulic Steam-Lift',
    par: 3,
    hint: 'Spin off the brass feeder gear onto the center Hydraulic Steam Elevator to ride up across the boiler sump!',
    grandfatherClock: {
      zone: 'pendulumTrunk',
      floorLabel: '+16m · Hydraulic Sight-Chamber',
      liftStyle: 'sightGlass',
      arrivalStyle: 'hydraulicRam',
    },
    tee: { x: 0, y: 0, z: 5.0 },
    cup: { x: 0, y: 0.75, z: -5.3, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.70, distance: 16.6, target: [0, 0.3, -0.2] },
    island: { cx: 0, cz: -0.2, rx: 6.2, rz: 9.0, baseY: -0.75 },
    surfaces: [
      { type: 'water', x: 0, z: 0.25, w: 9.8, d: 4.8, y0: -0.52, y1: -0.52 },
      { type: 'green', x: 0, z: 4.5, w: 5.4, d: 3.8, y0: 0, y1: 0 },
      // Mid-hole Pressurized Hydraulic Elevator Pad pumping smoothly from y=0 up to y=0.75!
      {
        type: 'green',
        x: 0,
        z: 0.25,
        w: 2.72,
        d: 4.84,
        y0: 0,
        y1: 0,
        hydraulicLift: { lowY: 0, highY: 0.75, period: 4.6, phase: 0 },
      },
      { type: 'green', x: 0, z: -4.65, w: 5.8, d: 5.1, y0: 0.75, y1: 0.75 },
    ],
    walls: [
      { x1: -2.7, z1: 6.4, x2: 2.7, z2: 6.4, y: 0 },
      { x1: -2.7, z1: 6.4, x2: -2.7, z2: 2.6, y: 0 },
      { x1: 2.7, z1: 6.4, x2: 2.7, z2: 2.6, y: 0 },
      { x1: -2.7, z1: 2.6, x2: -1.38, z2: 2.6, y: 0 },
      { x1: 1.38, z1: 2.6, x2: 2.7, z2: 2.6, y: 0 },
      // Upper deck retaining walls
      { x1: -2.9, z1: -2.1, x2: -2.9, z2: -7.2, y: 0.75 },
      { x1: 2.9, z1: -2.1, x2: 2.9, z2: -7.2, y: 0.75 },
      { x1: -2.9, z1: -7.2, x2: 2.9, z2: -7.2, y: 0.75 },
      { x1: -2.9, z1: -2.1, x2: -1.38, z2: -2.1, y: 0.75 },
      { x1: 1.38, z1: -2.1, x2: 2.9, z2: -2.1, y: 0.75 },
    ],
    bumpers: [
      { x: -1.15, y: 0.75, z: -3.9, r: 0.4, bounce: 1.25 },
      { x: 1.15, y: 0.75, z: -3.9, r: 0.4, bounce: 1.25 },
    ],
    movers: [
      { kind: 'gear', x: 0, y: 0, z: 3.65, r: 1.02, omega: 1.95, phase: 0 },
    ],
    scenery: [
      { type: 'pipeArch', x: 0, y: 0, z: 2.6, scale: 1.18 },
      { type: 'pipeArch', x: 0, y: 0.75, z: -2.1, scale: 1.26 },
      { type: 'boiler', x: -4.15, y: -0.1, z: 4.4, scale: 1.05, rot: 0.3 },
      { type: 'smokestack', x: 4.2, y: 0.3, z: -4.5, scale: 1.2 },
    ],
  },

  // =========================================================================
  // HOLE 6: Steam Vents & Brass Turbine (Par 3) — +19.5m Steam Geysers + Turbine!
  // =========================================================================
  {
    id: 6,
    theme: 'steampunk',
    name: 'Boiler Valve & Turbine',
    par: 3,
    hint: 'Hit the brass pressure valve to shut off the steam geysers, then thread the spinning Brass Steam-Turbine!',
    grandfatherClock: {
      zone: 'pendulumTrunk',
      floorLabel: '+19.5m · Steam Relief Gallery',
      liftStyle: 'sightGlass',
      arrivalStyle: 'sightGlass',
    },
    tee: { x: 0, y: 0, z: 5.2 },
    cup: { x: 0, y: 0, z: -5.2, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.70, distance: 16.2, target: [0, 0.35, 0.0] },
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
      { x: -1.1, y: 0, z: 2.0, r: 1.22, freq: 1.35, phase: 0, duty: 0.56, pushX: 6.0, pushY: 11.2, pushZ: 3.0, offGateId: 'h6_vents' },
      { x: 1.1, y: 0, z: -0.1, r: 1.22, freq: 1.35, phase: 1.8, duty: 0.56, pushX: -6.0, pushY: 11.2, pushZ: 3.0, offGateId: 'h6_vents' },
    ],
    puzzleNodes: [
      {
        kind: 'floorSwitch',
        x: -2.0,
        y: 0,
        z: 3.7,
        r: 0.52,
        action: { openGateIds: ['h6_vents'], message: '⚙️ Boiler Valve Closed! Steam Geysers Depressurized!' },
      },
    ],
    runeLines: [
      { color: '#f59e0b', points: [[-2.0, 0, 3.7], [-1.1, 0, 2.0], [1.1, 0, -0.1]] },
    ],
    bumpers: [
      { x: 1.65, y: 0, z: 2.6, r: 0.4, bounce: 1.2 },
    ],
    movers: [
      { kind: 'windmill', x: 0, y: 0, z: -2.7, hubHeight: 1.52, bladeLen: 1.48, bladeWidth: 0.34, omega: 1.2, phase: 0 },
    ],
    scenery: [
      { type: 'boiler', x: -3.95, y: -0.05, z: 0.6, scale: 1.1, rot: 0.2 },
      { type: 'smokestack', x: 3.95, y: -0.05, z: -2.2, scale: 1.2 },
      { type: 'gaslamp', x: -3.5, y: -0.05, z: -5.5, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 7: Pendulum Gear Train (Par 3) — +23m Pendulum Bob & 3 Meshing Gears!
  // =========================================================================
  {
    id: 7,
    theme: 'steampunk',
    name: 'Pendulum Gear Train',
    par: 3,
    hint: 'Three counter-rotating brass gears mesh beneath the Grandfather Pendulum — loot the Curve Ball chest!',
    grandfatherClock: {
      zone: 'pendulumTrunk',
      floorLabel: '+23m · Central Pendulum Waist',
      liftStyle: 'sightGlass',
      arrivalStyle: 'sightGlass',
    },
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
      { kind: 'gear', x: -1.1, y: 0, z: 2.4, r: 1.58, omega: 2.8, phase: 0 },
      { kind: 'gear', x: 1.1, y: 0, z: 0.2, r: 1.58, omega: -2.8, phase: 0.4 },
      { kind: 'gear', x: -1.1, y: 0, z: -2.0, r: 1.58, omega: 2.8, phase: 0.8 },
      {
        kind: 'pendulum',
        x: 0,
        y: 0,
        z: -3.8,
        axis: 'x',
        armLen: 2.35,
        pivotHeight: 2.6,
        bobRadius: 0.43,
        maxAngle: 0.86,
        freq: 1.38,
        phase: 0.5,
      },
    ],
    scenery: [
      { type: 'giantGear', x: -4.35, y: 0.5, z: 0.2, scale: 1.35, rot: 0.3 },
      { type: 'giantGear', x: 4.35, y: 0.5, z: -1.8, scale: 1.25, rot: 0.9 },
      { type: 'boiler', x: 4.3, y: -0.05, z: 3.2, scale: 1.0, rot: -0.5 },
      { type: 'gaslamp', x: -3.85, y: -0.05, z: -5.8, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 8: Mainspring Aether Maze (Par 4) — +27m Coiled Copper Mainsprings!
  // =========================================================================
  {
    id: 8,
    theme: 'steampunk',
    name: 'Mainspring Aether Maze',
    par: 4,
    hint: 'Coiled copper mainsprings power this deck — use the Light Ball to expose the aether-crystal labyrinth!',
    grandfatherClock: {
      zone: 'mainspring',
      floorLabel: '+27m · Mainspring Foundry',
      liftStyle: 'sightGlass',
      arrivalStyle: 'sightGlass',
    },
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
      // Invisible watch-crystal maze walls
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
      { type: 'smokestack', x: 4.65, y: -0.05, z: 3.6, scale: 1.18 },
      { type: 'boiler', x: -4.65, y: -0.05, z: 1.0, scale: 1.05, rot: 0.6 },
      { type: 'giantGear', x: -4.6, y: 0.45, z: -3.8, scale: 1.25, rot: 0.4 },
      { type: 'gaslamp', x: -4.1, y: -0.05, z: 5.6, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 9: Turbine & Escapement Climb (Par 4) — +31m Steam-Turbine + Tick-Tock Escapement!
  // =========================================================================
  {
    id: 9,
    theme: 'steampunk',
    name: 'Turbine & Escapement',
    par: 4,
    hint: 'Boost up the fusee ramp through the Brass Steam-Turbine and time the stepping Tick-Tock Escapement!',
    grandfatherClock: {
      zone: 'mainspring',
      floorLabel: '+31m · Spiral Fusee Cones',
      liftStyle: 'sightGlass',
      arrivalStyle: 'sightGlass',
    },
    tee: { x: 0, y: 0, z: 5.4 },
    cup: { x: 0, y: 0.85, z: -5.2, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.68, distance: 16.8, target: [0, 0.5, -0.2] },
    island: { cx: 0, cz: -0.2, rx: 5.8, rz: 9.0, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 4.6, w: 5.0, d: 4.4, y0: 0, y1: 0 },
      { type: 'green', x: 0, z: 0.8, w: 5.0, d: 3.2, y0: 0.85, y1: 0, slopeAxis: 'z' },
      { type: 'green', x: 0, z: -3.8, w: 5.8, d: 6.0, y0: 0.85, y1: 0.85 },
      { type: 'boost', x: 0, z: 1.2, w: 1.6, d: 2.0, y0: 0.85, y1: 0, slopeAxis: 'z', boostDir: [0, -1], boostForce: 8.8 },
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
      { kind: 'windmill', x: 0, y: 0.85, z: -1.1, hubHeight: 1.52, bladeLen: 1.5, bladeWidth: 0.34, omega: 1.22, phase: 0 },
      {
        kind: 'escapement',
        x: 0,
        y: 0.85,
        z: -3.3,
        len: 1.72,
        thick: 0.24,
        h: 0.54,
        beatPeriod: 1.2,
        maxAngle: 0.54,
        phase: 0,
      },
    ],
    scenery: [
      { type: 'smokestack', x: 4.15, y: 0.3, z: -4.4, scale: 1.2 },
      { type: 'boiler', x: -3.9, y: -0.05, z: 3.8, scale: 1.0, rot: 0.5 },
      { type: 'gaslamp', x: 3.45, y: 0.8, z: -6.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 10: Reversing Steam Belts (Par 2) — +35m Dual Conveyors & Wind-Up Tick-Bot!
  // =========================================================================
  {
    id: 10,
    theme: 'steampunk',
    name: 'Reversing Steam Belts',
    par: 2,
    hint: 'Hit the brass valve to flip the headwind conveyors into a turbo tailwind — mind the Wind-Up Tick-Bot!',
    grandfatherClock: {
      zone: 'mainspring',
      floorLabel: '+35m · Upper Fusee Drive',
      liftStyle: 'sightGlass',
      arrivalStyle: 'sightGlass',
    },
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
        action: { openGateIds: ['h10_rev'], message: '⚙️ Steam Gear Reversed! Drive Belts Now Surge Forward!' },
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
      { type: 'boiler', x: -4.35, y: -0.05, z: 2.2, scale: 1.1, rot: 0.4 },
      { type: 'smokestack', x: 4.35, y: -0.05, z: -2.5, scale: 1.2 },
      { type: 'giantGear', x: -4.25, y: 0.4, z: -3.5, scale: 1.25, rot: 0.6 },
      { type: 'gaslamp', x: 3.7, y: -0.05, z: 5.8, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 11: Twin Pneumatic Conduits (Par 3) — +38m Ruby Movement & Copper Tubes!
  // =========================================================================
  {
    id: 11,
    theme: 'steampunk',
    name: 'Pneumatic Conduits',
    par: 3,
    hint: 'Curved copper pneumatic pipes cross the coolant sump — use the Light Ball to spot the unblocked exit!',
    grandfatherClock: {
      zone: 'movement',
      floorLabel: '+38m · Ruby Movement Plate',
      liftStyle: 'sightGlass',
      arrivalStyle: 'sightGlass',
    },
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
      // Upper movement plate
      { x1: -3.4, z1: -2.2, x2: 3.4, z2: -2.2, y: 0.5 },
      { x1: -3.4, z1: -2.2, x2: -3.4, z2: -7.4, y: 0.5 },
      { x1: 3.4, z1: -2.2, x2: 3.4, z2: -7.4, y: 0.5 },
      { x1: -3.4, z1: -7.4, x2: 3.4, z2: -7.4, y: 0.5 },
      // Invisible watch-crystal cage around left exit & angled bank deflector on right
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
        showPipe: true,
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
        arcY: 1.2,
      },
      {
        id: 'tube_11R',
        showPipe: true,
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
        arcY: 1.2,
      },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'pipeArch', x: -2.0, y: -0.1, z: 0.2, scale: 1.15 },
      { type: 'pipeArch', x: 2.0, y: -0.1, z: 0.2, scale: 1.15 },
      { type: 'boiler', x: 4.75, y: 0.2, z: -4.4, scale: 1.05, rot: -0.5 },
      { type: 'smokestack', x: -4.75, y: 0.2, z: -4.8, scale: 1.18 },
    ],
  },

  // =========================================================================
  // HOLE 12: Escapement & Cuckoo Forge (Par 3) — +41.5m Anchor Escapement + Cuckoos!
  // =========================================================================
  {
    id: 12,
    theme: 'steampunk',
    name: 'Escapement & Cuckoos',
    par: 3,
    hint: 'Thread the copper aether-coils, time the Ruby Anchor Escapement, and dodge twin pop-out Cuckoo Strikers!',
    grandfatherClock: {
      zone: 'movement',
      floorLabel: '+41.5m · Anchor Escapement',
      liftStyle: 'gearLift',
      arrivalStyle: 'sightGlass',
    },
    tee: { x: 0, y: 0, z: 5.4 },
    cup: { x: 0, y: 0, z: -5.4, radius: 0.36 },
    camera: { yaw: 0.26, pitch: 0.74, distance: 16.4, target: [0, 0.2, 0.0] },
    island: { cx: 0, cz: 0, rx: 6.0, rz: 9.0, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: 0, w: 6.2, d: 13.8, y0: 0, y1: 0 },
      { type: 'fast', x: 0, z: -2.2, w: 1.8, d: 3.4, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.1, z1: 6.9, x2: 3.1, z2: 6.9, y: 0 },
      { x1: -3.1, z1: 6.9, x2: -3.1, z2: -6.9, y: 0 },
      { x1: 3.1, z1: 6.9, x2: 3.1, z2: -6.9, y: 0 },
      { x1: -3.1, z1: -6.9, x2: 3.1, z2: -6.9, y: 0 },
    ],
    bumpers: [
      { x: -1.45, y: 0, z: 2.7, r: 0.4, bounce: 1.25 },
      { x: 1.45, y: 0, z: 2.7, r: 0.4, bounce: 1.25 },
      { x: -1.4, y: 0, z: -3.9, r: 0.38, bounce: 1.22 },
      { x: 1.4, y: 0, z: -3.9, r: 0.38, bounce: 1.22 },
    ],
    movers: [
      {
        kind: 'escapement',
        x: 0,
        y: 0,
        z: 0.5,
        len: 1.75,
        thick: 0.24,
        h: 0.54,
        beatPeriod: 1.15,
        maxAngle: 0.56,
        phase: 0.2,
      },
      {
        kind: 'cuckooHammer',
        x: -2.85,
        y: 0,
        z: -2.1,
        dirX: 1,
        dirZ: 0,
        strokeLen: 2.35,
        w: 0.72,
        h: 0.56,
        d: 0.8,
        freq: 1.95,
        phase: 0,
        kickForce: 11.8,
      },
      {
        kind: 'cuckooHammer',
        x: 2.85,
        y: 0,
        z: -2.1,
        dirX: -1,
        dirZ: 0,
        strokeLen: 2.35,
        w: 0.72,
        h: 0.56,
        d: 0.8,
        freq: 1.95,
        phase: 3.14,
        kickForce: 11.8,
      },
    ],
    scenery: [
      { type: 'smokestack', x: -4.4, y: -0.05, z: 0.4, scale: 1.2 },
      { type: 'smokestack', x: 4.4, y: -0.05, z: 0.4, scale: 1.2 },
      { type: 'giantGear', x: -4.3, y: 0.45, z: -3.6, scale: 1.25, rot: 0.5 },
      { type: 'gaslamp', x: 3.8, y: -0.05, z: -5.8, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 13: Boiler Drawbridge (Par 3) — +45m Upper Gear Chasm + Wing Ball Chest
  // =========================================================================
  {
    id: 13,
    theme: 'steampunk',
    name: 'Boiler Drawbridge',
    par: 3,
    hint: 'Hit the brass valve switch to raise the iron gear-drawbridge — or soar across with the Wing Ball!',
    grandfatherClock: {
      zone: 'movement',
      floorLabel: '+45m · Upper Gear Train',
      liftStyle: 'gearLift',
      arrivalStyle: 'gearLift',
    },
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
        action: { openGateIds: ['h13_bridge'], message: '⚙️ Movement Pinion Engaged! Iron Drawbridge Raised!' },
      },
    ],
    runeLines: [
      { color: '#f59e0b', points: [[-1.9, 0, 3.9], [-1.0, 0, 2.7], [0, 0, 2.7]] },
    ],
    chests: [
      { x: 1.9, y: 0, z: 3.9, r: 0.52, item: 'wing', rot: -0.4 },
    ],
    steamVents: [
      { x: 0, y: 0, z: -3.7, r: 1.15, freq: 1.45, phase: 0.6, duty: 0.54, pushX: 5.6, pushY: 11.0, pushZ: 3.0 },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'pipeArch', x: 0, y: 0, z: -2.4, scale: 1.26 },
      { type: 'boiler', x: -4.35, y: -0.1, z: 4.4, scale: 1.1, rot: 0.4 },
      { type: 'giantGear', x: 4.45, y: 0.25, z: -0.2, scale: 1.35, rot: 0.2 },
    ],
  },

  // =========================================================================
  // HOLE 14: Behind the Clock Face (Par 4) — +48m Backlit Great Roman Dial!
  // =========================================================================
  {
    id: 14,
    theme: 'steampunk',
    name: 'Behind the Clock Face',
    par: 4,
    hint: 'Backlit Roman numerals glow ahead! Use the Light Ball to expose the crystal partitions between the clock hands.',
    grandfatherClock: {
      zone: 'dialHood',
      floorLabel: '+48m · Behind the Roman Dial',
      liftStyle: 'gearLift',
      arrivalStyle: 'gearLift',
    },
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
      // Hidden watch-crystal dial dividers
      { x1: -3.3, z1: 0, x2: -1.1, z2: 0, y: 0, h: 0.56, hidden: true },
      { x1: 1.1, z1: 0, x2: 3.3, z2: 0, y: 0, h: 0.56, hidden: true },
      { x1: -1.3, z1: -3.6, x2: 1.3, z2: -3.6, y: 0, h: 0.56, hidden: true },
    ],
    chests: [
      { x: -2.1, y: 0, z: 4.5, r: 0.52, item: 'light', rot: 0.5 },
    ],
    bumpers: [],
    movers: [
      { kind: 'turnstile', style: 'clockHands', x: 0, y: 0, z: 2.3, len: 1.65, thick: 0.24, h: 0.54, omega: 1.2, phase: 0 },
      { kind: 'turnstile', style: 'clockHands', x: 0, y: 0, z: -2.0, len: 1.55, thick: 0.24, h: 0.54, omega: -1.35, phase: 0.8 },
    ],
    scenery: [
      { type: 'pipeArch', x: 0, y: 0, z: 4.2, scale: 1.44 },
      { type: 'giantGear', x: 4.65, y: 0.55, z: 2.0, scale: 1.35, rot: 0.5 },
      { type: 'giantGear', x: -4.65, y: 0.55, z: -2.2, scale: 1.25, rot: 1.1 },
      { type: 'gaslamp', x: -4.0, y: -0.05, z: 6.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 15: Twin Piston Elevators (Par 4) — +51m Counter-Pumping Hydraulic Lifts!
  // =========================================================================
  {
    id: 15,
    theme: 'steampunk',
    name: 'Twin Piston Elevators',
    par: 4,
    hint: 'Twin counter-pumping Hydraulic Steam Elevators bridge the chasm — grab the Magic Ball to ignore furnace wind!',
    grandfatherClock: {
      zone: 'dialHood',
      floorLabel: '+51m · Moon-Phase Foundry',
      liftStyle: 'gearLift',
      arrivalStyle: 'gearLift',
    },
    tee: { x: 0, y: 0, z: 5.8 },
    cup: { x: 0, y: 0.85, z: -5.8, radius: 0.36 },
    camera: { yaw: 0.28, pitch: 0.70, distance: 17.4, target: [0, 0.4, -0.2] },
    island: { cx: 0, cz: -0.2, rx: 6.4, rz: 9.4, baseY: -0.75 },
    surfaces: [
      { type: 'water', x: 0, z: 0.3, w: 9.8, d: 3.7, y0: -0.52, y1: -0.52 },
      { type: 'green', x: 0, z: 4.5, w: 6.0, d: 4.8, y0: 0, y1: 0 },
      { type: 'conveyor', x: 0, z: 3.1, w: 5.6, d: 1.9, y0: 0, y1: 0, conveyorDir: [1, 0], conveyorSpeed: 5.8 },
      // Twin alternating Hydraulic Elevator Pads pumping in opposite phase!
      {
        type: 'green',
        x: -1.45,
        z: 0.3,
        w: 2.25,
        d: 3.72,
        y0: 0,
        y1: 0,
        hydraulicLift: { lowY: 0, highY: 0.85, period: 4.8, phase: 0 },
      },
      {
        type: 'green',
        x: 1.45,
        z: 0.3,
        w: 2.25,
        d: 3.72,
        y0: 0,
        y1: 0,
        hydraulicLift: { lowY: 0, highY: 0.85, period: 4.8, phase: 2.4 },
      },
      { type: 'green', x: 0, z: -4.4, w: 6.4, d: 5.8, y0: 0.85, y1: 0.85 },
      { type: 'conveyor', x: 0, z: -2.8, w: 6.0, d: 1.9, y0: 0.85, y1: 0.85, conveyorDir: [-1, 0], conveyorSpeed: 5.8 },
    ],
    walls: [
      { x1: -3.0, z1: 6.9, x2: 3.0, z2: 6.9, y: 0 },
      { x1: -3.0, z1: 6.9, x2: -3.0, z2: 2.1, y: 0 },
      { x1: 3.0, z1: 6.9, x2: 3.0, z2: 2.1, y: 0 },
      { x1: -0.32, z1: 2.1, x2: 0.32, z2: 2.1, y: 0 },
      { x1: -3.0, z1: 2.1, x2: -2.58, z2: 2.1, y: 0 },
      { x1: 2.58, z1: 2.1, x2: 3.0, z2: 2.1, y: 0 },
      // Upper Moon-Phase deck
      { x1: -3.2, z1: -1.5, x2: -2.58, z2: -1.5, y: 0.85 },
      { x1: -0.32, z1: -1.5, x2: 0.32, z2: -1.5, y: 0.85 },
      { x1: 2.58, z1: -1.5, x2: 3.2, z2: -1.5, y: 0.85 },
      { x1: -3.2, z1: -1.5, x2: -3.2, z2: -7.3, y: 0.85 },
      { x1: 3.2, z1: -1.5, x2: 3.2, z2: -7.3, y: 0.85 },
      { x1: -3.2, z1: -7.3, x2: 3.2, z2: -7.3, y: 0.85 },
    ],
    chests: [
      { x: -2.0, y: 0, z: 4.9, r: 0.52, item: 'magic', rot: 0.4 },
    ],
    steamVents: [
      { x: -1.25, y: 0.85, z: -4.3, r: 1.1, freq: 1.5, phase: 0, duty: 0.52, pushX: 5.6, pushY: 10.8, pushZ: 2.6 },
    ],
    bumpers: [],
    movers: [],
    scenery: [
      { type: 'pipeArch', x: 0, y: 0.85, z: -1.5, scale: 1.38 },
      { type: 'smokestack', x: -4.55, y: 0.2, z: -4.2, scale: 1.3 },
      { type: 'smokestack', x: 4.55, y: 0.2, z: -4.2, scale: 1.3 },
      { type: 'boiler', x: -4.35, y: -0.05, z: 3.8, scale: 1.1, rot: 0.3 },
    ],
  },

  // =========================================================================
  // HOLE 16: Pneumatic Cuckoo Alley (Par 4) — +54m Cuckoo Automaton & Copper Tube!
  // =========================================================================
  {
    id: 16,
    theme: 'steampunk',
    name: 'Pneumatic Cuckoo Alley',
    par: 4,
    hint: 'Expose the watch-crystal bank walls with the Light Ball, blast through the copper pipe, and dodge the Cuckoo!',
    grandfatherClock: {
      zone: 'dialHood',
      floorLabel: '+54m · Cuckoo Chime Track',
      liftStyle: 'gearLift',
      arrivalStyle: 'gearLift',
    },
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
      // Upper chime deck
      { x1: -3.4, z1: -2.5, x2: 3.4, z2: -2.5, y: 0.6 },
      { x1: -3.4, z1: -2.5, x2: -3.4, z2: -7.3, y: 0.6 },
      { x1: 3.4, z1: -2.5, x2: 3.4, z2: -7.3, y: 0.6 },
      { x1: -3.4, z1: -7.3, x2: 3.4, z2: -7.3, y: 0.6 },
      // Invisible diagonal watch-crystal baffles on both decks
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
        showPipe: true,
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
        arcY: 1.5,
      },
    ],
    bumpers: [],
    movers: [
      {
        kind: 'cuckooHammer',
        x: -3.15,
        y: 0.6,
        z: -5.6,
        dirX: 1,
        dirZ: 0,
        strokeLen: 3.0,
        w: 0.72,
        h: 0.56,
        d: 0.82,
        freq: 2.0,
        phase: 0,
        kickForce: 12.0,
      },
    ],
    scenery: [
      { type: 'pipeArch', x: 0, y: -0.1, z: -0.4, scale: 1.44 },
      { type: 'boiler', x: -4.8, y: 0.1, z: -4.6, scale: 1.05, rot: 0.4 },
      { type: 'giantGear', x: 4.85, y: 0.4, z: 3.4, scale: 1.3, rot: 0.2 },
    ],
  },

  // =========================================================================
  // HOLE 17: Tesla Belfry Circuit (Par 4) — +58m Open-Air Chime Belfry!
  // =========================================================================
  {
    id: 17,
    theme: 'steampunk',
    name: 'Tesla Belfry Circuit',
    par: 4,
    hint: 'High atop the Chime Belfry! Amber gear-wheel flips Amber doors; Cyan gear-wheel opens the Chime Vault!',
    grandfatherClock: {
      zone: 'belfryCrown',
      floorLabel: '+58m · Westminster Chime Belfry',
      liftStyle: 'gearLift',
      arrivalStyle: 'gearLift',
    },
    tee: { x: 0, y: 0, z: 6.4 },
    cup: { x: 0, y: 0, z: -6.6, radius: 0.36 },
    camera: { yaw: 0.24, pitch: 0.78, distance: 19.2, target: [0, 0.2, -0.1] },
    island: { cx: 0, cz: -0.1, rx: 6.6, rz: 10.6, baseY: -0.22 },
    surfaces: [
      { type: 'green', x: 0, z: -0.1, w: 7.0, d: 15.6, y0: 0, y1: 0 },
    ],
    walls: [
      { x1: -3.5, z1: 7.7, x2: 3.5, z2: 7.7, y: 0 },
      { x1: -3.5, z1: 7.7, x2: -3.5, z2: -7.9, y: 0 },
      { x1: 3.5, z1: 7.7, x2: 3.5, z2: -7.9, y: 0 },
      { x1: -3.5, z1: -7.9, x2: 3.5, z2: -7.9, y: 0 },
      { x1: -1.2, z1: 3.4, x2: 1.2, z2: 3.4, y: 0 },
      { x1: 0.0, z1: 3.4, x2: 0.0, z2: -2.2, y: 0 },
      { x1: -3.5, z1: 0.8, x2: -1.7, z2: 0.8, y: 0 },
      { x1: 1.7, z1: 0.8, x2: 3.5, z2: 0.8, y: 0 },
      { x1: -1.2, z1: -2.2, x2: 1.2, z2: -2.2, y: 0 },
      { x1: -3.5, z1: -4.8, x2: -1.3, z2: -4.8, y: 0 },
      { x1: 1.3, z1: -4.8, x2: 3.5, z2: -4.8, y: 0 },
    ],
    puzzleGates: [
      { id: 'h17_a1', label: 'Amber West Door', color: '#f59e0b', kind: 'barrier', x1: -3.4, z1: 3.4, x2: -1.25, z2: 3.4, y: 0, h: 0.65 },
      { id: 'h17_a2', label: 'Amber East Door', color: '#f59e0b', kind: 'barrier', x1: 1.25, z1: 3.4, x2: 3.4, z2: 3.4, y: 0, h: 0.65, openInitially: true },
      { id: 'h17_c1', label: 'Cyan West Vault', color: '#38bdf8', kind: 'barrier', x1: -3.4, z1: -2.2, x2: -1.25, z2: -2.2, y: 0, h: 0.65 },
      { id: 'h17_c2', label: 'Cyan East Vault', color: '#38bdf8', kind: 'barrier', x1: 1.25, z1: -2.2, x2: 3.4, z2: -2.2, y: 0, h: 0.65 },
    ],
    puzzleNodes: [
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
      { x: 0, y: 0, z: -4.8, r: 0.95, freq: 1.45, phase: 0.5, duty: 0.46, pushX: 4.8, pushY: 10.4, pushZ: 2.2 },
    ],
    bumpers: [
      { x: 2.2, y: 0, z: -0.6, r: 0.42, bounce: 1.2 },
    ],
    movers: [
      { kind: 'gear', x: 0, y: 0, z: 5.2, r: 1.2, omega: 2.4, phase: 0 },
    ],
    scenery: [
      { type: 'smokestack', x: 4.95, y: -0.05, z: -5.2, scale: 1.25 },
      { type: 'boiler', x: -4.85, y: -0.05, z: 4.2, scale: 1.1, rot: 0.5 },
      { type: 'giantGear', x: 4.85, y: 0.5, z: 2.0, scale: 1.35, rot: 0.8 },
      { type: 'gaslamp', x: -3.85, y: -0.05, z: 7.2, scale: 0.95 },
    ],
  },

  // =========================================================================
  // HOLE 18: The Finial Chronometer (Par 10) — +64m 4-Level Pinnacle of the Clock!
  // Ascend all 4 tiers in order: Pendulum Vault (y=0) -> Steam-Foundry Mezzanine (y=1.6)
  // -> The Great Roman Clock Face (y=3.2) -> The Astral Finial Sanctuary (y=4.8)!
  // =========================================================================
  {
    id: 18,
    theme: 'steampunk',
    name: 'The Finial Chronometer',
    par: 10,
    grandClock: true,
    cupSealed: true,
    grandfatherClock: {
      zone: 'belfryCrown',
      floorLabel: '+64m · Astral Finial Crown',
      liftStyle: 'finialCrown',
      arrivalStyle: 'gearLift',
    },
    hint: 'Crown of the Grandfather Clock! Climb all 4 tiers in order — flip the colored gear-switches and chime Bells I-II-III at Midnight to unseal the Finial Cup!',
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
      { type: 'green', x: 0, z: 0.8, w: 4.4, d: 7.6, y0: 1.6, y1: 1.6 },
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

      // ---- LEVEL 3: THE GREAT CLOCK FACE DIAL (y = 3.2) ----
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

      // ---- LEVEL 3 -> LEVEL 4 GOLDEN BELFRY ESCALATOR RAMP (y: 3.2 -> 4.8) ----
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

      // ---- LEVEL 4: THE ASTRAL FINIAL CROWN SANCTUARY (y = 4.8) ----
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
      { x1: -3.0, z1: 9.0, x2: 5.4, z2: 9.0, y: 0 },
      { x1: -2.8, z1: 12.2, x2: -2.8, z2: 9.0, y: 0 },
      { x1: -5.4, z1: 14.6, x2: -3.8, z2: 14.6, y: 0 },

      // West Escalator Ramp tall side walls
      { x1: -5.4, z1: 9.0, x2: -5.4, z2: 6.0, y: 0, h: 2.15 },
      { x1: -3.0, z1: 9.0, x2: -3.0, z2: 6.0, y: 0, h: 2.15 },

      // ==================== LEVEL 2: ESCAPEMENT MEZZANINE (y = 1.6) ====================
      { x1: -6.2, z1: 6.0, x2: -6.2, z2: -3.0, y: 1.6 },
      { x1: -6.2, z1: 6.0, x2: -5.4, z2: 6.0, y: 1.6 },
      { x1: -3.0, z1: 6.0, x2: -2.2, z2: 6.0, y: 1.6 },
      { x1: -2.2, z1: 6.0, x2: -2.2, z2: 4.6, y: 1.6 },
      { x1: -2.2, z1: 4.6, x2: 2.2, z2: 4.6, y: 1.6 },
      { x1: 2.2, z1: 4.6, x2: 2.2, z2: 6.0, y: 1.6 },
      { x1: 2.2, z1: 6.0, x2: 6.2, z2: 6.0, y: 1.6 },
      { x1: 6.2, z1: 6.0, x2: 6.2, z2: -3.0, y: 1.6 },
      { x1: -6.2, z1: -3.0, x2: -1.2, z2: -3.0, y: 1.6 },
      { x1: 1.2, z1: -3.0, x2: 6.2, z2: -3.0, y: 1.6 },
      { x1: -2.2, z1: 4.6, x2: -2.2, z2: 2.0, y: 1.6 },
      { x1: -2.2, z1: 0.0, x2: -2.2, z2: -3.0, y: 1.6 },
      { x1: 2.2, z1: 4.6, x2: 2.2, z2: 2.0, y: 1.6 },
      { x1: 2.2, z1: 0.0, x2: 2.2, z2: -3.0, y: 1.6 },
      { x1: -6.2, z1: -1.2, x2: -3.7, z2: -0.7, y: 1.6, h: 0.58, hidden: true },

      // Center Escalator Ramp tall side walls
      { x1: -1.2, z1: -4.2, x2: -1.2, z2: -7.0, y: 1.6, h: 2.15 },
      { x1: 1.2, z1: -4.2, x2: 1.2, z2: -7.0, y: 1.6, h: 2.15 },

      // ==================== LEVEL 3: THE GREAT CLOCK FACE (y = 3.2) ====================
      { x1: -2.15, z1: -7.0, x2: -1.2, z2: -7.0, y: 3.2 },
      { x1: 1.2, z1: -7.0, x2: 2.15, z2: -7.0, y: 3.2 },
      { x1: 2.15, z1: -7.0, x2: 5.2, z2: -10.05, y: 3.2, bouncy: true },
      { x1: 5.2, z1: -10.05, x2: 5.2, z2: -14.35, y: 3.2 },
      { x1: 5.2, z1: -14.35, x2: 2.15, z2: -17.4, y: 3.2, bouncy: true },
      { x1: 2.15, z1: -17.4, x2: 1.2, z2: -17.4, y: 3.2 },
      { x1: -1.2, z1: -17.4, x2: -2.15, z2: -17.4, y: 3.2 },
      { x1: -2.15, z1: -17.4, x2: -5.2, z2: -14.35, y: 3.2, bouncy: true },
      { x1: -5.2, z1: -14.35, x2: -5.2, z2: -10.05, y: 3.2 },
      { x1: -5.2, z1: -10.05, x2: -2.15, z2: -7.0, y: 3.2, bouncy: true },
      { x1: -3.2, z1: -9.8, x2: -1.8, z2: -9.8, y: 3.2, h: 0.56, hidden: true },
      { x1: 1.8, z1: -9.8, x2: 3.2, z2: -9.8, y: 3.2, h: 0.56, hidden: true },
      { x1: -1.35, z1: -14.7, x2: 1.35, z2: -14.7, y: 3.2, h: 0.56, hidden: true },

      // Golden Belfry Escalator tall side walls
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
      {
        kind: 'fuseKeg',
        x: 4.8,
        y: 1.6,
        z: 0.25,
        r: 0.48,
        action: {
          openGateIds: ['h18_east_crack'],
          wallShatter: true,
          message: '💥 Foundry Bulkhead Blasted! Cannon Ball Vault Exposed!',
        },
      },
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
          message: '🔔 MIDNIGHT CHIME! Clock Hands Frozen & Finial Crown Unsealed!',
        },
      },
      {
        kind: 'floorSwitch',
        color: '#10b981',
        x: -2.7,
        y: 4.8,
        z: -21.8,
        r: 0.52,
        action: {
          openGateIds: ['h18_belfry_valve'],
          message: '⚙️ Finial Steam Valve Closed! Clear Shot to the Cup!',
        },
      },
    ],
    runeLines: [
      { color: '#f59e0b', points: [[4.0, 0, 16.0], [1.6, 0, 14.5], [-4.2, 0, 14.5], [-4.2, 0, 9.0]] },
      { color: '#38bdf8', points: [[-5.0, 1.6, 4.7], [-4.7, 1.6, 3.8], [-2.2, 1.6, 1.0], [0.0, 1.6, 3.4]] },
      { color: '#a855f7', points: [[-3.2, 1.6, -2.0], [-2.2, 1.6, -1.0], [-2.2, 1.6, 1.0], [0, 1.6, -3.0]] },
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
      { color: '#10b981', points: [[-2.7, 4.8, -21.8], [0, 4.8, -22.5]] },
    ],
    tubes: [],
    chests: [
      { x: -4.1, y: 0, z: 16.4, r: 0.52, item: 'light', rot: 0.45 },
      { x: -5.1, y: 1.6, z: -2.1, r: 0.5, item: 'curve', rot: 0.4 },
      { x: 3.2, y: 1.6, z: -1.9, r: 0.5, item: 'cannon', rot: -0.4 },
      { x: -2.4, y: 3.2, z: -8.5, r: 0.48, item: 'light', rot: 0.3 },
    ],
    steamVents: [
      { x: -5.5, y: 1.6, z: 0.1, r: 0.85, freq: 1.35, phase: 0.3, duty: 0.44, pushX: 3.4, pushY: 5.6, pushZ: 2.2 },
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
      { x: -2.2, y: 0, z: 15.2, r: 0.38, bounce: 1.25 },
      { x: 2.2, y: 0, z: 15.2, r: 0.38, bounce: 1.25 },
      { x: -1.55, y: 4.8, z: -22.5, r: 0.38, bounce: 1.25 },
      { x: 1.55, y: 4.8, z: -22.5, r: 0.38, bounce: 1.25 },
    ],
    movers: [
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
      { kind: 'gear', x: 0, y: 0, z: 10.7, r: 1.25, omega: 2.3, phase: 0 },
      { kind: 'gear', x: -0.9, y: 1.6, z: 1.2, r: 1.15, omega: 2.4, phase: 0 },
      { kind: 'gear', x: 0.9, y: 1.6, z: -0.4, r: 1.15, omega: -2.4, phase: 0.4 },
      {
        kind: 'cuckooHammer',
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

// Vertical elevation, lighting & Steampunk boiler/horological atmosphere across all 18 Grandfather Clock floors
const STEAMPUNK_WEATHER = {
  1:  { timeOfDay: 'brass_dusk',      condition: 'clear',  icon: '🕰️', label: '0m · Boiler Plinth',         rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  2:  { timeOfDay: 'brass_dusk',      condition: 'breeze', icon: '♨️', label: '+3.5m · Steam-Pump Sump',    rain: 0.0, lightning: false, wind: { x: 0.6,  z: -0.4, mph: 4 } },
  3:  { timeOfDay: 'gaslight',        condition: 'clear',  icon: '🔦', label: '+7m · Aether Boiler Crown',  rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  4:  { timeOfDay: 'foundry',         condition: 'clear',  icon: '🔥', label: '+12m · Lower Weight Shaft',  rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  5:  { timeOfDay: 'aether_dawn',     condition: 'breeze', icon: '⚙️', label: '+16m · Hydraulic Chamber',   rain: 0.0, lightning: false, wind: { x: -0.7, z: -0.3, mph: 5 } },
  6:  { timeOfDay: 'foundry',         condition: 'clear',  icon: '♨️', label: '+19.5m · Steam Turbine',     rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  7:  { timeOfDay: 'brass_dusk',      condition: 'clear',  icon: '🕰️', label: '+23m · Pendulum Waist',      rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  8:  { timeOfDay: 'clockwork_night', condition: 'clear',  icon: '💎', label: '+27m · Mainspring Foundry',  rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  9:  { timeOfDay: 'foundry',         condition: 'breeze', icon: '⛓️', label: '+31m · Spiral Fusee Cones',  rain: 0.0, lightning: false, wind: { x: 0.8,  z: 0.2,  mph: 7 } },
  10: { timeOfDay: 'brass_dusk',      condition: 'breeze', icon: '⚙️', label: '+35m · Upper Fusee Drive',   rain: 0.0, lightning: false, wind: { x: 0.4,  z: 0.4,  mph: 4 } },
  11: { timeOfDay: 'clockwork_night', condition: 'clear',  icon: '♦️', label: '+38m · Ruby Movement',       rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  12: { timeOfDay: 'foundry',         condition: 'clear',  icon: '🐦', label: '+41.5m · Anchor Escapement', rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  13: { timeOfDay: 'aether_dawn',     condition: 'breeze', icon: '⚙️', label: '+45m · Boiler Drawbridge',   rain: 0.0, lightning: false, wind: { x: -0.6, z: 0.5,  mph: 6 } },
  14: { timeOfDay: 'clockwork_night', condition: 'clear',  icon: '🕛', label: '+48m · Great Roman Dial',    rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  15: { timeOfDay: 'foundry',         condition: 'wind',   icon: '🌙', label: '+51m · Moon-Phase Foundry',  rain: 0.0, lightning: false, wind: { x: 0.9,  z: 0.1,  mph: 10 } },
  16: { timeOfDay: 'gaslight',        condition: 'clear',  icon: '🐦', label: '+54m · Cuckoo Chime Track',  rain: 0.0, lightning: false, wind: { x: 0,    z: 0,    mph: 0 } },
  17: { timeOfDay: 'foundry',         condition: 'storm',  icon: '⚡', label: '+58m · Tesla Chime Belfry',  rain: 0.35, lightning: true, wind: { x: -0.7, z: 0.5,  mph: 8 } },
  18: { timeOfDay: 'clockwork_night', condition: 'storm',  icon: '👑', label: '+64m · Finial Crown',        rain: 0.0, lightning: true,  wind: { x: 0,    z: 0,    mph: 0 } },
};

// Wind-Up Brass Tick-Bot Automatons patrolling upper Grandfather Clock levels (Hole 10+)!
const CLOCK_AUTOMATONS = {
  10: [{ x: 1.5, y: 0, z: -5.2, aggroRadius: 6.5, speed: 0.82 }],
  13: [{ x: -1.65, y: 0, z: -5.4, aggroRadius: 6.8, speed: 0.84 }],
  15: [{ x: 1.85, y: 0.85, z: -5.7, aggroRadius: 6.8, speed: 0.85 }],
  17: [
    { x: -1.85, y: 0, z: -6.3, aggroRadius: 7.0, speed: 0.86 },
    { x: 1.85, y: 0, z: -6.3, aggroRadius: 7.0, speed: 0.84 },
  ],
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
  c.pirates = CLOCK_AUTOMATONS[c.id] || [];
});

export const STEAMPUNK_TOTAL_PAR = STEAMPUNK_COURSES.reduce((acc, c) => acc + c.par, 0);
