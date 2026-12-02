import * as THREE from 'three';

/**
 * Deterministic Sub-Stepped 3D Mini-Golf Physics Engine
 * Supports sloped ramps, curved swipe spin (Magnus bend), beveled walls,
 * bouncy spring bumpers, animated gates/windmills/turnstiles/pendulums, boost pads,
 * sand traps, water hazards, realistic cup lip-outs & drops, and automatic
 * stuck-in-mechanism detection that resets the ball cleanly to the starting tee.
 */

export const BALL_RADIUS = 0.19;
const GRAVITY = 22.0;
const SUBSTEP_DT = 1 / 240;

/** Evaluate exact surface height & unit normal for a rectangular surface pad */
export function evalSurface(surf, x, z) {
  const halfW = surf.w * 0.5;
  const halfD = surf.d * 0.5;
  if (x < surf.x - halfW || x > surf.x + halfW || z < surf.z - halfD || z > surf.z + halfD) {
    return null;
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
export function queryGround(course, x, y, z) {
  let best = null;
  let bestPriority = -1;

  const priorityOf = (type) => {
    if (type === 'boost') return 4;
    if (type === 'sand' || type === 'fast') return 3;
    if (type === 'wood' || type === 'green') return 2;
    if (type === 'water') return 1;
    return 0;
  };

  for (let i = 0; i < course.surfaces.length; i++) {
    const s = course.surfaces[i];
    const hit = evalSurface(s, x, z);
    if (!hit) continue;

    // Must not snap up through a solid ceiling far above the ball
    if (hit.y > y + 0.36) continue;

    const pri = priorityOf(s.type);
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
  if (m.kind === 'windmill') {
    const angle = t * m.omega + (m.phase || 0);
    return { angle, omega: m.omega };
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
  return {};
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
    this.cupRattleCooldown = 0;
    this.accumulator = 0;
    this.courseTime = 0;
    this.hazardTimer = 0;
    this.sunkTimer = 0;
    this.rollSoundSpeed = 0;
    this.slowMoFactor = 1.0;
    this.isSlowMo = false;
    this.currentStroke = 0;
    this.activeBallType = 'standard'; // 'standard' | 'curve' | 'cannon'
    this.openedChests = new Set();
    this.collectedGems = new Set();
    this.cupRevealed = true;
    this.destroyedBumpers = new Set();
    this.destroyedMovers = new Set();
    this.activeFallingObstacles = new Set();
    this.destroyedFallingObstacles = new Set();

    // Stuck-in-mechanism detection state
    this.mechPinchTimer = 0;
    this.mechOverlapTimer = 0;
    this.mechStallTimer = 0;
    this.mechStallAnchor = new THREE.Vector3();
    this.lastMoverHitTime = -999;
    this.lastMoverEventRecordedTime = -999;
    this.moverHitEvents = [];
    this.moverHitsThisShot = 0;
    this.unpromptedMoverBumps = 0;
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
  }

  loadCourse(course, openedChestIndices = new Set()) {
    this.course = course;
    this.pos.set(course.tee.x, course.tee.y + BALL_RADIUS, course.tee.z);
    this.lastSafePos.copy(this.pos);
    this.vel.set(0, 0, 0);
    this.quat.identity();
    this.spinY = 0;
    this.grounded = true;
    this.surfaceType = 'green';
    this.state = 'ready';
    this.restTimer = 0;
    this.accumulator = 0;
    this.hazardTimer = 0;
    this.sunkTimer = 0;
    this.slowMoFactor = 1.0;
    this.isSlowMo = false;
    this.currentStroke = 0;
    this.activeBallType = 'standard';
    this.openedChests = new Set(openedChestIndices);
    this.collectedGems.clear();
    this.cupRevealed = !course.hiddenCup;
    this.destroyedBumpers.clear();
    this.destroyedMovers.clear();
    this.activeFallingObstacles.clear();
    this.destroyedFallingObstacles.clear();
    this.clearMechanismTracking();
  }

  /** Enable physics collision for a fallen haunted-ship obstacle once it lands on deck */
  activateFallingObstacle(index) {
    if (!this.destroyedFallingObstacles.has(index)) {
      this.activeFallingObstacles.add(index);
    }
  }

  /** Launch ball from finger-club strike */
  strike(vx, vz, spinY = 0, hopVy = 0, strokeNumber = null, ballType = 'standard') {
    if (this.state !== 'ready') return false;
    this.currentStroke = strokeNumber ?? this.currentStroke + 1;
    this.activeBallType = ballType;
    this.lastSafePos.copy(this.pos);
    this.vel.set(vx, hopVy, vz);
    this.spinY = spinY;
    this.state = 'moving';
    this.restTimer = 0;
    this.moverHitsThisShot = 0;
    this.unpromptedMoverBumps = 0;
    this.mechStallTimer = 0;
    this.mechStallAnchor.copy(this.pos);
    return true;
  }

  /** Reset ball back to its last safe lie after water/OOB */
  recoverFromHazard() {
    this.pos.copy(this.lastSafePos);
    this.vel.set(0, 0, 0);
    this.spinY = 0;
    this.activeBallType = 'standard';
    this.grounded = true;
    this.state = 'ready';
    this.restTimer = 0;
    this.clearMechanismTracking();
    this.cb.onRecovered?.();
  }

  /** Reset ball cleanly back to the hole's starting tee when trapped in a mechanism */
  resetFromStuckMechanism() {
    if (!this.course) return;
    const stuckPos = this.pos.clone();
    this.pos.set(this.course.tee.x, this.course.tee.y + BALL_RADIUS, this.course.tee.z);
    this.lastSafePos.copy(this.pos);
    this.vel.set(0, 0, 0);
    this.spinY = 0;
    this.activeBallType = 'standard';
    this.grounded = true;
    this.surfaceType = 'green';
    this.state = 'ready';
    this.restTimer = 0;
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

    if (this.state === 'sunk') {
      this.sunkTimer += clampedDt;
      const cup = this.course.cup;
      const targetY = cup.y - 0.34 + BALL_RADIUS;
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

    return this.slowMoFactor;
  }

  updateSlowMo(realDt) {
    let wantSlow = false;
    const isDramaticShot =
      this.course &&
      this.currentStroke > 0 &&
      (this.currentStroke === 1 || this.currentStroke <= this.course.par - 2);

    if (this.state === 'moving' && isDramaticShot && this.cupRevealed) {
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

    if (this.state === 'ready') {
      const moverInfo = this.resolveMovers(dt);
      const wallHit = moverInfo.hitCount > 0 ? this.resolveWalls() : false;
      if (this.evaluateMechanismStuck(dt, moverInfo, wallHit, false)) return;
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
        const perpX = -this.vel.z / hSpeed;
        const perpZ = this.vel.x / hSpeed;
        const curveAccel = this.spinY * Math.min(hSpeed, 14) * 0.44;
        this.vel.x += perpX * curveAccel * dt;
        this.vel.z += perpZ * curveAccel * dt;
      }
      const spinDecay = this.grounded ? 1.55 : 0.4;
      this.spinY *= Math.exp(-spinDecay * dt);
      if (Math.abs(this.spinY) < 0.04) this.spinY = 0;
    }

    // 2b. Weather crosswind push (Magic Ball defies wind completely; heavy Cannon Ball resists wind!)
    const wind = course.weather?.wind;
    if (wind && wind.mph > 0.5 && this.activeBallType !== 'magic') {
      const hSpeed = Math.hypot(this.vel.x, this.vel.z);
      if (!this.grounded || hSpeed > 0.22) {
        const airMul = this.grounded ? 1.0 : 1.55;
        const cannonMul = this.activeBallType === 'cannon' ? 0.22 : 1.0;
        const windAccel = wind.mph * 0.082 * airMul * cannonMul;
        this.vel.x += wind.x * windAccel * dt;
        this.vel.z += wind.z * windAccel * dt;
      }
    }

    // 3. Integrate position
    this.pos.x += this.vel.x * dt;
    this.pos.y += this.vel.y * dt;
    this.pos.z += this.vel.z * dt;

    // 4. Cup capture & lip-out check (only active once cup is revealed)
    const dxCup = this.pos.x - cup.x;
    const dzCup = this.pos.z - cup.z;
    const distCup = Math.hypot(dxCup, dzCup);
    const overCup = this.cupRevealed && distCup < cup.radius && this.pos.y <= cup.y + BALL_RADIUS + 0.14;
    let capturingCup = false;

    if (overCup) {
      const hSpeed = Math.hypot(this.vel.x, this.vel.z);
      const lipEdge = cup.radius - BALL_RADIUS * 0.2;
      const alreadyDropping = this.pos.y < cup.y + BALL_RADIUS - 0.025;

      if (alreadyDropping || (distCup < lipEdge && hSpeed < 6.4 && this.pos.y <= cup.y + BALL_RADIUS + 0.08)) {
        capturingCup = true;
        this.grounded = false;
        this.vel.x -= dxCup * 16.0 * dt;
        this.vel.z -= dzCup * 16.0 * dt;
        this.vel.x *= Math.exp(-3.8 * dt);
        this.vel.z *= Math.exp(-3.8 * dt);

        const maxR = cup.radius - BALL_RADIUS * 0.82;
        if (distCup > maxR && this.pos.y < cup.y + 0.05) {
          const nx = dxCup / distCup;
          const nz = dzCup / distCup;
          this.pos.x = cup.x + nx * maxR;
          this.pos.z = cup.z + nz * maxR;
          const vn = this.vel.x * nx + this.vel.z * nz;
          if (vn > 0) {
            this.vel.x -= 1.45 * vn * nx;
            this.vel.z -= 1.45 * vn * nz;
            if (this.cupRattleCooldown <= 0) {
              this.cupRattleCooldown = 0.09;
              this.cb.onCupRim?.(Math.min(1, hSpeed / 6));
            }
          }
        }

        if (this.pos.y < cup.y - 0.08) {
          this.state = 'sunk';
          this.sunkTimer = 0;
          this.vel.set(0, 0, 0);
          this.spinY = 0;
          this.activeBallType = 'standard';
          this.cb.onHoleSunk?.();
          return;
        }
      } else if (distCup < cup.radius && this.pos.y <= cup.y + BALL_RADIUS + 0.06) {
        const pull = hSpeed < 1.2 ? 14.0 : 7.5 * (1 - distCup / cup.radius);
        this.vel.x -= (dxCup / (distCup + 0.001)) * pull * dt;
        this.vel.z -= (dzCup / (distCup + 0.001)) * pull * dt;
        if (this.cupRattleCooldown <= 0 && hSpeed > 1.8) {
          this.cupRattleCooldown = 0.16;
          this.cb.onCupRim?.(Math.min(1, hSpeed / 8));
        }
      }
    }

    // 5. Ground / Ramp / Water / Sand / Boost resolution
    const ground = queryGround(course, this.pos.x, this.pos.y - BALL_RADIUS, this.pos.z);

    if (ground && !capturingCup) {
      const targetY = ground.y + BALL_RADIUS;

      if (ground.surf.type === 'water') {
        if (this.pos.y <= targetY + 0.05) {
          this.triggerHazard('water');
          return;
        }
      } else if (this.pos.y <= targetY + 0.025) {
        const vn = this.vel.x * ground.nx + this.vel.y * ground.ny + this.vel.z * ground.nz;

        this.pos.y = targetY;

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
      this.grounded = false;
    }

    // 6. Out-of-bounds fall off floating island
    if (this.pos.y < -3.2) {
      this.triggerHazard('oob');
      return;
    }

    // 7. Wall collisions
    const hitWall = this.resolveWalls();

    // 7b. Interactive Loot Chests
    this.resolveChests();

    // 7c. Collectible Mystery Gems
    this.resolveGems();

    // 8. Circular spring bumpers
    const hitBumper = this.resolveBumpers();

    // 8b. Fallen haunted ship wreckage obstacles (Hole 18)
    this.resolveFallingObstacles();

    // 9. Animated mechanisms (gates, windmills, turnstiles, pendulums)
    const moverInfo = this.resolveMovers(dt);

    // 9b. Check if ball is pinched, wedged, or stuck oscillating in a mechanism!
    if (this.evaluateMechanismStuck(dt, moverInfo, hitWall, hitBumper)) {
      return;
    }

    // 10. Visual rolling quaternion update
    const hSpeed = Math.hypot(this.vel.x, this.vel.z);
    if (hSpeed > 0.01) {
      const axis = new THREE.Vector3(this.vel.z / hSpeed, 0, -this.vel.x / hSpeed);
      const rollAngle = (hSpeed * dt) / BALL_RADIUS;
      const dq = new THREE.Quaternion().setFromAxisAngle(axis, rollAngle);
      this.quat.premultiply(dq);
    }
    if (Math.abs(this.spinY) > 0.02) {
      const dqY = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.spinY * dt * 2.5);
      this.quat.premultiply(dqY);
    }

    // 11. Settle to rest when nearly stopped on flat/gentle ground
    const totalSpeed = this.vel.length();
    const isFlatEnough = !ground || ground.ny > 0.985;
    if (this.grounded && isFlatEnough && totalSpeed < 0.14 && !overCup) {
      this.restTimer += dt;
      if (this.restTimer > 0.22) {
        const finishedBallType = this.activeBallType;
        this.vel.set(0, 0, 0);
        this.spinY = 0;
        this.activeBallType = 'standard';
        this.state = 'ready';
        this.restTimer = 0;
        this.mechStallTimer = 0;
        this.cb.onBallStopped?.(finishedBallType);
      }
    } else {
      this.restTimer = 0;
    }
  }

  /**
   * Detects when the ball is trapped, pinched, embedded inside, or repeatedly
   * ping-ponged by any moving mechanism, and resets it cleanly to the tee.
   */
  evaluateMechanismStuck(dt, moverInfo, hitWall, hitBumper) {
    if (this.activeBallType === 'cannon') return false;
    const hasMovers = this.course && this.course.movers && this.course.movers.length > 0;
    if (!hasMovers) return false;

    const hitMover = moverInfo.hitCount > 0;

    // A. Continuous overlap with a mechanism (carried/crushed/jammed inside)
    if (hitMover) {
      this.mechOverlapTimer += dt;
      this.lastMoverHitTime = this.courseTime;

      // Record distinct mover collision events (debounced by 0.065s)
      if (this.courseTime - this.lastMoverEventRecordedTime > 0.065) {
        this.lastMoverEventRecordedTime = this.courseTime;
        this.moverHitsThisShot += 1;
        this.moverHitEvents.push({
          t: this.courseTime,
          x: this.pos.x,
          z: this.pos.z,
        });
      }
    } else {
      this.mechOverlapTimer = Math.max(0, this.mechOverlapTimer - dt * 1.4);
    }

    // B. Pinch / crush detection: mechanism + wall/bumper/2nd-mechanism or deep interior penetration
    const isPinched =
      moverInfo.deepPenetration ||
      moverInfo.hitCount >= 2 ||
      (hitMover && (hitWall || hitBumper));
    if (isPinched) {
      this.mechPinchTimer += dt;
    } else {
      this.mechPinchTimer = Math.max(0, this.mechPinchTimer - dt * 1.8);
    }

    if (this.mechPinchTimer >= 0.15 || this.mechOverlapTimer >= 0.34) {
      this.resetFromStuckMechanism();
      return true;
    }

    // C. Prune mover hit history to last 4.0 seconds and detect ping-pong loop
    while (this.moverHitEvents.length > 0 && this.courseTime - this.moverHitEvents[0].t > 4.0) {
      this.moverHitEvents.shift();
    }
    if (this.moverHitEvents.length >= 5) {
      const first = this.moverHitEvents[0];
      let maxSpread = 0;
      for (let i = 1; i < this.moverHitEvents.length; i++) {
        const d = Math.hypot(this.moverHitEvents[i].x - first.x, this.moverHitEvents[i].z - first.z);
        if (d > maxSpread) maxSpread = d;
      }
      if (maxSpread < 2.6) {
        this.resetFromStuckMechanism();
        return true;
      }
    }
    if (this.moverHitsThisShot >= 8 || this.unpromptedMoverBumps >= 3) {
      this.resetFromStuckMechanism();
      return true;
    }

    // D. Stalled / jittering in place after interacting with a mechanism
    if (this.state === 'moving' && this.courseTime - this.lastMoverHitTime < 3.5) {
      const distFromAnchor = Math.hypot(
        this.pos.x - this.mechStallAnchor.x,
        this.pos.z - this.mechStallAnchor.z
      );
      if (distFromAnchor < 0.9) {
        this.mechStallTimer += dt;
        if (this.mechStallTimer >= 1.8) {
          this.resetFromStuckMechanism();
          return true;
        }
      } else {
        this.mechStallAnchor.copy(this.pos);
        this.mechStallTimer = 0;
      }
    } else {
      this.mechStallAnchor.copy(this.pos);
      this.mechStallTimer = 0;
    }

    return false;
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
    for (let i = 0; i < walls.length; i++) {
      const w = walls[i];
      const h = w.h ?? 0.48;
      const halfThick = (w.thick ?? 0.22) * 0.5;
      if (this.pos.y + BALL_RADIUS < w.y - 0.05 || this.pos.y - BALL_RADIUS > w.y + h) continue;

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
        }
      }
    }
    return anyHit;
  }

  resolveChests() {
    const chests = this.course.chests;
    if (!chests || chests.length === 0) return;

    for (let i = 0; i < chests.length; i++) {
      if (this.openedChests.has(i)) continue;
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

  resolveFallingObstacles() {
    const list = this.course.fallingObstacles;
    if (!list || this.activeFallingObstacles.size === 0) return;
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
          const vn = this.vel.x * nx + this.vel.z * nz;
          if (vn < 0) {
            if (obs.kind === 'keg') {
              const kick = Math.max(-vn * (obs.bounce ?? 1.32), 4.0);
              this.vel.x += (kick - vn) * nx;
              this.vel.z += (kick - vn) * nz;
              this.cb.onWallHit?.(kick, true, new THREE.Vector3(obs.x, baseY + 0.3, obs.z));
            } else {
              this.vel.x -= 1.72 * vn * nx;
              this.vel.z -= 1.72 * vn * nz;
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
          const vn = this.vel.x * nx + this.vel.z * nz;
          if (vn < 0) {
            this.vel.x -= 1.74 * vn * nx;
            this.vel.z -= 1.74 * vn * nz;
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
        if (hit && hit.impactSpeed > 0.05) {
          this.cb.onWallHit?.(hit.impactSpeed, false, this.pos.clone());
        }
      }
    }
  }

  resolveMovers(dt) {
    let hitCount = 0;
    let deepPenetration = false;
    const movers = this.course.movers;
    const isCannon = this.activeBallType === 'cannon';

    for (let i = 0; i < movers.length; i++) {
      if (this.destroyedMovers.has(i)) continue;
      const m = movers[i];
      const st = evalMoverState(m, this.courseTime);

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
      } else if (m.kind === 'turnstile') {
        if (this.pos.y < m.y - 0.1 || this.pos.y > m.y + m.h + BALL_RADIUS) continue;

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
            this.cb.onCannonSmash?.('turnstile', i, new THREE.Vector3(m.x, m.y + 0.4, m.z));
            continue;
          }
          hitCount++;
          if (hDist < hubMin - BALL_RADIUS * 0.5) deepPenetration = true;
          const hnx = hDist > 1e-4 ? hdx / hDist : 1;
          const hnz = hDist > 1e-4 ? hdz / hDist : 0;
          this.pos.x = m.x + hnx * hubMin;
          this.pos.z = m.z + hnz * hubMin;
        }

        const armPasses = m.arms === 4 ? 2 : 1;
        let smashedTurnstile = false;
        for (let p = 0; p < armPasses; p++) {
          const ang = st.angle + (p * Math.PI) / 2;
          const cos = Math.cos(ang);
          const sin = Math.sin(ang);
          const x1 = m.x - cos * m.len;
          const z1 = m.z - sin * m.len;
          const x2 = m.x + cos * m.len;
          const z2 = m.z + sin * m.len;

          if (isCannon) {
            const sx = x2 - x1;
            const sz = z2 - z1;
            const lenSq = sx * sx + sz * sz;
            const t = lenSq > 1e-6 ? Math.max(0, Math.min(1, ((this.pos.x - x1) * sx + (this.pos.z - z1) * sz) / lenSq)) : 0;
            const cx = x1 + sx * t;
            const cz = z1 + sz * t;
            if (Math.hypot(this.pos.x - cx, this.pos.z - cz) < BALL_RADIUS + m.thick * 0.5) {
              this.destroyedMovers.add(i);
              this.vel.x *= 0.95;
              this.vel.z *= 0.95;
              this.cb.onCannonSmash?.('turnstile', i, new THREE.Vector3(cx, m.y + 0.35, cz));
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
            BALL_RADIUS + m.thick * 0.5,
            0.85,
            barVx, barVz
          );
          if (hit) {
            hitCount++;
            if (hit.penetration > BALL_RADIUS * 0.55) deepPenetration = true;
            if (hit.impactSpeed > 0.05) {
              if (this.state === 'ready') {
                this.state = 'moving';
                this.unpromptedMoverBumps += 1;
              }
              this.cb.onWallHit?.(hit.impactSpeed, false, this.pos.clone());
            }
          }
        }
        if (smashedTurnstile) continue;
      } else if (m.kind === 'windmill') {
        const planeZ = m.z + 0.35;
        if (Math.abs(this.pos.z - planeZ) > BALL_RADIUS + 0.18) continue;

        const hubY = m.y + m.hubHeight;
        for (let k = 0; k < 4; k++) {
          const a = st.angle + (k * Math.PI) / 2;
          const bx = Math.cos(a) * m.bladeLen;
          const by = Math.sin(a) * m.bladeLen;
          const px = this.pos.x - m.x;
          const py = this.pos.y - hubY;
          const lenSq = bx * bx + by * by;
          const t = Math.max(0.18, Math.min(1, (px * bx + py * by) / lenSq));
          const cx = m.x + bx * t;
          const cy = hubY + by * t;
          const distXY = Math.hypot(this.pos.x - cx, this.pos.y - cy);
          const minDist = BALL_RADIUS + m.bladeWidth * 0.55;
          if (distXY < minDist) {
            if (isCannon) {
              this.destroyedMovers.add(i);
              this.vel.x *= 0.95;
              this.vel.z *= 0.95;
              this.cb.onCannonSmash?.('windmill', i, new THREE.Vector3(cx, cy, planeZ));
              break;
            }
            hitCount++;
            if (distXY < minDist - BALL_RADIUS * 0.55) deepPenetration = true;
            const signZ = this.pos.z >= planeZ ? 1 : -1;
            this.pos.z = planeZ + signZ * (BALL_RADIUS + 0.19);
            const impactSpeed = Math.max(3.2, Math.abs(this.vel.z) * 0.85 + 2.0);
            this.vel.z = signZ * impactSpeed;
            this.vel.x += -Math.sin(a) * st.omega * 1.4;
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
      }
    }

    return { hitCount, deepPenetration };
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
        this.vel.x -= (1 + restitution) * relVn * nx;
        this.vel.z -= (1 + restitution) * relVn * nz;
        this.spinY *= 0.72;
        return { impactSpeed: Math.abs(relVn), penetration };
      }
      return { impactSpeed: 0, penetration };
    }
    return null;
  }
}
