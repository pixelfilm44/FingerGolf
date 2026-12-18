import * as THREE from 'three';

/**
 * Deterministic Sub-Stepped 3D Mini-Golf Physics Engine
 * Supports sloped ramps, curved swipe spin (Magnus bend), beveled walls,
 * bouncy spring bumpers, animated gates/windmills/turnstiles/pendulums, boost pads,
 * sand traps, water hazards, realistic cup lip-outs & drops, and automatic
 * stuck-in-mechanism detection that resets the ball cleanly to the starting tee.
 */

export const BALL_RADIUS = 0.19;
export const CURVE_SPIN_COEFF = 0.48;
export const CURVE_SPIN_SPEED_CAP = 19.0;
export const CURVE_GROUND_SPIN_DECAY = 1.15;
export const PIRATE_KNOCK_SPEED = 0.65;
export const EARLY_AIM_SPEED = 0.65;
export const PIRATE_GRAB_WINDUP = 0.62;
const CURVE_AIR_SPIN_DECAY = 0.35;
const GRAVITY = 22.0;
const SUBSTEP_DT = 1 / 240;

/** Evaluate periodic mid-hole hydraulic elevator platform height & vertical velocity at time t */
export function evalHydraulicPadState(lift, t) {
  const period = Math.max(2.0, lift.period ?? 4.8);
  const phase = lift.phase ?? 0;
  const u = ((((t + phase) % period) + period) % period) / period; // 0..1
  const lowY = lift.lowY ?? 0;
  const highY = lift.highY ?? lowY + 0.9;
  const span = highY - lowY;

  if (u < 0.28) {
    return { y: lowY, vy: 0, u };
  }
  if (u < 0.5) {
    const p = (u - 0.28) / 0.22;
    const s = p * p * (3 - 2 * p);
    const ds = (6 * p * (1 - p)) / (0.22 * period);
    return { y: lowY + span * s, vy: span * ds, u };
  }
  if (u < 0.78) {
    return { y: highY, vy: 0, u };
  }
  const p = (u - 0.78) / 0.22;
  const s = 1 - p * p * (3 - 2 * p);
  const ds = -(6 * p * (1 - p)) / (0.22 * period);
  return { y: lowY + span * s, vy: span * ds, u };
}

/** Evaluate exact surface height & unit normal for a rectangular surface pad */
export function evalSurface(surf, x, z, courseTime = 0, openGateIds = null, gateOpenTimes = null) {
  const halfW = surf.w * 0.5;
  const halfD = surf.d * 0.5;
  if (x < surf.x - halfW || x > surf.x + halfW || z < surf.z - halfD || z > surf.z + halfD) {
    return null;
  }

  if (surf.hydraulicLift) {
    const gateId = surf.hydraulicLift.activateGateId;
    if (gateId && openGateIds && !openGateIds.has(gateId)) {
      return { y: surf.hydraulicLift.lowY ?? surf.y0 ?? 0, nx: 0, ny: 1, nz: 0, surf, liftVy: 0 };
    }
    const effT =
      gateId && gateOpenTimes?.has(gateId)
        ? Math.max(0, courseTime - gateOpenTimes.get(gateId))
        : courseTime;
    const st = evalHydraulicPadState(surf.hydraulicLift, effT);
    return { y: st.y, nx: 0, ny: 1, nz: 0, surf, liftVy: st.vy };
  }

  let y = surf.y0;
  let nx = 0;
  let ny = 1;
  let nz = 0;

  if (surf.slopeAxis === 'z' && surf.y0 !== surf.y1) {
    const t = (z - (surf.z - halfD)) / surf.d; // 0 at z - d/2, 1 at z + d/2
    y = surf.y0 + (surf.y1 - surf.y0) * t;
    const slope = (surf.y1 - surf.y0) / surf.d;
    const inv = 1 / Math.sqrt(1 + slope * slope);
    nz = -slope * inv;
    ny = inv;
  } else if (surf.slopeAxis === 'x' && surf.y0 !== surf.y1) {
    const t = (x - (surf.x - halfW)) / surf.w;
    y = surf.y0 + (surf.y1 - surf.y0) * t;
    const slope = (surf.y1 - surf.y0) / surf.w;
    const inv = 1 / Math.sqrt(1 + slope * slope);
    nx = -slope * inv;
    ny = inv;
  }

  return { y, nx, ny, nz, surf };
}

/** Find the supporting surface underneath (x, y, z) prioritizing special zones & bridges over water */
export function queryGround(course, x, y, z, openGateIds = null, courseTime = 0, gateOpenTimes = null) {
  let best = null;
  let bestPriority = -1;

  const priorityOf = (s) => {
    const type = s.type;
    if (type === 'boost' || type === 'conveyor') return 4;
    if (s.hydraulicLift || type === 'sand' || type === 'fast') return 3;
    if (type === 'wood' || type === 'green') return 2;
    if (type === 'water' || type === 'lava') return 1;
    return 0;
  };

  for (let i = 0; i < course.surfaces.length; i++) {
    const s = course.surfaces[i];
    const hit = evalSurface(s, x, z, courseTime, openGateIds, gateOpenTimes);
    if (!hit) continue;

    // Must not snap up through a solid ceiling far above the ball
    if (hit.y > y + 0.36) continue;

    const pri = priorityOf(s);
    if (!best) {
      best = hit;
      bestPriority = pri;
    } else {
      // Pick higher surface if significantly higher (e.g. bridge over water)
      if (hit.y > best.y + 0.08) {
        best = hit;
        bestPriority = pri;
      } else if (Math.abs(hit.y - best.y) <= 0.08 && pri > bestPriority) {
        best = hit;
        bestPriority = pri;
      }
    }
  }

  // Check dynamically raised puzzle bridges (e.g. Hole 9 golden rune bridge)
  if (openGateIds && course.puzzleGates && course.puzzleGates.length > 0) {
    for (let i = 0; i < course.puzzleGates.length; i++) {
      const g = course.puzzleGates[i];
      if (g.kind !== 'bridge' || !openGateIds.has(g.id)) continue;
      const bridgeSurf = {
        type: 'wood',
        x: g.x,
        z: g.z,
        w: g.w,
        d: g.d,
        y0: g.y0 ?? 0,
        y1: g.y1 ?? g.y0 ?? 0,
        slopeAxis: g.slopeAxis,
      };
      const hit = evalSurface(bridgeSurf, x, z);
      if (!hit || hit.y > y + 0.36) continue;
      const pri = 3;
      if (!best || hit.y > best.y + 0.08 || (Math.abs(hit.y - best.y) <= 0.08 && pri > bestPriority)) {
        best = hit;
        bestPriority = pri;
      }
    }
  }
  return best;
}

/** Evaluate moving obstacle state at time t */
export function evalMoverState(m, t) {
  if (m.kind === 'gate') {
    const s = Math.sin(t * m.freq + (m.phase || 0));
    const ds = Math.cos(t * m.freq + (m.phase || 0)) * m.freq;
    const u = 0.5 + 0.5 * s;
    const du = 0.5 * ds;
    const cx = m.x1 + (m.x2 - m.x1) * u;
    const cz = m.z1 + (m.z2 - m.z1) * u;
    const vx = (m.x2 - m.x1) * du;
    const vz = (m.z2 - m.z1) * du;
    return { cx, cz, vx, vz };
  }
  if (m.kind === 'turnstile') {
    const angle = t * m.omega + (m.phase || 0);
    return { angle, omega: m.omega };
  }
  if (m.kind === 'escapement') {
    // Stepping "Tick-Tock" horological anchor escapement: rapid snap -> crisp dead-still hold!
    const beatPeriod = Math.max(0.45, m.beatPeriod ?? 1.25);
    const maxAngle = m.maxAngle ?? 0.56;
    const baseAngle = m.baseAngle ?? 0;
    const rawT = Math.max(0, t + (m.phase || 0));
    const stepCount = Math.floor(rawT / beatPeriod);
    const inBeat = rawT - stepCount * beatPeriod;
    const snapDur = Math.min(0.18, beatPeriod * 0.22);
    const dir = stepCount % 2 === 0 ? 1 : -1;
    const fromA = baseAngle - dir * maxAngle;
    const toA = baseAngle + dir * maxAngle;
    if (inBeat < snapDur) {
      const p = inBeat / snapDur;
      const s = p * p * (3 - 2 * p);
      const ds = (6 * p * (1 - p)) / snapDur;
      return {
        angle: fromA + (toA - fromA) * s,
        omega: (toA - fromA) * ds,
        stepCount,
        snapping: true,
      };
    }
    return { angle: toA, omega: 0, stepCount, snapping: false };
  }
  if (m.kind === 'windmill' || m.kind === 'shipWheel') {
    const angle = t * m.omega + (m.phase || 0);
    return { angle, omega: m.omega };
  }
  if (m.kind === 'krakenTentacle') {
    const freq = m.freq ?? 1.5;
    const maxAngle = m.maxAngle ?? 0.65;
    const baseAngle = m.baseAngle ?? 0;
    const phase = m.phase || 0;
    const theta = baseAngle + Math.sin(t * freq + phase) * maxAngle;
    const dTheta = Math.cos(t * freq + phase) * freq * maxAngle;
    return { theta, dTheta };
  }
  if (m.kind === 'pendulum') {
    const maxAngle = m.maxAngle ?? 0.92;
    const phase = m.phase || 0;
    const freq = m.freq ?? 1.45;
    const theta = Math.sin(t * freq + phase) * maxAngle;
    const dTheta = Math.cos(t * freq + phase) * freq * maxAngle;
    const pivotY = m.y + (m.pivotHeight ?? 2.65);
    const armLen = m.armLen ?? 2.4;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const axis = m.axis || 'x';
    const bobX = axis === 'x' ? m.x + sinT * armLen : m.x;
    const bobZ = axis === 'z' ? m.z + sinT * armLen : m.z;
    const bobY = pivotY - cosT * armLen;
    const bobVx = axis === 'x' ? cosT * armLen * dTheta : 0;
    const bobVz = axis === 'z' ? cosT * armLen * dTheta : 0;
    const bobVy = sinT * armLen * dTheta;
    return { theta, dTheta, bobX, bobY, bobZ, bobVx, bobVy, bobVz };
  }
  if (m.kind === 'gear') {
    const angle = t * (m.omega ?? 1.2) + (m.phase || 0);
    return { angle, omega: m.omega ?? 1.2 };
  }
  if (m.kind === 'piston' || m.kind === 'cannonCarriage' || m.kind === 'cuckooHammer') {
    // Periodic spring-loaded piston / recoiling broadside cannon: brief rest -> rapid punch out -> hold -> smooth retract
    const period = (Math.PI * 2) / Math.max(0.2, m.freq ?? 1.8);
    const raw = ((t + (m.phase || 0) / Math.max(0.2, m.freq ?? 1.8)) % period + period) % period;
    const u = raw / period; // 0..1
    let ext = 0;
    let dExt = 0;
    let punching = false;
    if (u < 0.30) {
      ext = 0;
      dExt = 0;
    } else if (u < 0.42) {
      // Rapid spring punch out!
      const p = (u - 0.30) / 0.12;
      ext = p * p * (3 - 2 * p);
      dExt = (6 * p * (1 - p)) / (0.12 * period);
      punching = true;
    } else if (u < 0.68) {
      ext = 1;
      dExt = 0;
    } else {
      // Smooth hydraulic retraction
      const p = (u - 0.68) / 0.32;
      ext = 1 - p;
      dExt = -1 / (0.32 * period);
    }
    const len = m.strokeLen ?? 2.4;
    const dx = m.dirX ?? 1;
    const dz = m.dirZ ?? 0;
    const cx = m.x + dx * len * ext;
    const cz = m.z + dz * len * ext;
    const vx = dx * len * dExt;
    const vz = dz * len * dExt;
    return { cx, cz, vx, vz, ext, punching };
  }
  return {};
}

/** Evaluate timed steam vent geyser state at time t */
export function evalSteamVentState(v, t) {
  const period = (Math.PI * 2) / Math.max(0.2, v.freq ?? 1.5);
  const offset = (v.phase || 0) / Math.max(0.2, v.freq ?? 1.5);
  const u = (((t + offset) % period) + period) % period / period; // 0..1
  const duty = Math.max(0.15, Math.min(0.65, v.duty ?? 0.4));
  const warnStart = 1 - duty - 0.22;
  const eruptStart = 1 - duty;
  if (u >= eruptStart) {
    const p = (u - eruptStart) / duty;
    const env = Math.sin(Math.min(1, p) * Math.PI);
    return { state: 'erupting', intensity: 0.4 + 0.6 * env };
  }
  if (u >= warnStart) {
    const p = (u - warnStart) / 0.22;
    return { state: 'warning', intensity: p };
  }
  return { state: 'idle', intensity: 0 };
}

/** Evaluate periodic ocean swell deck roll angle & lateral gravity curve for Pirate Ship storm/deck holes */
export function evalShipSwell(course, t) {
  const sw = course?.shipSwell;
  if (!sw || !sw.maxDeg) return { angleRad: 0, lateralAccel: 0, norm: 0 };
  const period = Math.max(2.0, sw.period ?? 5.6);
  const omega = (Math.PI * 2) / period;
  const phase = sw.phase ?? 0;
  const maxRad = (sw.maxDeg * Math.PI) / 180;
  const norm = Math.sin(t * omega + phase);
  const angleRad = norm * maxRad;
  const lateralAccel = GRAVITY * Math.sin(angleRad);
  return { angleRad, lateralAccel, norm };
}

/** Evaluate deterministic volcanic fireball state (arcing mortar or sweeping/orbiting orb) at time t */
export function evalFireballState(fb, t) {
  if (!fb) return { active: false, telegraph: 0, progress: 0, x: 0, y: -999, z: 0, vx: 0, vz: 0 };
  if (fb.kind === 'arc') {
    const period = Math.max(1.2, fb.period ?? 3.8);
    const phase = fb.phase ?? 0;
    const raw = (((t + phase) % period) + period) % period;
    const u = raw / period; // 0..1
    const warnFrac = Math.max(0.05, Math.min(0.35, fb.warnFrac ?? 0.18));
    const flightFrac = Math.max(0.2, Math.min(0.75, fb.flightFrac ?? 0.58));
    const x1 = fb.x1 ?? 0;
    const y1 = fb.y1 ?? -0.4;
    const z1 = fb.z1 ?? 0;
    const x2 = fb.x2 ?? 0;
    const y2 = fb.y2 ?? -0.4;
    const z2 = fb.z2 ?? 0;
    const warnPos = { x: x1, y: y1, z: z1 };

    if (u < warnFrac) {
      return {
        active: false,
        telegraph: u / warnFrac,
        progress: 0,
        x: x1,
        y: y1,
        z: z1,
        vx: 0,
        vz: 0,
        warnPos,
      };
    }
    if (u < warnFrac + flightFrac) {
      const p = (u - warnFrac) / flightFrac;
      const arcH = fb.arcHeight ?? 3.4;
      const x = x1 + (x2 - x1) * p;
      const z = z1 + (z2 - z1) * p;
      const y = y1 + (y2 - y1) * p + 4 * arcH * p * (1 - p);
      const dur = flightFrac * period;
      const vx = (x2 - x1) / dur;
      const vz = (z2 - z1) / dur;
      return {
        active: true,
        telegraph: 0,
        progress: p,
        x,
        y,
        z,
        vx,
        vz,
        warnPos,
      };
    }
    return {
      active: false,
      telegraph: 0,
      progress: 1,
      x: x2,
      y: y2,
      z: z2,
      vx: 0,
      vz: 0,
      warnPos,
    };
  }

  // 'sweep' fireball (either circular orbit or linear patrol)
  const baseY = (fb.y ?? 0) + 0.34;
  if (fb.orbitR) {
    const omega = fb.omega ?? 1.6;
    const ang = t * omega + (fb.phase ?? 0);
    const cx = fb.cx ?? 0;
    const cz = fb.cz ?? 0;
    const r = fb.orbitR;
    const x = cx + Math.cos(ang) * r;
    const z = cz + Math.sin(ang) * r;
    const vx = -Math.sin(ang) * r * omega;
    const vz = Math.cos(ang) * r * omega;
    return { active: true, telegraph: 0, progress: 0, x, y: baseY, z, vx, vz };
  }

  const freq = fb.freq ?? 1.4;
  const phase = fb.phase ?? 0;
  const s = Math.sin(t * freq + phase);
  const ds = Math.cos(t * freq + phase) * freq;
  const u = 0.5 + 0.5 * s;
  const du = 0.5 * ds;
  const x1 = fb.x1 ?? 0;
  const z1 = fb.z1 ?? 0;
  const x2 = fb.x2 ?? 0;
  const z2 = fb.z2 ?? 0;
  return {
    active: true,
    telegraph: 0,
    progress: u,
    x: x1 + (x2 - x1) * u,
    y: baseY,
    z: z1 + (z2 - z1) * u,
    vx: (x2 - x1) * du,
    vz: (z2 - z1) * du,
  };
}

export class GolfPhysics {
  constructor(callbacks = {}) {
    this.cb = callbacks;
    this.course = null;
    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.quat = new THREE.Quaternion();
    this.spinY = 0; // Hook/slice spin around vertical axis (rad/s)
    this.lastSafePos = new THREE.Vector3();
    this.grounded = true;
    this.surfaceType = 'green';
    this.state = 'ready'; // 'ready' | 'moving' | 'sunk' | 'hazard'
    this.restTimer = 0;
    this.restAnchor = new THREE.Vector3();
    this.lastBarrierHitTime = -999;
    this.cupRattleCooldown = 0;
    this.accumulator = 0;
    this.courseTime = 0;
    this.hazardTimer = 0;
    this.sunkTimer = 0;
    this.rollSoundSpeed = 0;
    this.slowMoFactor = 1.0;
    this.isSlowMo = false;
    this.currentStroke = 0;
    this.activeBallType = 'standard';
    this.tubeCooldown = 0;
    this.steamVentCooldown = 0; // 'standard' | 'curve' | 'cannon' | 'magic' | 'wing'
    this.openedChests = new Set();
    this.hiddenChests = new Set();
    this.wingCruiseY = BALL_RADIUS;
    this.collectedGems = new Set();
    this.cupRevealed = true;
    this.cupSealed = false;
    this.ballElement = null; // null | 'fire' | 'electric'
    this.fireStrokesRemaining = 0;
    this.openGates = new Set();
    this.gateOpenTimes = new Map();
    this.activatedNodes = new Set();
    this.frozenMovers = new Set();
    this.frozenMoverAngles = new Map();
    this.crystalState = 'blue'; // 'blue' | 'red'
    this.crystalCooldown = 0;
    this.bellProgress = 0;
    this.bellCooldown = 0;
    this.windOverride = null;
    this.solvedGroups = new Set();
    this.destroyedBumpers = new Set();
    this.destroyedMovers = new Set();
    this.destroyedWalls = new Set();
    this.activeFallingObstacles = new Set();
    this.destroyedFallingObstacles = new Set();
    this.pirates = [];
    this.throwState = null;

    // Mover squish/knock-out tracking state
    this.mechPinchTimer = 0;
    this.mechOverlapTimer = 0;
    this.mechStallTimer = 0;
    this.mechStallAnchor = new THREE.Vector3();
    this.lastMoverHitTime = -999;
    this.lastMoverEventRecordedTime = -999;
    this.moverHitEvents = [];
    this.moverHitsThisShot = 0;
    this.unpromptedMoverBumps = 0;
    this.squishKnockCooldown = 0;

    // VS Mode dual-ball state
    this.wasKnockedByOpponent = false;
    this.isHiddenOnTee = false;
    this.ballCollideCooldown = 0;
    this.tubeCooldown = 0;
    this.steamVentCooldown = 0;
    this.wheelCooldowns = new Map();
    this.wheelInside = new Set();
    this.ownedKeys = new Set();
    this.collectedKeysThisHole = new Set();
    this.lockedDoorToastCooldown = 0;
    this.fireballDeflectCooldowns = new Map();
    this.loopState = null;
    this.completedLoops = new Set();
    this.loopExitCooldown = 0;
  }

  clearMechanismTracking() {
    this.mechPinchTimer = 0;
    this.mechOverlapTimer = 0;
    this.mechStallTimer = 0;
    this.mechStallAnchor.copy(this.pos);
    this.lastMoverHitTime = -999;
    this.lastMoverEventRecordedTime = -999;
    this.moverHitEvents.length = 0;
    this.moverHitsThisShot = 0;
    this.unpromptedMoverBumps = 0;
    this.squishKnockCooldown = 0;

    // VS Mode dual-ball state
    this.wasKnockedByOpponent = false;
    this.isHiddenOnTee = false;
    this.ballCollideCooldown = 0;
    this.tubeCooldown = 0;
    this.steamVentCooldown = 0;
    this.wheelCooldowns = new Map();
    this.wheelInside = new Set();
    this.lockedDoorToastCooldown = 0;
    this.fireballDeflectCooldowns.clear();
    this.loopState = null;
    this.loopExitCooldown = 0;
  }

  loadCourse(course, openedChestIndices = new Set(), options = {}) {
    this.course = course;
    this.useShortcutTee = Boolean(options.useShortcutTee && course.shortcutTee);
    const startTee = this.useShortcutTee ? course.shortcutTee : course.tee;
    this.activeTee = startTee;
    this.sunkInShortcut = false;
    this.sunkCup = null;
    this.pos.set(startTee.x, (startTee.y ?? 0) + BALL_RADIUS, startTee.z);
    this.lastSafePos.copy(this.pos);
    this.vel.set(0, 0, 0);
    this.quat.identity();
    this.spinY = 0;
    this.grounded = true;
    this.surfaceType = 'green';
    this.state = 'ready';
    this.restTimer = 0;
    this.restAnchor.copy(this.pos);
    this.lastBarrierHitTime = -999;
    this.accumulator = 0;
    this.hazardTimer = 0;
    this.sunkTimer = 0;
    this.slowMoFactor = 1.0;
    this.isSlowMo = false;
    this.currentStroke = 0;
    this.activeBallType = 'standard';
    this.tubeCooldown = 0;
    this.steamVentCooldown = 0;
    this.wheelCooldowns.clear();
    this.wheelInside.clear();
    this.openedChests = new Set(openedChestIndices);
    this.hiddenChests = new Set();
    this.wingCruiseY = (startTee.y ?? 0) + BALL_RADIUS;
    if (course.chests) {
      course.chests.forEach((ch, idx) => {
        if (ch.dropOnAllPiratesKnocked && !this.openedChests.has(idx)) {
          this.hiddenChests.add(idx);
        }
      });
    }
    this.collectedGems.clear();
    this.cupRevealed = !course.hiddenCup;
    this.cupSealed = Boolean(course.cupSealed);
    this.ballElement = null;
    this.fireStrokesRemaining = 0;
    this.openGates.clear();
    this.gateOpenTimes.clear();
    this.ownedKeys = new Set(options.ownedKeys || []);
    this.collectedKeysThisHole.clear();
    this.lockedDoorToastCooldown = 0;
    this.fireballDeflectCooldowns.clear();
    const unlockedDoors = options.unlockedDoors ? new Set(options.unlockedDoors) : null;
    if (course.puzzleGates) {
      for (const g of course.puzzleGates) {
        if (
          g.openInitially ||
          (unlockedDoors && unlockedDoors.has(g.id)) ||
          (options.autoUnlockCrossHoleDoors && g.kind === 'lockedDoor' && g.crossHole)
        ) {
          this.openGates.add(g.id);
          this.gateOpenTimes.set(g.id, 0);
        }
      }
    }
    this.activatedNodes.clear();
    if (course.puzzleNodes) {
      course.puzzleNodes.forEach((n, idx) => {
        if (n.kind === 'brazier' && n.lit) {
          this.activatedNodes.add(idx);
        }
      });
    }
    this.frozenMovers.clear();
    this.frozenMoverAngles.clear();
    this.crystalState = 'blue';
    this.crystalCooldown = 0;
    this.bellProgress = 0;
    this.bellCooldown = 0;
    this.windOverride = null;
    this.solvedGroups.clear();
    this.destroyedBumpers.clear();
    this.destroyedMovers.clear();
    this.destroyedWalls.clear();
    this.activeFallingObstacles.clear();
    this.destroyedFallingObstacles.clear();
    this.throwState = null;
    this.pirates = (course.pirates || []).map((p, idx) => ({
      homeX: p.x,
      homeY: p.y ?? 0,
      homeZ: p.z,
      baseY: p.y ?? 0,
      x: p.x,
      y: p.y ?? 0,
      z: p.z,
      r: p.r ?? 0.34,
      speed: p.speed ?? 0.85,
      aggroRadius: p.aggroRadius ?? 7.2,
      yaw: 0,
      curSpeed: 0,
      chasing: false,
      state: 'active', // 'active' | 'knocked'
      throwCooldown: 0,
      throwAnim: 0,
      grabWindup: 0,
      grabWindupMax: PIRATE_GRAB_WINDUP,
      patrolPhase: idx * 2.1,
      steerBias: idx % 2 === 0 ? 1 : -1,
    }));
    this.clearMechanismTracking();
    this.completedLoops = new Set();
    this.wasKnockedByOpponent = false;
    this.isHiddenOnTee = false;
    this.ballCollideCooldown = 0;
  }

  /** Enable physics collision for a fallen haunted-ship obstacle once it lands on deck */
  activateFallingObstacle(index) {
    if (!this.destroyedFallingObstacles.has(index)) {
      this.activeFallingObstacles.add(index);
    }
  }

  /** Whether the player can pull back to aim (at rest, or slow-rolling inside the early-aim window) */
  canAim(allowHysteresis = false) {
    if (this.loopState) return false;
    if (this.state === 'ready') return true;
    if (this.state !== 'moving' || !this.grounded || this.isSlowMo || !this.course) return false;
    const hSpeed = Math.hypot(this.vel.x, this.vel.z);
    const maxSpeed = allowHysteresis ? 0.95 : EARLY_AIM_SPEED;
    if (hSpeed > maxSpeed) return false;
    // Don't interrupt a ball that is already over an open cup (or open shortcut cup)
    const cup = this.course.cup;
    if (
      this.cupRevealed &&
      !this.cupSealed &&
      Math.hypot(this.pos.x - cup.x, this.pos.z - cup.z) < cup.radius &&
      this.pos.y <= cup.y + BALL_RADIUS + 0.14
    ) {
      return false;
    }
    const sc = this.course.shortcutCup;
    if (
      sc &&
      (!sc.requiresGateId || this.openGates.has(sc.requiresGateId)) &&
      Math.hypot(this.pos.x - sc.x, this.pos.z - sc.z) < (sc.radius ?? 0.36) &&
      this.pos.y <= (sc.y ?? 0) + BALL_RADIUS + 0.14
    ) {
      return false;
    }
    return true;
  }

  /** Launch ball from finger-club strike */
  strike(vx, vz, spinY = 0, hopVy = 0, strokeNumber = null, ballType = 'standard') {
    if (!this.canAim(true)) return false;
    if (this.state === 'moving') {
      // Early strike while slow-rolling: settle any lingering element/accumulator cleanly
      this.accumulator = 0;
      if (this.ballElement === 'fire') {
        if (this.fireStrokesRemaining <= 0) this.ballElement = null;
      } else {
        this.ballElement = null;
      }
    }
    this.currentStroke = strokeNumber ?? this.currentStroke + 1;
    this.activeBallType = ballType;
    if (this.ballElement === 'fire' && this.fireStrokesRemaining > 0) {
      this.fireStrokesRemaining -= 1;
    }
    this.lastSafePos.copy(this.pos);
    this.vel.set(vx, hopVy, vz);
    this.spinY = spinY;
    this.state = 'moving';
    this.restTimer = 0;
    this.restAnchor.copy(this.pos);
    this.lastBarrierHitTime = -999;
    this.moverHitsThisShot = 0;
    this.unpromptedMoverBumps = 0;
    this.mechStallTimer = 0;
    this.mechStallAnchor.copy(this.pos);
    this.wasKnockedByOpponent = false;
    this.isHiddenOnTee = false;
    return true;
  }

  /** Reset ball back to its last safe lie (or starting tee if knocked off by opponent in VS Mode) */
  recoverFromHazard() {
    const knockedToTee = Boolean(this.wasKnockedByOpponent);
    if (knockedToTee && this.course) {
      const tee = this.activeTee || this.course.tee;
      this.pos.set(tee.x, (tee.y ?? 0) + BALL_RADIUS, tee.z);
      this.lastSafePos.copy(this.pos);
    } else {
      this.pos.copy(this.lastSafePos);
      if (this.course) {
        const g = queryGround(this.course, this.pos.x, this.pos.y + 1.5, this.pos.z, this.openGates, this.courseTime, this.gateOpenTimes);
        if (g && g.surf.type !== 'water' && g.surf.type !== 'lava') {
          this.pos.y = g.y + BALL_RADIUS;
        }
      }
    }
    this.wasKnockedByOpponent = false;
    this.vel.set(0, 0, 0);
    this.spinY = 0;
    this.activeBallType = 'standard';
    this.tubeCooldown = 0;
    this.steamVentCooldown = 0;
    this.ballElement = null;
    this.fireStrokesRemaining = 0;
    this.grounded = true;
    this.state = 'ready';
    this.restTimer = 0;
    this.restAnchor.copy(this.pos);
    this.lastBarrierHitTime = -999;
    this.clearMechanismTracking();
    this.cb.onRecovered?.({ knockedToTee });
  }

  /** Manually reset ball back to its last safe lie (pause menu escape hatch) */
  resetBallManually() {
    if (!this.course) return null;
    const fromPos = this.pos.clone();
    this.pos.copy(this.lastSafePos);
    this.vel.set(0, 0, 0);
    this.spinY = 0;
    this.activeBallType = 'standard';
    this.tubeCooldown = 0;
    this.steamVentCooldown = 0;
    this.grounded = true;
    this.state = 'ready';
    this.restTimer = 0;
    this.restAnchor.copy(this.pos);
    this.lastBarrierHitTime = -999;
    this.throwState = null;
    this.clearMechanismTracking();
    return { fromPos, toPos: this.pos.clone() };
  }

  /** Reset ball cleanly back to the hole's starting tee when trapped in a mechanism */
  resetFromStuckMechanism() {
    if (!this.course) return;
    const stuckPos = this.pos.clone();
    const tee = this.activeTee || this.course.tee;
    this.pos.set(tee.x, (tee.y ?? 0) + BALL_RADIUS, tee.z);
    this.lastSafePos.copy(this.pos);
    this.vel.set(0, 0, 0);
    this.spinY = 0;
    this.activeBallType = 'standard';
    this.tubeCooldown = 0;
    this.steamVentCooldown = 0;
    this.ballElement = null;
    this.fireStrokesRemaining = 0;
    this.grounded = true;
    this.surfaceType = 'green';
    this.state = 'ready';
    this.restTimer = 0;
    this.restAnchor.copy(this.pos);
    this.lastBarrierHitTime = -999;
    this.clearMechanismTracking();
    this.cb.onMechanismStuck?.(stuckPos, this.pos.clone());
  }

  /** Advance physics simulation, returns current timeScale for visual sync */
  update(realDt) {
    if (!this.course) return 1.0;
    const clampedDt = Math.min(realDt, 0.05);

    this.updateSlowMo(clampedDt);

    const scaledDt = clampedDt * this.slowMoFactor;
    this.courseTime += scaledDt;

    if (this.state === 'hazard') {
      this.hazardTimer -= clampedDt;
      if (this.hazardTimer <= 0) {
        this.recoverFromHazard();
      }
      return this.slowMoFactor;
    }

    if (this.state === 'thrown' && this.throwState) {
      const ts = this.throwState;
      ts.elapsed += clampedDt;
      const u = Math.min(1, ts.elapsed / ts.duration);
      this.pos.lerpVectors(ts.start, ts.end, u);
      this.pos.y += Math.sin(u * Math.PI) * ts.arcHeight;
      this.rollSoundSpeed = 0;
      this.updatePirates(scaledDt);
      if (u >= 1) {
        this.pos.copy(ts.end);
        this.vel.set(0, 0, 0);
        this.spinY = 0;
        this.grounded = true;
        this.state = 'ready';
        this.lastSafePos.copy(ts.end);
        this.restAnchor.copy(ts.end);
        this.restTimer = 0;
        this.throwState = null;
        this.cb.onRecovered?.();
      }
      return this.slowMoFactor;
    }

    if (this.state === 'sunk') {
      this.sunkTimer += clampedDt;
      const cup = this.sunkCup || this.course.cup;
      const targetY = (cup.y ?? 0) - 0.34 + BALL_RADIUS;
      this.pos.x += (cup.x - this.pos.x) * Math.min(1, clampedDt * 8);
      this.pos.z += (cup.z - this.pos.z) * Math.min(1, clampedDt * 8);
      this.pos.y += (targetY - this.pos.y) * Math.min(1, clampedDt * 12);
      this.rollSoundSpeed = 0;
      return this.slowMoFactor;
    }

    this.accumulator += scaledDt;
    let steps = 0;
    while (this.accumulator >= SUBSTEP_DT && steps < 14) {
      this.step(SUBSTEP_DT);
      this.accumulator -= SUBSTEP_DT;
      steps++;
    }

    const hSpeed = Math.hypot(this.vel.x, this.vel.z);
    this.rollSoundSpeed = this.grounded && this.state === 'moving' ? hSpeed : 0;

    if (this.pirates.length > 0 && (this.state === 'ready' || this.state === 'moving')) {
      this.updatePirates(scaledDt);
    }

    return this.slowMoFactor;
  }

  updateSlowMo(realDt) {
    let wantSlow = false;
    const isDramaticShot =
      this.course &&
      this.currentStroke > 0 &&
      (this.currentStroke === 1 || this.currentStroke <= this.course.par - 2);

    if (this.state === 'moving' && isDramaticShot && this.cupRevealed && !this.cupSealed) {
      const cup = this.course.cup;
      const dx = cup.x - this.pos.x;
      const dz = cup.z - this.pos.z;
      const dist = Math.hypot(dx, dz);
      const speed = Math.hypot(this.vel.x, this.vel.z);
      const dy = Math.abs(this.pos.y - (cup.y + BALL_RADIUS));

      if (dist < 2.9 && dist > 0.08 && dy < 0.7 && speed > 0.45 && speed < 9.5) {
        const dot = (this.vel.x * dx + this.vel.z * dz) / (speed * dist);
        if (dot > 0.84) {
          wantSlow = true;
        }
      }
    }

    const targetScale = wantSlow ? 0.3 : 1.0;
    const rate = wantSlow ? 7.5 : 5.5;
    this.slowMoFactor += (targetScale - this.slowMoFactor) * Math.min(1, realDt * rate);

    const nowSlow = this.slowMoFactor < 0.65;
    if (nowSlow !== this.isSlowMo) {
      this.isSlowMo = nowSlow;
      this.cb.onSlowMoChange?.(nowSlow);
    }
  }

  step(dt) {
    if (this.cupRattleCooldown > 0) this.cupRattleCooldown -= dt;
    if (this.crystalCooldown > 0) this.crystalCooldown -= dt;
    if (this.bellCooldown > 0) this.bellCooldown -= dt;
    if (this.lockedDoorToastCooldown > 0) this.lockedDoorToastCooldown -= dt;
    if (this.loopExitCooldown > 0) this.loopExitCooldown = Math.max(0, this.loopExitCooldown - dt);
    if (this.fireballDeflectCooldowns.size > 0) {
      for (const [k, v] of this.fireballDeflectCooldowns.entries()) {
        if (v - dt <= 0) this.fireballDeflectCooldowns.delete(k);
        else this.fireballDeflectCooldowns.set(k, v - dt);
      }
    }
    if (this.wheelCooldowns.size > 0) {
      for (const [k, v] of this.wheelCooldowns.entries()) {
        if (v - dt <= 0) this.wheelCooldowns.delete(k);
        else this.wheelCooldowns.set(k, v - dt);
      }
    }

    if (this.state === 'ready') {
      if (this.steamVentCooldown > 0) this.steamVentCooldown = Math.max(0, this.steamVentCooldown - dt);
      const readyGround = queryGround(
        this.course,
        this.pos.x,
        this.pos.y - BALL_RADIUS + 0.14,
        this.pos.z,
        this.openGates,
        this.courseTime,
        this.gateOpenTimes
      );
      if (readyGround?.surf?.hydraulicLift) {
        this.pos.y = readyGround.y + BALL_RADIUS;
        this.restAnchor.y = this.pos.y;
      }
      const moverInfo = this.resolveMovers(dt);
      this.resolveSteamVents(dt);
      const wallHit = moverInfo.hitCount > 0 ? this.resolveWalls() : false;
      if (this.evaluateMechanismStuck(dt, moverInfo, wallHit, false)) return;
      return;
    }

    if (this.loopState) {
      this.stepLoop(dt);
      return;
    }

    const course = this.course;
    const cup = course.cup;

    // 1. Gravity
    this.vel.y -= GRAVITY * dt;

    // 2. Curved swipe Magnus spin bend!
    if (Math.abs(this.spinY) > 0.05) {
      const hSpeed = Math.hypot(this.vel.x, this.vel.z);
      if (hSpeed > 0.25) {
        const effSpeed = Math.min(hSpeed, CURVE_SPIN_SPEED_CAP);
        const dTheta = ((this.spinY * effSpeed * CURVE_SPIN_COEFF) / hSpeed) * dt;
        const cosA = Math.cos(dTheta);
        const sinA = Math.sin(dTheta);
        const nvx = this.vel.x * cosA - this.vel.z * sinA;
        const nvz = this.vel.x * sinA + this.vel.z * cosA;
        this.vel.x = nvx;
        this.vel.z = nvz;
      }
      const spinDecay = this.grounded ? CURVE_GROUND_SPIN_DECAY : CURVE_AIR_SPIN_DECAY;
      this.spinY *= Math.exp(-spinDecay * dt);
      if (Math.abs(this.spinY) < 0.04) this.spinY = 0;
    }

    // 2b. Weather wind physics — crosswind bends shots & headwind/tailwind alters carry so players must aim into the wind!
    // (Magic Ball defies wind completely; heavy Cannon Ball resists most wind.)
    const wind = this.windOverride || course.weather?.wind;
    if (wind && wind.mph > 0.5 && this.activeBallType !== 'magic') {
      const hSpeed = Math.hypot(this.vel.x, this.vel.z);
      const cannonMul = this.activeBallType === 'cannon' ? 0.25 : 1.0;

      if (!this.grounded) {
        // Airborne balls (jumps, ramps, Wing Ball) get carried strongly by the wind
        const airAccel = wind.mph * 0.24 * cannonMul;
        this.vel.x += wind.x * airAccel * dt;
        this.vel.z += wind.z * airAccel * dt;
      } else if (hSpeed > 0.24) {
        // Rolling balls bend noticeably with crosswind and feel headwind/tailwind,
        // tapering smoothly at very low speeds so friction always brings the ball to rest.
        const speedRamp = Math.min(1, (hSpeed - 0.24) / 2.8);
        const dirX = this.vel.x / hSpeed;
        const dirZ = this.vel.z / hSpeed;
        const alongDot = wind.x * dirX + wind.z * dirZ;
        const crossX = wind.x - alongDot * dirX;
        const crossZ = wind.z - alongDot * dirZ;

        // Lateral crosswind curve
        const crossAccel = wind.mph * 0.175 * speedRamp * cannonMul;
        this.vel.x += crossX * crossAccel * dt;
        this.vel.z += crossZ * crossAccel * dt;

        // Headwind resistance / capped tailwind boost
        let alongAccel = wind.mph * (alongDot < 0 ? 0.125 : 0.115) * speedRamp * cannonMul * alongDot;
        if (alongAccel > 0) {
          const maxTailwind = 0.5 * (0.45 * hSpeed + 0.15);
          alongAccel = Math.min(alongAccel, maxTailwind);
        }
        this.vel.x += dirX * alongAccel * dt;
        this.vel.z += dirZ * alongAccel * dt;
      }
    }

    // 2c. Rolling Seas Ocean Swell physics — periodic port/starboard ship roll curves grounded shots!
    if (course.shipSwell && this.grounded && this.activeBallType !== 'magic') {
      const hSpeed = Math.hypot(this.vel.x, this.vel.z);
      if (hSpeed > 0.24) {
        const speedRamp = Math.min(1, (hSpeed - 0.24) / 1.5);
        const cannonMul = this.activeBallType === 'cannon' ? 0.32 : 1.0;
        const swell = evalShipSwell(course, this.courseTime);
        const accel = swell.lateralAccel * speedRamp * cannonMul;
        if (course.shipSwell.axis === 'z') {
          this.vel.z += accel * dt;
        } else {
          this.vel.x += accel * dt;
        }
      }
    }

    // 3. Integrate position
    const prevX = this.pos.x;
    const prevZ = this.pos.z;
    this.pos.x += this.vel.x * dt;
    this.pos.y += this.vel.y * dt;
    this.pos.z += this.vel.z * dt;

    // 4. Cup capture & lip-out check (supports Main Cup + optional Secret Captain's Shortcut Cup!)
    let activeCup = null;
    let isShortcutTarget = false;
    if (this.cupRevealed && !this.cupSealed) {
      activeCup = cup;
    }
    const sc = course.shortcutCup;
    const scOpen = Boolean(sc && (!sc.requiresGateId || this.openGates.has(sc.requiresGateId)));
    if (scOpen) {
      const scObj = { x: sc.x, y: sc.y ?? 0, z: sc.z, radius: sc.radius ?? 0.36 };
      if (!activeCup) {
        activeCup = scObj;
        isShortcutTarget = true;
      } else {
        const dMain = Math.hypot(this.pos.x - activeCup.x, this.pos.z - activeCup.z);
        const dShort = Math.hypot(this.pos.x - scObj.x, this.pos.z - scObj.z);
        if (dShort < dMain) {
          activeCup = scObj;
          isShortcutTarget = true;
        }
      }
    }

    const dxCup = activeCup ? this.pos.x - activeCup.x : 999;
    const dzCup = activeCup ? this.pos.z - activeCup.z : 999;
    const distCup = activeCup ? Math.hypot(dxCup, dzCup) : 999;
    const overCup =
      Boolean(activeCup) &&
      distCup < activeCup.radius &&
      this.pos.y <= activeCup.y + BALL_RADIUS + 0.14;
    let capturingCup = false;

    if (overCup) {
      const hSpeed = Math.hypot(this.vel.x, this.vel.z);
      const alreadyDropping = this.pos.y < activeCup.y + BALL_RADIUS - 0.025;
      // Slow balls moving anywhere over the hole always tip in and sink;
      // faster balls require a cleaner center hit or they can lip out.
      const slowSpeed = 3.5;
      const maxCaptureSpeed = 6.4;
      const speedT = Math.max(0, Math.min(1, (hSpeed - slowSpeed) / (maxCaptureSpeed - slowSpeed)));
      const lipEdge = activeCup.radius - BALL_RADIUS * 0.45 * speedT;

      if (alreadyDropping || (distCup < lipEdge && hSpeed < maxCaptureSpeed && this.pos.y <= activeCup.y + BALL_RADIUS + 0.08)) {
        capturingCup = true;
        this.grounded = false;

        // Pull ball smoothly toward cup center (stronger radial tip-in near the rim)
        const dirX = distCup > 1e-4 ? dxCup / distCup : 0;
        const dirZ = distCup > 1e-4 ? dzCup / distCup : 0;
        const radialPull = 14.0 + distCup * 18.0;
        this.vel.x -= dirX * radialPull * dt;
        this.vel.z -= dirZ * radialPull * dt;
        this.vel.x *= Math.exp(-4.5 * dt);
        this.vel.z *= Math.exp(-4.5 * dt);

        // Keep captured ball inside the cup sleeve so it bounces off the back rim instead of escaping
        const dropFrac = Math.max(0, Math.min(1, (activeCup.y + BALL_RADIUS - this.pos.y) / (BALL_RADIUS - 0.05)));
        const innerWallR = activeCup.radius - BALL_RADIUS * 0.82;
        const wallR = (activeCup.radius - 0.01) * (1 - dropFrac) + innerWallR * dropFrac;
        if (distCup > wallR && distCup > 1e-4) {
          this.pos.x = activeCup.x + dirX * wallR;
          this.pos.z = activeCup.z + dirZ * wallR;
          const vn = this.vel.x * dirX + this.vel.z * dirZ;
          if (vn > 0) {
            this.vel.x -= 1.45 * vn * dirX;
            this.vel.z -= 1.45 * vn * dirZ;
            if (this.cupRattleCooldown <= 0 && hSpeed > 1.0) {
              this.cupRattleCooldown = 0.09;
              this.cb.onCupRim?.(Math.min(1, hSpeed / 6));
            }
          }
        }

        if (this.pos.y < activeCup.y - 0.08) {
          const wasKnocked = Boolean(this.wasKnockedByOpponent);
          this.wasKnockedByOpponent = false;
          this.state = 'sunk';
          this.sunkTimer = 0;
          this.sunkInShortcut = isShortcutTarget;
          this.sunkCup = activeCup;
          this.vel.set(0, 0, 0);
          this.spinY = 0;
          this.activeBallType = 'standard';
          this.tubeCooldown = 0;
          this.steamVentCooldown = 0;
          this.cb.onHoleSunk?.({ wasKnocked, viaShortcut: isShortcutTarget });
          return;
        }
      } else if (distCup < activeCup.radius && this.pos.y <= activeCup.y + BALL_RADIUS + 0.06) {
        const pull = 12.0 * (1 - 0.65 * (distCup / activeCup.radius));
        this.vel.x -= (dxCup / (distCup + 0.001)) * pull * dt;
        this.vel.z -= (dzCup / (distCup + 0.001)) * pull * dt;
        if (this.cupRattleCooldown <= 0 && hSpeed > 1.8) {
          this.cupRattleCooldown = 0.16;
          this.cb.onCupRim?.(Math.min(1, hSpeed / 8));
        }
      }
    }

    // 5. Ground / Ramp / Water / Sand / Boost / Puzzle Bridge / Hydraulic Lift resolution
    const ground = queryGround(
      course,
      this.pos.x,
      this.pos.y - BALL_RADIUS,
      this.pos.z,
      this.openGates,
      this.courseTime,
      this.gateOpenTimes
    );

    if (ground && !capturingCup) {
      const targetY = ground.y + BALL_RADIUS;
      const snapMargin = ground.surf.hydraulicLift ? 0.065 : 0.025;

      if (ground.surf.type === 'water' || ground.surf.type === 'lava') {
        if (this.activeBallType === 'wing') {
          // Wing Ball soars right over water & lava without falling in!
          const cruiseY = Math.max(this.wingCruiseY + 0.35, targetY + 0.45);
          this.pos.y += (cruiseY - this.pos.y) * Math.min(1, dt * 10);
          this.vel.y = Math.max(0, this.vel.y * Math.exp(-8 * dt));
          const hs = Math.hypot(this.vel.x, this.vel.z);
          if (hs > 0.05 && hs < 2.6) {
            const boost = 2.6 / hs;
            this.vel.x *= boost;
            this.vel.z *= boost;
          }
          this.grounded = false;
        } else if (this.pos.y <= targetY + 0.05) {
          this.triggerHazard(ground.surf.type === 'lava' ? 'lava' : 'water');
          return;
        }
      } else if (this.pos.y <= targetY + snapMargin) {
        this.wingCruiseY = targetY;
        const vn = this.vel.x * ground.nx + this.vel.y * ground.ny + this.vel.z * ground.nz;

        this.pos.y = targetY;
        if (ground.liftVy && ground.liftVy > 0 && this.vel.y < ground.liftVy) {
          this.vel.y = ground.liftVy;
        }

        // Check floor pressure impact pads before restitution alters vertical velocity
        if (!this.grounded || vn < -1.8) {
          this.resolveImpactPads(-vn, ground.y);
        }

        if (vn < -1.8) {
          const restitution = ground.surf.type === 'sand' ? 0.12 : 0.34;
          this.vel.x -= (1 + restitution) * vn * ground.nx;
          this.vel.y -= (1 + restitution) * vn * ground.ny;
          this.vel.z -= (1 + restitution) * vn * ground.nz;
          this.grounded = false;
          this.cb.onGroundBounce?.(Math.min(1, -vn / 10), ground.surf.type, this.pos.clone());
        } else {
          if (vn < 0) {
            this.vel.x -= vn * ground.nx;
            this.vel.y -= vn * ground.ny;
            this.vel.z -= vn * ground.nz;
          }
          this.grounded = true;
          this.surfaceType = ground.surf.type;

          let friction = 1.08;
          let linearDrag = 0.42;
          // Magic Ball defies slippery rain and keeps crisp dry traction!
          const rain = this.activeBallType === 'magic' ? 0 : course.weather?.rain || 0;
          if (ground.surf.type === 'sand') {
            if (this.activeBallType === 'cannon') {
              // Heavy iron cannonball plows straight through sand traps!
              friction = 1.25;
              linearDrag = 0.48;
            } else {
              friction = 5.4;
              linearDrag = 2.8;
            }
          } else if (ground.surf.type === 'fast') {
            friction = 0.42;
            linearDrag = 0.16;
            if (rain > 0) {
              friction *= 1 - rain * 0.28;
              linearDrag *= 1 - rain * 0.30;
            }
          } else if (ground.surf.type === 'wood') {
            friction = 0.85;
            linearDrag = 0.3;
            if (rain > 0) {
              // Rain-slick ship timber planks get extra slippery!
              friction *= 1 - rain * 0.50;
              linearDrag *= 1 - rain * 0.52;
            }
          } else if (ground.surf.type === 'boost') {
            friction = 0.3;
            linearDrag = 0.1;
            const [bx, bz] = ground.surf.boostDir || [0, -1];
            const force = ground.surf.boostForce || 12.0;
            this.vel.x += bx * force * dt;
            this.vel.z += bz * force * dt;
            if (ground.surf.slopeAxis === 'z' || ground.surf.slopeAxis === 'x') {
              const slopeProj = -(bx * ground.nx + bz * ground.nz) / Math.max(0.2, ground.ny);
              this.vel.y += Math.max(0, slopeProj) * force * 0.95 * dt;
            }
          } else if (ground.surf.type === 'conveyor') {
            friction = 0.42;
            linearDrag = 0.12;
            const [cx, cz] = ground.surf.conveyorDir || [0, -1];
            const reversed = ground.surf.reversibleId && this.openGates.has(ground.surf.reversibleId);
            const sign = reversed ? -1 : 1;
            const spd = ground.surf.conveyorSpeed || 6.0;
            this.vel.x += cx * sign * spd * 4.2 * dt;
            this.vel.z += cz * sign * spd * 4.2 * dt;
            this.restTimer = 0;
          } else if (rain > 0) {
            // Wet rainy turf is noticeably slipperier!
            friction *= 1 - rain * 0.44;
            linearDrag *= 1 - rain * 0.48;
          }

          const speed = this.vel.length();
          if (speed > 0.0001) {
            const expFactor = Math.exp(-friction * dt);
            const newSpeed = Math.max(0, speed * expFactor - linearDrag * dt);
            const ratio = newSpeed / speed;
            this.vel.multiplyScalar(ratio);
          }
        }
      } else {
        this.grounded = false;
      }
    } else if (!overCup) {
      if (this.activeBallType === 'wing') {
        // Wing Ball flies over gaps/holes without falling into the abyss!
        const island = course.island || { cx: 0, cz: 0, rx: 12, rz: 16 };
        const farOut = Math.hypot(this.pos.x - island.cx, this.pos.z - island.cz) > Math.max(island.rx, island.rz) + 5.5;
        if (!farOut) {
          const cruiseY = this.wingCruiseY + 0.38;
          this.pos.y += (cruiseY - this.pos.y) * Math.min(1, dt * 10);
          this.vel.y = Math.max(0, this.vel.y * Math.exp(-8 * dt));
          const hs = Math.hypot(this.vel.x, this.vel.z);
          if (hs > 0.05 && hs < 2.6) {
            const boost = 2.6 / hs;
            this.vel.x *= boost;
            this.vel.z *= boost;
          }
        }
      }
      this.grounded = false;
    }

    // 6. Out-of-bounds fall off floating island
    if (this.pos.y < -3.2) {
      this.triggerHazard('oob');
      return;
    }

    // 7. Wall & Puzzle Gate collisions
    const hitWall = this.resolveWalls() || this.resolvePuzzleGates();

    // 7b. Interactive Loot Chests
    this.resolveChests();

    // 7c. Collectible Mystery Gems
    this.resolveGems();

    // 7c2. Collectible Dungeon Keys
    this.resolveDungeonKeys();

    // 7d. Zelda-Style Interactive Puzzle Nodes (switches, braziers, bells, seals, etc.)
    const hitPuzzleNode = this.resolvePuzzleNodes();

    // 8. Circular spring bumpers
    const hitBumper = this.resolveBumpers();

    // 8b. Fallen haunted ship wreckage obstacles (Hole 18)
    const hitFalling = this.resolveFallingObstacles();

    // 8c. Volcanic Fireball hazards (only while moving, never while resting at tee/lastSafePos)
    if (this.state === 'moving') {
      if (this.resolveFireballs()) {
        return;
      }
    }

    if (hitWall || hitPuzzleNode || hitFalling) {
      this.lastBarrierHitTime = this.courseTime;
    }

    // 9. Animated mechanisms (gates, windmills, turnstiles, pendulums, gears, pistons)
    const moverInfo = this.resolveMovers(dt);

    // 9a. Steampunk Steam Vent Geysers & Pneumatic Brass Tubes & Vertical Loops
    if (this.tubeCooldown > 0) this.tubeCooldown = Math.max(0, this.tubeCooldown - dt);
    if (this.steamVentCooldown > 0) this.steamVentCooldown = Math.max(0, this.steamVentCooldown - dt);
    this.resolveSteamVents(dt);
    this.resolveTubes();
    this.resolveLoopEntry();
    if (this.loopState) return;

    // 9b. Check if ball is pinched, wedged, or stuck oscillating in a mechanism!
    if (this.evaluateMechanismStuck(dt, moverInfo, hitWall, hitBumper)) {
      return;
    }

    // 10. Visual rolling quaternion update (driven by actual horizontal travel so a blocked ball never spins in place)
    const moveX = this.pos.x - prevX;
    const moveZ = this.pos.z - prevZ;
    const moveDist = Math.hypot(moveX, moveZ);
    if (moveDist > 0.015 * dt) {
      const axis = new THREE.Vector3(moveZ / moveDist, 0, -moveX / moveDist);
      const rollAngle = moveDist / BALL_RADIUS;
      const dq = new THREE.Quaternion().setFromAxisAngle(axis, rollAngle);
      this.quat.premultiply(dq);
    }
    if (Math.abs(this.spinY) > 0.02) {
      const dqY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.spinY * dt * 2.5);
      this.quat.premultiply(dqY);
    }

    // 11. Settle to rest when nearly stopped on flat/gentle ground,
    // or pinned at rest against a barrier/wall at the bottom of a slope
    const totalSpeed = this.vel.length();
    const isFlatEnough = !ground || ground.ny > 0.985;
    const isBlockedOnSlope = !isFlatEnough && this.courseTime - this.lastBarrierHitTime < 0.15;
    if (this.grounded && (isFlatEnough || isBlockedOnSlope) && totalSpeed < 0.14 && !overCup) {
      if (this.restTimer === 0) {
        this.restAnchor.copy(this.pos);
      }
      const drift = Math.hypot(this.pos.x - this.restAnchor.x, this.pos.z - this.restAnchor.z);
      if (isFlatEnough || drift < 0.05) {
        this.restTimer += dt;
      } else {
        this.restAnchor.copy(this.pos);
        this.restTimer = 0;
      }
      const requiredRestTime = isFlatEnough ? 0.22 : 0.28;
      if (this.restTimer > requiredRestTime) {
        const finishedBallType = this.activeBallType;
        this.vel.set(0, 0, 0);
        this.spinY = 0;
        this.activeBallType = 'standard';
    this.tubeCooldown = 0;
    this.steamVentCooldown = 0;
        if (this.ballElement === 'fire') {
          if (this.fireStrokesRemaining <= 0) {
            this.ballElement = null;
          }
        } else {
          this.ballElement = null;
        }
        const wasKnocked = Boolean(this.wasKnockedByOpponent);
        this.wasKnockedByOpponent = false;
        this.state = 'ready';
        this.restTimer = 0;
        this.mechStallTimer = 0;
        this.cb.onBallStopped?.(finishedBallType, { wasKnocked });
      }
    } else {
      this.restTimer = 0;
    }
  }

  /**
   * When a moving mechanism squishes/pinches the ball against a wall, bumper,
   * or inside its sweep, knock the ball organically out of the spot onto open
   * course ground instead of resetting it to the tee.
   */
  evaluateMechanismStuck(dt, moverInfo, hitWall, hitBumper) {
    if (this.activeBallType === 'cannon') return false;
    const hasMovers = this.course && this.course.movers && this.course.movers.length > 0;
    if (!hasMovers) return false;

    if (this.squishKnockCooldown > 0) {
      this.squishKnockCooldown = Math.max(0, this.squishKnockCooldown - dt);
    }

    const hitMover = moverInfo.hitCount > 0;
    if (hitMover) {
      this.mechOverlapTimer += dt;
      this.lastMoverHitTime = this.courseTime;
    } else {
      this.mechOverlapTimer = Math.max(0, this.mechOverlapTimer - dt * 2.0);
    }

    // Pinch / squish detection: mechanism + wall/bumper/2nd-mechanism or deep penetration
    const isPinched =
      moverInfo.deepPenetration ||
      moverInfo.hitCount >= 2 ||
      (hitMover && (hitWall || hitBumper));
    if (isPinched) {
      this.mechPinchTimer += dt;
    } else {
      this.mechPinchTimer = Math.max(0, this.mechPinchTimer - dt * 2.5);
    }

    if (
      this.squishKnockCooldown <= 0 &&
      (moverInfo.deepPenetration || this.mechPinchTimer >= 0.04 || this.mechOverlapTimer >= 0.14)
    ) {
      this.knockOutOfSquish(moverInfo);
      this.mechPinchTimer = 0;
      this.mechOverlapTimer = 0;
      this.squishKnockCooldown = 0.25;
    }

    return false;
  }

  /**
   * Naturally bat/pop a squished ball out of a tight mechanism spot onto open
   * walkable course ground using real physics velocity (no teleporting/resets).
   */
  knockOutOfSquish(moverInfo) {
    const pushLen = Math.hypot(moverInfo.pushX || 0, moverInfo.pushZ || 0);
    const prefX = pushLen > 1e-4 ? moverInfo.pushX / pushLen : 0;
    const prefZ = pushLen > 1e-4 ? moverInfo.pushZ / pushLen : 0;

    let bestScore = -Infinity;
    let bestEx = prefX || 1;
    let bestEz = prefZ || 0;

    const samples = 16;
    for (let s = 0; s < samples; s++) {
      const ang = (s / samples) * Math.PI * 2;
      const dx = Math.cos(ang);
      const dz = Math.sin(ang);

      let score = 0;

      // Prefer directions that lead onto walkable, non-water course surfaces
      const g1 = queryGround(
        this.course,
        this.pos.x + dx * 0.9,
        this.pos.y + 0.55,
        this.pos.z + dz * 0.9,
        this.openGates
      );
      const g2 = queryGround(
        this.course,
        this.pos.x + dx * 2.0,
        this.pos.y + 0.55,
        this.pos.z + dz * 2.0,
        this.openGates
      );
      if (g1 && g1.surf.type !== 'water') {
        score += 3.2;
      } else {
        score -= 6.0;
      }
      if (g2 && g2.surf.type !== 'water') {
        score += 2.6;
      } else {
        score -= 2.2;
      }

      // Bias toward the natural motion/push direction of the moving object
      if (pushLen > 1e-4) {
        score += (dx * prefX + dz * prefZ) * 2.2;
      }

      // Penalize directions immediately blocked by a wall or bumper
      const probeX = this.pos.x + dx * 0.65;
      const probeZ = this.pos.z + dz * 0.65;
      for (const b of this.course.bumpers || []) {
        if (Math.hypot(probeX - b.x, probeZ - b.z) < b.r + BALL_RADIUS + 0.2) {
          score -= 3.5;
        }
      }
      for (const w of this.course.walls || []) {
        if (this.pos.y < (w.y ?? 0) - 0.1 || this.pos.y > (w.y ?? 0) + (w.h ?? 0.55) + 0.25) continue;
        const sx = w.x2 - w.x1;
        const sz = w.z2 - w.z1;
        const lenSq = sx * sx + sz * sz;
        if (lenSq < 1e-6) continue;
        const t = Math.max(0, Math.min(1, ((probeX - w.x1) * sx + (probeZ - w.z1) * sz) / lenSq));
        const cx = w.x1 + sx * t;
        const cz = w.z1 + sz * t;
        if (Math.hypot(probeX - cx, probeZ - cz) < BALL_RADIUS + 0.24) {
          score -= 4.0;
        }
      }

      // Slight organic jitter so deflections feel lively
      score += (Math.random() - 0.5) * 0.35;

      if (score > bestScore) {
        bestScore = score;
        bestEx = dx;
        bestEz = dz;
      }
    }

    // Nudge clear of deep overlap and impart an energetic natural knock + small pop
    this.pos.x += bestEx * 0.22;
    this.pos.z += bestEz * 0.22;
    const knockSpeed = 4.6 + Math.random() * 1.4;
    this.vel.x = bestEx * knockSpeed;
    this.vel.z = bestEz * knockSpeed;
    this.vel.y = Math.max(this.vel.y, 1.85 + Math.random() * 0.55);
    this.grounded = false;
    this.spinY = (Math.random() - 0.5) * 3.5;
    this.state = 'moving';
    this.restTimer = 0;
    this.cb.onWallHit?.(knockSpeed, false, this.pos.clone());
  }

  triggerHazard(kind) {
    this.state = 'hazard';
    this.hazardTimer = 1.05;
    this.vel.set(0, 0, 0);
    this.spinY = 0;
    this.cb.onHazard?.(kind, this.pos.clone());
  }

  resolveWalls() {
    let anyHit = false;
    const walls = this.course.walls;
    const isCannon = this.activeBallType === 'cannon';
    for (let i = 0; i < walls.length; i++) {
      if (this.destroyedWalls.has(i)) continue;
      const w = walls[i];
      const h = w.h ?? 0.48;
      const halfThick = (w.thick ?? 0.22) * 0.5;
      if (this.pos.y + BALL_RADIUS < w.y - 0.05 || this.pos.y - BALL_RADIUS > w.y + h) continue;

      // Cannon Ball blasts straight through invisible walls!
      if (w.hidden && isCannon) {
        const sx = w.x2 - w.x1;
        const sz = w.z2 - w.z1;
        const lenSq = sx * sx + sz * sz;
        const t =
          lenSq > 1e-6
            ? Math.max(0, Math.min(1, ((this.pos.x - w.x1) * sx + (this.pos.z - w.z1) * sz) / lenSq))
            : 0;
        const cx = w.x1 + sx * t;
        const cz = w.z1 + sz * t;
        if (Math.hypot(this.pos.x - cx, this.pos.z - cz) < BALL_RADIUS + halfThick) {
          this.destroyedWalls.add(i);
          this.vel.x *= 0.94;
          this.vel.z *= 0.94;
          this.cb.onCannonSmash?.('wall', i, new THREE.Vector3(cx, w.y + h * 0.5, cz));
          continue;
        }
      }

      const hit = this.collideSegment2D(
        w.x1, w.z1, w.x2, w.z2,
        BALL_RADIUS + halfThick,
        w.bouncy ? 1.12 : 0.78,
        0, 0
      );
      if (hit) {
        anyHit = true;
        if (hit.impactSpeed > 0.05) {
          this.cb.onWallHit?.(hit.impactSpeed, Boolean(w.bouncy), this.pos.clone());
          if (w.hidden) {
            this.cb.onHiddenWallHit?.(i, this.pos.clone(), hit.impactSpeed);
          }
        }
      }
    }

    // Side-step collision against raised mid-hole hydraulic elevator platforms so lower shots don't clip underneath
    for (let i = 0; i < this.course.surfaces.length; i++) {
      const s = this.course.surfaces[i];
      if (!s.hydraulicLift) continue;
      const liftGateId = s.hydraulicLift.activateGateId;
      let padY;
      if (liftGateId && !this.openGates.has(liftGateId)) {
        padY = s.hydraulicLift.lowY ?? s.y0 ?? 0;
      } else {
        const effT =
          liftGateId && this.gateOpenTimes.has(liftGateId)
            ? Math.max(0, this.courseTime - this.gateOpenTimes.get(liftGateId))
            : this.courseTime;
        padY = evalHydraulicPadState(s.hydraulicLift, effT).y;
      }
      if (padY <= this.pos.y - BALL_RADIUS + 0.24) continue;
      const halfW = s.w * 0.5;
      const halfD = s.d * 0.5;
      const cx = Math.max(s.x - halfW, Math.min(this.pos.x, s.x + halfW));
      const cz = Math.max(s.z - halfD, Math.min(this.pos.z, s.z + halfD));
      const dx = this.pos.x - cx;
      const dz = this.pos.z - cz;
      const dist = Math.hypot(dx, dz);
      if (dist < BALL_RADIUS && dist > 1e-5) {
        const nx = dx / dist;
        const nz = dz / dist;
        this.pos.x = cx + nx * BALL_RADIUS;
        this.pos.z = cz + nz * BALL_RADIUS;
        const vn = this.vel.x * nx + this.vel.z * nz;
        if (vn < 0) {
          this.vel.x -= 1.78 * vn * nx;
          this.vel.z -= 1.78 * vn * nz;
          anyHit = true;
          if (-vn > 0.08) {
            this.cb.onWallHit?.(-vn, false, this.pos.clone());
          }
        }
      }
    }

    return anyHit;
  }

  resolveDungeonKeys() {
    const keys = this.course.dungeonKeys;
    if (!keys || keys.length === 0) return;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (this.ownedKeys.has(k.id)) continue;
      const ky = k.y ?? 0;
      if (this.pos.y < ky - 0.25 || this.pos.y > ky + 1.05) continue;
      const dist = Math.hypot(this.pos.x - k.x, this.pos.z - k.z);
      if (dist < (k.r ?? 0.42) + BALL_RADIUS) {
        this.ownedKeys.add(k.id);
        this.collectedKeysThisHole.add(k.id);
        this.cb.onKeyCollect?.(k, new THREE.Vector3(k.x, ky + 0.35, k.z));
      }
    }
  }

  resolveFireballs() {
    const fireballs = this.course.fireballs;
    if (!fireballs || fireballs.length === 0) return false;
    for (let i = 0; i < fireballs.length; i++) {
      const fb = fireballs[i];
      const st = evalFireballState(fb, this.courseTime);
      if (!st.active) continue;
      const dist = Math.hypot(this.pos.x - st.x, this.pos.y - st.y, this.pos.z - st.z);
      if (dist < (fb.r ?? 0.36) + BALL_RADIUS) {
        if (this.activeBallType === 'magic') {
          if (!this.fireballDeflectCooldowns.has(i)) {
            this.fireballDeflectCooldowns.set(i, 0.5);
            this.cb.onFireballDeflect?.(i, new THREE.Vector3(st.x, st.y, st.z));
          }
          continue;
        }
        this.triggerHazard('fireball');
        return true;
      }
    }
    return false;
  }

  resolvePuzzleGates() {
    const gates = this.course.puzzleGates;
    if (!gates || gates.length === 0) return false;
    let anyHit = false;
    const isCannon = this.activeBallType === 'cannon';

    for (let i = 0; i < gates.length; i++) {
      const g = gates[i];
      if (g.kind === 'bridge') continue;
      if (this.openGates.has(g.id)) continue;

      const h = g.h ?? 0.68;
      const halfThick = (g.thick ?? 0.28) * 0.5;
      if (this.pos.y + BALL_RADIUS < g.y - 0.05 || this.pos.y - BALL_RADIUS > g.y + h) continue;

      // Key-locked dungeon door: opens smoothly if player carries requiredKey!
      if (g.kind === 'lockedDoor') {
        const sx = g.x2 - g.x1;
        const sz = g.z2 - g.z1;
        const lenSq = sx * sx + sz * sz;
        const t =
          lenSq > 1e-6
            ? Math.max(0, Math.min(1, ((this.pos.x - g.x1) * sx + (this.pos.z - g.z1) * sz) / lenSq))
            : 0;
        const cx = g.x1 + sx * t;
        const cz = g.z1 + sz * t;
        const distToDoor = Math.hypot(this.pos.x - cx, this.pos.z - cz);
        if (this.ownedKeys.has(g.requiredKey) && distToDoor < BALL_RADIUS + halfThick + 0.55) {
          this.openGates.add(g.id);
          this.cb.onLockedDoorUnlock?.(g, new THREE.Vector3(cx, (g.y ?? 0) + 0.45, cz));
          continue;
        }
        const hit = this.collideSegment2D(g.x1, g.z1, g.x2, g.z2, BALL_RADIUS + halfThick, 0.72, 0, 0);
        if (hit) {
          anyHit = true;
          if (hit.impactSpeed > 0.05) {
            this.cb.onWallHit?.(hit.impactSpeed, false, this.pos.clone());
            if (this.lockedDoorToastCooldown <= 0) {
              this.lockedDoorToastCooldown = 0.9;
              this.cb.onLockedDoorBlocked?.(g, this.pos.clone());
            }
          }
        }
        continue;
      }

      // Hidden disguised masonry door: bump-open at sufficient speed (or switch-open)
      if (g.kind === 'hiddenDoor') {
        if (g.revealMode === 'bump') {
          const hit = this.collideSegment2D(g.x1, g.z1, g.x2, g.z2, BALL_RADIUS + halfThick, 0.38, 0, 0);
          if (hit) {
            anyHit = true;
            if (hit.impactSpeed >= (g.minSpeed ?? 1.35) || isCannon) {
              this.openGates.add(g.id);
              this.cb.onHiddenDoorReveal?.(g, this.pos.clone());
            } else if (hit.impactSpeed > 0.05) {
              this.cb.onWallHit?.(hit.impactSpeed, false, this.pos.clone());
            }
          }
          continue;
        }
      }

      // Cannon Ball blasts through cracked stone walls, but bounces off armored metal switch walls!
      if (isCannon && g.kind === 'crackedWall') {
        const sx = g.x2 - g.x1;
        const sz = g.z2 - g.z1;
        const lenSq = sx * sx + sz * sz;
        const t =
          lenSq > 1e-6
            ? Math.max(0, Math.min(1, ((this.pos.x - g.x1) * sx + (this.pos.z - g.z1) * sz) / lenSq))
            : 0;
        const cx = g.x1 + sx * t;
        const cz = g.z1 + sz * t;
        if (Math.hypot(this.pos.x - cx, this.pos.z - cz) < BALL_RADIUS + halfThick) {
          this.openGates.add(g.id);
          this.vel.x *= 0.94;
          this.vel.z *= 0.94;
          this.cb.onPuzzleSolved?.(
            {
              openGateIds: [g.id],
              wallShatter: true,
              message: g.kind === 'crackedWall' ? '💥 Cracked Wall Blasted Open!' : '💥 Barrier Blasted Open!',
            },
            new THREE.Vector3(cx, g.y + 0.35, cz)
          );
          continue;
        }
      }

      const hit = this.collideSegment2D(
        g.x1, g.z1, g.x2, g.z2,
        BALL_RADIUS + halfThick,
        0.78,
        0, 0
      );
      if (hit) {
        anyHit = true;
        if (hit.impactSpeed > 0.05) {
          this.cb.onWallHit?.(hit.impactSpeed, false, this.pos.clone());
          if (isCannon && g.kind !== 'crackedWall') {
            this.cb.onCannonBlockedBySwitchWall?.(g, this.pos.clone());
          }
        }
      }
    }
    return anyHit;
  }

  resolveDungeonKeys() {
    const keys = this.course.dungeonKeys;
    if (!keys || keys.length === 0) return;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (this.ownedKeys.has(k.id)) continue;
      const ky = k.y ?? 0;
      if (this.pos.y < ky - 0.25 || this.pos.y > ky + 1.05) continue;
      const dist = Math.hypot(this.pos.x - k.x, this.pos.z - k.z);
      if (dist < (k.r ?? 0.42) + BALL_RADIUS) {
        this.ownedKeys.add(k.id);
        this.collectedKeysThisHole.add(k.id);
        this.cb.onKeyCollect?.(k, new THREE.Vector3(k.x, ky + 0.35, k.z));
      }
    }
  }

  resolveFireballs() {
    const fireballs = this.course.fireballs;
    if (!fireballs || fireballs.length === 0) return false;
    for (let i = 0; i < fireballs.length; i++) {
      const fb = fireballs[i];
      const st = evalFireballState(fb, this.courseTime);
      if (!st.active) continue;
      const dist = Math.hypot(this.pos.x - st.x, this.pos.y - st.y, this.pos.z - st.z);
      if (dist < (fb.r ?? 0.36) + BALL_RADIUS) {
        if (this.activeBallType === 'magic') {
          if (!this.fireballDeflectCooldowns.has(i)) {
            this.fireballDeflectCooldowns.set(i, 0.5);
            this.cb.onFireballDeflect?.(i, new THREE.Vector3(st.x, st.y, st.z));
          }
          continue;
        }
        this.triggerHazard('fireball');
        return true;
      }
    }
    return false;
  }

  resolvePuzzleNodes() {
    const nodes = this.course.puzzleNodes;
    if (!nodes || nodes.length === 0) return false;
    let anyHit = false;

    const isMagic = this.activeBallType === 'magic';
    const isCannon = this.activeBallType === 'cannon';
    const auraMul = isMagic ? 1.7 : 1.0;

    // Hole 17 Storm Synergy: rolling briskly across the edge of the lightning crater electrifies the ball!
    const spot = this.course.weather?.lightningSpot;
    if (spot && this.ballElement !== 'electric' && !this.solvedGroups.has('storm_conduit')) {
      const lDist = Math.hypot(this.pos.x - spot.x, this.pos.z - spot.z);
      const lR = spot.r ?? 1.2;
      if (lDist < lR + 0.35 && Math.abs(this.pos.y - (spot.y + BALL_RADIUS)) < 0.4) {
        this.ballElement = 'electric';
        this.cb.onBallElement?.('electric', this.pos.clone());
      }
    }

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const ny = n.y ?? 0;
      if (this.pos.y < ny - 0.25 || this.pos.y > ny + 1.15) continue;

      const dx = this.pos.x - n.x;
      const dz = this.pos.z - n.z;
      const dist = Math.hypot(dx, dz);
      const baseR = n.r ?? 0.48;
      const triggerDist = baseR * auraMul + BALL_RADIUS;
      const physDist = (n.physR ?? baseR * 0.78) + BALL_RADIUS;
      const nodePos = new THREE.Vector3(n.x, ny + 0.35, n.z);

      if (n.kind === 'floorSwitch') {
        const switchCenterDist = Math.max(0.24, baseR * 0.48);
        if (!this.activatedNodes.has(i) && dist < switchCenterDist) {
          this.activatedNodes.add(i);
          this.cb.onPuzzleNode?.(i, n, nodePos, { type: 'floorSwitch' });
          if (n.group) {
            this.checkGroupComplete(n.group, 'floorSwitch', n.action, nodePos);
          } else if (n.action) {
            this.triggerPuzzleAction(n.action, nodePos);
          }
        }
      } else if (n.kind === 'clockWheel' || n.kind === 'helmWheel') {
        const wheelCenterDist = Math.max(0.24, baseR * 0.44);
        const wheelExitDist = Math.max(0.36, baseR * 0.66);
        if (dist >= wheelExitDist) {
          this.wheelInside.delete(i);
        } else if (dist < wheelCenterDist && !this.wheelInside.has(i) && !this.wheelCooldowns.has(i)) {
          this.wheelInside.add(i);
          this.wheelCooldowns.set(i, 1.2);
          const opened = [];
          const closed = [];
          for (const gid of n.toggleGateIds || []) {
            if (this.openGates.has(gid)) {
              this.openGates.delete(gid);
              this.gateOpenTimes.delete(gid);
              closed.push(gid);
            } else {
              this.openGates.add(gid);
              this.gateOpenTimes.set(gid, this.courseTime);
              opened.push(gid);
            }
          }
          this.cb.onClockWheelTurn?.(i, n, nodePos, { opened, closed });
        }
      } else if (n.kind === 'fuseKeg') {
        if (this.activatedNodes.has(i)) continue;
        if (dist < triggerDist) {
          this.activatedNodes.add(i);
          if (!isCannon && dist > 1e-4) {
            const nx = dx / dist;
            const nz = dz / dist;
            this.pos.x = n.x + nx * triggerDist;
            this.pos.z = n.z + nz * triggerDist;
            const kick = 5.2;
            this.vel.x += nx * kick;
            this.vel.z += nz * kick;
          }
          this.cb.onPuzzleNode?.(i, n, nodePos, { type: 'fuseKeg' });
          if (n.action) {
            this.triggerPuzzleAction(n.action, nodePos);
          }
        }
      } else if (n.kind === 'crystalSwitch') {
        if (dist < triggerDist) {
          if (this.crystalCooldown <= 0) {
            this.crystalCooldown = 0.42;
            this.crystalState = this.crystalState === 'blue' ? 'red' : 'blue';
            this.cb.onCrystalToggle?.(this.crystalState, i, nodePos);
          }
          if (dist < physDist && !isCannon && dist > 1e-4) {
            if (this.bounceOffCircle(n.x, n.z, physDist, 0.92)) anyHit = true;
          }
        }
      } else if (n.kind === 'firePit') {
        // Pass-through ground fire pit: rolling through it ignites the ball without bouncing!
        if (dist < triggerDist) {
          const wasLit = this.ballElement === 'fire';
          this.ballElement = 'fire';
          this.fireStrokesRemaining = 1;
          if (!wasLit) {
            this.cb.onBallElement?.('fire', nodePos);
          }
        }
      } else if (n.kind === 'brazier') {
        const isLit = this.activatedNodes.has(i);
        if (dist < triggerDist) {
          if (isLit) {
            const wasLit = this.ballElement === 'fire';
            this.ballElement = 'fire';
            this.fireStrokesRemaining = 1;
            if (!wasLit) {
              this.cb.onBallElement?.('fire', nodePos);
            }
          } else if (this.ballElement === 'fire') {
            this.activatedNodes.add(i);
            this.cb.onPuzzleNode?.(i, n, nodePos, { type: 'brazier' });
            this.checkGroupComplete(n.group, 'brazier', n.action, nodePos);
          }
        }
        if (dist < physDist && !isCannon && dist > 1e-4) {
          if (this.bounceOffCircle(n.x, n.z, physDist, 0.72)) anyHit = true;
        }
      } else if (n.kind === 'eyeSwitch') {
        if (dist < triggerDist) {
          if (!this.activatedNodes.has(i)) {
            this.activatedNodes.add(i);
            this.cb.onPuzzleNode?.(i, n, nodePos, { type: 'eyeSwitch' });
            if (n.action) {
              this.triggerPuzzleAction(n.action, nodePos);
            }
          }
          if (dist < physDist && !isCannon && dist > 1e-4) {
            if (this.bounceOffCircle(n.x, n.z, physDist, 0.85)) anyHit = true;
          }
        }
      } else if (n.kind === 'windVane') {
        if (dist < triggerDist) {
          if (!this.activatedNodes.has(i)) {
            this.activatedNodes.add(i);
            if (n.newWind) {
              const wl = Math.hypot(n.newWind.x, n.newWind.z) || 1;
              this.windOverride = {
                x: n.newWind.x / wl,
                z: n.newWind.z / wl,
                mph: n.newWind.mph,
              };
            }
            this.cb.onPuzzleNode?.(i, n, nodePos, {
              type: 'windVane',
              newWind: this.windOverride,
            });
            if (n.action) {
              this.triggerPuzzleAction(n.action, nodePos);
            }
          }
          if (dist < physDist && !isCannon && dist > 1e-4) {
            if (this.bounceOffCircle(n.x, n.z, physDist, 0.85)) anyHit = true;
          }
        }
      } else if (n.kind === 'bell') {
        if (dist < triggerDist) {
          const alreadySolved = n.group && this.solvedGroups.has(n.group);
          if (!alreadySolved && this.bellCooldown <= 0) {
            this.bellCooldown = 0.36;
            if (n.order === this.bellProgress + 1) {
              this.bellProgress += 1;
              this.activatedNodes.add(i);
              this.cb.onBellRing?.(i, n, true, this.bellProgress, nodePos);
              this.checkGroupComplete(n.group, 'bell', n.action, nodePos);
            } else if (!this.activatedNodes.has(i)) {
              // Wrong order — reset sequence!
              this.bellProgress = 0;
              nodes.forEach((other, oi) => {
                if (other.kind === 'bell' && other.group === n.group) {
                  this.activatedNodes.delete(oi);
                }
              });
              this.cb.onBellRing?.(i, n, false, 0, nodePos);
            }
          }
          if (dist < physDist && !isCannon && dist > 1e-4) {
            if (this.bounceOffCircle(n.x, n.z, physDist, 0.88)) anyHit = true;
          }
        }
      } else if (n.kind === 'stormConduit') {
        if (dist < triggerDist) {
          const speed = Math.hypot(this.vel.x, this.vel.z);
          if (
            !this.activatedNodes.has(i) &&
            (this.ballElement === 'electric' || isMagic || isCannon || speed > 1.8)
          ) {
            this.activatedNodes.add(i);
            this.solvedGroups.add('storm_conduit');
            this.cb.onPuzzleNode?.(i, n, nodePos, { type: 'stormConduit' });
            if (n.action) {
              this.triggerPuzzleAction(n.action, nodePos);
            }
          }
          if (dist < physDist && !isCannon && dist > 1e-4) {
            if (this.bounceOffCircle(n.x, n.z, physDist, 0.85)) anyHit = true;
          }
        }
      } else if (n.kind === 'underGear') {
        if (this.pos.y <= ny + 0.72 && dist < baseR + BALL_RADIUS) {
          if (!this.activatedNodes.has(i)) {
            this.activatedNodes.add(i);
            const groupNodes = n.group
              ? nodes.filter((other) => other.kind === 'underGear' && other.group === n.group)
              : [n];
            const doneCount = n.group
              ? nodes.reduce(
                  (acc, other, oi) =>
                    other.kind === 'underGear' && other.group === n.group && this.activatedNodes.has(oi)
                      ? acc + 1
                      : acc,
                  0
                )
              : 1;
            this.cb.onPuzzleNode?.(i, n, nodePos, {
              type: 'underGear',
              count: doneCount,
              total: groupNodes.length,
            });
            if (n.group) {
              this.checkGroupComplete(n.group, 'underGear', n.action, nodePos);
            } else if (n.action) {
              this.triggerPuzzleAction(n.action, nodePos);
            }
          }
        }
      } else if (n.kind === 'cursedSeal') {
        if (!this.activatedNodes.has(i) && dist < triggerDist) {
          this.activatedNodes.add(i);
          const groupNodes = nodes.filter((other) => other.kind === 'cursedSeal' && other.group === n.group);
          const doneCount = nodes.reduce(
            (acc, other, oi) =>
              other.kind === 'cursedSeal' && other.group === n.group && this.activatedNodes.has(oi)
                ? acc + 1
                : acc,
            0
          );
          this.cb.onPuzzleNode?.(i, n, nodePos, {
            type: 'cursedSeal',
            count: doneCount,
            total: groupNodes.length,
          });
          this.checkGroupComplete(n.group, 'cursedSeal', n.action, nodePos);
        }
      }
    }
    return anyHit;
  }

  resolveDungeonKeys() {
    const keys = this.course.dungeonKeys;
    if (!keys || keys.length === 0) return;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (this.ownedKeys.has(k.id)) continue;
      const ky = k.y ?? 0;
      if (this.pos.y < ky - 0.25 || this.pos.y > ky + 1.05) continue;
      const dist = Math.hypot(this.pos.x - k.x, this.pos.z - k.z);
      if (dist < (k.r ?? 0.42) + BALL_RADIUS) {
        this.ownedKeys.add(k.id);
        this.collectedKeysThisHole.add(k.id);
        this.cb.onKeyCollect?.(k, new THREE.Vector3(k.x, ky + 0.35, k.z));
      }
    }
  }

  resolveFireballs() {
    const fireballs = this.course.fireballs;
    if (!fireballs || fireballs.length === 0) return false;
    for (let i = 0; i < fireballs.length; i++) {
      const fb = fireballs[i];
      const st = evalFireballState(fb, this.courseTime);
      if (!st.active) continue;
      const dist = Math.hypot(this.pos.x - st.x, this.pos.y - st.y, this.pos.z - st.z);
      if (dist < (fb.r ?? 0.36) + BALL_RADIUS) {
        if (this.activeBallType === 'magic') {
          if (!this.fireballDeflectCooldowns.has(i)) {
            this.fireballDeflectCooldowns.set(i, 0.5);
            this.cb.onFireballDeflect?.(i, new THREE.Vector3(st.x, st.y, st.z));
          }
          continue;
        }
        this.triggerHazard('fireball');
        return true;
      }
    }
    return false;
  }

  bounceOffCircle(cx, cz, minDist, restitution = 0.82) {
    const dx = this.pos.x - cx;
    const dz = this.pos.z - cz;
    const dist = Math.hypot(dx, dz);
    if (dist < minDist && dist > 1e-4) {
      const nx = dx / dist;
      const nz = dz / dist;
      this.pos.x = cx + nx * minDist;
      this.pos.z = cz + nz * minDist;
      const vn = this.vel.x * nx + this.vel.z * nz;
      if (vn < 0) {
        const effRestitution = restitution <= 1.0 && -vn < 0.35 ? 0 : restitution;
        this.vel.x -= (1 + effRestitution) * vn * nx;
        this.vel.z -= (1 + effRestitution) * vn * nz;
      }
      return true;
    }
    return false;
  }

  checkGroupComplete(group, kind, action, pos) {
    if (!group || this.solvedGroups.has(group)) return;
    const nodes = this.course.puzzleNodes || [];
    let allDone = true;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n.kind === kind && n.group === group && !this.activatedNodes.has(i)) {
        allDone = false;
        break;
      }
    }
    if (allDone) {
      this.solvedGroups.add(group);
      if (action) {
        this.triggerPuzzleAction(action, pos);
      }
    }
  }

  triggerPuzzleAction(action, pos) {
    if (!action) return;
    if (action.openGateIds) {
      for (const id of action.openGateIds) {
        if (!this.openGates.has(id)) {
          this.openGates.add(id);
          this.gateOpenTimes.set(id, this.courseTime);
        }
      }
    }
    if (action.freezeMoverIndices) {
      for (const idx of action.freezeMoverIndices) {
        if (!this.frozenMovers.has(idx)) {
          this.frozenMovers.add(idx);
          const m = this.course?.movers?.[idx];
          if (m && (m.kind === 'turnstile' || m.kind === 'escapement')) {
            const curAngle = evalMoverState(m, this.courseTime).angle;
            // Lock a 4-arm capstan to the nearest 45° X-angle so side lanes stay passable while all arms remain solid
            const lockedAngle =
              m.arms === 4
                ? Math.floor(curAngle / (Math.PI / 2)) * (Math.PI / 2) + Math.PI / 4
                : curAngle;
            this.frozenMoverAngles.set(idx, lockedAngle);
          }
        }
      }
    }
    if (action.unsealCup) {
      this.cupSealed = false;
    }
    this.cb.onPuzzleSolved?.(action, pos);
  }

  resolveChests() {
    const chests = this.course.chests;
    if (!chests || chests.length === 0) return;

    for (let i = 0; i < chests.length; i++) {
      if (this.openedChests.has(i) || this.hiddenChests.has(i)) continue;
      const ch = chests[i];
      if (this.pos.y < ch.y - 0.25 || this.pos.y > ch.y + 0.95) continue;

      const dx = this.pos.x - ch.x;
      const dz = this.pos.z - ch.z;
      const dist = Math.hypot(dx, dz);
      const minDist = (ch.r ?? 0.52) + BALL_RADIUS;

      if (dist < minDist) {
        this.openedChests.add(i);
        // Tactile soft deflect for standard/curve ball; cannonball plows right through
        if (this.activeBallType !== 'cannon' && dist > 0.0001) {
          const nx = dx / dist;
          const nz = dz / dist;
          this.pos.x = ch.x + nx * minDist;
          this.pos.z = ch.z + nz * minDist;
          const vn = this.vel.x * nx + this.vel.z * nz;
          if (vn < 0) {
            this.vel.x -= 1.45 * vn * nx;
            this.vel.z -= 1.45 * vn * nz;
          }
        }
        this.cb.onChestHit?.(i, ch, new THREE.Vector3(ch.x, ch.y + 0.35, ch.z));
      }
    }
  }

  resolveGems() {
    const gems = this.course.gems;
    if (!gems || gems.length === 0) return;

    for (let i = 0; i < gems.length; i++) {
      if (this.collectedGems.has(i)) continue;
      const g = gems[i];
      if (this.pos.y < g.y - 0.25 || this.pos.y > g.y + 0.95) continue;

      const dx = this.pos.x - g.x;
      const dz = this.pos.z - g.z;
      const dist = Math.hypot(dx, dz);
      const minDist = (g.r ?? 0.34) + BALL_RADIUS;

      if (dist < minDist) {
        this.collectedGems.add(i);
        const count = this.collectedGems.size;
        const total = gems.length;
        this.cb.onGemCollect?.(i, g, new THREE.Vector3(g.x, g.y + 0.35, g.z), count, total);
        if (!this.cupRevealed && count >= total) {
          this.cupRevealed = true;
          const cup = this.course.cup;
          this.cb.onCupRevealed?.(new THREE.Vector3(cup.x, cup.y + 0.15, cup.z));
        }
      }
    }
  }

  resolveBumpers() {
    let anyHit = false;
    const bumpers = this.course.bumpers;
    for (let i = 0; i < bumpers.length; i++) {
      if (this.destroyedBumpers.has(i)) continue;
      const b = bumpers[i];
      if (this.pos.y < b.y - 0.2 || this.pos.y > b.y + 0.9) continue;
      const dx = this.pos.x - b.x;
      const dz = this.pos.z - b.z;
      const dist = Math.hypot(dx, dz);
      const minDist = b.r + BALL_RADIUS;
      if (dist < minDist && dist > 0.0001) {
        if (this.activeBallType === 'cannon') {
          this.destroyedBumpers.add(i);
          this.vel.x *= 0.94;
          this.vel.z *= 0.94;
          this.cb.onCannonSmash?.('bumper', i, new THREE.Vector3(b.x, b.y + 0.35, b.z));
          continue;
        }
        anyHit = true;
        const nx = dx / dist;
        const nz = dz / dist;
        this.pos.x = b.x + nx * minDist;
        this.pos.z = b.z + nz * minDist;

        const vn = this.vel.x * nx + this.vel.z * nz;
        if (vn < 0) {
          const bounce = b.bounce ?? 1.25;
          const kick = Math.max(-vn * bounce, 4.2);
          this.vel.x += (kick - vn) * nx;
          this.vel.z += (kick - vn) * nz;
          this.cb.onBumperHit?.(i, Math.min(1, kick / 12), new THREE.Vector3(b.x, b.y + 0.3, b.z));
        }
      }
    }
    return anyHit;
  }

  resolveDungeonKeys() {
    const keys = this.course.dungeonKeys;
    if (!keys || keys.length === 0) return;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (this.ownedKeys.has(k.id)) continue;
      const ky = k.y ?? 0;
      if (this.pos.y < ky - 0.25 || this.pos.y > ky + 1.05) continue;
      const dist = Math.hypot(this.pos.x - k.x, this.pos.z - k.z);
      if (dist < (k.r ?? 0.42) + BALL_RADIUS) {
        this.ownedKeys.add(k.id);
        this.collectedKeysThisHole.add(k.id);
        this.cb.onKeyCollect?.(k, new THREE.Vector3(k.x, ky + 0.35, k.z));
      }
    }
  }

  resolveFireballs() {
    const fireballs = this.course.fireballs;
    if (!fireballs || fireballs.length === 0) return false;
    for (let i = 0; i < fireballs.length; i++) {
      const fb = fireballs[i];
      const st = evalFireballState(fb, this.courseTime);
      if (!st.active) continue;
      const dist = Math.hypot(this.pos.x - st.x, this.pos.y - st.y, this.pos.z - st.z);
      if (dist < (fb.r ?? 0.36) + BALL_RADIUS) {
        if (this.activeBallType === 'magic') {
          if (!this.fireballDeflectCooldowns.has(i)) {
            this.fireballDeflectCooldowns.set(i, 0.5);
            this.cb.onFireballDeflect?.(i, new THREE.Vector3(st.x, st.y, st.z));
          }
          continue;
        }
        this.triggerHazard('fireball');
        return true;
      }
    }
    return false;
  }

  resolveFallingObstacles() {
    const list = this.course.fallingObstacles;
    if (!list || this.activeFallingObstacles.size === 0) return false;
    let anyHit = false;
    const isCannon = this.activeBallType === 'cannon';

    for (const idx of this.activeFallingObstacles) {
      if (this.destroyedFallingObstacles.has(idx)) continue;
      const obs = list[idx];
      if (!obs) continue;
      const baseY = obs.y ?? 0;
      const h = obs.h ?? 0.85;
      if (this.pos.y < baseY - 0.2 || this.pos.y > baseY + h + BALL_RADIUS) continue;

      if (obs.kind === 'barrel' || obs.kind === 'keg') {
        const r = obs.r ?? 0.5;
        const dx = this.pos.x - obs.x;
        const dz = this.pos.z - obs.z;
        const dist = Math.hypot(dx, dz);
        const minDist = r + BALL_RADIUS;
        if (dist < minDist && dist > 0.0001) {
          if (isCannon) {
            this.destroyedFallingObstacles.add(idx);
            this.vel.x *= 0.94;
            this.vel.z *= 0.94;
            this.cb.onCannonSmash?.('falling', idx, new THREE.Vector3(obs.x, baseY + 0.35, obs.z));
            continue;
          }
          const nx = dx / dist;
          const nz = dz / dist;
          this.pos.x = obs.x + nx * minDist;
          this.pos.z = obs.z + nz * minDist;
          if (obs.kind !== 'keg') anyHit = true;
          const vn = this.vel.x * nx + this.vel.z * nz;
          if (vn < 0) {
            if (obs.kind === 'keg') {
              const kick = Math.max(-vn * (obs.bounce ?? 1.32), 4.0);
              this.vel.x += (kick - vn) * nx;
              this.vel.z += (kick - vn) * nz;
              this.cb.onWallHit?.(kick, true, new THREE.Vector3(obs.x, baseY + 0.3, obs.z));
            } else {
              const effRestitution = -vn < 0.35 ? 0 : 0.72;
              this.vel.x -= (1 + effRestitution) * vn * nx;
              this.vel.z -= (1 + effRestitution) * vn * nz;
              this.cb.onWallHit?.(Math.abs(vn), false, this.pos.clone());
            }
          }
        }
      } else if (obs.kind === 'crate') {
        const halfW = (obs.w ?? 1.25) * 0.5;
        const halfD = (obs.d ?? 1.05) * 0.5;
        const closestX = Math.max(obs.x - halfW, Math.min(this.pos.x, obs.x + halfW));
        const closestZ = Math.max(obs.z - halfD, Math.min(this.pos.z, obs.z + halfD));
        const dx = this.pos.x - closestX;
        const dz = this.pos.z - closestZ;
        const dist = Math.hypot(dx, dz);
        if (dist < BALL_RADIUS) {
          if (isCannon) {
            this.destroyedFallingObstacles.add(idx);
            this.vel.x *= 0.94;
            this.vel.z *= 0.94;
            this.cb.onCannonSmash?.('falling', idx, new THREE.Vector3(obs.x, baseY + 0.35, obs.z));
            continue;
          }
          let nx = 0;
          let nz = 0;
          if (dist > 0.0001) {
            nx = dx / dist;
            nz = dz / dist;
            this.pos.x = closestX + nx * BALL_RADIUS;
            this.pos.z = closestZ + nz * BALL_RADIUS;
          } else {
            nx = 1;
            this.pos.x += BALL_RADIUS;
          }
          anyHit = true;
          const vn = this.vel.x * nx + this.vel.z * nz;
          if (vn < 0) {
            const effRestitution = -vn < 0.35 ? 0 : 0.74;
            this.vel.x -= (1 + effRestitution) * vn * nx;
            this.vel.z -= (1 + effRestitution) * vn * nz;
            this.cb.onWallHit?.(Math.abs(vn), false, this.pos.clone());
          }
        }
      } else if (obs.kind === 'beam') {
        const minDist = BALL_RADIUS + (obs.thick ?? 0.34) * 0.5;
        if (isCannon) {
          const sx = obs.x2 - obs.x1;
          const sz = obs.z2 - obs.z1;
          const lenSq = sx * sx + sz * sz;
          const t =
            lenSq > 1e-6
              ? Math.max(0, Math.min(1, ((this.pos.x - obs.x1) * sx + (this.pos.z - obs.z1) * sz) / lenSq))
              : 0;
          const cx = obs.x1 + sx * t;
          const cz = obs.z1 + sz * t;
          if (Math.hypot(this.pos.x - cx, this.pos.z - cz) < minDist) {
            this.destroyedFallingObstacles.add(idx);
            this.vel.x *= 0.94;
            this.vel.z *= 0.94;
            this.cb.onCannonSmash?.('falling', idx, new THREE.Vector3(cx, baseY + 0.35, cz));
          }
          continue;
        }
        const hit = this.collideSegment2D(obs.x1, obs.z1, obs.x2, obs.z2, minDist, 0.78, 0, 0);
        if (hit) {
          anyHit = true;
          if (hit.impactSpeed > 0.05) {
            this.cb.onWallHit?.(hit.impactSpeed, false, this.pos.clone());
          }
        }
      }
    }
    return anyHit;
  }

  resolveDungeonKeys() {
    const keys = this.course.dungeonKeys;
    if (!keys || keys.length === 0) return;
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (this.ownedKeys.has(k.id)) continue;
      const ky = k.y ?? 0;
      if (this.pos.y < ky - 0.25 || this.pos.y > ky + 1.05) continue;
      const dist = Math.hypot(this.pos.x - k.x, this.pos.z - k.z);
      if (dist < (k.r ?? 0.42) + BALL_RADIUS) {
        this.ownedKeys.add(k.id);
        this.collectedKeysThisHole.add(k.id);
        this.cb.onKeyCollect?.(k, new THREE.Vector3(k.x, ky + 0.35, k.z));
      }
    }
  }

  resolveFireballs() {
    const fireballs = this.course.fireballs;
    if (!fireballs || fireballs.length === 0) return false;
    for (let i = 0; i < fireballs.length; i++) {
      const fb = fireballs[i];
      const st = evalFireballState(fb, this.courseTime);
      if (!st.active) continue;
      const dist = Math.hypot(this.pos.x - st.x, this.pos.y - st.y, this.pos.z - st.z);
      if (dist < (fb.r ?? 0.36) + BALL_RADIUS) {
        if (this.activeBallType === 'magic') {
          if (!this.fireballDeflectCooldowns.has(i)) {
            this.fireballDeflectCooldowns.set(i, 0.5);
            this.cb.onFireballDeflect?.(i, new THREE.Vector3(st.x, st.y, st.z));
          }
          continue;
        }
        this.triggerHazard('fireball');
        return true;
      }
    }
    return false;
  }

  resolveMovers(dt) {
    let hitCount = 0;
    let deepPenetration = false;
    let pushX = 0;
    let pushZ = 0;
    const movers = this.course.movers;
    const isCannon = this.activeBallType === 'cannon';

    for (let i = 0; i < movers.length; i++) {
      if (this.destroyedMovers.has(i)) continue;
      const m = movers[i];
      const isFrozen = this.frozenMovers.has(i);
      // Retracted gates & raised pendulums move out of the ball's path when frozen;
      // halted turnstiles & escapements stay physically solid on the course!
      if (isFrozen && m.kind !== 'turnstile' && m.kind !== 'escapement') continue;
      if (m.offGateId && this.openGates.has(m.offGateId)) continue;
      if (m.crystalColor && this.crystalState === m.crystalColor) continue;
      const hasActivate = Boolean(m.activateGateId);
      const isActivated = !hasActivate || this.openGates.has(m.activateGateId);
      if (hasActivate && !isActivated && (m.kind === 'pendulum' || m.kind === 'piston' || m.kind === 'cuckooHammer' || m.kind === 'cannonCarriage')) {
        continue;
      }
      const moverTime =
        hasActivate && isActivated && this.gateOpenTimes.has(m.activateGateId)
          ? Math.max(0, this.courseTime - this.gateOpenTimes.get(m.activateGateId))
          : this.courseTime;
      const st =
        isFrozen && (m.kind === 'turnstile' || m.kind === 'escapement')
          ? { angle: this.frozenMoverAngles.get(i) ?? Math.PI / 4, omega: 0 }
          : hasActivate && !isActivated && (m.kind === 'turnstile' || m.kind === 'escapement')
          ? { angle: m.dormantAngle ?? 0, omega: 0, stepCount: 0 }
          : hasActivate && !isActivated && (m.kind === 'windmill' || m.kind === 'shipWheel')
          ? { angle: m.phase ?? 0, omega: 0 }
          : evalMoverState(m, moverTime);

      if (m.kind === 'gate') {
        if (this.pos.y < m.y - 0.1 || this.pos.y > m.y + m.h + BALL_RADIUS) continue;
        const halfW = m.w * 0.5;
        const halfD = m.d * 0.5;
        const closestX = Math.max(st.cx - halfW, Math.min(this.pos.x, st.cx + halfW));
        const closestZ = Math.max(st.cz - halfD, Math.min(this.pos.z, st.cz + halfD));
        const dx = this.pos.x - closestX;
        const dz = this.pos.z - closestZ;
        const dist = Math.hypot(dx, dz);
        if (dist < BALL_RADIUS) {
          if (isCannon) {
            this.destroyedMovers.add(i);
            this.vel.x *= 0.95;
            this.vel.z *= 0.95;
            this.cb.onCannonSmash?.('gate', i, new THREE.Vector3(st.cx, m.y + m.h * 0.5, st.cz));
            continue;
          }
          hitCount++;
          if (dist < BALL_RADIUS * 0.35) {
            deepPenetration = true;
          }
          let nx = 0;
          let nz = 0;
          if (dist > 0.0001) {
            nx = dx / dist;
            nz = dz / dist;
            this.pos.x = closestX + nx * BALL_RADIUS;
            this.pos.z = closestZ + nz * BALL_RADIUS;
          } else {
            nx = st.vx >= 0 ? 1 : -1;
            this.pos.x += nx * BALL_RADIUS;
          }
          const relVn = (this.vel.x - st.vx) * nx + (this.vel.z - st.vz) * nz;
          pushX += st.vx + nx * 2.0;
          pushZ += st.vz + nz * 2.0;
          if (relVn < 0) {
            this.vel.x -= 1.82 * relVn * nx;
            this.vel.z -= 1.82 * relVn * nz;
            if (this.state === 'ready') {
              this.state = 'moving';
              this.unpromptedMoverBumps += 1;
            }
            this.cb.onWallHit?.(Math.abs(relVn), false, this.pos.clone());
          }
        }
      } else if (m.kind === 'turnstile' || m.kind === 'escapement') {
        const armH = m.h ?? 0.54;
        const armLen = m.len ?? m.armLen ?? 1.6;
        const armThick = m.thick ?? m.armThick ?? 0.24;
        if (this.pos.y < m.y - 0.1 || this.pos.y > m.y + armH + BALL_RADIUS) continue;

        // Check central capstan hub collision first so ball can't wedge inside axle
        const hdx = this.pos.x - m.x;
        const hdz = this.pos.z - m.z;
        const hDist = Math.hypot(hdx, hdz);
        const hubMin = 0.28 + BALL_RADIUS;
        if (hDist < hubMin) {
          if (isCannon) {
            this.destroyedMovers.add(i);
            this.vel.x *= 0.95;
            this.vel.z *= 0.95;
            this.cb.onCannonSmash?.(m.kind, i, new THREE.Vector3(m.x, m.y + 0.4, m.z));
            continue;
          }
          if (!isFrozen) {
            hitCount++;
            if (hDist < hubMin - BALL_RADIUS * 0.5) deepPenetration = true;
          }
          const hnx = hDist > 1e-4 ? hdx / hDist : 1;
          const hnz = hDist > 1e-4 ? hdz / hDist : 0;
          this.pos.x = m.x + hnx * hubMin;
          this.pos.z = m.z + hnz * hubMin;
          const hubVn = this.vel.x * hnx + this.vel.z * hnz;
          if (hubVn < 0) {
            this.vel.x -= 1.75 * hubVn * hnx;
            this.vel.z -= 1.75 * hubVn * hnz;
            if (-hubVn > 0.05) {
              this.cb.onWallHit?.(-hubVn, false, this.pos.clone());
            }
          }
          if (!isFrozen) {
            pushX += hnx * 2.5;
            pushZ += hnz * 2.5;
          }
        }

        const armPasses = m.arms === 4 ? 2 : 1;
        let smashedTurnstile = false;
        for (let p = 0; p < armPasses; p++) {
          const ang = st.angle + (p * Math.PI) / 2;
          const cos = Math.cos(ang);
          const sin = Math.sin(ang);
          const x1 = m.x - cos * armLen;
          const z1 = m.z - sin * armLen;
          const x2 = m.x + cos * armLen;
          const z2 = m.z + sin * armLen;

          if (isCannon) {
            const sx = x2 - x1;
            const sz = z2 - z1;
            const lenSq = sx * sx + sz * sz;
            const t = lenSq > 1e-6 ? Math.max(0, Math.min(1, ((this.pos.x - x1) * sx + (this.pos.z - z1) * sz) / lenSq)) : 0;
            const cx = x1 + sx * t;
            const cz = z1 + sz * t;
            if (Math.hypot(this.pos.x - cx, this.pos.z - cz) < BALL_RADIUS + armThick * 0.5) {
              this.destroyedMovers.add(i);
              this.vel.x *= 0.95;
              this.vel.z *= 0.95;
              this.cb.onCannonSmash?.(m.kind, i, new THREE.Vector3(cx, m.y + 0.35, cz));
              smashedTurnstile = true;
              break;
            }
            continue;
          }

          const rx = this.pos.x - m.x;
          const rz = this.pos.z - m.z;
          const barVx = -st.omega * rz;
          const barVz = st.omega * rx;

          const hit = this.collideSegment2D(
            x1, z1, x2, z2,
            BALL_RADIUS + armThick * 0.5,
            0.85,
            barVx, barVz
          );
          if (hit) {
            if (!isFrozen) {
              hitCount++;
              pushX += barVx;
              pushZ += barVz;
              if (hit.penetration > BALL_RADIUS * 0.55) deepPenetration = true;
            }
            if (hit.impactSpeed > 0.05) {
              if (!isFrozen && this.state === 'ready') {
                this.state = 'moving';
                this.unpromptedMoverBumps += 1;
              }
              this.cb.onWallHit?.(hit.impactSpeed, false, this.pos.clone());
            }
          }
        }
        if (smashedTurnstile) continue;
      } else if (m.kind === 'windmill' || m.kind === 'shipWheel') {
        const planeZ = m.z + 0.35;
        if (Math.abs(this.pos.z - planeZ) > BALL_RADIUS + 0.18) continue;

        const hubY = m.y + (m.hubHeight ?? 1.55);
        const bladeLen = m.bladeLen ?? 1.5;
        const bladeWidth = m.bladeWidth ?? m.bladeW ?? 0.34;
        for (let k = 0; k < 4; k++) {
          const a = st.angle + (k * Math.PI) / 2;
          const bx = Math.cos(a) * bladeLen;
          const by = Math.sin(a) * bladeLen;
          const px = this.pos.x - m.x;
          const py = this.pos.y - hubY;
          const lenSq = bx * bx + by * by;
          const t = Math.max(0.18, Math.min(1, (px * bx + py * by) / lenSq));
          const cx = m.x + bx * t;
          const cy = hubY + by * t;
          const distXY = Math.hypot(this.pos.x - cx, this.pos.y - cy);
          const minDist = BALL_RADIUS + bladeWidth * 0.55;
          if (distXY < minDist) {
            if (isCannon) {
              this.destroyedMovers.add(i);
              this.vel.x *= 0.95;
              this.vel.z *= 0.95;
              this.cb.onCannonSmash?.(m.kind, i, new THREE.Vector3(cx, cy, planeZ));
              break;
            }
            hitCount++;
            if (distXY < minDist - BALL_RADIUS * 0.55) deepPenetration = true;
            const signZ = this.pos.z >= planeZ ? 1 : -1;
            this.pos.z = planeZ + signZ * (BALL_RADIUS + 0.19);
            const impactSpeed = Math.max(3.2, Math.abs(this.vel.z) * 0.85 + 2.0);
            this.vel.z = signZ * impactSpeed;
            this.vel.x += -Math.sin(a) * st.omega * 1.4;
            pushX += -Math.sin(a) * st.omega * 1.4;
            pushZ += signZ * impactSpeed;
            if (this.state === 'ready') {
              this.state = 'moving';
              this.unpromptedMoverBumps += 1;
            }
            this.cb.onWallHit?.(impactSpeed, false, this.pos.clone());
            break;
          }
        }
      } else if (m.kind === 'pendulum') {
        const bobR = m.bobRadius ?? 0.42;
        const dx = this.pos.x - st.bobX;
        const dy = this.pos.y - st.bobY;
        const dz = this.pos.z - st.bobZ;
        const dist = Math.hypot(dx, dy, dz);
        const minDist = BALL_RADIUS + bobR;
        if (dist < minDist && dist > 1e-4) {
          if (isCannon) {
            this.destroyedMovers.add(i);
            this.vel.x *= 0.95;
            this.vel.z *= 0.95;
            this.cb.onCannonSmash?.('pendulum', i, new THREE.Vector3(st.bobX, st.bobY, st.bobZ));
            continue;
          }
          hitCount++;
          if (dist < minDist - BALL_RADIUS * 0.55) deepPenetration = true;
          // Push mostly in XZ plane so ball doesn't get shoved through the floor!
          let nx = dx;
          let nz = dz;
          const hLen = Math.hypot(nx, nz);
          if (hLen > 1e-4) {
            nx /= hLen;
            nz /= hLen;
          } else {
            nx = st.bobVx >= 0 ? 1 : -1;
            nz = 0;
          }
          const hTarget = Math.sqrt(Math.max(0.01, minDist * minDist - dy * dy * 0.5));
          this.pos.x = st.bobX + nx * hTarget;
          this.pos.z = st.bobZ + nz * hTarget;

          const relVn = (this.vel.x - st.bobVx) * nx + (this.vel.z - st.bobVz) * nz;
          pushX += st.bobVx + nx * 2.0;
          pushZ += st.bobVz + nz * 2.0;
          if (relVn < 0) {
            const kick = Math.max(-relVn * 1.85, 3.6);
            this.vel.x += kick * nx;
            this.vel.z += kick * nz;
            if (this.state === 'ready') {
              this.state = 'moving';
              this.unpromptedMoverBumps += 1;
            }
            this.cb.onWallHit?.(Math.abs(relVn), false, this.pos.clone());
          }
        }
      } else if (m.kind === 'gear') {
        const gearActive = !m.activateGateId || this.openGates.has(m.activateGateId);
        // Rotating floor gear carries grounded ball strongly along its teeth + raised center hub deflects straight shots
        if (Math.abs(this.pos.y - (m.y + BALL_RADIUS)) < 0.28) {
          const gdx = this.pos.x - m.x;
          const gdz = this.pos.z - m.z;
          const gDist = Math.hypot(gdx, gdz);
          const hubMin = 0.24 + BALL_RADIUS;
          if (gDist < hubMin && gDist > 0.0001) {
            const nx = gdx / gDist;
            const nz = gdz / gDist;
            this.pos.x = m.x + nx * hubMin;
            this.pos.z = m.z + nz * hubMin;
            const vn = this.vel.x * nx + this.vel.z * nz;
            if (vn < 0) {
              this.vel.x -= 1.85 * vn * nx;
              this.vel.z -= 1.85 * vn * nz;
              this.cb.onWallHit?.(Math.abs(vn), false, this.pos.clone());
            }
          } else if (gearActive && gDist < (m.r ?? 1.45) && gDist >= hubMin) {
            const omega = st.omega ?? 2.4;
            // Tangential velocity for Y-axis rotation: vx = omega * dz, vz = -omega * dx
            const targetVx = omega * gdz * 1.45;
            const targetVz = -omega * gdx * 1.45;
            const grip = 7.8 * dt;
            this.vel.x += (targetVx - this.vel.x * 0.15) * grip;
            this.vel.z += (targetVz - this.vel.z * 0.15) * grip;
            if (Math.hypot(targetVx, targetVz) > 0.35) {
              this.restTimer = 0;
              if (this.state === 'ready') this.state = 'moving';
            }
          }
        }
      } else if (m.kind === 'piston' || m.kind === 'cannonCarriage' || m.kind === 'cuckooHammer') {
        if (this.pos.y < m.y - 0.1 || this.pos.y > m.y + (m.h ?? 0.54) + BALL_RADIUS) continue;
        const halfW = (m.w ?? 0.65) * 0.5;
        const halfD = (m.d ?? 0.72) * 0.5;
        const closestX = Math.max(st.cx - halfW, Math.min(this.pos.x, st.cx + halfW));
        const closestZ = Math.max(st.cz - halfD, Math.min(this.pos.z, st.cz + halfD));
        const dx = this.pos.x - closestX;
        const dz = this.pos.z - closestZ;
        const dist = Math.hypot(dx, dz);
        if (dist < BALL_RADIUS) {
          if (isCannon) {
            this.destroyedMovers.add(i);
            this.vel.x *= 0.95;
            this.vel.z *= 0.95;
            this.cb.onCannonSmash?.(m.kind, i, new THREE.Vector3(st.cx, m.y + 0.3, st.cz));
            continue;
          }
          hitCount++;
          if (dist < BALL_RADIUS * 0.35) {
            deepPenetration = true;
          }
          let nx = m.dirX ?? 1;
          let nz = m.dirZ ?? 0;
          if (dist > 0.0001) {
            nx = dx / dist;
            nz = dz / dist;
            this.pos.x = closestX + nx * BALL_RADIUS;
            this.pos.z = closestZ + nz * BALL_RADIUS;
          } else {
            this.pos.x += nx * BALL_RADIUS;
            this.pos.z += nz * BALL_RADIUS;
          }
          const relVn = (this.vel.x - st.vx) * nx + (this.vel.z - st.vz) * nz;
          pushX += st.vx + nx * 3.0;
          pushZ += st.vz + nz * 3.0;
          if (relVn < 0 || st.punching) {
            if (st.punching) {
              const kick = m.kickForce ?? 11.5;
              this.vel.x = (m.dirX ?? 1) * kick + this.vel.x * 0.25;
              this.vel.z = (m.dirZ ?? 0) * kick + this.vel.z * 0.25;
              this.pos.y = Math.max(this.pos.y, m.y + BALL_RADIUS + 0.06);
              this.vel.y = Math.max(this.vel.y, 3.4);
              this.grounded = false;
            } else {
              this.vel.x -= 1.9 * relVn * nx;
              this.vel.z -= 1.9 * relVn * nz;
            }
            if (this.state === 'ready') {
              this.state = 'moving';
              this.unpromptedMoverBumps += 1;
            }
            this.cb.onWallHit?.(Math.max(Math.abs(relVn), st.punching ? 8.5 : 1.0), st.punching, this.pos.clone());
          }
        }
      } else if (m.kind === 'krakenTentacle') {
        const h = m.h ?? 0.64;
        if (this.pos.y < m.y - 0.1 || this.pos.y > m.y + h + BALL_RADIUS) continue;
        const len = m.len ?? 2.5;
        const thick = m.thick ?? 0.3;
        const x1 = m.x;
        const z1 = m.z;
        const x2 = m.x + Math.sin(st.theta) * len;
        const z2 = m.z + Math.cos(st.theta) * len;

        if (isCannon) {
          const sx = x2 - x1;
          const sz = z2 - z1;
          const lenSq = sx * sx + sz * sz;
          const t = lenSq > 1e-6 ? Math.max(0, Math.min(1, ((this.pos.x - x1) * sx + (this.pos.z - z1) * sz) / lenSq)) : 0;
          const cx = x1 + sx * t;
          const cz = z1 + sz * t;
          if (Math.hypot(this.pos.x - cx, this.pos.z - cz) < BALL_RADIUS + thick) {
            this.destroyedMovers.add(i);
            this.vel.x *= 0.95;
            this.vel.z *= 0.95;
            this.cb.onCannonSmash?.('krakenTentacle', i, new THREE.Vector3(cx, m.y + 0.35, cz));
            continue;
          }
          continue;
        }

        const rx = this.pos.x - m.x;
        const rz = this.pos.z - m.z;
        const armVx = st.dTheta * rz;
        const armVz = -st.dTheta * rx;

        const hit = this.collideSegment2D(x1, z1, x2, z2, BALL_RADIUS + thick * 0.85, 0.95, armVx, armVz);
        if (hit) {
          hitCount++;
          pushX += armVx;
          pushZ += armVz;
          if (hit.penetration > BALL_RADIUS * 0.55) deepPenetration = true;
          if (hit.impactSpeed > 0.05) {
            if (this.state === 'ready') {
              this.state = 'moving';
              this.unpromptedMoverBumps += 1;
            }
            this.cb.onWallHit?.(hit.impactSpeed, true, this.pos.clone());
          }
        }
      }
    }

    return { hitCount, deepPenetration, pushX, pushZ };
  }

  resolveSteamVents(dt) {
    const vents = this.course.steamVents;
    if (!vents || vents.length === 0) return;
    for (let i = 0; i < vents.length; i++) {
      const v = vents[i];
      if (v.offGateId && this.openGates.has(v.offGateId)) continue;
      const st = evalSteamVentState(v, this.courseTime);
      if (st.state !== 'erupting') continue;
      if (this.pos.y < v.y - 0.2 || this.pos.y > v.y + 3.4) continue;
      const d = Math.hypot(this.pos.x - v.x, this.pos.z - v.z);
      if (d < (v.r ?? 1.15)) {
        const power = 0.7 + 0.3 * st.intensity;
        const liftTarget = (v.pushY ?? 10.8) * power;
        // Pop cleanly above ground-snap threshold (0.025) so gravity arc visibly rises & drops!
        if (this.pos.y <= v.y + BALL_RADIUS + 0.08) {
          this.pos.y = v.y + BALL_RADIUS + 0.09;
          this.vel.y = Math.max(this.vel.y, liftTarget);
          this.vel.x += (v.pushX ?? 4.5) * 0.55 * power;
          this.vel.z += (v.pushZ ?? 2.2) * 0.55 * power;
        } else {
          // Sustained updraft while rising through the steam column
          this.vel.y += liftTarget * 1.45 * dt;
          if (this.vel.y > liftTarget) this.vel.y = liftTarget;
          this.vel.x += (v.pushX ?? 4.5) * 1.6 * power * dt;
          this.vel.z += (v.pushZ ?? 2.2) * 1.6 * power * dt;
        }
        this.grounded = false;
        this.restTimer = 0;
        if (this.state === 'ready') {
          this.state = 'moving';
        }
        if (this.steamVentCooldown <= 0) {
          this.steamVentCooldown = 0.55;
          this.cb.onSteamVentHit?.(i, this.pos.clone());
        }
      }
    }
  }

  resolveTubes() {
    const tubes = this.course.tubes;
    if (!tubes || tubes.length === 0 || this.tubeCooldown > 0) return;
    for (let i = 0; i < tubes.length; i++) {
      const tb = tubes[i];
      if (tb.requiresGateId && !this.openGates.has(tb.requiresGateId)) continue;
      if (Math.abs(this.pos.y - (tb.inY + BALL_RADIUS)) > 0.45) continue;
      const d = Math.hypot(this.pos.x - tb.inX, this.pos.z - tb.inZ);
      if (d < (tb.r ?? 0.55)) {
        const [ox, oz] = tb.outDir || [0, -1];
        const spd = tb.launchSpeed ?? 5.6;
        const outVy = tb.outVy ?? 0.8;
        this.pos.set(tb.outX + ox * 0.42, tb.outY + BALL_RADIUS + 0.04, tb.outZ + oz * 0.42);
        this.vel.set(ox * spd, outVy, oz * spd);
        this.spinY = 0;
        this.grounded = false;
        this.restTimer = 0;
        this.tubeCooldown = 0.9;
        if (tb.openGateIds) {
          for (const gid of tb.openGateIds) {
            if (!this.openGates.has(gid)) {
              this.openGates.add(gid);
              this.gateOpenTimes.set(gid, this.courseTime);
            }
          }
        }
        this.cb.onTubeTransport?.(
          i,
          new THREE.Vector3(tb.inX, tb.inY + 0.25, tb.inZ),
          this.pos.clone(),
          tb.color || '#38bdf8',
          tb
        );
        break;
      }
    }
  }

  resolveImpactPads(impactDownSpeed, groundY) {
    const nodes = this.course?.puzzleNodes;
    if (!nodes || nodes.length === 0) return;
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (n.kind !== 'impactPad' || this.activatedNodes.has(i)) continue;
      if (Math.abs((n.y ?? 0) - groundY) > 0.25) continue;
      const halfW = (n.w ?? 2.0) * 0.5;
      const halfD = (n.d ?? 2.0) * 0.5;
      if (Math.abs(this.pos.x - n.x) <= halfW && Math.abs(this.pos.z - n.z) <= halfD) {
        if (impactDownSpeed >= (n.minImpactVy ?? 2.8)) {
          this.activatedNodes.add(i);
          const hitPos = new THREE.Vector3(this.pos.x, groundY + 0.15, this.pos.z);
          this.cb.onPuzzleNode?.(i, n, hitPos, {
            type: 'impactPad',
            impactSpeed: impactDownSpeed,
          });
          if (n.action) {
            this.triggerPuzzleAction(n.action, hitPos);
          }
        }
      }
    }
  }

  resolveLoopEntry() {
    const loops = this.course?.loops;
    if (!loops || loops.length === 0 || this.loopState || this.loopExitCooldown > 0) return;
    for (let i = 0; i < loops.length; i++) {
      const lp = loops[i];
      const halfW = (lp.width ?? 0.92) * 0.54;
      if (
        Math.abs(this.pos.x - lp.entryX) < halfW &&
        Math.abs(this.pos.z - lp.zCenter) < 0.36 &&
        this.pos.y <= (lp.y ?? 0) + BALL_RADIUS + 0.35 &&
        this.vel.z < -1.8
      ) {
        const entrySpeed = Math.hypot(this.vel.x, this.vel.z);
        this.loopState = {
          loopIdx: i,
          theta: 0.02,
          sVel: entrySpeed,
          entrySpeed,
          apexTriggered: false,
        };
        this.grounded = false;
        this.spinY = 0;
        this.restTimer = 0;
        this.cb.onLoopEnter?.(i, lp, this.pos.clone());
        break;
      }
    }
  }

  stepLoop(dt) {
    const st = this.loopState;
    const lp = this.course?.loops?.[st.loopIdx];
    if (!lp) {
      this.loopState = null;
      return;
    }

    const rInner = Math.max(0.45, (lp.radius ?? 1.45) - BALL_RADIUS);
    const minEntry = lp.minEntrySpeed ?? 7.4;
    const willClear = st.entrySpeed >= minEntry;

    if (willClear) {
      st.sVel -= GRAVITY * Math.sin(st.theta) * 0.52 * dt;
      const apexFloor = Math.max(4.6, st.entrySpeed * 0.48);
      if (st.sVel < apexFloor) st.sVel = apexFloor;
    } else {
      st.sVel -= GRAVITY * Math.sin(st.theta) * 0.82 * dt;
    }

    st.theta += (st.sVel / rInner) * dt;

    // Failed loop climb -> roll smoothly back out the entrance toward +Z
    if (st.theta <= 0) {
      const outSpeed = Math.max(2.4, Math.abs(st.sVel) * 0.85);
      this.pos.set(lp.entryX, (lp.y ?? 0) + BALL_RADIUS, lp.zCenter + 0.25);
      this.vel.set(0, 0, outSpeed);
      this.grounded = true;
      this.loopState = null;
      this.loopExitCooldown = 0.38;
      this.cb.onWallHit?.(outSpeed * 0.5, false, this.pos.clone());
      return;
    }

    if (!st.apexTriggered && st.theta >= Math.PI) {
      st.apexTriggered = true;
      if (!this.completedLoops.has(st.loopIdx)) {
        this.completedLoops.add(st.loopIdx);
        this.triggerPuzzleAction(
          {
            openGateIds: lp.openGateIds,
            clockPart: lp.clockPart,
            message: lp.message,
          },
          this.pos.clone()
        );
        this.cb.onLoopApex?.(st.loopIdx, lp, this.pos.clone());
      }
    }

    // Completed full 360° upside-down loop -> launch cleanly out exit lane toward -Z!
    if (st.theta >= Math.PI * 2) {
      const exitSpeed = Math.max(4.8, st.sVel * 0.92);
      this.pos.set(lp.exitX, (lp.y ?? 0) + BALL_RADIUS, lp.zCenter - 0.22);
      this.vel.set(0, 0, -exitSpeed);
      this.grounded = true;
      this.loopState = null;
      this.loopExitCooldown = 0.4;
      this.cb.onLoopComplete?.(st.loopIdx, lp, this.pos.clone());
      return;
    }

    const frac = st.theta / (Math.PI * 2);
    const x = lp.entryX + (lp.exitX - lp.entryX) * frac;
    const z = lp.zCenter - Math.sin(st.theta) * rInner;
    const y = (lp.y ?? 0) + (lp.radius ?? 1.45) - Math.cos(st.theta) * rInner;
    const prevPos = this.pos.clone();
    this.pos.set(x, y, z);

    const dx = (lp.exitX - lp.entryX) / (Math.PI * 2 * rInner);
    const dy = Math.sin(st.theta);
    const dz = -Math.cos(st.theta);
    const tLen = Math.hypot(dx, dy, dz) || 1;
    this.vel.set((dx / tLen) * st.sVel, (dy / tLen) * st.sVel, (dz / tLen) * st.sVel);

    const stepVec = this.pos.clone().sub(prevPos);
    const stepLen = stepVec.length();
    if (stepLen > 1e-5) {
      // Radial inward normal pointing toward loop center
      const inN = new THREE.Vector3(0, (lp.y ?? 0) + (lp.radius ?? 1.45) - y, lp.zCenter - z).normalize();
      const rollAxis = new THREE.Vector3().crossVectors(inN, stepVec.normalize());
      if (rollAxis.lengthSq() > 1e-6) {
        rollAxis.normalize();
        const dq = new THREE.Quaternion().setFromAxisAngle(rollAxis, stepLen / BALL_RADIUS);
        this.quat.premultiply(dq);
      }
    }
  }

  collideSegment2D(x1, z1, x2, z2, minDist, restitution, obsVx = 0, obsVz = 0) {
    const sx = x2 - x1;
    const sz = z2 - z1;
    const lenSq = sx * sx + sz * sz;
    if (lenSq < 1e-6) return null;
    const t = Math.max(0, Math.min(1, ((this.pos.x - x1) * sx + (this.pos.z - z1) * sz) / lenSq));
    const cx = x1 + sx * t;
    const cz = z1 + sz * t;
    const dx = this.pos.x - cx;
    const dz = this.pos.z - cz;
    const dist = Math.hypot(dx, dz);

    if (dist < minDist && dist > 1e-5) {
      const penetration = minDist - dist;
      const nx = dx / dist;
      const nz = dz / dist;
      this.pos.x = cx + nx * minDist;
      this.pos.z = cz + nz * minDist;

      const relVx = this.vel.x - obsVx;
      const relVz = this.vel.z - obsVz;
      const relVn = relVx * nx + relVz * nz;
      if (relVn < 0) {
        const isStatic = obsVx === 0 && obsVz === 0;
        const effRestitution = isStatic && restitution <= 1.0 && -relVn < 0.35 ? 0 : restitution;
        this.vel.x -= (1 + effRestitution) * relVn * nx;
        this.vel.z -= (1 + effRestitution) * relVn * nz;
        this.spinY *= 0.72;
        return { impactSpeed: Math.abs(relVn), penetration };
      }
      return { impactSpeed: 0, penetration };
    }
    return null;
  }

  /** Pick a guaranteed walkable on-course spot far away from the cup for a pirate throw */
  findFarOnCoursePoint() {
    const cup = this.course.cup;
    const tee = this.activeTee || this.course.tee;
    let best = null;
    let bestScore = -1;

    for (const s of this.course.surfaces) {
      if (s.type === 'water') continue;
      const margin = 0.65;
      const halfW = s.w * 0.5 - margin;
      const halfD = s.d * 0.5 - margin;
      if (halfW <= 0 || halfD <= 0) continue;

      const step = 0.85;
      for (let gx = s.x - halfW; gx <= s.x + halfW; gx += step) {
        for (let gz = s.z - halfD; gz <= s.z + halfD; gz += step) {
          const hit = queryGround(this.course, gx, (s.y0 + s.y1) * 0.5 + BALL_RADIUS, gz, this.openGates);
          if (!hit || hit.surf.type === 'water') continue;
          // Ensure surrounding 4 neighbors are also walkable (safe margin from ledges/water)
          const safeMargin = 0.42;
          const n1 = queryGround(this.course, gx + safeMargin, hit.y + BALL_RADIUS, gz, this.openGates);
          const n2 = queryGround(this.course, gx - safeMargin, hit.y + BALL_RADIUS, gz, this.openGates);
          const n3 = queryGround(this.course, gx, hit.y + BALL_RADIUS, gz + safeMargin, this.openGates);
          const n4 = queryGround(this.course, gx, hit.y + BALL_RADIUS, gz - safeMargin, this.openGates);
          if (
            !n1 || n1.surf.type === 'water' ||
            !n2 || n2.surf.type === 'water' ||
            !n3 || n3.surf.type === 'water' ||
            !n4 || n4.surf.type === 'water'
          ) {
            continue;
          }
          // Avoid landing right on a bumper or pirate
          let blocked = false;
          for (const b of this.course.bumpers || []) {
            if (Math.hypot(gx - b.x, gz - b.z) < b.r + 0.5) {
              blocked = true;
              break;
            }
          }
          if (blocked) continue;

          const distFromCup = Math.hypot(gx - cup.x, gz - cup.z);
          const distFromBall = Math.hypot(gx - this.pos.x, gz - this.pos.z);
          if (distFromBall < 2.2) continue;

          // Score strongly favors far from the cup, with slight randomness so throws feel lively
          const score = distFromCup + Math.random() * 1.1;
          if (score > bestScore) {
            bestScore = score;
            best = new THREE.Vector3(gx, hit.y + BALL_RADIUS, gz);
          }
        }
      }
    }

    return best || new THREE.Vector3(tee.x, tee.y + BALL_RADIUS, tee.z);
  }

  /** Check if a pirate can stand at (nx, nz) without clipping course borders, walls, or any course object */
  evaluatePiratePos(nx, nz, baseY, radius, selfIdx) {
    const cup = this.course.cup;
    if (Math.hypot(nx - cup.x, nz - cup.z) < 0.56) return null;

    const hit = queryGround(this.course, nx, baseY + 0.3, nz, this.openGates);
    if (!hit || hit.surf.type === 'water') return null;
    if (Math.abs(hit.y - baseY) > 0.28) return null;

    // Keep pirates strictly inside course borders (never walk over ledges or walls)
    const edgePad = radius * 0.65;
    for (const [ox, oz] of [[edgePad, 0], [-edgePad, 0], [0, edgePad], [0, -edgePad]]) {
      const eh = queryGround(this.course, nx + ox, hit.y + 0.3, nz + oz, this.openGates);
      if (!eh || eh.surf.type === 'water' || Math.abs(eh.y - hit.y) > 0.3) return null;
    }

    const segDist = (x1, z1, x2, z2) => {
      const sx = x2 - x1;
      const sz = z2 - z1;
      const lenSq = sx * sx + sz * sz;
      if (lenSq < 1e-6) return Math.hypot(nx - x1, nz - z1);
      const t = Math.max(0, Math.min(1, ((nx - x1) * sx + (nz - z1) * sz) / lenSq));
      return Math.hypot(nx - (x1 + sx * t), nz - (z1 + sz * t));
    };

    const aabbDist = (cx, cz, halfW, halfD) => {
      const clx = Math.max(cx - halfW, Math.min(nx, cx + halfW));
      const clz = Math.max(cz - halfD, Math.min(nz, cz + halfD));
      return Math.hypot(nx - clx, nz - clz);
    };

    // 1. Course border walls
    for (const w of this.course.walls || []) {
      const wy = w.y ?? 0;
      const wh = w.h ?? 0.55;
      if (hit.y + 0.55 < wy || hit.y > wy + wh + 0.1) continue;
      const wallClear = radius + (w.thick ? w.thick * 0.5 : 0.08);
      if (segDist(w.x1, w.z1, w.x2, w.z2) < wallClear) return null;
    }

    // 2. Closed puzzle gates & cracked walls
    for (const g of this.course.puzzleGates || []) {
      if (g.kind === 'bridge' || this.openGates.has(g.id)) continue;
      const gy = g.y ?? 0;
      const gh = g.h ?? 0.68;
      if (hit.y + 0.55 < gy || hit.y > gy + gh + 0.1) continue;
      const gateClear = radius + (g.thick ?? 0.28) * 0.5 + 0.06;
      if (segDist(g.x1, g.z1, g.x2, g.z2) < gateClear) return null;
    }

    // 3. Bumpers (powder kegs / rum barrels) — walk around them, never through or over
    const bumpers = this.course.bumpers || [];
    for (let bi = 0; bi < bumpers.length; bi++) {
      if (this.destroyedBumpers.has(bi)) continue;
      const b = bumpers[bi];
      if (Math.abs((b.y ?? 0) - hit.y) > 0.45) continue;
      if (Math.hypot(nx - b.x, nz - b.z) < b.r + radius + 0.06) return null;
    }

    // 4. Active fallen wreckage obstacles (crates, barrels, kegs, beams)
    for (const fi of this.activeFallingObstacles) {
      if (this.destroyedFallingObstacles.has(fi)) continue;
      const obs = this.course.fallingObstacles?.[fi];
      if (!obs || Math.abs((obs.y ?? 0) - hit.y) > 0.45) continue;
      if (obs.kind === 'crate') {
        const halfW = (obs.w ?? 1.25) * 0.5;
        const halfD = (obs.d ?? 1.05) * 0.5;
        if (aabbDist(obs.x, obs.z, halfW, halfD) < radius + 0.06) return null;
      } else if (obs.kind === 'beam') {
        const beamClear = radius + (obs.thick ?? 0.34) * 0.5 + 0.06;
        if (segDist(obs.x1, obs.z1, obs.x2, obs.z2) < beamClear) return null;
      } else {
        const r = obs.r ?? 0.5;
        if (Math.hypot(nx - obs.x, nz - obs.z) < r + radius + 0.06) return null;
      }
    }

    // 5. Visible treasure chests (both unopened and opened chests remain physically on the course)
    const chests = this.course.chests || [];
    for (let ci = 0; ci < chests.length; ci++) {
      if (this.hiddenChests.has(ci)) continue;
      const ch = chests[ci];
      if (Math.abs((ch.y ?? 0) - hit.y) > 0.45) continue;
      if (Math.hypot(nx - ch.x, nz - ch.z) < (ch.r ?? 0.52) + radius + 0.05) return null;
    }

    // 6. Solid puzzle nodes & hazards (braziers, crystals, switches, wind vanes, bells, conduits, kegs, fire pits)
    const nodes = this.course.puzzleNodes || [];
    for (let ni = 0; ni < nodes.length; ni++) {
      const n = nodes[ni];
      if (n.kind === 'floorSwitch' || n.kind === 'cursedSeal') continue;
      if (n.kind === 'fuseKeg' && this.activatedNodes.has(ni)) continue;
      if (Math.abs((n.y ?? 0) - hit.y) > 0.45) continue;
      const baseR = n.r ?? 0.48;
      const objR = n.physR ?? (n.kind === 'firePit' ? baseR * 0.9 : baseR * 0.82);
      if (Math.hypot(nx - n.x, nz - n.z) < objR + radius + 0.05) return null;
    }

    // 7. Animated movers (gates, turnstiles, windmill piers, pendulums)
    const movers = this.course.movers || [];
    for (let mi = 0; mi < movers.length; mi++) {
      if (this.destroyedMovers.has(mi)) continue;
      const m = movers[mi];
      if (m.crystalColor && this.crystalState === m.crystalColor) continue;
      const st = evalMoverState(m, this.courseTime);
      if (m.kind === 'gate') {
        if (hit.y + 0.55 < m.y || hit.y > m.y + m.h + 0.15) continue;
        if (aabbDist(st.cx, st.cz, m.w * 0.5, m.d * 0.5) < radius + 0.08) return null;
      } else if (m.kind === 'turnstile') {
        if (hit.y + 0.55 < m.y || hit.y > m.y + m.h + 0.15) continue;
        if (Math.hypot(nx - m.x, nz - m.z) < 0.28 + radius + 0.06) return null;
        const armPasses = m.arms === 4 ? 2 : 1;
        const armClear = radius + (m.thick ?? 0.24) * 0.5 + 0.06;
        for (let ap = 0; ap < armPasses; ap++) {
          const ang = st.angle + (ap * Math.PI) / 2;
          const cos = Math.cos(ang);
          const sin = Math.sin(ang);
          if (segDist(m.x - cos * m.len, m.z - sin * m.len, m.x + cos * m.len, m.z + sin * m.len) < armClear) {
            return null;
          }
        }
      } else if (m.kind === 'windmill' || m.kind === 'shipWheel') {
        if (Math.abs((m.y ?? 0) - hit.y) > 0.6) continue;
        // Twin stone/oak archway piers at m.x ± 1.18
        if (
          aabbDist(m.x - 1.18, m.z, 0.32, 0.56) < radius + 0.05 ||
          aabbDist(m.x + 1.18, m.z, 0.32, 0.56) < radius + 0.05
        ) {
          return null;
        }
      } else if (m.kind === 'piston' || m.kind === 'cannonCarriage' || m.kind === 'cuckooHammer') {
        if (hit.y + 0.55 < m.y || hit.y > m.y + (m.h ?? 0.56) + 0.15) continue;
        if (aabbDist(st.cx, st.cz, (m.w ?? 0.7) * 0.5, (m.d ?? 0.78) * 0.5) < radius + 0.08) {
          return null;
        }
      } else if (m.kind === 'krakenTentacle') {
        if (this.frozenMovers.has(mi)) continue;
        if (hit.y + 0.55 < m.y || hit.y > m.y + (m.h ?? 0.64) + 0.15) continue;
        const len = m.len ?? 2.5;
        const x2 = m.x + Math.sin(st.theta) * len;
        const z2 = m.z + Math.cos(st.theta) * len;
        if (segDist(m.x, m.z, x2, z2) < radius + (m.thick ?? 0.3) + 0.08) return null;
      } else if (m.kind === 'pendulum') {
        const bobR = m.bobRadius ?? 0.42;
        if (st.bobY < hit.y + 0.95 && Math.hypot(nx - st.bobX, nz - st.bobZ) < bobR + radius + 0.06) {
          return null;
        }
      }
    }

    // 8. Other active pirates (don't walk through each other)
    for (let j = 0; j < this.pirates.length; j++) {
      if (j === selfIdx) continue;
      const other = this.pirates[j];
      if (other.state === 'knocked') continue;
      if (Math.abs((other.baseY ?? other.homeY) - hit.y) > 0.45) continue;
      if (Math.hypot(nx - other.x, nz - other.z) < radius + other.r + 0.04) return null;
    }

    return { groundY: hit.y };
  }

  /** Update cute mini-pirate guards: patrol/chase, knockdown on ball hit, or grab & throw */
  updatePirates(dt) {
    if (!this.pirates || this.pirates.length === 0) return;
    const hSpeed = Math.hypot(this.vel.x, this.vel.z);

    for (let i = 0; i < this.pirates.length; i++) {
      const p = this.pirates[i];
      if (p.state === 'knocked') continue;

      if (p.throwCooldown > 0) p.throwCooldown = Math.max(0, p.throwCooldown - dt);
      if (p.throwAnim > 0) p.throwAnim = Math.max(0, p.throwAnim - dt);

      const dx = this.pos.x - p.x;
      const dz = this.pos.z - p.z;
      const dist = Math.hypot(dx, dz);
      const dy = Math.abs(this.pos.y - (p.y + BALL_RADIUS));
      const hitDist = p.r + BALL_RADIUS;

      // 1. Moving ball hits pirate -> knock pirate over & disappear!
      if (
        this.state === 'moving' &&
        (hSpeed > PIRATE_KNOCK_SPEED || this.activeBallType === 'cannon') &&
        dist < hitDist &&
        dy < 0.78
      ) {
        p.state = 'knocked';
        p.curSpeed = 0;
        p.grabWindup = 0;
        if (this.activeBallType !== 'cannon' && dist > 1e-4) {
          this.bounceOffCircle(p.x, p.z, hitDist, 0.55);
        }
        this.cb.onPirateKnocked?.(i, new THREE.Vector3(p.x, p.y + 0.35, p.z));
        // If all pirates on the course are now knocked out, drop any reward chests!
        if (this.hiddenChests.size > 0 && this.pirates.every((q) => q.state === 'knocked')) {
          const toDrop = Array.from(this.hiddenChests);
          for (const ci of toDrop) {
            this.hiddenChests.delete(ci);
            const ch = this.course.chests?.[ci];
            if (ch) {
              this.cb.onChestDropped?.(ci, ch);
            }
          }
        }
        continue;
      }

      // 2. Upright pirate reaches resting/slow ball -> telegraph a short grab wind-up, then kick back to tee!
      const ballVulnerable =
        this.state === 'ready' || (this.state === 'moving' && hSpeed <= PIRATE_KNOCK_SPEED);
      if (
        p.throwCooldown <= 0 &&
        !this.throwState &&
        ballVulnerable &&
        dist < hitDist + 0.14 &&
        dy < 0.68
      ) {
        const wasIdle = (p.grabWindup || 0) <= 0;
        p.grabWindup = (p.grabWindup || 0) + dt;
        p.curSpeed = 0;
        p.chasing = true;
        p.yaw = Math.atan2(dx, dz);

        if (wasIdle) {
          this.cb.onPirateGrabStart?.(i, new THREE.Vector3(p.x, p.y + 0.35, p.z));
        }

        if (p.grabWindup < PIRATE_GRAB_WINDUP) {
          continue;
        }

        const tee = this.activeTee || this.course.tee;
        const target = new THREE.Vector3(tee.x, (tee.y ?? 0) + BALL_RADIUS, tee.z);
        const throwDist = this.pos.distanceTo(target);
        this.state = 'thrown';
        this.vel.set(0, 0, 0);
        this.spinY = 0;
        this.throwState = {
          start: this.pos.clone(),
          end: target.clone(),
          elapsed: 0,
          duration: Math.min(1.25, Math.max(0.75, 0.55 + throwDist * 0.032)),
          arcHeight: Math.min(5.0, 2.2 + throwDist * 0.14),
        };
        p.grabWindup = 0;
        p.throwCooldown = 2.8;
        p.throwAnim = 0.55;
        p.curSpeed = 0;
        p.chasing = false;
        p.yaw = Math.atan2(target.x - p.x, target.z - p.z);
        this.cb.onPirateThrow?.(i, this.pos.clone(), target.clone());
        continue;
      } else if (p.grabWindup > 0) {
        p.grabWindup = 0;
      }

      const baseY = p.baseY ?? p.homeY;

      // If an obstacle dropped or slid onto the pirate's current spot, step them out to the nearest clear spot
      if (this.evaluatePiratePos(p.x, p.z, baseY, p.r, i) === null) {
        let escaped = false;
        for (const rad of [0.18, 0.36, 0.6, 0.9]) {
          for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            const ex = p.x + Math.sin(ang) * rad;
            const ez = p.z + Math.cos(ang) * rad;
            const eRes = this.evaluatePiratePos(ex, ez, baseY, p.r, i);
            if (eRes !== null) {
              p.x = ex;
              p.z = ez;
              p.baseY = eRes.groundY;
              p.y += (eRes.groundY - p.y) * Math.min(1, dt * 12);
              escaped = true;
              break;
            }
          }
          if (escaped) break;
        }
      }

      // 3. Movement AI: slowly waddle toward the ball when nearby, otherwise patrol home post
      const canChase =
        (this.state === 'ready' || this.state === 'moving') &&
        p.throwCooldown <= 0 &&
        dist < p.aggroRadius &&
        dy < 1.1;

      p.chasing = canChase;
      if (canChase && ballVulnerable && dist < 3.4) {
        this.cb.onPirateThreat?.(i, new THREE.Vector3(p.x, p.y + 0.35, p.z));
      }
      let targetX;
      let targetZ;
      let moveSpeed;

      if (canChase) {
        targetX = this.pos.x;
        targetZ = this.pos.z;
        moveSpeed = p.speed;
      } else {
        p.patrolPhase += dt * 0.9;
        targetX = p.homeX + Math.cos(p.patrolPhase) * 0.65;
        targetZ = p.homeZ + Math.sin(p.patrolPhase) * 0.65;
        moveSpeed = 0.42;
      }

      const tx = targetX - p.x;
      const tz = targetZ - p.z;
      const tDist = Math.hypot(tx, tz);
      if (tDist > 0.06) {
        const stepLen = Math.min(tDist, moveSpeed * dt);
        const lookDist = Math.min(tDist, Math.max(stepLen, p.r * 0.95));
        const desiredAng = Math.atan2(tx, tz);
        const bias = p.steerBias || 1;

        let chosen = null;
        let fallback = null;

        // Test straight ahead first, then fan out left & right so pirates smoothly steer around objects
        const offsetsDeg = [0, 18, 36, 54, 72, 90, 108, 126];
        for (let oi = 0; oi < offsetsDeg.length; oi++) {
          const deg = offsetsDeg[oi];
          const signs = deg === 0 ? [0] : [bias, -bias];
          for (const sign of signs) {
            const ang = desiredAng + (sign * deg * Math.PI) / 180;
            const dirX = Math.sin(ang);
            const dirZ = Math.cos(ang);
            const stepX = p.x + dirX * stepLen;
            const stepZ = p.z + dirZ * stepLen;
            const stepRes = this.evaluatePiratePos(stepX, stepZ, baseY, p.r, i);
            if (!stepRes) continue;

            if (!fallback) {
              fallback = { x: stepX, z: stepZ, groundY: stepRes.groundY, ang, sign, deg };
            }

            // Verify short lookahead is also clear so the pirate curves cleanly around obstacles
            const lookX = p.x + dirX * lookDist;
            const lookZ = p.z + dirZ * lookDist;
            if (lookDist <= stepLen + 1e-4 || this.evaluatePiratePos(lookX, lookZ, baseY, p.r, i) !== null) {
              chosen = { x: stepX, z: stepZ, groundY: stepRes.groundY, ang, sign, deg };
              break;
            }
          }
          if (chosen) break;
        }

        const move = chosen || fallback;
        if (move) {
          p.x = move.x;
          p.z = move.z;
          p.baseY = move.groundY;
          p.y += (move.groundY - p.y) * Math.min(1, dt * 12);
          p.curSpeed = move.deg === 0 ? moveSpeed : moveSpeed * 0.85;
          p.yaw = move.ang;
          if (move.sign !== 0) {
            p.steerBias = move.sign;
          }
        } else {
          p.steerBias = -bias;
          p.curSpeed = 0;
        }
      } else {
        p.curSpeed = 0;
      }
    }
  }

  /** Create a lightweight callback-free clone for headless AI shot rollouts */
  cloneForSim() {
    const sim = new GolfPhysics({});
    sim.course = this.course;
    sim.pos.copy(this.pos);
    sim.vel.copy(this.vel);
    sim.quat.copy(this.quat);
    sim.spinY = this.spinY;
    sim.lastSafePos.copy(this.lastSafePos);
    sim.grounded = this.grounded;
    sim.surfaceType = this.surfaceType;
    sim.state = this.state;
    sim.courseTime = this.courseTime;
    sim.currentStroke = this.currentStroke;
    sim.activeBallType = this.activeBallType;
    sim.openedChests = new Set(this.openedChests);
    sim.hiddenChests = new Set(this.hiddenChests);
    sim.wingCruiseY = this.wingCruiseY;
    sim.collectedGems = new Set(this.collectedGems);
    sim.cupRevealed = this.cupRevealed;
    sim.cupSealed = this.cupSealed;
    sim.ballElement = this.ballElement;
    sim.fireStrokesRemaining = this.fireStrokesRemaining;
    sim.openGates = new Set(this.openGates);
    sim.gateOpenTimes = new Map(this.gateOpenTimes);
    sim.activatedNodes = new Set(this.activatedNodes);
    sim.frozenMovers = new Set(this.frozenMovers);
    sim.frozenMoverAngles = new Map(this.frozenMoverAngles);
    sim.crystalState = this.crystalState;
    sim.bellProgress = this.bellProgress;
    sim.windOverride = this.windOverride ? { ...this.windOverride } : null;
    sim.solvedGroups = new Set(this.solvedGroups);
    sim.destroyedBumpers = new Set(this.destroyedBumpers);
    sim.destroyedMovers = new Set(this.destroyedMovers);
    sim.activeFallingObstacles = new Set(this.activeFallingObstacles);
    sim.destroyedFallingObstacles = new Set(this.destroyedFallingObstacles);
    sim.tubeCooldown = this.tubeCooldown;
    sim.steamVentCooldown = this.steamVentCooldown;
    sim.loopState = this.loopState ? { ...this.loopState } : null;
    sim.completedLoops = new Set(this.completedLoops);
    sim.loopExitCooldown = this.loopExitCooldown;
    sim.isHiddenOnTee = this.isHiddenOnTee;
    sim.wasKnockedByOpponent = this.wasKnockedByOpponent;
    sim.useShortcutTee = this.useShortcutTee;
    sim.activeTee = this.activeTee;
    return sim;
  }
}

/**
 * Resolve elastic 3D sphere-sphere collision between two GolfPhysics balls in VS Mode.
 * Supports Cannon Ball heavy knockback and marks stationary/struck ball as knocked by opponent.
 */
export function resolveBallCollision(p1, p2, onCollide = null, activeTurn = 'player') {
  if (!p1 || !p2) return false;
  if (p1.isHiddenOnTee || p2.isHiddenOnTee) return false;
  if (p1.state !== 'ready' && p1.state !== 'moving') return false;
  if (p2.state !== 'ready' && p2.state !== 'moving') return false;

  const dx = p2.pos.x - p1.pos.x;
  const dy = p2.pos.y - p1.pos.y;
  const dz = p2.pos.z - p1.pos.z;
  const distSq = dx * dx + dy * dy + dz * dz;
  const minDist = BALL_RADIUS * 2;
  if (distSq >= minDist * minDist) return false;

  const dist = Math.sqrt(distSq);
  const nx = dist > 1e-5 ? dx / dist : 1;
  const ny = dist > 1e-5 ? dy / dist : 0;
  const nz = dist > 1e-5 ? dz / dist : 0;

  // Separate overlap
  const overlap = minDist - dist;
  if (p1.state === 'moving' && p2.state === 'ready') {
    p2.pos.x += nx * overlap * 0.7;
    p2.pos.y += ny * overlap * 0.7;
    p2.pos.z += nz * overlap * 0.7;
    p1.pos.x -= nx * overlap * 0.3;
    p1.pos.y -= ny * overlap * 0.3;
    p1.pos.z -= nz * overlap * 0.3;
  } else if (p2.state === 'moving' && p1.state === 'ready') {
    p1.pos.x -= nx * overlap * 0.7;
    p1.pos.y -= ny * overlap * 0.7;
    p1.pos.z -= nz * overlap * 0.7;
    p2.pos.x += nx * overlap * 0.3;
    p2.pos.y += ny * overlap * 0.3;
    p2.pos.z += nz * overlap * 0.3;
  } else {
    p1.pos.x -= nx * overlap * 0.5;
    p1.pos.y -= ny * overlap * 0.5;
    p1.pos.z -= nz * overlap * 0.5;
    p2.pos.x += nx * overlap * 0.5;
    p2.pos.y += ny * overlap * 0.5;
    p2.pos.z += nz * overlap * 0.5;
  }

  // Relative velocity of p1 toward p2 along normal
  const rvx = p1.vel.x - p2.vel.x;
  const rvy = p1.vel.y - p2.vel.y;
  const rvz = p1.vel.z - p2.vel.z;
  const vn = rvx * nx + rvy * ny + rvz * nz;

  if (vn <= 0.01) return false;

  // Cannon ball hits with heavy mass & extra knockback!
  const p1Cannon = p1.activeBallType === 'cannon' && p1.state === 'moving';
  const p2Cannon = p2.activeBallType === 'cannon' && p2.state === 'moving';
  const m1 = p1Cannon ? 3.2 : 1.0;
  const m2 = p2Cannon ? 3.2 : 1.0;
  const cannonBoost = (p1Cannon && !p2Cannon) || (p2Cannon && !p1Cannon);
  const restitution = cannonBoost ? 1.08 : 0.92;
  const j = ((1 + restitution) * vn) / (1 / m1 + 1 / m2);

  const p1WasReady = p1.state === 'ready';
  const p2WasReady = p2.state === 'ready';

  p1.vel.x -= (j / m1) * nx;
  p1.vel.y -= (j / m1) * ny;
  p1.vel.z -= (j / m1) * nz;
  p2.vel.x += (j / m2) * nx;
  p2.vel.y += (j / m2) * ny;
  p2.vel.z += (j / m2) * nz;

  // Cannon ball gives victim a dramatic upward hop!
  if (p1Cannon && !p2Cannon) {
    p2.vel.y = Math.max(p2.vel.y, Math.min(3.2, 1.4 + vn * 0.22));
    p2.grounded = false;
  } else if (p2Cannon && !p1Cannon) {
    p1.vel.y = Math.max(p1.vel.y, Math.min(3.2, 1.4 + vn * 0.22));
    p1.grounded = false;
  }

  // Wake resting ball & mark who got bumped
  if (p2WasReady) {
    p2.state = 'moving';
    p2.restTimer = 0;
    p2.restAnchor.copy(p2.pos);
    p2.activeBallType = 'standard';
    p2.wasKnockedByOpponent = true;
  } else if (activeTurn === 'player') {
    p2.wasKnockedByOpponent = true;
  }

  if (p1WasReady) {
    p1.state = 'moving';
    p1.restTimer = 0;
    p1.restAnchor.copy(p1.pos);
    p1.activeBallType = 'standard';
    p1.wasKnockedByOpponent = true;
  } else if (activeTurn === 'pirate') {
    p1.wasKnockedByOpponent = true;
  }

  if (p1.ballCollideCooldown <= 0 && p2.ballCollideCooldown <= 0) {
    p1.ballCollideCooldown = 0.08;
    p2.ballCollideCooldown = 0.08;
    const mid = new THREE.Vector3(
      (p1.pos.x + p2.pos.x) * 0.5,
      (p1.pos.y + p2.pos.y) * 0.5,
      (p1.pos.z + p2.pos.z) * 0.5
    );
    onCollide?.({
      pos: mid,
      impactSpeed: vn,
      cannonBoost,
      striker: activeTurn,
    });
  }

  return true;
}

/**
 * Lockstep dual-ball physics update for VS Mode.
 * Keeps courseTime synchronized and resolves ball-to-ball collisions every substep.
 */
export function updateDualPhysics(p1, p2, realDt, onCollide = null, activeTurn = 'player') {
  if (!p1.course || !p2.course) return 1.0;
  const clampedDt = Math.min(realDt, 0.05);

  // Slow-mo driven by whichever ball is currently the active shooter
  const lead = activeTurn === 'pirate' ? p2 : p1;
  lead.updateSlowMo(clampedDt);
  const other = activeTurn === 'pirate' ? p1 : p2;
  other.slowMoFactor = lead.slowMoFactor;
  other.isSlowMo = false;

  const timeScale = lead.slowMoFactor;
  const scaledDt = clampedDt * timeScale;
  p1.courseTime += scaledDt;
  p2.courseTime = p1.courseTime;

  if (p1.ballCollideCooldown > 0) p1.ballCollideCooldown = Math.max(0, p1.ballCollideCooldown - clampedDt);
  if (p2.ballCollideCooldown > 0) p2.ballCollideCooldown = Math.max(0, p2.ballCollideCooldown - clampedDt);

  const handleNonStepped = (p) => {
    if (p.state === 'hazard') {
      p.hazardTimer -= clampedDt;
      if (p.hazardTimer <= 0) {
        p.recoverFromHazard();
      }
      p.rollSoundSpeed = 0;
      return true;
    }
    if (p.state === 'thrown' && p.throwState) {
      const ts = p.throwState;
      ts.elapsed += clampedDt;
      const u = Math.min(1, ts.elapsed / ts.duration);
      p.pos.lerpVectors(ts.start, ts.end, u);
      p.pos.y += Math.sin(u * Math.PI) * ts.arcHeight;
      p.rollSoundSpeed = 0;
      p.updatePirates(scaledDt);
      if (u >= 1) {
        p.pos.copy(ts.end);
        p.vel.set(0, 0, 0);
        p.spinY = 0;
        p.grounded = true;
        p.state = 'ready';
        p.lastSafePos.copy(ts.end);
        p.restAnchor.copy(ts.end);
        p.restTimer = 0;
        p.throwState = null;
        p.cb.onRecovered?.({ knockedToTee: false });
      }
      return true;
    }
    if (p.state === 'sunk') {
      p.sunkTimer += clampedDt;
      const cup = p.sunkCup || p.course.cup;
      const targetY = (cup.y ?? 0) - 0.34 + BALL_RADIUS;
      p.pos.x += (cup.x - p.pos.x) * Math.min(1, clampedDt * 8);
      p.pos.z += (cup.z - p.pos.z) * Math.min(1, clampedDt * 8);
      p.pos.y += (targetY - p.pos.y) * Math.min(1, clampedDt * 12);
      p.rollSoundSpeed = 0;
      return true;
    }
    return false;
  };

  const p1Skip = handleNonStepped(p1) || p1.isHiddenOnTee;
  const p2Skip = handleNonStepped(p2) || p2.isHiddenOnTee;

  p1.accumulator += scaledDt;
  let steps = 0;
  while (p1.accumulator >= SUBSTEP_DT && steps < 14) {
    if (!p1Skip && (p1.state === 'ready' || p1.state === 'moving')) {
      p1.step(SUBSTEP_DT);
    }
    if (!p2Skip && (p2.state === 'ready' || p2.state === 'moving')) {
      p2.step(SUBSTEP_DT);
    }
    if (!p1Skip && !p2Skip) {
      resolveBallCollision(p1, p2, onCollide, activeTurn);
    }
    p1.accumulator -= SUBSTEP_DT;
    steps++;
  }
  p2.accumulator = p1.accumulator;

  if (!p1Skip) {
    const h1 = Math.hypot(p1.vel.x, p1.vel.z);
    p1.rollSoundSpeed = p1.grounded && p1.state === 'moving' ? h1 : 0;
    if (p1.pirates.length > 0 && (p1.state === 'ready' || p1.state === 'moving')) {
      p1.updatePirates(scaledDt);
    }
  }
  if (!p2Skip) {
    const h2 = Math.hypot(p2.vel.x, p2.vel.z);
    p2.rollSoundSpeed = p2.grounded && p2.state === 'moving' ? h2 : 0;
    if (p2.pirates.length > 0 && (p2.state === 'ready' || p2.state === 'moving')) {
      p2.updatePirates(scaledDt);
    }
  }

  return timeScale;
}
