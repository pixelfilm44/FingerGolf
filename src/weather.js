import * as THREE from 'three';
import { queryGround } from './physics.js';

/**
 * 3D Pirate Weather & Storm Hazard System
 * - Falling angled 3D rain streaks reacting to wind velocity
 * - Visible translucent 3D wind ribbons sweeping across the island
 * - Ambient distant sky flashes & rolling thunder on storm holes
 * - Deterministic Opening Lightning Strike & Persistent Charged Crater (Hole 17):
 *   strikes a spot on the course when the hole starts; landing near or on that
 *   spot triggers a direct lightning strike on the ball (never random elsewhere!).
 */

const RAIN_COUNT = 320;
const SNOW_COUNT = 260;
const EMBER_COUNT = 140;
const WIND_STREAK_COUNT = 28;
const BOLT_DURATION = 0.85;
const INTRO_STRIKE_DELAY = 1.85;

function createSoftParticleTex(innerColor, outerColor) {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
  g.addColorStop(0, innerColor);
  g.addColorStop(0.5, outerColor);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class WeatherSystem {
  constructor(scene, callbacks = {}) {
    this.scene = scene;
    this.cb = callbacks;

    this.course = null;
    this.weather = { timeOfDay: 'morning', rain: 0, lightning: false, wind: { x: 0, z: 0, mph: 0 } };
    this.center = new THREE.Vector3(0, 0, 0);
    this.spanX = 12;
    this.spanZ = 14;

    this.flashIntensity = 0;
    this.rainSplashAcc = 0;
    this.craterSparkAcc = 0;

    // Deterministic Opening Lightning Strike & Persistent Charged Crater state
    this.introStrikePending = false;
    this.introChargeActive = false;
    this.introStrikeTimer = 0;
    this.craterActive = false;
    this.boltTimer = 0;
    this.distantFlashTimer = 6.5;

    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.buildRain();
    this.buildSnow();
    this.buildEmbers();
    this.buildWindStreaks();
    this.buildLightningVisuals();
  }

  buildSnow() {
    this.snowParticles = [];
    const positions = new Float32Array(SNOW_COUNT * 3);
    for (let i = 0; i < SNOW_COUNT; i++) {
      const p = {
        x: (Math.random() - 0.5) * 24,
        y: Math.random() * 14,
        z: (Math.random() - 0.5) * 28,
        speed: 2.4 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
      };
      this.snowParticles.push(p);
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
    }
    this.snowGeo = new THREE.BufferGeometry();
    this.snowGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.snowMat = new THREE.PointsMaterial({
      size: 0.28,
      map: createSoftParticleTex('rgba(255,255,255,0.95)', 'rgba(224,242,254,0.45)'),
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.snowPoints = new THREE.Points(this.snowGeo, this.snowMat);
    this.snowPoints.frustumCulled = false;
    this.snowPoints.visible = false;
    this.root.add(this.snowPoints);
  }

  buildEmbers() {
    this.emberParticles = [];
    const positions = new Float32Array(EMBER_COUNT * 3);
    for (let i = 0; i < EMBER_COUNT; i++) {
      const p = {
        x: (Math.random() - 0.5) * 22,
        y: -3.5 + Math.random() * 14,
        z: (Math.random() - 0.5) * 26,
        speed: 1.4 + Math.random() * 2.0,
        phase: Math.random() * Math.PI * 2,
      };
      this.emberParticles.push(p);
      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;
    }
    this.emberGeo = new THREE.BufferGeometry();
    this.emberGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.emberMat = new THREE.PointsMaterial({
      size: 0.24,
      map: createSoftParticleTex('rgba(255,237,160,1)', 'rgba(251,100,20,0.55)'),
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.emberPoints = new THREE.Points(this.emberGeo, this.emberMat);
    this.emberPoints.frustumCulled = false;
    this.emberPoints.visible = false;
    this.root.add(this.emberPoints);
  }

  buildRain() {
    this.rainDrops = [];
    const positions = new Float32Array(RAIN_COUNT * 2 * 3);
    for (let i = 0; i < RAIN_COUNT; i++) {
      this.rainDrops.push({
        x: (Math.random() - 0.5) * 24,
        y: Math.random() * 14,
        z: (Math.random() - 0.5) * 28,
        speed: 14.5 + Math.random() * 5.5,
      });
    }
    this.rainGeo = new THREE.BufferGeometry();
    this.rainGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.rainMat = new THREE.LineBasicMaterial({
      color: '#cfe9ff',
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    this.rainLines = new THREE.LineSegments(this.rainGeo, this.rainMat);
    this.rainLines.frustumCulled = false;
    this.rainLines.visible = false;
    this.root.add(this.rainLines);
  }

  buildWindStreaks() {
    this.windGroup = new THREE.Group();
    this.windStreaks = [];
    const geo = new THREE.PlaneGeometry(0.11, 1.85);
    geo.rotateX(-Math.PI / 2);

    for (let i = 0; i < WIND_STREAK_COUNT; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: '#e8fbff',
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(geo, mat);
      this.windGroup.add(mesh);
      this.windStreaks.push({
        mesh,
        mat,
        progress: Math.random(),
        lateral: (Math.random() - 0.5) * 16,
        height: 0.65 + Math.random() * 3.1,
        speedMul: 0.78 + Math.random() * 0.45,
        lenMul: 0.75 + Math.random() * 0.65,
        wavePhase: Math.random() * Math.PI * 2,
      });
    }
    this.windGroup.visible = false;
    this.root.add(this.windGroup);
  }

  buildLightningVisuals() {
    // 1. Persistent Scorched & Charged Lightning Crater left by the opening bolt
    this.craterGroup = new THREE.Group();
    this.craterGroup.visible = false;

    // Dark charred turf scorch mark in center
    this.scorchMat = new THREE.MeshBasicMaterial({
      color: '#11161f',
      transparent: true,
      opacity: 0.72,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.scorchDisc = new THREE.Mesh(new THREE.CircleGeometry(0.86, 28), this.scorchMat);
    this.scorchDisc.rotation.x = -Math.PI / 2;
    this.craterGroup.add(this.scorchDisc);

    // Subtle glowing blue electric glow inside the scorch zone
    this.craterGlowMat = new THREE.MeshBasicMaterial({
      color: '#4dabf7',
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.craterGlow = new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), this.craterGlowMat);
    this.craterGlow.rotation.x = -Math.PI / 2;
    this.craterGlow.position.y = 0.008;
    this.craterGroup.add(this.craterGlow);

    // Crisp crackling outer boundary ring showing exact danger radius
    this.craterOuterMat = new THREE.MeshBasicMaterial({
      color: '#74c0fc',
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.craterOuter = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 36), this.craterOuterMat);
    this.craterOuter.rotation.x = -Math.PI / 2;
    this.craterOuter.position.y = 0.015;
    this.craterGroup.add(this.craterOuter);

    // Inner pulsing electric ripple ring
    this.craterPulseMat = new THREE.MeshBasicMaterial({
      color: '#e7f5ff',
      transparent: true,
      opacity: 0.75,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    this.craterPulse = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.31, 24), this.craterPulseMat);
    this.craterPulse.rotation.x = -Math.PI / 2;
    this.craterPulse.position.y = 0.022;
    this.craterGroup.add(this.craterPulse);

    this.root.add(this.craterGroup);

    // 2. Jagged 3D forked lightning bolt + glowing core beam
    this.boltGroup = new THREE.Group();
    this.boltGroup.visible = false;

    this.boltCoreMat = new THREE.MeshBasicMaterial({
      color: '#e7f5ff',
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
    });
    this.boltHaloMat = new THREE.MeshBasicMaterial({
      color: '#4dabf7',
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });

    this.boltSegments = [];
    this.boltBranches = [];
    const segGeo = new THREE.CylinderGeometry(0.085, 0.085, 1, 6);
    const haloGeo = new THREE.CylinderGeometry(0.24, 0.24, 1, 6);
    const branchGeo = new THREE.CylinderGeometry(0.045, 0.025, 1, 5);

    for (let i = 0; i < 12; i++) {
      const core = new THREE.Mesh(segGeo, this.boltCoreMat);
      const halo = new THREE.Mesh(haloGeo, this.boltHaloMat);
      this.boltGroup.add(core, halo);
      this.boltSegments.push({ core, halo });
    }
    for (let i = 0; i < 6; i++) {
      const br = new THREE.Mesh(branchGeo, this.boltCoreMat);
      this.boltGroup.add(br);
      this.boltBranches.push(br);
    }

    // Impact flash disc on the ground
    this.impactDisc = new THREE.Mesh(new THREE.CircleGeometry(1.35, 24), this.boltHaloMat);
    this.impactDisc.rotation.x = -Math.PI / 2;
    this.impactDisc.position.y = 0.04;
    this.boltGroup.add(this.impactDisc);

    this.root.add(this.boltGroup);
  }

  loadCourse(course) {
    this.course = course;
    this.weather = course.weather || {
      timeOfDay: 'morning',
      condition: 'clear',
      rain: 0,
      lightning: false,
      wind: { x: 0, z: 0, mph: 0 },
    };
    const isl = course.island || { cx: 0, cz: 0, rx: 7, rz: 9 };
    this.center.set(isl.cx, 0, isl.cz);
    this.spanX = Math.max(10, isl.rx * 1.75);
    this.spanZ = Math.max(12, isl.rz * 1.75);

    // Reset lightning & crater cleanly on hole load
    this.boltGroup.visible = false;
    this.boltTimer = 0;
    this.flashIntensity = 0;
    this.distantFlashTimer = 5.5 + Math.random() * 5.0;

    const spot = this.weather.lightningSpot;
    if (spot) {
      this.introStrikePending = true;
      this.introChargeActive = true;
      this.introStrikeTimer = INTRO_STRIKE_DELAY;
      this.craterActive = false;
      // Show subtle crackling buildup ring right as camera glides to the strike spot
      this.craterGroup.visible = true;
      this.scorchDisc.visible = false;
      this.craterGroup.position.set(spot.x, spot.y + 0.025, spot.z);
      const r = spot.r ?? 1.2;
      this.craterGroup.scale.set(r, 1, r);
    } else {
      this.introStrikePending = false;
      this.introChargeActive = false;
      this.introStrikeTimer = 0;
      this.craterActive = false;
      this.craterGroup.visible = false;
    }

    // Configure rain, snow, embers & wind visibility
    const rain = this.weather.rain || 0;
    this.rainLines.visible = rain > 0.01;
    this.rainMat.opacity = 0.22 + rain * 0.36;
    const isNight = this.weather.timeOfDay === 'moonlit' || this.weather.timeOfDay === 'tempest';
    this.rainMat.color.set(isNight ? '#a5d8ff' : '#e3f2fd');

    const snow = this.weather.snow || 0;
    this.snowPoints.visible = snow > 0.01;
    this.snowMat.opacity = 0.45 + snow * 0.45;

    const embers = this.weather.embers || 0;
    this.emberPoints.visible = embers > 0.01;
    this.emberMat.opacity = 0.45 + embers * 0.5;

    const mph = this.weather.wind?.mph || 0;
    this.windGroup.visible = mph > 0.5;
    for (const st of this.windStreaks) {
      st.mat.color.set(
        this.weather.timeOfDay === 'sunset'
          ? '#ffe8cc'
          : isNight
          ? '#a5f3fc'
          : '#ffffff'
      );
    }
  }

  /** Dynamically shift live wind direction/speed (Hole 13 Wind Vane puzzle), or pass null to restore course wind */
  setWindOverride(newWind) {
    const resolvedWind = newWind || this.course?.weather?.wind || { x: 0, z: 0, mph: 0 };
    this.weather = {
      ...this.weather,
      wind: { ...resolvedWind },
    };
    this.windGroup.visible = (resolvedWind.mph || 0) > 0.5;
  }

  /** Discharge & clear the active lightning crater (Hole 17 Storm Conduit puzzle) */
  clearLightningCrater() {
    this.craterActive = false;
    this.introStrikePending = false;
    this.introChargeActive = false;
    this.craterGroup.visible = false;
  }

  /** Immediately finalize the Hole 17 opening strike crater when the player taps to skip the intro */
  completeIntroStrikeImmediately() {
    if (!this.introStrikePending || !this.weather?.lightningSpot) return;
    this.introStrikePending = false;
    this.introChargeActive = false;
    this.introStrikeTimer = 0;
    this.craterActive = true;
    this.scorchDisc.visible = true;
    this.craterGroup.visible = true;
  }

  /** Position a cylinder segment cleanly between two 3D points */
  orientSegment(mesh, a, b) {
    const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    mesh.position.copy(mid);
    mesh.scale.set(1, Math.max(0.01, len), 1);
    if (len > 1e-4) {
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    }
  }

  /** Generate a jagged forked 3D lightning bolt from the storm clouds down to target */
  buildBoltGeometry(target) {
    const topY = target.y + 21;
    const segCount = this.boltSegments.length;
    const pts = [];
    for (let i = 0; i <= segCount; i++) {
      const frac = i / segCount;
      const y = topY + (target.y - topY) * frac;
      const jitter = frac === 1 ? 0 : (1 - frac * 0.55) * 1.45;
      pts.push(
        new THREE.Vector3(
          target.x + (Math.random() - 0.5) * 2 * jitter,
          y,
          target.z + (Math.random() - 0.5) * 2 * jitter
        )
      );
    }

    for (let i = 0; i < segCount; i++) {
      this.orientSegment(this.boltSegments[i].core, pts[i], pts[i + 1]);
      this.orientSegment(this.boltSegments[i].halo, pts[i], pts[i + 1]);
    }

    // 2 forked side branches off mid-bolt vertices
    const branchStarts = [3, 6];
    let bi = 0;
    for (const startIdx of branchStarts) {
      let cur = pts[startIdx].clone();
      const bDirX = (Math.random() > 0.5 ? 1 : -1) * (1.1 + Math.random() * 1.2);
      const bDirZ = (Math.random() - 0.5) * 2.0;
      for (let step = 0; step < 3 && bi < this.boltBranches.length; step++) {
        const next = cur.clone().add(
          new THREE.Vector3(
            bDirX * 0.75 + (Math.random() - 0.5) * 0.6,
            -(1.6 + Math.random() * 1.1),
            bDirZ * 0.75 + (Math.random() - 0.5) * 0.6
          )
        );
        this.orientSegment(this.boltBranches[bi], cur, next);
        cur = next;
        bi++;
      }
    }

    this.impactDisc.position.set(target.x, target.y + 0.05, target.z);
  }

  /** Fire a visual 3D lightning bolt at a specific point */
  fireBoltAt(target) {
    this.buildBoltGeometry(target);
    this.boltGroup.visible = true;
    this.boltTimer = BOLT_DURATION;
    this.flashIntensity = 1.0;
  }

  /** Check if the ball landed on or near the hole's struck lightning crater */
  isBallInLightningZone(ballPos) {
    const spot = this.weather?.lightningSpot;
    if (!spot || !this.craterActive) return false;
    const distXZ = Math.hypot(ballPos.x - spot.x, ballPos.z - spot.z);
    const dy = Math.abs(ballPos.y - (spot.y + 0.19));
    return distXZ <= (spot.r ?? 1.2) && dy < 0.75;
  }

  /** Strike the ball directly with a lightning bolt when it lands in the charged spot */
  strikeBall(ballPos) {
    const target = new THREE.Vector3(ballPos.x, Math.max(0, ballPos.y - 0.19), ballPos.z);
    this.fireBoltAt(target);
    this.cb.onLightningBallZap?.(target.clone());
  }

  update(dt, realTime, { isPlaying = false } = {}) {
    const rain = this.weather.rain || 0;
    const wind = this.weather.wind || { x: 0, z: 0, mph: 0 };

    // 1. Decay sky/screen lightning flash
    if (this.flashIntensity > 0.001) {
      this.flashIntensity = Math.max(0, this.flashIntensity - dt * 3.1);
    }

    // 2. Decay active 3D bolt
    if (this.boltTimer > 0) {
      this.boltTimer -= dt;
      const alpha = Math.max(0, this.boltTimer / BOLT_DURATION);
      this.boltCoreMat.opacity = alpha;
      this.boltHaloMat.opacity = alpha * 0.52;
      if (this.boltTimer <= 0) {
        this.boltGroup.visible = false;
      }
    }

    // 3. Update 3D falling rain streaks
    if (rain > 0.01) {
      const posAttr = this.rainGeo.attributes.position;
      const arr = posAttr.array;
      const activeCount = Math.floor(RAIN_COUNT * (0.35 + rain * 0.65));
      const windDriftX = wind.x * wind.mph * 0.22;
      const windDriftZ = wind.z * wind.mph * 0.22;
      const streakLen = 0.55 + rain * 0.35;

      for (let i = 0; i < RAIN_COUNT; i++) {
        const d = this.rainDrops[i];
        if (i >= activeCount) {
          arr[i * 6 + 1] = -999;
          arr[i * 6 + 4] = -999;
          continue;
        }
        d.y -= d.speed * dt;
        d.x += windDriftX * dt;
        d.z += windDriftZ * dt;

        if (d.y < -0.6) {
          d.y = 11.5 + Math.random() * 4.0;
          d.x = this.center.x + (Math.random() - 0.5) * this.spanX * 2;
          d.z = this.center.z + (Math.random() - 0.5) * this.spanZ * 2;
        }

        const idx = i * 6;
        arr[idx] = d.x;
        arr[idx + 1] = d.y;
        arr[idx + 2] = d.z;
        arr[idx + 3] = d.x - windDriftX * 0.04;
        arr[idx + 4] = d.y + streakLen;
        arr[idx + 5] = d.z - windDriftZ * 0.04;
      }
      posAttr.needsUpdate = true;

      this.rainSplashAcc += dt * rain;
      if (this.rainSplashAcc > 0.22 && this.course) {
        this.rainSplashAcc = 0;
        const rx = this.center.x + (Math.random() - 0.5) * this.spanX * 0.9;
        const rz = this.center.z + (Math.random() - 0.5) * this.spanZ * 0.9;
        const g = queryGround(this.course, rx, 2.5, rz);
        if (g) {
          this.cb.onRainDrop?.(new THREE.Vector3(rx, g.y + 0.02, rz));
        }
      }
    }

    // 3b. Update 3D falling snow
    const snow = this.weather.snow || 0;
    if (snow > 0.01) {
      const posAttr = this.snowGeo.attributes.position;
      const arr = posAttr.array;
      const activeCount = Math.floor(SNOW_COUNT * (0.3 + snow * 0.7));
      const windDriftX = wind.x * wind.mph * 0.18;
      const windDriftZ = wind.z * wind.mph * 0.18;
      for (let i = 0; i < SNOW_COUNT; i++) {
        const s = this.snowParticles[i];
        if (i >= activeCount) {
          arr[i * 3 + 1] = -999;
          continue;
        }
        s.y -= s.speed * dt;
        s.x += (windDriftX + Math.sin(realTime * 1.9 + s.phase) * 0.55) * dt;
        s.z += (windDriftZ + Math.cos(realTime * 1.5 + s.phase) * 0.45) * dt;
        if (s.y < -0.6) {
          s.y = 12.0 + Math.random() * 3.5;
          s.x = this.center.x + (Math.random() - 0.5) * this.spanX * 2;
          s.z = this.center.z + (Math.random() - 0.5) * this.spanZ * 2;
        }
        arr[i * 3] = s.x;
        arr[i * 3 + 1] = s.y;
        arr[i * 3 + 2] = s.z;
      }
      posAttr.needsUpdate = true;
    }

    // 3c. Update rising volcanic embers
    const embers = this.weather.embers || 0;
    if (embers > 0.01) {
      const posAttr = this.emberGeo.attributes.position;
      const arr = posAttr.array;
      const activeCount = Math.floor(EMBER_COUNT * (0.28 + embers * 0.72));
      for (let i = 0; i < EMBER_COUNT; i++) {
        const e = this.emberParticles[i];
        if (i >= activeCount) {
          arr[i * 3 + 1] = -999;
          continue;
        }
        e.y += e.speed * dt;
        e.x += Math.sin(realTime * 2.4 + e.phase) * 0.65 * dt;
        e.z += Math.cos(realTime * 2.1 + e.phase) * 0.65 * dt;
        if (e.y > 10.5) {
          e.y = -3.8 - Math.random() * 1.5;
          e.x = this.center.x + (Math.random() - 0.5) * this.spanX * 1.9;
          e.z = this.center.z + (Math.random() - 0.5) * this.spanZ * 1.9;
        }
        arr[i * 3] = e.x;
        arr[i * 3 + 1] = e.y;
        arr[i * 3 + 2] = e.z;
      }
      posAttr.needsUpdate = true;
    }

    // 4. Update visible 3D wind streaks sweeping downwind across the island
    if (wind.mph > 0.5) {
      const windAngle = Math.atan2(wind.x, wind.z);
      const perpX = -wind.z;
      const perpZ = wind.x;
      const travelSpan = Math.max(this.spanX, this.spanZ) * 1.65;
      const baseSpeed = 0.16 + (wind.mph / 15) * 0.42;
      const maxOpacity = Math.min(0.52, 0.16 + (wind.mph / 15) * 0.34);

      for (const st of this.windStreaks) {
        st.progress += dt * baseSpeed * st.speedMul;
        if (st.progress > 1) {
          st.progress -= 1;
          st.lateral = (Math.random() - 0.5) * Math.min(this.spanX, this.spanZ) * 1.4;
          st.height = 0.55 + Math.random() * 2.9;
        }

        const along = (st.progress - 0.5) * travelSpan;
        const sway = Math.sin(realTime * 3.2 + st.wavePhase) * 0.22;
        const wx = this.center.x + wind.x * along + perpX * (st.lateral + sway);
        const wz = this.center.z + wind.z * along + perpZ * (st.lateral + sway);
        const wy = st.height + Math.sin(realTime * 2.4 + st.wavePhase) * 0.18;

        st.mesh.position.set(wx, wy, wz);
        st.mesh.rotation.y = windAngle;
        const lenScale = (0.65 + (wind.mph / 15) * 0.95) * st.lenMul;
        st.mesh.scale.set(1, 1, lenScale);
        st.mat.opacity = Math.sin(st.progress * Math.PI) * maxOpacity;
      }
    }

    // 5. Opening Lightning Strike on Hole 17 (buildup while camera pans around course to frame spot, then dramatic bolt!)
    if (this.introStrikePending && isPlaying && this.weather.lightningSpot) {
      this.introStrikeTimer -= dt;
      // Animate electric buildup ring during the camera pan-around
      const buildup = 1 - Math.max(0, this.introStrikeTimer) / INTRO_STRIKE_DELAY;
      const flicker = 0.55 + 0.45 * Math.sin(realTime * (12 + buildup * 20));
      this.craterOuterMat.opacity = 0.35 + flicker * 0.55;
      this.craterOuterMat.color.set(buildup > 0.7 ? '#ffffff' : '#74c0fc');
      this.craterGlowMat.opacity = 0.1 + buildup * 0.32;
      const shrink = 1 - ((realTime * 2.4) % 1);
      this.craterPulse.scale.setScalar(Math.max(0.15, shrink * 3.2));
      this.craterPulseMat.opacity = shrink * 0.9;

      if (this.introStrikeTimer <= 0) {
        this.introStrikePending = false;
        this.introChargeActive = false;
        this.craterActive = true;
        this.scorchDisc.visible = true;
        this.craterGroup.visible = true;
        const spot = this.weather.lightningSpot;
        const pos = new THREE.Vector3(spot.x, spot.y, spot.z);
        this.fireBoltAt(pos);
        this.cb.onIntroLightningStrike?.(pos);
      }
    }

    // 6. Animate crackling charged lightning crater when active
    if (this.craterActive && this.weather.lightningSpot) {
      const pulse = 0.55 + 0.45 * Math.sin(realTime * 7.5);
      this.craterOuterMat.opacity = 0.55 + pulse * 0.4;
      this.craterOuterMat.color.set(pulse > 0.8 ? '#e7f5ff' : '#74c0fc');
      this.craterGlowMat.opacity = 0.14 + pulse * 0.18;

      const wave = (realTime * 0.95) % 1;
      this.craterPulse.scale.setScalar(0.25 + wave * 2.85);
      this.craterPulseMat.opacity = (1 - wave) * 0.75;

      // Occasional crackling sparks rising from the charged spot
      this.craterSparkAcc += dt;
      if (this.craterSparkAcc > 0.48) {
        this.craterSparkAcc = 0;
        const spot = this.weather.lightningSpot;
        const a = Math.random() * Math.PI * 2;
        const d = Math.random() * (spot.r ?? 1.2) * 0.7;
        this.cb.onCraterSpark?.(new THREE.Vector3(spot.x + Math.cos(a) * d, spot.y + 0.08, spot.z + Math.sin(a) * d));
      }
    }

    // 7. Ambient distant heat-lightning flashes & thunder on storm holes (pure atmosphere!)
    if (this.weather.lightning && isPlaying) {
      this.distantFlashTimer -= dt;
      if (this.distantFlashTimer <= 0 && this.boltTimer <= 0) {
        this.distantFlashTimer = 6.5 + Math.random() * 6.5;
        this.flashIntensity = Math.max(this.flashIntensity, 0.44);
        this.cb.onDistantThunder?.();
      }
    }
  }

  getState() {
    return {
      timeOfDay: this.weather.timeOfDay,
      condition: this.weather.condition,
      label: this.weather.label,
      rain: this.weather.rain,
      lightning: this.weather.lightning,
      lightningSpot: this.weather.lightningSpot ? { ...this.weather.lightningSpot } : null,
      craterActive: this.craterActive,
      wind: { ...this.weather.wind },
    };
  }
}
