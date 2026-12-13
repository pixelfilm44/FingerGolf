import * as THREE from 'three';
import {
  CURVE_SPIN_COEFF,
  CURVE_SPIN_SPEED_CAP,
  CURVE_GROUND_SPIN_DECAY,
} from './physics.js';

/**
 * Pull-Back & Aim Golf Controller (Mobile-First Slingshot Controls)
 * - Touch & drag back anywhere on screen (thumb never covers the ball!)
 * - Pull further back to increase shot power (0%–100%), slide left/right to aim
 * - Release near starting point to cancel cleanly without shooting
 * - 3D shaded dotted aim line, directional arrowhead, and rear tension tether
 * - Seamless 2-finger pinch/orbit, Look Mode toggle, and desktop right-drag/wheel
 */

const MIN_PULL_PX = 18;   // Pull less than this to cancel shot cleanly
const MAX_PULL_PX = 195;  // Screen pixels for 100% max power (scaled for viewport)
const NUM_AIM_DOTS = 18;
const MAX_SPIN_Y = 8.5;   // Max Magnus spin (rad/s) for extreme Curve Ball turns

export class SwipeController {
  constructor(canvas, camera, scene, callbacks = {}) {
    this.canvas = canvas;
    this.camera = camera;
    this.scene = scene;
    this.cb = callbacks;

    this.enabled = false;
    this.lookMode = false;
    this.isPanning = false;
    this.ballPos = new THREE.Vector3();
    this.ballReady = true;
    this.ballMode = 'standard'; // 'standard' | 'curve' | 'cannon'
    this.curveSpinNormalized = 0; // -1 (Hook ↺) .. +1 (Slice ↻)

    this.pointers = new Map();
    this.mode = 'none'; // 'none' | 'aim' | 'orbit' | 'pinch'
    this.aimPointerId = null;
    this.aimStart = { x: 0, y: 0 };
    this.aimCurrent = { x: 0, y: 0 };

    // Current aim state
    this.isAiming = false;
    this.aimPower = 0; // 0..1
    this.aimDir = new THREE.Vector2(0, -1); // normalized (x, z)
    this.lastTickBucket = 0;

    this.prevOrbit = { x: 0, y: 0 };
    this.orbitStart = { x: 0, y: 0 };
    this.prevPinchDist = 0;
    this.prevPinchCenter = { x: 0, y: 0 };

    this.showTutorialGhost = false;
    this.buildVisuals();
    this.bindEvents();
  }

  setPanning(active) {
    const next = Boolean(active);
    if (this.isPanning === next) return;
    this.isPanning = next;
    this.cb.onPanChange?.(next);
  }

  getMaxPullPx() {
    // Ergonomic pull distance across compact phones & large desktop screens
    const minDim = Math.min(window.innerWidth, window.innerHeight);
    return THREE.MathUtils.clamp(minDim * 0.34, 130, MAX_PULL_PX);
  }

  buildVisuals() {
    // 1. Subtle pulsing ready halo around the ball when waiting for next shot
    const haloGeo = new THREE.RingGeometry(0.42, 0.56, 32);
    haloGeo.rotateX(-Math.PI / 2);
    this.haloMat = new THREE.MeshBasicMaterial({
      color: '#a8ffcf',
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.readyHalo = new THREE.Mesh(haloGeo, this.haloMat);
    this.scene.add(this.readyHalo);

    // 2. 3D Shaded Aiming Visual Group (dotted path + arrowhead + rear pull tether)
    this.aimGroup = new THREE.Group();
    this.aimGroup.visible = false;
    this.scene.add(this.aimGroup);

    this.aimDots = [];
    const dotGeo = new THREE.SphereGeometry(0.095, 12, 10);
    for (let i = 0; i < NUM_AIM_DOTS; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: '#63e6be',
        emissive: '#63e6be',
        emissiveIntensity: 0.55,
        roughness: 0.25,
        transparent: true,
        opacity: 0.92,
      });
      const dot = new THREE.Mesh(dotGeo, mat);
      dot.castShadow = false;
      this.aimGroup.add(dot);
      this.aimDots.push(dot);
    }

    // Crisp 3D directional cone arrowhead at the tip of the aim line
    this.arrowMat = new THREE.MeshStandardMaterial({
      color: '#63e6be',
      emissive: '#63e6be',
      emissiveIntensity: 0.55,
      roughness: 0.25,
    });
    const arrowGeo = new THREE.ConeGeometry(0.22, 0.52, 14);
    arrowGeo.rotateX(Math.PI / 2); // Point along +Z locally
    this.arrowHead = new THREE.Mesh(arrowGeo, this.arrowMat);
    this.aimGroup.add(this.arrowHead);

    // Rear pull-back tension band & handle knob behind the ball
    this.tetherMat = new THREE.MeshStandardMaterial({
      color: '#ffd166',
      emissive: '#ff922b',
      emissiveIntensity: 0.45,
      roughness: 0.3,
      transparent: true,
      opacity: 0.85,
    });
    const tetherGeo = new THREE.CylinderGeometry(0.05, 0.07, 1, 10);
    tetherGeo.rotateX(Math.PI / 2);
    this.tetherMesh = new THREE.Mesh(tetherGeo, this.tetherMat);
    this.aimGroup.add(this.tetherMesh);

    this.handleKnob = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.055, 10, 22),
      this.tetherMat
    );
    this.handleKnob.rotation.x = Math.PI / 2;
    this.aimGroup.add(this.handleKnob);

    // 3. Tutorial pull-back ghost indicator on Hole 1 before first stroke
    this.ghostGroup = new THREE.Group();
    const ghostDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 12, 12),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.85 })
    );
    const ghostRing = new THREE.Mesh(
      new THREE.RingGeometry(0.22, 0.32, 20),
      new THREE.MeshBasicMaterial({ color: '#ffe066', transparent: true, opacity: 0.85, side: THREE.DoubleSide })
    );
    ghostRing.rotation.x = -Math.PI / 2;
    this.ghostGroup.add(ghostDot, ghostRing);
    this.ghostGroup.visible = false;
    this.scene.add(this.ghostGroup);
  }

  /** Compute camera ground-plane basis vectors (forward & right in XZ) */
  getCameraBasisXZ() {
    const forward = new THREE.Vector3();
    this.camera.getWorldDirection(forward);
    forward.y = 0;
    if (forward.lengthSq() < 1e-5) {
      forward.set(0, 0, -1);
    } else {
      forward.normalize();
    }
    // Right = forward × up(0,1,0)
    const right = new THREE.Vector3(-forward.z, 0, forward.x).normalize();
    return { forward, right };
  }

  getActiveSpinY() {
    if (this.ballMode !== 'curve') return 0;
    const norm = this.curveSpinNormalized;
    // Progressive curve: fine precision at low %, wild boomerang turns at high %
    return Math.sign(norm) * Math.pow(Math.abs(norm), 1.35) * MAX_SPIN_Y;
  }

  /** Simulate a preview polyline matching GolfPhysics Magnus spin + green drag */
  buildAimCurvePoints(startX, startZ, dirX, dirZ, speed, spinY, maxLen) {
    const pts = [{ x: startX, z: startZ, dist: 0, tx: dirX, tz: dirZ }];
    let x = startX;
    let z = startZ;
    let vx = dirX * speed;
    let vz = dirZ * speed;
    let sy = spinY;
    let dist = 0;
    const dt = 0.015;

    for (let step = 0; step < 180 && dist < maxLen; step++) {
      const hSpeed = Math.hypot(vx, vz);
      if (hSpeed < 0.35) break;

      if (Math.abs(sy) > 0.05) {
        const effSpeed = Math.min(hSpeed, CURVE_SPIN_SPEED_CAP);
        const dTheta = ((sy * effSpeed * CURVE_SPIN_COEFF) / hSpeed) * dt;
        const cosA = Math.cos(dTheta);
        const sinA = Math.sin(dTheta);
        const nvx = vx * cosA - vz * sinA;
        const nvz = vx * sinA + vz * cosA;
        vx = nvx;
        vz = nvz;
        sy *= Math.exp(-CURVE_GROUND_SPIN_DECAY * dt);
      }

      // Match standard green rolling drag so curvature feels 1:1 with actual shot
      const curSpd = Math.hypot(vx, vz);
      if (curSpd > 0.001) {
        const newSpd = Math.max(0, curSpd * Math.exp(-1.08 * dt) - 0.42 * dt);
        const ratio = newSpd / curSpd;
        vx *= ratio;
        vz *= ratio;
      }

      const dx = vx * dt;
      const dz = vz * dt;
      const stepLen = Math.hypot(dx, dz);
      if (stepLen < 1e-4) break;
      x += dx;
      z += dz;
      dist += stepLen;
      pts.push({ x, z, dist, tx: dx / stepLen, tz: dz / stepLen });
    }
    return pts;
  }

  samplePolyline(pts, targetDist) {
    if (pts.length === 1) return pts[0];
    const last = pts[pts.length - 1];
    if (targetDist >= last.dist) return last;
    for (let i = 1; i < pts.length; i++) {
      if (pts[i].dist >= targetDist) {
        const a = pts[i - 1];
        const b = pts[i];
        const span = Math.max(1e-5, b.dist - a.dist);
        const u = (targetDist - a.dist) / span;
        return {
          x: a.x + (b.x - a.x) * u,
          z: a.z + (b.z - a.z) * u,
          tx: b.tx,
          tz: b.tz,
        };
      }
    }
    return last;
  }

  /** Update aim direction & power from current drag delta */
  computeAimFromDrag() {
    const dx = this.aimCurrent.x - this.aimStart.x;
    const dy = this.aimCurrent.y - this.aimStart.y;
    const pullPx = Math.hypot(dx, dy);

    if (pullPx < MIN_PULL_PX) {
      this.aimPower = 0;
      this.lastTickBucket = 0;
      this.cb.onAimUpdate?.({
        active: true,
        cancelled: true,
        power01: 0,
        mph: 0,
        spinY: this.getActiveSpinY(),
        ballMode: this.ballMode,
      });
      return;
    }

    const maxPull = this.getMaxPullPx();
    const raw01 = Math.min(1, (pullPx - MIN_PULL_PX) / (maxPull - MIN_PULL_PX));
    // Smooth curve giving fine precision on soft putts & crisp reach on drives
    const power01 = Math.pow(raw01, 1.08);
    this.aimPower = power01;

    // Map screen drag to camera-relative ground plane:
    // Pull DOWN (dy > 0) -> shoots FORWARD along camera view!
    // Move finger LEFT/RIGHT (dx) -> aims opposite slingshot angle!
    const { forward, right } = this.getCameraBasisXZ();
    const worldX = forward.x * dy - right.x * dx;
    const worldZ = forward.z * dy - right.z * dx;
    const len = Math.hypot(worldX, worldZ) || 1;
    this.aimDir.set(worldX / len, worldZ / len);

    // Subtle haptic tick every 25% power milestone
    const bucket = Math.floor(power01 * 4);
    if (bucket !== this.lastTickBucket && bucket > 0) {
      this.lastTickBucket = bucket;
      this.cb.onPowerTick?.(power01);
    }

    const speed = this.powerToBallSpeed(power01);
    const mph = Math.max(3, Math.round(speed * 2.1));
    this.cb.onAimUpdate?.({
      active: true,
      cancelled: false,
      power01,
      mph,
      spinY: this.getActiveSpinY(),
      ballMode: this.ballMode,
    });
  }

  powerToBallSpeed(power01) {
    // Tuned for all 9 holes: 10% = gentle 2.5 u/s putt, 50% = 10.5 u/s drive, 100% = 21.5 u/s max power
    return 1.35 + Math.pow(power01, 1.12) * 20.2;
  }

  bindEvents() {
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    this.canvas.addEventListener('pointerdown', (e) => {
      if (!this.enabled) return;
      this.canvas.setPointerCapture(e.pointerId);
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button });

      // Two fingers -> Pinch Zoom & Two-Finger Orbit (always cancels any active aim)
      if (this.pointers.size === 2) {
        this.cancelAim();
        this.mode = 'pinch';
        this.setPanning(true);
        const pts = Array.from(this.pointers.values());
        this.prevPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        this.prevPinchCenter = {
          x: (pts[0].x + pts[1].x) * 0.5,
          y: (pts[0].y + pts[1].y) * 0.5,
        };
        return;
      }

      if (this.pointers.size > 2) return;

      // Right/middle mouse, Look Mode, or while ball is rolling -> Orbit Camera
      if (e.button === 2 || e.button === 1 || this.lookMode || !this.ballReady) {
        this.mode = 'orbit';
        this.orbitStart = { x: e.clientX, y: e.clientY };
        this.prevOrbit = { x: e.clientX, y: e.clientY };
        return;
      }

      // Single finger in Swing Mode while ball is ready -> Pull-Back Aim!
      this.mode = 'aim';
      this.aimPointerId = e.pointerId;
      this.isAiming = true;
      this.aimPower = 0;
      this.lastTickBucket = 0;
      this.aimStart = { x: e.clientX, y: e.clientY };
      this.aimCurrent = { x: e.clientX, y: e.clientY };
      this.cb.onSwingStart?.();
      this.cb.onAimUpdate?.({ active: true, cancelled: true, power01: 0, mph: 0 });
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.pointers.has(e.pointerId)) return;
      this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY, button: e.button });

      if (this.mode === 'pinch' && this.pointers.size === 2) {
        const pts = Array.from(this.pointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        const cx = (pts[0].x + pts[1].x) * 0.5;
        const cy = (pts[0].y + pts[1].y) * 0.5;

        const dDist = dist - this.prevPinchDist;
        const dx = cx - this.prevPinchCenter.x;
        const dy = cy - this.prevPinchCenter.y;
        this.cb.onOrbit?.(dx * 0.0085, dy * 0.006);
        this.cb.onZoom?.(-dDist * 0.045);

        this.prevPinchDist = dist;
        this.prevPinchCenter = { x: cx, y: cy };
        return;
      }

      if (this.mode === 'orbit' && this.pointers.size === 1) {
        const dx = e.clientX - this.prevOrbit.x;
        const dy = e.clientY - this.prevOrbit.y;
        this.prevOrbit = { x: e.clientX, y: e.clientY };
        if (
          !this.isPanning &&
          Math.hypot(e.clientX - this.orbitStart.x, e.clientY - this.orbitStart.y) > 2
        ) {
          this.setPanning(true);
        }
        this.cb.onOrbit?.(dx * 0.0085, dy * 0.0065);
        return;
      }

      if (this.mode === 'aim' && e.pointerId === this.aimPointerId) {
        this.aimCurrent = { x: e.clientX, y: e.clientY };
        this.computeAimFromDrag();
      }
    });

    const endPointer = (e) => {
      this.pointers.delete(e.pointerId);

      if (this.mode === 'aim' && e.pointerId === this.aimPointerId) {
        const shouldShoot = this.isAiming && this.aimPower > 0 && this.ballReady;
        const power01 = this.aimPower;
        const dirX = this.aimDir.x;
        const dirZ = this.aimDir.y;

        this.cancelAim();
        this.mode = 'none';

        if (shouldShoot) {
          const ballSpeed = this.powerToBallSpeed(power01);
          const hopVy = power01 > 0.85 ? (power01 - 0.85) * 2.8 : 0;
          const spinY = this.getActiveSpinY();
          const ballType = this.ballMode;
          this.cb.onStrike?.({
            vx: dirX * ballSpeed,
            vz: dirZ * ballSpeed,
            speed: ballSpeed,
            power01,
            spinY,
            hopVy,
            ballType,
          });
        }
        return;
      }

      if (this.pointers.size === 0) {
        this.mode = 'none';
        this.setPanning(false);
      } else if (this.pointers.size === 1) {
        const pt = Array.from(this.pointers.values())[0];
        this.orbitStart = { x: pt.x, y: pt.y };
        this.prevOrbit = { x: pt.x, y: pt.y };
        this.mode = 'orbit';
      }
    };

    this.canvas.addEventListener('pointerup', endPointer);
    this.canvas.addEventListener('pointercancel', (e) => {
      this.pointers.delete(e.pointerId);
      if (e.pointerId === this.aimPointerId) {
        this.cancelAim();
      }
      if (this.pointers.size === 0) {
        this.mode = 'none';
        this.setPanning(false);
      }
    });

    window.addEventListener('blur', () => {
      this.pointers.clear();
      if (this.isAiming) {
        this.cancelAim();
      }
      this.mode = 'none';
      this.setPanning(false);
    });

    // Desktop mouse-wheel zoom
    this.canvas.addEventListener(
      'wheel',
      (e) => {
        if (!this.enabled) return;
        e.preventDefault();
        this.cb.onZoom?.(e.deltaY * 0.012);
      },
      { passive: false }
    );
  }

  cancelAim() {
    this.isAiming = false;
    this.aimPower = 0;
    this.aimPointerId = null;
    this.lastTickBucket = 0;
    this.aimGroup.visible = false;
    this.cb.onAimUpdate?.({ active: false, cancelled: true, power01: 0, mph: 0 });
  }

  update(realTime, ballPos, ballReady, cupPos) {
    this.ballPos.copy(ballPos);
    this.ballReady = ballReady;

    if (!this.enabled && (this.isPanning || this.pointers.size > 0)) {
      this.pointers.clear();
      this.mode = 'none';
      this.setPanning(false);
    }

    // If ball starts moving unexpectedly (e.g. mover bumps it), cancel aiming
    if (!ballReady && this.isAiming) {
      this.cancelAim();
    }

    // Pulse ready halo around ball (tinted by armed special ball!)
    this.readyHalo.visible = this.enabled && ballReady && !this.lookMode && !this.isAiming;
    if (this.readyHalo.visible) {
      this.readyHalo.position.set(ballPos.x, ballPos.y - 0.16, ballPos.z);
      const pulse = 1 + Math.sin(realTime * 4.2) * 0.11;
      this.readyHalo.scale.setScalar(pulse);
      this.haloMat.opacity = 0.38 + Math.sin(realTime * 4.2) * 0.16;
      if (this.ballMode === 'curve') {
        this.haloMat.color.set(this.curveSpinNormalized < -0.05 ? '#4cc9f0' : '#c77dff');
      } else if (this.ballMode === 'cannon') {
        this.haloMat.color.set('#ff6b35');
      } else if (this.ballMode === 'magic') {
        this.haloMat.color.set('#34d399');
      } else {
        this.haloMat.color.set('#a8ffcf');
      }
    }

    // Render 3D dotted aim trajectory (curved for Curve Ball!) + arrowhead + rear pull-back tether
    if (this.enabled && this.isAiming && this.aimPower > 0 && ballReady) {
      this.aimGroup.visible = true;
      const p = this.aimPower;
      const dirX = this.aimDir.x;
      const dirZ = this.aimDir.y;
      const aimAngle = Math.atan2(dirX, dirZ);
      const spinY = this.getActiveSpinY();
      const useCurve = this.ballMode === 'curve' && Math.abs(spinY) > 0.08;

      // Color theme based on active ball mode
      let col;
      if (this.ballMode === 'curve') {
        col = new THREE.Color(spinY < -0.08 ? '#4cc9f0' : spinY > 0.08 ? '#c77dff' : '#b197fc');
      } else if (this.ballMode === 'cannon') {
        col = new THREE.Color().setHSL(0.06 - p * 0.05, 0.96, 0.54);
      } else if (this.ballMode === 'magic') {
        col = new THREE.Color('#34d399').lerp(new THREE.Color('#fde047'), p * 0.55);
      } else {
        col = new THREE.Color().setHSL(0.43 - p * 0.42, 0.92, 0.58);
      }
      this.arrowMat.color.copy(col);
      this.arrowMat.emissive.copy(col);
      this.tetherMat.color.copy(col);
      this.tetherMat.emissive.copy(col);

      // Dotted line stretches further for Curve Ball so extreme bends are clearly visible
      const totalLen = 1.0 + p * (useCurve ? 8.8 : 5.8);
      const visibleCount = Math.max(3, Math.ceil(p * NUM_AIM_DOTS));
      const baseY = ballPos.y + 0.04;
      const boldFactor = this.ballMode === 'cannon' ? 1.18 : 1.0;

      let curvePts = null;
      let effLen = totalLen;
      if (useCurve) {
        const previewSpeed = this.powerToBallSpeed(p);
        curvePts = this.buildAimCurvePoints(ballPos.x, ballPos.z, dirX, dirZ, previewSpeed, spinY, totalLen + 0.35);
        effLen = Math.max(0.8, Math.min(totalLen, curvePts[curvePts.length - 1].dist - 0.15));
      }

      for (let i = 0; i < NUM_AIM_DOTS; i++) {
        const dot = this.aimDots[i];
        if (i >= visibleCount) {
          dot.visible = false;
          continue;
        }
        dot.visible = true;
        // Subtle animated flow pulsing outward along the aim line!
        const frac = (i + 0.5 + ((realTime * 2.4) % 1) * 0.5) / (visibleCount + 0.5);
        const dist = 0.42 + frac * Math.max(0.35, effLen - 0.42);
        if (curvePts) {
          const sample = this.samplePolyline(curvePts, dist);
          dot.position.set(sample.x, baseY, sample.z);
        } else {
          dot.position.set(ballPos.x + dirX * dist, baseY, ballPos.z + dirZ * dist);
        }

        const dotScale = (1.05 - frac * 0.45) * (0.78 + p * 0.38) * boldFactor;
        dot.scale.setScalar(dotScale);
        dot.material.color.copy(col);
        dot.material.emissive.copy(col);
        dot.material.opacity = 0.95 - frac * 0.35;
      }

      // Arrowhead at the front tip of the dotted line (follows tangent of curve!)
      if (curvePts) {
        const tip = this.samplePolyline(curvePts, effLen + 0.2);
        this.arrowHead.position.set(tip.x, baseY, tip.z);
        this.arrowHead.rotation.y = Math.atan2(tip.tx, tip.tz);
      } else {
        const tipDist = totalLen + 0.25;
        this.arrowHead.position.set(ballPos.x + dirX * tipDist, baseY, ballPos.z + dirZ * tipDist);
        this.arrowHead.rotation.y = aimAngle;
      }
      const arrowScale = (0.72 + p * 0.55) * boldFactor;
      this.arrowHead.scale.setScalar(arrowScale);

      // Rear tension tether stretching backward behind the ball
      const pullLen = 0.45 + p * 1.95;
      this.tetherMesh.position.set(
        ballPos.x - dirX * (pullLen * 0.5),
        baseY - 0.02,
        ballPos.z - dirZ * (pullLen * 0.5)
      );
      this.tetherMesh.rotation.y = aimAngle;
      this.tetherMesh.scale.set(0.8 + p * 0.4, 0.8 + p * 0.4, pullLen);

      this.handleKnob.position.set(
        ballPos.x - dirX * (pullLen + 0.14),
        baseY - 0.02,
        ballPos.z - dirZ * (pullLen + 0.14)
      );
      this.handleKnob.scale.setScalar(0.85 + p * 0.35);
    } else {
      this.aimGroup.visible = false;
    }

    // Animated pull-back tutorial ghost on Hole 1 before first stroke
    if (this.showTutorialGhost && this.enabled && ballReady && !this.lookMode && !this.isAiming && cupPos) {
      this.ghostGroup.visible = true;
      const cycle = (realTime * 0.65) % 1;
      const dx = cupPos.x - ballPos.x;
      const dz = cupPos.z - ballPos.z;
      const len = Math.hypot(dx, dz) || 1;
      const nx = dx / len;
      const nz = dz / len;

      // Smoothly pull BACK away from the hole (opposite of cup direction!)
      const ease = cycle < 0.72 ? Math.pow(cycle / 0.72, 1.35) : 1;
      const backOffset = -0.35 - ease * 1.85;
      this.ghostGroup.position.set(
        ballPos.x + nx * backOffset,
        ballPos.y + 0.08,
        ballPos.z + nz * backOffset
      );
      const alpha = cycle < 0.15 ? cycle / 0.15 : cycle > 0.72 ? Math.max(0, 1 - (cycle - 0.72) / 0.25) : 1;
      this.ghostGroup.scale.setScalar(0.85 + alpha * 0.25);
      this.ghostGroup.children.forEach((c) => {
        if (c.material) c.material.opacity = alpha * 0.82;
      });
    } else {
      this.ghostGroup.visible = false;
    }
  }
}
