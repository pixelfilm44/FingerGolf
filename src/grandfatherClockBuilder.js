import * as THREE from 'three';
import { createRng, createClockFaceDialTexture } from './proceduralArt.js';

/**
 * Procedural 3D Grandfather Clock Architecture, Hydraulic Piston Lifts & Horological Contraptions
 * Powers the 18-hole bottom-to-top vertical ascent inside a colossal Victorian Grandfather Clock:
 *   - Zone 1 (Holes 1–3):   The Mahogany Plinth & Hydraulic Boiler Sump (0m -> +8m)
 *   - Zone 2 (Holes 4–7):   The Pendulum Waist & Counterweight Shaft (+12m -> +24m)
 *   - Zone 3 (Holes 8–10):  The Mainspring Barrels & Fusee Cones (+27m -> +35m)
 *   - Zone 4 (Holes 11–13): The Ruby-Jeweled Escapement & Gear Train Movement (+38m -> +45m)
 *   - Zone 5 (Holes 14–16): Behind the Great Roman Dial & Moon-Phase Arch (+48m -> +54m)
 *   - Zone 6 (Holes 17–18): Westminster Chime Belfry & Astral Finial Crown (+57m -> +64m)
 */

/** Helper: Construct a decorative toothed horological cogwheel */
function makeClockGearMesh(radius, thickness, teeth, rimMat, hubMat) {
  const g = new THREE.Group();
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.86, thickness * 0.52, 8, 24),
    rimMat
  );
  rim.rotation.x = Math.PI / 2;
  g.add(rim);

  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.24, radius * 0.27, thickness * 1.3, 14),
    hubMat
  );
  g.add(hub);

  const spokeCount = radius > 1.8 ? 6 : 5;
  for (let i = 0; i < spokeCount; i++) {
    const a = (i / spokeCount) * Math.PI * 2;
    const spoke = new THREE.Mesh(
      new THREE.BoxGeometry(radius * 0.11, thickness * 0.72, radius * 1.66),
      rimMat
    );
    spoke.rotation.y = a;
    g.add(spoke);
  }

  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const tooth = new THREE.Mesh(
      new THREE.BoxGeometry(radius * 0.15, thickness * 0.88, radius * 0.23),
      rimMat
    );
    tooth.position.set(Math.sin(a) * radius * 0.98, 0, Math.cos(a) * radius * 0.98);
    tooth.rotation.y = a;
    g.add(tooth);
  }
  return g;
}

/** Build a half-open cutaway 3D vertical/curved sight-glass & brass hydraulic riser cradle */
function buildCutawayRiserCradle(curve, radius, segments, radialSegs, outerMat, glassMat, bandMat, bandCount = 5) {
  const group = new THREE.Group();
  const frames = curve.computeFrenetFrames(segments, false);
  const pts = curve.getPoints(segments);
  const arcLen = Math.PI * 1.26;

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const P = pts[i];
    const N = frames.normals[i];
    const u = i / segments;

    // Orient cutaway window toward camera (+Z / +Y) so you watch the hydraulic piston push the ball up!
    const openRef = new THREE.Vector3(0.12, 0.35, 0.92).normalize();
    const T = frames.tangents[i];
    let openDir = openRef.clone().addScaledVector(T, -openRef.dot(T));
    if (openDir.lengthSq() < 1e-4) {
      openDir.copy(N);
    } else {
      openDir.normalize();
    }
    const sideDir = new THREE.Vector3().crossVectors(T, openDir).normalize();

    for (let j = 0; j <= radialSegs; j++) {
      const v = j / radialSegs;
      const theta = Math.PI * 0.37 + v * arcLen;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const nx = openDir.x * cosT + sideDir.x * sinT;
      const ny = openDir.y * cosT + sideDir.y * sinT;
      const nz = openDir.z * cosT + sideDir.z * sinT;

      positions.push(P.x + nx * radius, P.y + ny * radius, P.z + nz * radius);
      normals.push(nx, ny, nz);
      uvs.push(u * 4, v);
    }
  }

  const row = radialSegs + 1;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      const c = (i + 1) * row + (j + 1);
      const d = i * row + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const cradleGeo = new THREE.BufferGeometry();
  cradleGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  cradleGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  cradleGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  cradleGeo.setIndex(indices);

  const outerCradle = new THREE.Mesh(cradleGeo, outerMat);
  outerCradle.castShadow = true;
  outerCradle.receiveShadow = true;
  group.add(outerCradle);

  if (glassMat) {
    const linerMat = glassMat.clone();
    linerMat.side = THREE.BackSide;
    const innerLiner = new THREE.Mesh(cradleGeo, linerMat);
    innerLiner.scale.setScalar(0.985);
    group.add(innerLiner);
  }

  const hoopGeo = new THREE.TorusGeometry(radius * 1.07, 0.04, 7, 18);
  for (let b = 0; b <= bandCount; b++) {
    const t = Math.min(0.98, Math.max(0.02, b / Math.max(1, bandCount)));
    const pt = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const hoop = new THREE.Mesh(hoopGeo, bandMat);
    hoop.position.copy(pt);
    hoop.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
    hoop.castShadow = true;
    group.add(hoop);
  }

  return group;
}

/**
 * Compute arrival hydraulic shaft offset beside & behind tee so floor cutouts align cleanly
 */
export function getArrivalLiftShaftOffset(tee, opts = {}) {
  const sideSign = opts.sideSign ?? (tee.x >= 0 ? 1 : -1);
  return {
    sideSign,
    x: tee.x + sideSign * 0.92,
    z: tee.z + 0.24,
    radius: 0.44,
  };
}

/**
 * Build Cup Hydraulic Lift Assembly:
 * - Under-cup brass/chrome hydraulic ram punches the sunk ball UP out of the cup
 * - Cutaway vertical brass & sight-glass hydraulic riser column drives the ball UP to the next clock floor!
 * - Side Steam-Blowoff / Cuckoo Reject Horn blasts Over-Par balls sideways out of the clock case in Par or Die!
 */
export function buildCupHydraulicLiftAssembly(cup, liftStyle = 'hydraulicRam', opts = {}, mats = {}) {
  const group = new THREE.Group();
  const isShortcut = Boolean(opts.isShortcut);
  const hullSideX = opts.hullSideX ?? (cup.x >= 0 ? 4.4 : -4.4);
  const sideSign = hullSideX >= cup.x ? 1 : -1;

  const brassMat = mats.brass || mats.gold;
  const goldMat = mats.gold;
  const copperMat = mats.copper || brassMat;
  const ironMat = mats.castIron || mats.iron;
  const chromeMat =
    mats.steampunkWallCap ||
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.16, metalness: 0.92 });

  // Hole 18 Pinnacle: Golden Astral Chronometer Shrine Pedestal (no further upward lift!)
  if (liftStyle === 'finialCrown' && !isShortcut) {
    const cupFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(cup.radius * 0.95, cup.radius * 0.95, 0.06, 20),
      goldMat
    );
    cupFloor.position.set(cup.x, cup.y - 0.32, cup.z);
    group.add(cupFloor);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(cup.radius + 0.32, cup.radius + 0.62, 1.05, 12),
      goldMat
    );
    pedestal.position.set(cup.x, cup.y - 0.86, cup.z);
    group.add(pedestal);

    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(cup.radius + 0.48, 0.06, 8, 24), copperMat);
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.set(cup.x, cup.y - 0.52, cup.z);
    group.add(crownRing);

    return {
      group,
      exitCurve: null,
      scupperCurve: null,
      triggerIris: () => {},
      update: () => {},
    };
  }

  // 1. Under-Cup Hydraulic Piston Head & Chrome Cylinder Barrel (visible beneath cup cutout!)
  const pistonMat = new THREE.MeshStandardMaterial({
    color: isShortcut ? '#fde047' : '#d4a347',
    emissive: isShortcut ? '#d97706' : '#1c1917',
    emissiveIntensity: isShortcut ? 0.45 : 0.12,
    roughness: 0.24,
    metalness: 0.85,
  });

  const cupRamGroup = new THREE.Group();
  cupRamGroup.position.set(cup.x, cup.y - 0.31, cup.z);

  const pistonHead = new THREE.Mesh(
    new THREE.CylinderGeometry(cup.radius * 0.93, cup.radius * 0.93, 0.065, 20),
    pistonMat
  );
  cupRamGroup.add(pistonHead);

  const pistonSeal = new THREE.Mesh(
    new THREE.TorusGeometry(cup.radius * 0.84, 0.025, 6, 18),
    chromeMat
  );
  pistonSeal.rotation.x = Math.PI / 2;
  pistonSeal.position.y = 0.025;
  cupRamGroup.add(pistonSeal);

  const underRod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.15, 12), chromeMat);
  underRod.position.y = -0.6;
  cupRamGroup.add(underRod);
  group.add(cupRamGroup);

  // Heavy Hydraulic Cylinder Barrel & Brass Mounting Flange below the deck
  const barrelMat = isShortcut ? goldMat : liftStyle === 'sightGlass' ? brassMat : copperMat;
  const underBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 1.18, 16), barrelMat);
  underBarrel.position.set(cup.x, cup.y - 0.98, cup.z);
  underBarrel.castShadow = true;
  group.add(underBarrel);

  const topFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.48, 0.14, 16), ironMat);
  topFlange.position.set(cup.x, cup.y - 0.41, cup.z);
  group.add(topFlange);

  // Front-facing Brass Pressure Gauge Dial under the cup rim (needle swings Green vs Red!)
  const gaugeGroup = new THREE.Group();
  gaugeGroup.position.set(cup.x - sideSign * 0.38, cup.y - 0.68, cup.z + 0.36);
  const gaugeBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.07, 16), brassMat);
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeGroup.add(gaugeBezel);

  const gaugeFaceMat = new THREE.MeshStandardMaterial({
    color: '#fefce8',
    emissive: '#fbbf24',
    emissiveIntensity: 0.2,
    roughness: 0.35,
  });
  const gaugeFace = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), gaugeFaceMat);
  gaugeFace.position.z = 0.038;
  gaugeGroup.add(gaugeFace);

  const needlePivot = new THREE.Group();
  needlePivot.position.z = 0.045;
  needlePivot.rotation.z = 0.75; // resting low-pressure left
  const needle = new THREE.Mesh(
    new THREE.BoxGeometry(0.026, 0.13, 0.015),
    new THREE.MeshBasicMaterial({ color: '#1e293b' })
  );
  needle.position.y = 0.05;
  needlePivot.add(needle);
  gaugeGroup.add(needlePivot);
  group.add(gaugeGroup);

  // 2. Vertical Cutaway Hydraulic Riser Column (tucked behind & flanking the cup, clear of all putts!)
  const colX = cup.x + sideSign * 0.84;
  const colZ = cup.z - 0.68;
  const colBotY = cup.y + 0.92;
  const colTopY = cup.y + 5.38;

  // Sub-deck curved hydraulic feed pipe linking under-cup cylinder up to the riser column base
  const feedCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(cup.x + sideSign * 0.32, cup.y - 0.92, cup.z - 0.18),
    new THREE.Vector3(colX, cup.y - 0.65, colZ - 0.15),
    new THREE.Vector3(colX, colBotY, colZ),
  ]);
  const feedPipe = new THREE.Mesh(new THREE.TubeGeometry(feedCurve, 14, 0.13, 10, false), copperMat);
  group.add(feedPipe);

  const riserSpineCurve = new THREE.LineCurve3(
    new THREE.Vector3(colX, colBotY, colZ),
    new THREE.Vector3(colX, colTopY, colZ)
  );

  let riserOuterMat = copperMat;
  let riserBandMat = brassMat;
  let sightGlowColor = '#38bdf8';
  if (isShortcut) {
    riserOuterMat = goldMat;
    riserBandMat = brassMat;
    sightGlowColor = '#fde047';
  } else if (liftStyle === 'sightGlass') {
    riserOuterMat = brassMat;
    riserBandMat = goldMat;
    sightGlowColor = '#38bdf8';
  } else if (liftStyle === 'gearLift') {
    riserOuterMat = goldMat;
    riserBandMat = copperMat;
    sightGlowColor = '#f59e0b';
  }

  const glassLinerMat = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    emissive: sightGlowColor,
    emissiveIntensity: 0.32,
    roughness: 0.25,
  });

  const riserCradle = buildCutawayRiserCradle(
    riserSpineCurve,
    0.29,
    20,
    12,
    riserOuterMat,
    glassLinerMat,
    riserBandMat,
    6
  );
  group.add(riserCradle);

  // If gearLift style, add vertical toothed brass rack along the side of the riser column!
  if (liftStyle === 'gearLift') {
    const rackH = colTopY - colBotY;
    const rackSpine = new THREE.Mesh(new THREE.BoxGeometry(0.08, rackH, 0.12), ironMat);
    rackSpine.position.set(colX + sideSign * 0.32, (colBotY + colTopY) * 0.5, colZ);
    group.add(rackSpine);
  }

  // Flared Brass Catcher Bell Funnel at bottom of overhead hydraulic riser column
  const catcherFunnel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.44, 0.3, 16, 1, true),
    riserBandMat
  );
  catcherFunnel.position.set(colX, colBotY - 0.08, colZ);
  group.add(catcherFunnel);

  // Animated Telescoping Chrome Hydraulic Carrier Piston inside the riser column!
  const riserCarrierGroup = new THREE.Group();
  riserCarrierGroup.position.set(colX, colBotY, colZ);

  const carrierCup = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.12, 14), pistonMat);
  riserCarrierGroup.add(carrierCup);

  const carrierGlowRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.23, 0.032, 6, 16),
    new THREE.MeshBasicMaterial({ color: sightGlowColor })
  );
  carrierGlowRing.rotation.x = Math.PI / 2;
  carrierGlowRing.position.y = 0.05;
  riserCarrierGroup.add(carrierGlowRing);

  // Telescoping chrome hydraulic ram rod extending down from carrierCup to colBotY - 0.6
  const riserRod = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.0, 10), chromeMat);
  riserRod.position.y = -0.5;
  group.add(riserRod);
  riserRod.position.set(colX, colBotY - 0.35, colZ);
  riserRod.scale.y = 0.7;

  group.add(riserCarrierGroup);

  // Full upward hydraulic launch curve:
  // Under-cup hydraulic ram punches ball up -> arcs into riser catcher funnel -> shoots straight UP to next floor!
  const exitCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(cup.x, cup.y - 0.14, cup.z),
    new THREE.Vector3(cup.x + sideSign * 0.24, cup.y + 0.56, cup.z - 0.22),
    new THREE.Vector3(colX, colBotY + 0.12, colZ),
    new THREE.Vector3(colX, cup.y + 2.35, colZ),
    new THREE.Vector3(colX, cup.y + 3.85, colZ),
    new THREE.Vector3(colX, colTopY, colZ),
  ]);

  // 3. "Par or Die" Over-Par Steam-Blowoff / Cuckoo Reject Horn out the clock cabinet side!
  let scupperCurve = null;
  let blowoffFlap = null;
  if (!isShortcut) {
    const blowY = cup.y - 0.34;
    const mouthX = hullSideX + sideSign * 0.38;
    const pipeStart = new THREE.Vector3(cup.x + sideSign * 0.3, blowY, cup.z);
    const pipeMid = new THREE.Vector3((cup.x + mouthX) * 0.5, blowY + 0.06, cup.z + 0.16);
    const pipeMouth = new THREE.Vector3(mouthX, blowY + 0.14, cup.z + 0.24);

    const pipeBuildCurve = new THREE.QuadraticBezierCurve3(pipeStart, pipeMid, pipeMouth);
    const blowPipe = new THREE.Mesh(
      new THREE.TubeGeometry(pipeBuildCurve, 14, 0.21, 10, false),
      ironMat
    );
    blowPipe.castShadow = true;
    group.add(blowPipe);

    // Flared Brass Steam-Whistle Blowoff Horn & Crimson Pressure Relief Clapper
    const hornGroup = new THREE.Group();
    hornGroup.position.copy(pipeMouth);
    hornGroup.rotation.z = -sideSign * (Math.PI * 0.5 - 0.12);

    const hornBell = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.21, 0.28, 14), brassMat);
    hornGroup.add(hornBell);

    const redBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.035, 6, 14),
      new THREE.MeshStandardMaterial({ color: '#dc2626', roughness: 0.4 })
    );
    redBand.rotation.x = Math.PI / 2;
    redBand.position.y = 0.04;
    hornGroup.add(redBand);

    blowoffFlap = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.045, 12), goldMat);
    blowoffFlap.position.set(0, 0.16, 0);
    hornGroup.add(blowoffFlap);
    group.add(hornGroup);

    scupperCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cup.x, cup.y - 0.14, cup.z),
      pipeStart,
      pipeMouth,
      new THREE.Vector3(mouthX + sideSign * 1.75, blowY + 0.65, cup.z + 0.48),
      new THREE.Vector3(mouthX + sideSign * 3.5, blowY - 1.75, cup.z + 0.78),
    ]);
  }

  let liftMode = 'idle'; // 'idle' | 'open' | 'reject'
  let liftElapsed = 0;
  let isPowered = false;
  const LIFT_DURATION = 1.16;

  const setPowered = (powered) => {
    isPowered = Boolean(powered);
  };

  const triggerIris = (mode = 'open') => {
    liftMode = mode;
    liftElapsed = 0;
    if (mode === 'reject') {
      pistonMat.color.set('#ef4444');
      pistonMat.emissive.set('#dc2626');
      pistonMat.emissiveIntensity = 1.15;
      gaugeFaceMat.emissive.set('#ef4444');
      gaugeFaceMat.emissiveIntensity = 0.9;
    } else if (mode === 'open') {
      pistonMat.emissive.set('#10b981');
      pistonMat.emissiveIntensity = 0.7;
      gaugeFaceMat.emissive.set('#10b981');
      gaugeFaceMat.emissiveIntensity = 0.75;
    }
  };

  const update = (realTime, dt = 0.016) => {
    if (liftMode === 'open') {
      liftElapsed = Math.min(LIFT_DURATION, liftElapsed + dt);
      const u = liftElapsed / LIFT_DURATION;
      const eased = u * u * (2.2 - 1.2 * u);

      // Swing pressure gauge needle to green high-pressure right
      needlePivot.rotation.z += (-0.85 - needlePivot.rotation.z) * Math.min(1, dt * 12);

      // 1) Under-cup hydraulic ram punches sharply UP during first 24% of cycle, then holds proud
      const punchU = Math.min(1, u / 0.22);
      const punchEase = 1 - Math.pow(1 - punchU, 3);
      cupRamGroup.position.y = cup.y - 0.31 + punchEase * 0.37;

      // 2) Riser column hydraulic carrier locks underneath the ball from u = 0.22 -> 1.0 and drives it straight UP!
      const ballPt = exitCurve.getPointAt(Math.min(1, Math.max(0, eased)));
      const carrierY = u < 0.2 ? colBotY : Math.max(colBotY, ballPt.y - 0.24);
      riserCarrierGroup.position.y = carrierY;

      const rodSpan = Math.max(0.5, carrierY - (colBotY - 0.55));
      riserRod.scale.y = rodSpan;
      riserRod.position.set(colX, carrierY - rodSpan * 0.5, colZ);
    } else if (liftMode === 'reject') {
      liftElapsed = Math.min(1.15, liftElapsed + dt);
      const u = liftElapsed / 1.15;
      // Needle slams into red danger zone & shakes
      needlePivot.rotation.z = -1.1 + Math.sin(realTime * 45) * 0.12;
      cupRamGroup.position.y =
        cup.y - 0.31 + Math.sin(u * Math.PI * 8) * 0.045 * (1 - u);
      if (blowoffFlap) {
        const openFlap = u > 0.18 ? Math.min(1, (u - 0.18) * 5.0) : 0;
        blowoffFlap.rotation.x = openFlap * 1.42;
      }
    } else {
      // Gentle idle pressure gauge needle breathing (pressurizes slightly when current floor's clock part starts!)
      const restNeedle = isPowered ? 0.28 : 0.72;
      needlePivot.rotation.z += (restNeedle + Math.sin(realTime * 2.4) * 0.06 - needlePivot.rotation.z) * Math.min(1, dt * 8);
      const targetGlass = isPowered ? 0.58 : 0.18;
      glassLinerMat.emissiveIntensity += (targetGlass - glassLinerMat.emissiveIntensity) * Math.min(1, dt * 6);
    }
  };

  return { group, exitCurve, scupperCurve, triggerIris, setPowered, update };
}

/**
 * Build Arrival Hydraulic Elevator Assembly (Holes 2..18 & Shortcut Tees):
 * - Cutaway hydraulic shaft beneath the clock floor beside & behind the tee
 * - Brass iris floor collar opens, telescoping chrome hydraulic plunger pushes the ball UP from below,
 *   tilts its brass shoe to hop the ball onto the tee mat, then retracts flush into the floor!
 */
export function buildArrivalHydraulicLiftAssembly(tee, liftStyle = 'hydraulicRam', opts = {}, mats = {}) {
  const group = new THREE.Group();
  const isShortcut = Boolean(opts.isShortcut);
  const shaft = getArrivalLiftShaftOffset(tee, opts);
  const { sideSign, x: shaftX, z: shaftZ } = shaft;
  const teeY = tee.y ?? 0;

  const brassMat = mats.brass || mats.gold;
  const goldMat = mats.gold;
  const copperMat = mats.copper || brassMat;
  const ironMat = mats.castIron || mats.iron;
  const chromeMat =
    mats.steampunkWallCap ||
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.16, metalness: 0.92 });

  const outerMat = isShortcut ? goldMat : liftStyle === 'sightGlass' ? brassMat : copperMat;
  const bandMat = isShortcut ? brassMat : goldMat;
  const glowColor = isShortcut ? '#fde047' : '#38bdf8';

  // 1. Sub-Floor Cutaway Hydraulic Riser Tube coming UP from the clock level below (teeY - 3.6 -> teeY - 0.04)
  const subCurve = new THREE.LineCurve3(
    new THREE.Vector3(shaftX, teeY - 3.6, shaftZ),
    new THREE.Vector3(shaftX, teeY - 0.04, shaftZ)
  );
  const linerMat = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    emissive: glowColor,
    emissiveIntensity: 0.28,
    roughness: 0.3,
  });
  const subCradle = buildCutawayRiserCradle(subCurve, 0.31, 14, 12, outerMat, linerMat, bandMat, 4);
  group.add(subCradle);

  // 2. Flush Brass Floor Collar & Sliding Iris Hatch Leaves at deck level
  const collarRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.41, 0.055, 8, 22),
    isShortcut ? goldMat : brassMat
  );
  collarRim.rotation.x = Math.PI / 2;
  collarRim.position.set(shaftX, teeY + 0.024, shaftZ);
  group.add(collarRim);

  // Small brass guide lip pointing from shaft collar toward the tee pad
  const guideLip = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.025, 0.26), bandMat);
  guideLip.position.set(shaftX - sideSign * 0.34, teeY + 0.014, shaftZ - 0.08);
  guideLip.rotation.y = sideSign * 0.24;
  group.add(guideLip);

  const hatchMat = new THREE.MeshStandardMaterial({
    color: isShortcut ? '#fbbf24' : '#b48234',
    roughness: 0.32,
    metalness: 0.8,
  });
  const leftLeaf = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 0.032, 14, 1, false, 0, Math.PI),
    hatchMat
  );
  leftLeaf.position.set(shaftX, teeY + 0.014, shaftZ);
  const rightLeaf = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 0.032, 14, 1, false, Math.PI, Math.PI),
    hatchMat
  );
  rightLeaf.position.set(shaftX, teeY + 0.014, shaftZ);
  group.add(leftLeaf, rightLeaf);

  // 3. Telescoping Hydraulic Plunger & Tilting Brass Ball Cradle
  const plungerGroup = new THREE.Group();
  plungerGroup.position.set(shaftX, teeY - 0.04, shaftZ);

  const cradleShoe = new THREE.Group();
  const shoeDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.23, 0.08, 16), bandMat);
  cradleShoe.add(shoeDisc);
  const shoeRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.03, 6, 16, Math.PI * 1.3),
    isShortcut ? goldMat : copperMat
  );
  shoeRim.rotation.x = Math.PI / 2;
  shoeRim.rotation.z = sideSign > 0 ? -Math.PI * 0.65 : Math.PI * 0.35;
  shoeRim.position.y = 0.05;
  cradleShoe.add(shoeRim);
  plungerGroup.add(cradleShoe);
  group.add(plungerGroup);

  const plungerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.105, 1.0, 12), chromeMat);
  plungerRod.position.set(shaftX, teeY - 1.8, shaftZ);
  plungerRod.scale.y = 3.4;
  group.add(plungerRod);

  // Ball path: pushed straight UP from below the floor -> peaks at teeY + 0.62 -> hops cleanly onto tee center!
  const arrivalCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(shaftX, teeY - 2.9, shaftZ),
    new THREE.Vector3(shaftX, teeY - 1.3, shaftZ),
    new THREE.Vector3(shaftX, teeY + 0.15, shaftZ),
    new THREE.Vector3(shaftX - sideSign * 0.06, teeY + 0.62, shaftZ - 0.04),
    new THREE.Vector3(tee.x + sideSign * 0.36, teeY + 0.44, tee.z + 0.09),
    new THREE.Vector3(tee.x, teeY + 0.19, tee.z),
  ]);

  let arrActive = false;
  let arrElapsed = 0;
  const ARR_DURATION = 0.85;

  const triggerArrival = () => {
    arrActive = true;
    arrElapsed = 0;
  };

  const update = (realTime, dt = 0.016) => {
    if (!arrActive) {
      leftLeaf.position.z = shaftZ;
      rightLeaf.position.z = shaftZ;
      plungerGroup.position.y = teeY - 0.05;
      cradleShoe.rotation.z = 0;
      plungerRod.scale.y = 3.4;
      plungerRod.position.y = teeY - 1.75;
      return;
    }

    arrElapsed += dt;
    const u = Math.min(1.25, arrElapsed / ARR_DURATION);

    // Hatch leaves open quickly at start, close cleanly after plunger retracts (u > 0.92)
    let hatchOpen = 0;
    if (u < 0.14) {
      hatchOpen = u / 0.14;
    } else if (u < 0.88) {
      hatchOpen = 1;
    } else if (u < 1.18) {
      hatchOpen = 1 - (u - 0.88) / 0.3;
    }
    leftLeaf.position.z = shaftZ - hatchOpen * 0.34;
    rightLeaf.position.z = shaftZ + hatchOpen * 0.34;

    // Hydraulic plunger rises directly under the ball (u: 0 -> 0.62), tilts to launch ball onto tee, then retracts!
    let plungerY = teeY - 0.05;
    let tilt = 0;
    if (u <= 0.62) {
      const ballPt = arrivalCurve.getPointAt(Math.min(0.62, Math.max(0, u)));
      plungerY = ballPt.y - 0.21;
      if (u > 0.48) {
        tilt = ((u - 0.48) / 0.14) * sideSign * 0.46;
      }
    } else if (u <= 1.15) {
      const r = (u - 0.62) / 0.53;
      const easeR = r * r * (3 - 2 * r);
      plungerY = teeY + 0.41 + (teeY - 0.05 - (teeY + 0.41)) * easeR;
      tilt = (1 - Math.min(1, r * 2.2)) * sideSign * 0.46;
    } else {
      arrActive = false;
    }

    plungerGroup.position.y = plungerY;
    cradleShoe.rotation.z = tilt;

    const rodBot = teeY - 3.55;
    const rodLen = Math.max(0.3, plungerY - rodBot);
    plungerRod.scale.y = rodLen;
    plungerRod.position.set(shaftX, rodBot + rodLen * 0.5, shaftZ);
  };

  return { group, arrivalCurve, triggerArrival, update };
}

/**
 * Horological Contraption 1: Stepping "Tick-Tock" Anchor Escapement (mover.kind === 'escapement')
 * Rocks in discrete rhythmic clock beats with a ruby pivot jewel and overhead toothed escape wheel!
 */
export function buildEscapementMover(m, mats) {
  const root = new THREE.Group();
  root.position.set(m.x, m.y, m.z);

  const brassMat = mats.brass || mats.gold;
  const goldMat = mats.gold;
  const ironMat = mats.castIron || mats.iron;
  const copperMat = mats.copper || brassMat;
  const h = m.h ?? 0.54;
  const len = m.len ?? 1.65;
  const thick = m.thick ?? 0.24;

  const rubyMat = new THREE.MeshStandardMaterial({
    color: '#f43f5e',
    emissive: '#e11d48',
    emissiveIntensity: 1.25,
    roughness: 0.12,
    metalness: 0.2,
  });

  // Fixed horological brass base collar & ruby chaton
  const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.06, 16), copperMat);
  basePlate.position.y = 0.03;
  root.add(basePlate);

  // Skeletonized overhead Escape Wheel Bridge framing the ticking escape wheel above the ball!
  const bridgeGroup = new THREE.Group();
  for (const sx of [-0.55, 0.55]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 1.52, 8), brassMat);
    leg.position.set(sx, 0.76, -0.22);
    leg.rotation.z = -sx * 0.16;
    bridgeGroup.add(leg);
  }
  const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.1, 0.14), brassMat);
  bridgeBar.position.set(0, 1.5, -0.22);
  bridgeGroup.add(bridgeBar);

  const topRuby = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), rubyMat);
  topRuby.position.set(0, 1.62, -0.22);
  bridgeGroup.add(topRuby);

  const escapeWheel = makeClockGearMesh(0.68, 0.09, 15, goldMat, copperMat);
  escapeWheel.rotation.x = Math.PI / 2;
  escapeWheel.position.set(0, 1.48, -0.1);
  bridgeGroup.add(escapeWheel);
  root.add(bridgeGroup);

  // Stepping Anchor Rocker Pivot (matches physics 2D bar angle!)
  const anchorPivot = new THREE.Group();
  root.add(anchorPivot);

  const hubSpindle = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.3, h + 0.24, 16), ironMat);
  hubSpindle.position.y = (h + 0.24) * 0.5;
  hubSpindle.castShadow = true;
  anchorPivot.add(hubSpindle);

  const hubRuby = new THREE.Mesh(new THREE.OctahedronGeometry(0.17, 0), rubyMat);
  hubRuby.position.y = h + 0.36;
  anchorPivot.add(hubRuby);

  // Sweeping Brass Anchor Bar + Blued-Steel Pallet Stones at both tips
  const anchorBar = new THREE.Mesh(new THREE.BoxGeometry(len * 2, h * 0.74, thick), brassMat);
  anchorBar.position.y = h * 0.45;
  anchorBar.castShadow = true;
  anchorBar.receiveShadow = true;
  anchorPivot.add(anchorBar);

  const goldSpine = new THREE.Mesh(
    new THREE.BoxGeometry(len * 1.88, h * 0.24, thick + 0.045),
    goldMat
  );
  goldSpine.position.y = h * 0.68;
  anchorPivot.add(goldSpine);

  const steelMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 0.35,
    roughness: 0.2,
    metalness: 0.85,
  });
  for (const side of [-1, 1]) {
    const pallet = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, h * 0.86, thick + 0.08),
      steelMat
    );
    pallet.position.set(side * (len - 0.1), h * 0.46, 0);
    pallet.rotation.y = side * 0.22;
    pallet.castShadow = true;
    anchorPivot.add(pallet);
  }

  const updateEscapement = (st, isFrozen) => {
    if (!isFrozen && st) {
      anchorPivot.rotation.y = -st.angle;
      // Escape wheel advances step-by-step with every tick-tock beat!
      escapeWheel.rotation.y = (st.stepCount ?? 0) * ((Math.PI * 2) / 15) + st.angle * 0.22;
    }
  };

  return { root, anchorPivot, updateEscapement };
}

/**
 * Horological Contraption 2: Spring-Loaded Cuckoo / Chime Automaton Striker (mover.kind === 'cuckooHammer')
 * Miniature Victorian Cuckoo Clock chalet box whose double doors fling open as a brass cuckoo striker punches out!
 */
export function buildCuckooHammerMover(m, mats) {
  const group = new THREE.Group();
  const h = m.h ?? 0.56;
  const w = m.w ?? 0.72;
  const d = m.d ?? 0.8;
  const dirX = m.dirX ?? 1;
  const dirZ = m.dirZ ?? 0;
  const angle = Math.atan2(dirX, dirZ);

  const walnutMat = mats.walnutDark || new THREE.MeshStandardMaterial({ color: '#3b1f14', roughness: 0.72 });
  const brassMat = mats.brass || mats.gold;
  const goldMat = mats.gold;
  const copperMat = mats.copper || brassMat;
  const chromeMat =
    mats.steampunkWallCap ||
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.18, metalness: 0.9 });

  // Static Cuckoo Clock Chalet Housing mounted just behind base position
  const chalet = new THREE.Group();
  chalet.position.set(m.x - dirX * 0.48, m.y, m.z - dirZ * 0.48);
  chalet.rotation.y = angle;

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(d * 1.25, h * 2.15, 0.78), walnutMat);
  cabin.position.y = h * 1.08;
  cabin.castShadow = true;
  chalet.add(cabin);

  // Pitched chalet gable roof
  for (const side of [-1, 1]) {
    const eave = new THREE.Mesh(new THREE.BoxGeometry(d * 0.95, 0.1, 0.94), copperMat);
    eave.position.set(side * d * 0.36, h * 2.24, 0.02);
    eave.rotation.z = -side * 0.52;
    eave.castShadow = true;
    chalet.add(eave);
  }

  // Mini decorative clock dial on upper chalet gable
  const miniDial = new THREE.Mesh(
    new THREE.CircleGeometry(0.19, 14),
    new THREE.MeshStandardMaterial({ color: '#fef3c7', emissive: '#f59e0b', emissiveIntensity: 0.35 })
  );
  miniDial.position.set(0, h * 1.72, 0.4);
  chalet.add(miniDial);

  // Twin hinged brass cuckoo doors that swing wide when punching!
  const leftDoorPivot = new THREE.Group();
  leftDoorPivot.position.set(-d * 0.36, h * 0.68, 0.4);
  const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(d * 0.36, h * 1.02, 0.05), brassMat);
  leftDoor.position.x = d * 0.18;
  leftDoorPivot.add(leftDoor);
  chalet.add(leftDoorPivot);

  const rightDoorPivot = new THREE.Group();
  rightDoorPivot.position.set(d * 0.36, h * 0.68, 0.4);
  const rightDoor = new THREE.Mesh(new THREE.BoxGeometry(d * 0.36, h * 1.02, 0.05), brassMat);
  rightDoor.position.x = -d * 0.18;
  rightDoorPivot.add(rightDoor);
  chalet.add(rightDoorPivot);

  group.add(chalet);

  // Moving Brass Cuckoo Automaton / Striker Ram (ramGroup)
  const ramGroup = new THREE.Group();
  ramGroup.position.set(m.x, m.y, m.z);

  const oriented = new THREE.Group();
  oriented.rotation.y = angle;
  ramGroup.add(oriented);

  // Brass mechanical cuckoo body + glowing amber eyes + golden beak & flapping wings!
  const birdBody = new THREE.Mesh(new THREE.BoxGeometry(w * 0.84, h * 0.78, d * 0.88), brassMat);
  birdBody.position.y = h * 0.5;
  birdBody.castShadow = true;
  oriented.add(birdBody);

  const breastPlate = new THREE.Mesh(new THREE.BoxGeometry(w * 0.9, h * 0.36, d * 0.4), copperMat);
  breastPlate.position.set(0, h * 0.45, d * 0.26);
  oriented.add(breastPlate);

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.34, 4), goldMat);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, h * 0.6, d * 0.58);
  oriented.add(beak);

  const eyeMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
  for (const sx of [-0.18, 0.18]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), eyeMat);
    eye.position.set(sx, h * 0.74, d * 0.42);
    oriented.add(eye);
  }

  const leftWing = new THREE.Mesh(new THREE.BoxGeometry(0.1, h * 0.44, d * 0.62), goldMat);
  leftWing.position.set(-w * 0.48, h * 0.58, 0);
  oriented.add(leftWing);

  const rightWing = new THREE.Mesh(new THREE.BoxGeometry(0.1, h * 0.44, d * 0.62), goldMat);
  rightWing.position.set(w * 0.48, h * 0.58, 0);
  oriented.add(rightWing);

  // Chrome scissor/slide beam extending back into the cuckoo chalet
  const rodLen = (m.strokeLen ?? 2.4) + 0.45;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, rodLen, 10), chromeMat);
  rod.rotation.x = Math.PI / 2;
  rod.position.set(0, h * 0.45, -rodLen * 0.5);
  oriented.add(rod);

  group.add(ramGroup);

  const updateCuckooFx = (ext, punching) => {
    const doorOpen = Math.min(1, ext * 3.5 + (punching ? 0.5 : 0));
    leftDoorPivot.rotation.y = -doorOpen * 1.95;
    rightDoorPivot.rotation.y = doorOpen * 1.95;
    const flap = ext > 0.15 ? Math.sin(ext * Math.PI * 3) * 0.45 + 0.25 : 0;
    leftWing.rotation.z = flap;
    rightWing.rotation.z = -flap;
  };

  return { group, ramGroup, updateCuckooFx };
}

/**
 * Horological Contraption 3: Mid-Hole Pressurized Hydraulic Elevator Pad (surf.hydraulicLift)
 * Smoothly pumps a turf-inlaid brass platform up and down between lowY and highY on a chrome hydraulic ram!
 */
export function buildHydraulicPadVisual(surf, evalPadFn, mats) {
  const group = new THREE.Group();
  const lift = surf.hydraulicLift;
  const lowY = lift.lowY ?? surf.y0 ?? 0;
  const highY = lift.highY ?? lowY + 0.9;
  const brassMat = mats.brass || mats.gold;
  const copperMat = mats.copper || brassMat;
  const ironMat = mats.castIron || mats.iron;
  const chromeMat =
    mats.steampunkWallCap ||
    new THREE.MeshStandardMaterial({ color: '#e2e8f0', roughness: 0.16, metalness: 0.92 });

  // 1. Fixed Hydraulic Cylinder Base Housing anchored below lowY
  const baseDepth = 1.25;
  const baseBarrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.54, baseDepth, 16),
    copperMat
  );
  baseBarrel.position.set(surf.x, lowY - 0.22 - baseDepth * 0.5, surf.z);
  baseBarrel.castShadow = true;
  group.add(baseBarrel);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.52, 0.14, 16), ironMat);
  collar.position.set(surf.x, lowY - 0.22, surf.z);
  group.add(collar);

  // 4 slender vertical brass corner guide stanchions below the deck
  for (const sx of [-surf.w * 0.38, surf.w * 0.38]) {
    for (const sz of [-surf.d * 0.38, surf.d * 0.38]) {
      const guideH = highY - lowY + 0.9;
      const guide = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, guideH, 8), ironMat);
      guide.position.set(surf.x + sx, lowY - 0.55 + guideH * 0.5, surf.z + sz);
      group.add(guide);
    }
  }

  // 2. Telescoping Central Chrome Hydraulic Ram
  const ramRod = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 1.0, 14), chromeMat);
  ramRod.castShadow = true;
  group.add(ramRod);

  // 3. Moving Platform Deck (Brass bevel frame + green turf pad + glowing pressure indicator trim)
  const deckGroup = new THREE.Group();
  deckGroup.position.set(surf.x, lowY, surf.z);

  const frameThick = 0.22;
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(surf.w + 0.08, frameThick, surf.d + 0.08),
    brassMat
  );
  frame.position.y = -frameThick * 0.5 - 0.01;
  frame.castShadow = true;
  frame.receiveShadow = true;
  deckGroup.add(frame);

  const turfMat = (mats.steampunkGreen || mats.green).clone();
  if (turfMat.map) {
    turfMat.map = turfMat.map.clone();
    turfMat.map.repeat.set(surf.w / 3.2, surf.d / 3.2);
    turfMat.map.needsUpdate = true;
  }
  const topPad = new THREE.Mesh(new THREE.BoxGeometry(surf.w, 0.06, surf.d), turfMat);
  topPad.position.y = -0.03;
  topPad.receiveShadow = true;
  deckGroup.add(topPad);

  const statusMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 0.75,
    roughness: 0.2,
  });
  const statusRing = new THREE.Mesh(
    new THREE.BoxGeometry(surf.w + 0.11, 0.045, surf.d + 0.11),
    statusMat
  );
  statusRing.position.y = -0.09;
  deckGroup.add(statusRing);

  group.add(deckGroup);

  const update = (courseTime, isActive = true, activatedAt = 0) => {
    if (!isActive) {
      deckGroup.position.y = lowY;
      const rodBot = lowY - 0.95;
      const rodTop = lowY - 0.18;
      const rodLen = Math.max(0.25, rodTop - rodBot);
      ramRod.scale.y = rodLen;
      ramRod.position.set(surf.x, rodBot + rodLen * 0.5, surf.z);
      statusMat.color.set('#d97706');
      statusMat.emissive.set('#b45309');
      statusMat.emissiveIntensity = 0.32 + 0.16 * Math.sin(courseTime * 3.5);
      return;
    }

    const st = evalPadFn(lift, Math.max(0, courseTime - activatedAt));
    const curY = st.y;
    deckGroup.position.y = curY;

    const rodBot = lowY - 0.95;
    const rodTop = curY - 0.18;
    const rodLen = Math.max(0.25, rodTop - rodBot);
    ramRod.scale.y = rodLen;
    ramRod.position.set(surf.x, rodBot + rodLen * 0.5, surf.z);

    // Glow emerald at top/bottom dwell so player sees when it's docked, cyan while pumping!
    statusMat.emissiveIntensity = 0.75;
    if (Math.abs(st.vy) < 0.04) {
      statusMat.color.set('#34d399');
      statusMat.emissive.set('#059669');
    } else {
      statusMat.color.set('#38bdf8');
      statusMat.emissive.set('#0284c7');
    }
  };

  update(0, !lift.activateGateId, 0);
  return { group, update };
}

/**
 * Cute Wind-Up Brass Tick-Bot Automaton (Steampunk counterpart to below-deck Mini-Pirates!)
 * Features rolling gear-wheels, copper dome chassis, glowing amber optical lenses & spinning golden wind-up key!
 */
export function buildClockworkAutomaton(variant = 0) {
  const group = new THREE.Group();
  const bodyPivot = new THREE.Group();
  group.add(bodyPivot);

  const brassMat = new THREE.MeshStandardMaterial({
    color: variant % 2 === 0 ? '#d4a347' : '#b87333',
    roughness: 0.32,
    metalness: 0.82,
  });
  const copperMat = new THREE.MeshStandardMaterial({
    color: variant % 2 === 0 ? '#b8623b' : '#92400e',
    roughness: 0.38,
    metalness: 0.76,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: '#27272a',
    roughness: 0.52,
    metalness: 0.75,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#facc15',
    roughness: 0.22,
    metalness: 0.88,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: '#f59e0b',
    emissiveIntensity: 1.4,
    roughness: 0.15,
  });

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.32, 18),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.28, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.014;
  group.add(shadow);

  const warnRingMat = new THREE.MeshBasicMaterial({
    color: '#fbbf24',
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const warnRing = new THREE.Mesh(new THREE.RingGeometry(0.38, 0.52, 24), warnRingMat);
  warnRing.rotation.x = -Math.PI / 2;
  warnRing.position.y = 0.028;
  warnRing.visible = false;
  group.add(warnRing);

  // Twin rolling brass gear-wheels
  const wheelGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const leftWheel = new THREE.Mesh(wheelGeo, ironMat);
  leftWheel.position.set(-0.19, 0.11, 0);
  bodyPivot.add(leftWheel);
  const rightWheel = new THREE.Mesh(wheelGeo, ironMat);
  rightWheel.position.set(0.19, 0.11, 0);
  bodyPivot.add(rightWheel);

  // Round riveted brass/copper boiler belly
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), brassMat);
  torso.position.y = 0.34;
  torso.castShadow = true;
  bodyPivot.add(torso);

  const waistBand = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.032, 7, 18), ironMat);
  waistBand.rotation.x = Math.PI / 2;
  waistBand.position.y = 0.32;
  bodyPivot.add(waistBand);

  // Domed copper head + glowing optical-lens eyes + bobbing brass antenna
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), copperMat);
  head.position.set(0, 0.59, 0.02);
  head.castShadow = true;
  bodyPivot.add(head);

  for (const sx of [-0.085, 0.085]) {
    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 10), goldMat);
    bezel.rotation.x = Math.PI / 2;
    bezel.position.set(sx, 0.6, 0.18);
    bodyPivot.add(bezel);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), eyeMat);
    lens.position.set(sx, 0.6, 0.2);
    bodyPivot.add(lens);
  }

  const antennaStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.18, 6), goldMat);
  antennaStem.position.set(0, 0.83, 0.02);
  bodyPivot.add(antennaStem);
  const antennaBulb = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), eyeMat);
  antennaBulb.position.set(0, 0.93, 0.02);
  bodyPivot.add(antennaBulb);

  // Little pincer-clamp arms
  const armGeo = new THREE.BoxGeometry(0.08, 0.18, 0.14);
  const leftArm = new THREE.Mesh(armGeo, copperMat);
  leftArm.position.set(-0.29, 0.37, 0.06);
  bodyPivot.add(leftArm);
  const rightArm = new THREE.Mesh(armGeo, copperMat);
  rightArm.position.set(0.29, 0.37, 0.06);
  bodyPivot.add(rightArm);

  // Iconic Spinning Golden Wind-Up Key on its back (-Z)!
  const keyGroup = new THREE.Group();
  keyGroup.position.set(0, 0.4, -0.26);
  const keyShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.18, 8), goldMat);
  keyShaft.rotation.x = Math.PI / 2;
  keyShaft.position.z = -0.06;
  keyGroup.add(keyShaft);
  for (const side of [-1, 1]) {
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.024, 6, 14), goldMat);
    bow.position.set(side * 0.085, 0, -0.16);
    keyGroup.add(bow);
  }
  bodyPivot.add(keyGroup);

  let knockedElapsed = 0;
  let removed = false;

  group.userData.sync = (state, realTime, dt = 0.016) => {
    if (removed) return;

    if (state.state === 'knocked') {
      warnRing.visible = false;
      knockedElapsed += dt;
      const fallU = Math.min(1, knockedElapsed / 0.24);
      bodyPivot.rotation.x = -fallU * (Math.PI * 0.52);
      bodyPivot.rotation.z = fallU * 0.38;
      bodyPivot.position.y = Math.sin(fallU * Math.PI) * 0.28;
      keyGroup.rotation.z += dt * 28;
      if (knockedElapsed > 0.34) {
        const vanishU = Math.min(1, (knockedElapsed - 0.34) / 0.26);
        group.scale.setScalar(Math.max(0.001, 1 - vanishU * vanishU));
        if (vanishU >= 1) {
          removed = true;
          group.visible = false;
          if (group.parent) group.parent.remove(group);
        }
      }
      return;
    }

    group.position.set(state.x, state.y, state.z);
    group.rotation.y = state.yaw;

    const moving = (state.curSpeed ?? state.speed ?? 0) > 0.06;
    const keySpeed = state.chasing ? 14.0 : 4.5;
    keyGroup.rotation.z = realTime * keySpeed + variant;

    if (moving) {
      leftWheel.rotation.x = realTime * 12;
      rightWheel.rotation.x = realTime * 12;
    }

    const windup = state.grabWindup || 0;
    if (state.throwAnim > 0) {
      warnRing.visible = false;
      const fling = Math.sin((state.throwAnim / 0.55) * Math.PI);
      bodyPivot.position.y = fling * 0.22;
      bodyPivot.rotation.x = -fling * 0.28;
      leftArm.position.y = 0.37 + fling * 0.22;
      rightArm.position.y = 0.37 + fling * 0.22;
    } else if (windup > 0) {
      const frac = Math.min(1, windup / (state.grabWindupMax || 0.62));
      warnRing.visible = true;
      warnRing.scale.setScalar(0.85 + frac * 0.55 + Math.sin(realTime * 28) * 0.06);
      warnRingMat.color.set(frac > 0.5 ? '#ef4444' : '#fbbf24');
      warnRingMat.opacity = 0.65 + 0.3 * Math.abs(Math.sin(realTime * 22));
      bodyPivot.rotation.z = Math.sin(realTime * 46) * 0.14;
      eyeMat.emissive.set('#ef4444');
    } else {
      warnRing.visible = false;
      eyeMat.emissive.set('#f59e0b');
      const jitter = moving ? Math.sin(realTime * (state.chasing ? 18 : 9) + variant) : 0;
      bodyPivot.position.y = Math.abs(jitter) * 0.04;
      bodyPivot.rotation.z = jitter * 0.08;
      bodyPivot.rotation.x = state.chasing ? 0.1 : 0;
      leftArm.position.y = 0.37;
      rightArm.position.y = 0.37;
    }
  };

  return group;
}

/**
 * Build Giant Victorian Clockmaker's Parlor Floorboards (& Lower Grandfather Clock Hood when high aloft!)
 * Gives immediate vertical scale from 0m at the Plinth Feet up to +64m at the Finial Crown!
 */
function buildParlorFloorBelow(dropY, showLowerClockBody, mats) {
  const group = new THREE.Group();

  // Giant warm quarter-sawn oak parlor floorboards stretching beneath the Grandfather Clock
  const floorMat =
    mats.parlorOakFloor ||
    new THREE.MeshStandardMaterial({ color: '#58341f', roughness: 0.74, metalness: 0.06 });

  const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.position.y = dropY;
  floorMesh.receiveShadow = true;
  group.add(floorMesh);

  // Ornate burgundy & gold Victorian woven parlor rug framing the Grandfather Clock feet (sized so rich oak floorboards show around it!)
  const rugGroup = new THREE.Group();
  rugGroup.position.set(0, dropY + 0.03, 0);
  const outerRug = new THREE.Mesh(
    new THREE.PlaneGeometry(23, 31),
    new THREE.MeshStandardMaterial({ color: '#6b1818', roughness: 0.92 })
  );
  outerRug.rotation.x = -Math.PI / 2;
  outerRug.receiveShadow = true;
  rugGroup.add(outerRug);

  const rugTrimMat = new THREE.MeshStandardMaterial({ color: '#c88a1e', roughness: 0.78 });
  for (const [rw, rd, ry] of [
    [21.6, 29.6, 0.008],
    [20.4, 28.4, 0.014],
  ]) {
    const innerMat =
      ry > 0.01
        ? new THREE.MeshStandardMaterial({ color: '#581316', roughness: 0.92 })
        : rugTrimMat;
    const layer = new THREE.Mesh(new THREE.PlaneGeometry(rw, rd), innerMat);
    layer.rotation.x = -Math.PI / 2;
    layer.position.y = ry;
    layer.receiveShadow = true;
    rugGroup.add(layer);
  }

  const goldBorder = new THREE.Mesh(new THREE.RingGeometry(8.2, 8.9, 32), rugTrimMat);
  goldBorder.rotation.x = -Math.PI / 2;
  goldBorder.position.y = 0.02;
  rugGroup.add(goldBorder);
  group.add(rugGroup);

  // For Zone 6 (Belfry & Finial Crown, +57m..+64m), render the perspective-scaled Grandfather Clock Hood & Waist below!
  let distantHands = null;
  if (showLowerClockBody) {
    const mahogany =
      mats.mahogany || new THREE.MeshStandardMaterial({ color: '#3b1f14', roughness: 0.72 });
    const brassMat = mats.brass || mats.gold;
    const clockBody = new THREE.Group();
    clockBody.position.set(0, dropY, -1.0);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(15.5, 3.2, 11.5), mahogany);
    plinth.position.y = 1.6;
    clockBody.add(plinth);

    const waist = new THREE.Mesh(new THREE.BoxGeometry(12.2, 7.6, 9.2), mahogany);
    waist.position.y = 7.0;
    clockBody.add(waist);

    const hood = new THREE.Mesh(new THREE.BoxGeometry(14.4, 5.2, 10.6), mahogany);
    hood.position.y = 13.4;
    clockBody.add(hood);

    const hoodTrim = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.45, 11.2), brassMat);
    hoodTrim.position.y = 16.0;
    clockBody.add(hoodTrim);

    // Glowing Roman Clock Dial on the front of the distant hood below
    const dialTex = createClockFaceDialTexture();
    const distantDial = new THREE.Mesh(
      new THREE.CircleGeometry(2.2, 28),
      new THREE.MeshStandardMaterial({
        map: dialTex,
        emissive: '#f59e0b',
        emissiveMap: dialTex,
        emissiveIntensity: 0.55,
      })
    );
    distantDial.position.set(0, 13.4, 5.36);
    clockBody.add(distantDial);

    distantHands = new THREE.Group();
    distantHands.position.set(0, 13.4, 5.42);
    const hHand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.35, 0.05), mats.gold);
    hHand.position.y = 0.5;
    distantHands.add(hHand);
    clockBody.add(distantHands);

    group.add(clockBody);
  }

  return { group, distantHands };
}

/**
 * Build 3D Vertical Helical Brass Loop-the-Loop Track (Hole 1: Boiler Plinth Loop)
 * Matches physics parametrization:
 *   x(theta) = entryX + (exitX - entryX) * (theta / 2PI)
 *   z(theta) = zCenter - sin(theta) * radius
 *   y(theta) = y + radius - cos(theta) * radius
 */
export function buildVerticalLoopVisual(loop, mats = {}) {
  const group = new THREE.Group();
  const entryX = loop.entryX ?? -0.45;
  const exitX = loop.exitX ?? 0.45;
  const y0 = loop.y ?? 0;
  const zC = loop.zCenter ?? 1.6;
  const R = loop.radius ?? 1.45;
  const trackW = (loop.width ?? 0.92) * 0.92;
  const halfW = trackW * 0.5;

  const brassMat = mats.brass || mats.gold || new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.85 });
  const copperMat = mats.copper || brassMat;
  const ironMat = mats.castIron || mats.iron || new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.5, metalness: 0.78 });

  const segs = 64;
  const ribbonMat = new THREE.MeshStandardMaterial({
    color: '#c48b38',
    roughness: 0.34,
    metalness: 0.78,
    side: THREE.DoubleSide,
  });

  // Build curved ribbon track + raised twin side guard rails
  const buildRibbonGeo = (wHalf, rOffset = 0, railYOff = 0) => {
    const positions = [];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const theta = u * Math.PI * 2;
      const cx = entryX + (exitX - entryX) * u;
      const cy = y0 + R - Math.cos(theta) * (R + rOffset);
      const cz = zC - Math.sin(theta) * (R + rOffset);
      // Inward normal for rail height offset
      const ny = Math.cos(theta) * railYOff;
      const nz = Math.sin(theta) * railYOff;
      positions.push(cx - wHalf, cy + ny, cz + nz);
      positions.push(cx + wHalf, cy + ny, cz + nz);
    }
    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;
      indices.push(a, b, c, b, d, c);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  };

  const trackMesh = new THREE.Mesh(buildRibbonGeo(halfW, 0, 0.015), ribbonMat);
  trackMesh.castShadow = true;
  trackMesh.receiveShadow = true;
  group.add(trackMesh);

  // Outer brass backing spine & twin guardrails along left/right edges
  for (const side of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const theta = u * Math.PI * 2;
      const cx = entryX + (exitX - entryX) * u + side * (halfW + 0.02);
      const cy = y0 + R - Math.cos(theta) * (R - 0.05);
      const cz = zC - Math.sin(theta) * (R - 0.05);
      pts.push(new THREE.Vector3(cx, cy, cz));
    }
    const railCurve = new THREE.CatmullRomCurve3(pts);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(railCurve, 56, 0.045, 7, false), brassMat);
    rail.castShadow = true;
    group.add(rail);
  }

  // Structural cast-iron support stanchions anchoring the loop crown to the deck
  for (const sx of [entryX - halfW - 0.14, exitX + halfW + 0.14]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, R * 2.02, 10), ironMat);
    post.position.set(sx, y0 + R, zC);
    post.castShadow = true;
    group.add(post);

    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.12, 10), copperMat);
    collar.position.set(sx, y0 + 0.06, zC);
    group.add(collar);
  }
  const topBeam = new THREE.Mesh(new THREE.BoxGeometry(Math.abs(exitX - entryX) + trackW + 0.45, 0.12, 0.16), ironMat);
  topBeam.position.set((entryX + exitX) * 0.5, y0 + R * 2 + 0.06, zC);
  group.add(topBeam);

  // Apex Ratchet Trigger Beacon at the very top of the loop (y = y0 + 2*R)
  const apexBeaconMat = new THREE.MeshStandardMaterial({
    color: '#fbbf24',
    emissive: '#f59e0b',
    emissiveIntensity: 0.75,
    roughness: 0.2,
  });
  const apexBeacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.19, 0), apexBeaconMat);
  apexBeacon.position.set((entryX + exitX) * 0.5, y0 + R * 2 + 0.28, zC);
  group.add(apexBeacon);

  // Entry direction chevrons on deck right before the loop mouth
  const entryRingMat = new THREE.MeshBasicMaterial({
    color: '#fbbf24',
    transparent: true,
    opacity: 0.75,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const entryPad = new THREE.Mesh(new THREE.PlaneGeometry(trackW * 0.72, 0.42), entryRingMat);
  entryPad.rotation.x = -Math.PI / 2;
  entryPad.position.set(entryX, y0 + 0.016, zC + 0.65);
  group.add(entryPad);

  let cleared = false;
  let flash = 0;

  const triggerApex = () => {
    cleared = true;
    flash = 1.0;
    apexBeaconMat.color.set('#34d399');
    apexBeaconMat.emissive.set('#10b981');
    apexBeaconMat.emissiveIntensity = 1.85;
    entryRingMat.color.set('#34d399');
  };

  const update = (realTime, dt = 0.016) => {
    apexBeacon.rotation.y = realTime * (cleared ? 5.2 : 1.6);
    if (flash > 0.005) {
      flash = Math.max(0, flash - dt * 2.0);
      apexBeacon.scale.setScalar(1 + flash * 0.65);
    } else {
      apexBeacon.scale.setScalar(1 + Math.sin(realTime * 4) * 0.06);
    }
    entryRingMat.opacity = 0.45 + Math.sin(realTime * 4.5) * 0.25;
  };

  return { group, triggerApex, update };
}

/**
 * Build the Complete 6-Zone Open-Cutaway Grandfather Clock Surroundings for any Steampunk Clock Hole!
 */
export function buildGrandfatherClockEnvironment(course, mats) {
  const group = new THREE.Group();
  const spec = course.grandfatherClock || {};
  const zone = spec.zone || 'plinth';
  const isl = course.island || { cx: 0, cz: 0, rx: 6, rz: 9, baseY: -0.25 };
  const rng = createRng(course.id * 157 + 19);

  const lanterns = [];
  const animGears = [];
  const animWeights = [];
  const steamWisps = [];
  const powerSpines = [];
  let spineSurgeTimer = 0;
  let bgPendulumPivot = null;
  let moonPhaseDisc = null;
  let distantHands = null;
  let backlitDialMat = null;
  let activeParts = Math.max(0, (course.id || 1) - 1);
  let lastUpdateTime = null;

  const walnutDark =
    mats.walnutDark ||
    new THREE.MeshStandardMaterial({ color: '#2b150d', roughness: 0.78, metalness: 0.08 });
  const walnutDarkExtrude = mats.walnutDarkExtrude || walnutDark;
  const mahogany =
    mats.mahogany ||
    new THREE.MeshStandardMaterial({ color: '#432216', roughness: 0.68, metalness: 0.12 });
  const mahoganyExtrude = mats.mahoganyExtrude || mahogany;
  const brassPlateMat = new THREE.MeshStandardMaterial({ color: '#8c6628', roughness: 0.42, metalness: 0.74 });
  const brassMat = mats.brass || mats.gold;
  const goldMat = mats.gold;
  const copperMat = mats.copper || brassMat;
  const ironMat = mats.castIron || mats.iron;

  const warmGlow = new THREE.MeshStandardMaterial({
    color: '#fff1b8',
    emissive: '#ffaa2b',
    emissiveIntensity: 1.75,
    roughness: 0.14,
  });
  const aetherGlow = new THREE.MeshStandardMaterial({
    color: '#b8e8ff',
    emissive: '#38bdf8',
    emissiveIntensity: 1.45,
    roughness: 0.15,
  });
  const rubyMat = new THREE.MeshStandardMaterial({
    color: '#fb7185',
    emissive: '#e11d48',
    emissiveIntensity: 1.35,
    roughness: 0.15,
  });

  const rx = Math.max(4.8, isl.rx + 0.9);
  const rz = Math.max(7.2, isl.rz + 1.15);
  const cx = isl.cx;
  const cz = isl.cz;
  const baseY = isl.baseY ?? -0.25;

  // =========================================================================
  // 1. PARLOR FLOOR BELOW (Zone 1 Plinth Base & Zone 6 Open-Air Belfry Crown!)
  // =========================================================================
  if (zone === 'plinth') {
    const dropByHole = course.id === 1 ? -3.1 : course.id === 2 ? -6.2 : -9.4;
    const parlor = buildParlorFloorBelow(dropByHole, false, mats);
    group.add(parlor.group);

    // Massive Carved Walnut Claw-and-Ball Feet anchoring the Grandfather Clock corners to the parlor floor!
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const legH = Math.abs(dropByHole - baseY) - 0.5;
        const leg = new THREE.Mesh(
          new THREE.CylinderGeometry(0.68, 0.95, Math.max(1.2, legH), 10),
          walnutDark
        );
        leg.position.set(cx + sx * (rx * 0.88), baseY - legH * 0.5 - 0.4, cz + sz * (rz * 0.86));
        leg.castShadow = true;
        group.add(leg);

        const brassClaw = new THREE.Mesh(new THREE.SphereGeometry(0.76, 12, 10), brassMat);
        brassClaw.position.set(cx + sx * (rx * 0.88), dropByHole + 0.55, cz + sz * (rz * 0.86));
        group.add(brassClaw);
      }
    }
  } else if (zone === 'belfryCrown') {
    const parlor = buildParlorFloorBelow(-19.5, true, mats);
    group.add(parlor.group);
    distantHands = parlor.distantHands;
  }

  // =========================================================================
  // 2. SCULPTED GRANDFATHER CLOCK CASE DECKPLATE WITH HYDRAULIC SHAFT CUTOUTS
  //    (Skipped on Hole 18 if course.grandClock provides its own 4-tier stepped chassis)
  // =========================================================================
  if (!course.grandClock) {
    const caseShape = new THREE.Shape();
    const cornerCut = 0.75;
    caseShape.moveTo(-rx + cornerCut, -rz);
    caseShape.lineTo(rx - cornerCut, -rz);
    caseShape.lineTo(rx, -rz + cornerCut);
    caseShape.lineTo(rx, rz - cornerCut);
    caseShape.lineTo(rx - cornerCut, rz);
    caseShape.lineTo(-rx + cornerCut, rz);
    caseShape.lineTo(-rx, rz - cornerCut);
    caseShape.lineTo(-rx, -rz + cornerCut);
    caseShape.closePath();

    // Punch clean circular shaft openings under cups AND arrival hydraulic lifts!
    const shaftsToCut = [];
    if (course.cup) {
      shaftsToCut.push({ x: course.cup.x, z: course.cup.z, r: (course.cup.radius ?? 0.36) + 0.34 });
    }
    if (course.shortcutCup) {
      shaftsToCut.push({
        x: course.shortcutCup.x,
        z: course.shortcutCup.z,
        r: (course.shortcutCup.radius ?? 0.36) + 0.34,
      });
    }
    if (course.id > 1 && course.tee) {
      const arr = getArrivalLiftShaftOffset(course.tee);
      shaftsToCut.push({ x: arr.x, z: arr.z, r: arr.radius });
    }
    if (course.shortcutTee) {
      const scArr = getArrivalLiftShaftOffset(course.shortcutTee);
      shaftsToCut.push({ x: scArr.x, z: scArr.z, r: scArr.radius });
    }

    for (const sh of shaftsToCut) {
      if (Math.abs(sh.x - cx) < rx - sh.r - 0.15 && Math.abs(sh.z - cz) < rz - sh.r - 0.15) {
        const holePath = new THREE.Path();
        holePath.absarc(sh.x - cx, -(sh.z - cz), sh.r, 0, Math.PI * 2, true);
        caseShape.holes.push(holePath);
      }
    }

    const deckDepth = zone === 'plinth' ? 1.85 : 1.25;
    const deckMat =
      zone === 'movement'
        ? brassPlateMat
        : zone === 'plinth'
        ? walnutDarkExtrude
        : mahoganyExtrude;
    const caseGeo = new THREE.ExtrudeGeometry(caseShape, {
      depth: deckDepth,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.12,
      bevelSegments: 2,
    });
    caseGeo.rotateX(-Math.PI / 2);
    caseGeo.translate(cx, baseY - deckDepth + 0.04, cz);
    const caseMesh = new THREE.Mesh(caseGeo, deckMat);
    caseMesh.receiveShadow = true;
    caseMesh.castShadow = true;
    group.add(caseMesh);

    // Ornate Gilded Brass Molding Frame encircling the clock story
    for (const side of [-1, 1]) {
      const trimX = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, rz * 1.92), brassMat);
      trimX.position.set(cx + side * (rx + 0.08), baseY - 0.18, cz);
      group.add(trimX);

      const trimZ = new THREE.Mesh(new THREE.BoxGeometry(rx * 1.92, 0.18, 0.16), brassMat);
      trimZ.position.set(cx, baseY - 0.18, cz + side * (rz + 0.08));
      group.add(trimZ);
    }

    // Exposed Interlocking Horizontal Brass Cogwheels rotating beneath chasms AND flush on deckplate shoulders!
    for (const side of [-1, 1]) {
      const underGear = makeClockGearMesh(1.85, 0.2, 14, brassMat, copperMat);
      underGear.position.set(cx + side * 1.7, baseY - 0.58, cz + side * 0.4);
      group.add(underGear);
      animGears.push({ mesh: underGear, axis: 'y', omega: side * 0.52, minParts: 2, angle: 0, spinScale: 0 });

      // Deck-top meshing Steampunk Gear Pair right on the outer clock shoulder (always visible in phone camera!)
      const deckGearA = makeClockGearMesh(0.95, 0.12, 12, goldMat, copperMat);
      deckGearA.position.set(cx + side * (rx - 0.92), baseY + 0.08, cz - 1.6);
      group.add(deckGearA);
      animGears.push({ mesh: deckGearA, axis: 'y', omega: side * 0.85, minParts: 1, angle: 0, spinScale: 0 });

      const deckGearB = makeClockGearMesh(0.68, 0.12, 10, copperMat, ironMat);
      deckGearB.position.set(cx + side * (rx - 0.88), baseY + 0.09, cz - 0.05);
      group.add(deckGearB);
      animGears.push({ mesh: deckGearB, axis: 'y', omega: -side * 1.19, minParts: 2, angle: 0, spinScale: 0 });

      // Pressurized Longitudinal Copper Steam-Pipe Manifold & Spinning Red/Brass Hand-Wheel Valve along each flank!
      const pipeLen = rz * 1.48;
      const steamLine = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, pipeLen, 10),
        copperMat
      );
      steamLine.rotation.x = Math.PI / 2;
      steamLine.position.set(cx + side * (rx - 0.46), baseY + 0.22, cz);
      steamLine.castShadow = true;
      group.add(steamLine);

      for (const fz of [-pipeLen * 0.36, 0, pipeLen * 0.36]) {
        const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 10), brassMat);
        flange.rotation.x = Math.PI / 2;
        flange.position.set(cx + side * (rx - 0.46), baseY + 0.22, cz + fz);
        group.add(flange);
      }

      // Vertical Standpipe + Spinning Crimson/Brass Steam Hand-Wheel Valve + Rising Steam Wisp!
      const standX = cx + side * (rx - 0.52);
      const standZ = cz + side * (rz * 0.36);
      const standPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.82, 10), copperMat);
      standPipe.position.set(standX, baseY + 0.45, standZ);
      group.add(standPipe);

      const valveWheel = new THREE.Group();
      valveWheel.position.set(standX - side * 0.14, baseY + 0.72, standZ);
      valveWheel.rotation.z = Math.PI / 2;
      const vRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.035, 7, 16),
        new THREE.MeshStandardMaterial({ color: '#b91c1c', roughness: 0.4, metalness: 0.45 })
      );
      vRim.rotation.x = Math.PI / 2;
      valveWheel.add(vRim);
      for (let s = 0; s < 4; s++) {
        const sp = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.42), brassMat);
        sp.rotation.y = (s * Math.PI) / 4;
        valveWheel.add(sp);
      }
      group.add(valveWheel);
      animGears.push({ mesh: valveWheel, axis: 'x', omega: side * 0.65, minParts: 3, angle: 0, spinScale: 0 });

      // Gentle rising white steam puff rings from exhaust whistle tip atop the standpipe
      const wispMat = new THREE.MeshBasicMaterial({
        color: '#f1f5f9',
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
      });
      const wispRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.045, 6, 12), wispMat);
      wispRing.rotation.x = Math.PI / 2;
      wispRing.position.set(standX, baseY + 0.92, standZ);
      group.add(wispRing);
      steamWisps.push({
        mesh: wispRing,
        mat: wispMat,
        baseY: baseY + 0.9,
        phase: side > 0 ? 0 : 0.5,
        minParts: 3,
      });
    }

    // Iconic Spinning Brass Watt Centrifugal Flyball Steam Governor on the Port Clock Shoulder!
    const govGroup = new THREE.Group();
    govGroup.position.set(cx - (rx - 0.76), baseY + 0.05, cz + rz * 0.42);
    const govPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.52, 12), ironMat);
    govPedestal.position.y = 0.26;
    govGroup.add(govPedestal);

    const govRotor = new THREE.Group();
    govRotor.position.y = 0.52;
    const govSpindle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.15, 10), brassMat);
    govSpindle.position.y = 0.56;
    govRotor.add(govSpindle);
    const govCrown = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), goldMat);
    govCrown.position.y = 1.16;
    govRotor.add(govCrown);

    for (const bSide of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.68, 6), brassMat);
      arm.position.set(bSide * 0.24, 0.82, 0);
      arm.rotation.z = bSide * 0.58;
      govRotor.add(arm);

      const flyball = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), goldMat);
      flyball.position.set(bSide * 0.44, 0.56, 0);
      flyball.castShadow = true;
      govRotor.add(flyball);
    }
    govGroup.add(govRotor);
    group.add(govGroup);
    animGears.push({ mesh: govRotor, axis: 'y', omega: 3.4, minParts: 3, angle: 0, spinScale: 0 });

    // Twin Shared Vertical Power Spines connecting the floor below -> current clutch -> next floor above!
    for (const side of [-1, 1]) {
      const spineX = cx + side * (rx + 0.34);
      const spineZ = cz - rz * 0.52;
      const spineGroup = new THREE.Group();
      spineGroup.position.set(spineX, 0, spineZ);

      const lowerH = 5.85;
      const lowerCenterY = baseY - 4.8 + lowerH * 0.5;
      const upperH = 7.35;
      const upperCenterY = baseY + 1.45 + upperH * 0.5;

      // Rotating fluted brass drive shaft (lower incoming from floor below, upper outgoing to next floor)
      const lowerShaft = new THREE.Group();
      lowerShaft.position.y = lowerCenterY;
      const lowerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, lowerH, 10), brassMat);
      lowerShaft.add(lowerRod);
      const lowerBevel = makeClockGearMesh(0.38, 0.08, 10, goldMat, copperMat);
      lowerBevel.position.y = lowerH * 0.5 - 0.04;
      lowerShaft.add(lowerBevel);
      spineGroup.add(lowerShaft);

      const upperShaft = new THREE.Group();
      upperShaft.position.y = upperCenterY;
      const upperRod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, upperH, 10), brassMat);
      upperShaft.add(upperRod);
      const upperBevel = makeClockGearMesh(0.38, 0.08, 10, goldMat, copperMat);
      upperBevel.position.y = -upperH * 0.5 + 0.06;
      upperShaft.add(upperBevel);
      spineGroup.add(upperShaft);

      // Parallel glowing pressurized steam/aether glass conduits
      const lowerConduitMat = new THREE.MeshStandardMaterial({
        color: '#0f172a',
        emissive: '#38bdf8',
        emissiveIntensity: (course.id || 1) > 1 ? 0.95 : 0.12,
        roughness: 0.2,
      });
      const upperConduitMat = new THREE.MeshStandardMaterial({
        color: '#0f172a',
        emissive: '#f59e0b',
        emissiveIntensity: 0.12,
        roughness: 0.2,
      });
      const conduitOffX = side * 0.22;
      const lowerConduit = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, lowerH, 8), lowerConduitMat);
      lowerConduit.position.set(conduitOffX, lowerCenterY, 0);
      spineGroup.add(lowerConduit);

      const upperConduit = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, upperH, 8), upperConduitMat);
      upperConduit.position.set(conduitOffX, upperCenterY, 0);
      spineGroup.add(upperConduit);

      // Mid-deck Brass Clutch Coupler sleeve + status ring (slides shut when this hole's clock part starts!)
      const clutchSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.36, 12), copperMat);
      clutchSleeve.position.y = baseY + 1.25 + 0.28;
      spineGroup.add(clutchSleeve);

      const clutchRingMat = new THREE.MeshStandardMaterial({
        color: '#94a3b8',
        emissive: '#f59e0b',
        emissiveIntensity: 0.25,
        roughness: 0.22,
      });
      const clutchRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.045, 7, 16), clutchRingMat);
      clutchRing.rotation.x = Math.PI / 2;
      clutchRing.position.y = baseY + 1.25;
      spineGroup.add(clutchRing);

      // Climbing Golden-Cyan Energy Surge Ring (races upward on part activation!)
      const surgeMat = new THREE.MeshBasicMaterial({
        color: '#fde047',
        transparent: true,
        opacity: 0.9,
      });
      const surgeRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.065, 8, 20), surgeMat);
      surgeRing.rotation.x = Math.PI / 2;
      surgeRing.visible = false;
      spineGroup.add(surgeRing);

      group.add(spineGroup);
      powerSpines.push({
        side,
        lowerShaft,
        upperShaft,
        lowerConduitMat,
        upperConduitMat,
        clutchSleeve,
        clutchRingMat,
        surgeRing,
        surgeMat,
        baseY,
        lowerSpin: (course.id || 1) > 1 ? 1 : 0,
        upperSpin: 0,
        clutchGap: 0.28,
        angle: 0,
        upperAngle: 0,
      });
    }
  }

  // =========================================================================
  // 2b. DARK WALNUT CABINET SIDE WALLS, COPPER PIPE MANIFOLDS & BACKLIT GEARS
  // =========================================================================
  if (zone !== 'belfryCrown' && !course.grandClock) {
    const wallX = rx + 1.65;
    const wallH = 10.5;
    const wallD = rz * 2.35;
    const fluteMat = new THREE.MeshStandardMaterial({ color: '#1b0d06', roughness: 0.65, metalness: 0.08 });

    for (const side of [-1, 1]) {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, wallH, wallD), walnutDark);
      sideWall.position.set(cx + side * wallX, baseY + wallH * 0.42, cz);
      sideWall.receiveShadow = true;
      group.add(sideWall);

      // Vertical dark-walnut flutes & brass molding rail along cabinet walls
      const fluteCount = 7;
      for (let f = 0; f < fluteCount; f++) {
        const fz = cz - wallD * 0.42 + (f / (fluteCount - 1)) * wallD * 0.84;
        const flute = new THREE.Mesh(new THREE.BoxGeometry(0.08, wallH * 0.94, 0.22), fluteMat);
        flute.position.set(cx + side * (wallX - 0.24), baseY + wallH * 0.42, fz);
        group.add(flute);
      }

      // Upper & mid horizontal gleaming copper pipe manifolds with brass collars along side walls
      for (const py of [baseY + 4.35, baseY + 5.75]) {
        const pipeX = cx + side * (wallX - 0.56);
        const upperPipe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.16, 0.16, wallD * 0.86, 14),
          copperMat
        );
        upperPipe.rotation.x = Math.PI / 2;
        upperPipe.position.set(pipeX, py, cz - 0.4);
        upperPipe.castShadow = true;
        group.add(upperPipe);

        for (const fz of [-wallD * 0.32, -wallD * 0.08, wallD * 0.16, wallD * 0.36]) {
          const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 14), brassMat);
          collar.rotation.x = Math.PI / 2;
          collar.position.set(pipeX, py, cz + fz - 0.4);
          group.add(collar);
        }

        // Curved elbow / vertical drop pipe down toward boiler / deck
        const dropZ = cz + (side > 0 ? 0.6 : -0.9);
        const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 10), brassMat);
        elbow.position.set(pipeX, py, dropZ);
        group.add(elbow);

        const vertPipe = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, py - baseY, 12),
          copperMat
        );
        vertPipe.position.set(pipeX, baseY + (py - baseY) * 0.5, dropZ);
        group.add(vertPipe);
      }
    }

    // Monumental Warmly-Backlit Giant Clockwork Gears Backdrop (-Z) for interior clock zones
    if (zone === 'plinth' || zone === 'pendulumTrunk' || zone === 'mainspring' || zone === 'movement') {
      const backdropZ = cz - rz - 5.9;
      const recessPanel = new THREE.Mesh(new THREE.PlaneGeometry(rx * 3.6, 18), fluteMat);
      recessPanel.position.set(cx, baseY + 5.2, backdropZ - 0.9);
      group.add(recessPanel);

      const glowDiscMat = new THREE.MeshBasicMaterial({
        color: '#ffbe55',
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      });
      const backGlowDisc = new THREE.Mesh(new THREE.CircleGeometry(7.2, 32), glowDiscMat);
      backGlowDisc.position.set(cx, baseY + 5.6, backdropZ - 0.65);
      group.add(backGlowDisc);

      const backAmberLight = new THREE.PointLight('#ffb347', 4.5, 24, 1.3);
      backAmberLight.position.set(cx, baseY + 5.6, backdropZ + 1.4);
      group.add(backAmberLight);

      const bgGearSpecs = [
        { x: -1.4, y: 6.4, z: 0.0, r: 4.8, teeth: 22, spd: 0.08, mat: brassMat, minParts: 1 },
        { x: 3.6, y: 4.2, z: 0.35, r: 3.6, teeth: 18, spd: -0.11, mat: goldMat, minParts: 2 },
        { x: -4.6, y: 3.1, z: 0.5, r: 3.1, teeth: 16, spd: -0.13, mat: copperMat, minParts: 4 },
        { x: 0.8, y: 2.2, z: 0.65, r: 2.8, teeth: 14, spd: 0.15, mat: brassMat, minParts: 5 },
        { x: 4.2, y: 7.8, z: -0.15, r: 3.3, teeth: 16, spd: 0.10, mat: brassMat, minParts: 8 },
      ];
      for (const gs of bgGearSpecs) {
        const bgGear = makeClockGearMesh(gs.r, 0.34, gs.teeth, gs.mat, copperMat);
        bgGear.rotation.x = Math.PI / 2;
        bgGear.position.set(cx + gs.x, baseY + gs.y, backdropZ + gs.z);
        group.add(bgGear);
        animGears.push({ mesh: bgGear, axis: 'y', omega: gs.spd, minParts: gs.minParts, angle: 0, spinScale: 0 });
      }
    }
  }

  // =========================================================================
  // 3. ZONE-SPECIFIC HOROLOGICAL SIGNATURE ARCHITECTURE
  // =========================================================================
  const buildSightBoilerTank = (tx, ty, tz, side, scale = 1.0) => {
    const tankGroup = new THREE.Group();
    tankGroup.position.set(tx, ty, tz);

    const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.76, 2.3, 20), copperMat);
    tank.position.y = 1.15;
    tank.castShadow = true;
    tankGroup.add(tank);

    const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.80, 0.84, 0.16, 20), ironMat);
    baseRing.position.y = 0.08;
    tankGroup.add(baseRing);

    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.72, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
      brassMat
    );
    dome.position.y = 2.3;
    tankGroup.add(dome);

    const domeRing = new THREE.Mesh(new THREE.TorusGeometry(0.73, 0.05, 8, 24), brassMat);
    domeRing.rotation.x = Math.PI / 2;
    domeRing.position.y = 2.3;
    tankGroup.add(domeRing);

    // Top vertical copper feed pipe with brass collar
    const topPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 1.35, 14), copperMat);
    topPipe.position.y = 3.55;
    tankGroup.add(topPipe);

    const topCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.14, 14), brassMat);
    topCollar.position.y = 3.0;
    tankGroup.add(topCollar);

    // Crisp framed vertical pale ice-blue glowing glass sight-gauge window facing inward
    const gaugeFrame = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.48, 0.42), ironMat);
    gaugeFrame.position.set(-side * 0.70, 1.18, 0.14);
    tankGroup.add(gaugeFrame);

    const sightPane = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.32, 0.28), aetherGlow);
    sightPane.position.set(-side * 0.71, 1.18, 0.14);
    tankGroup.add(sightPane);

    tankGroup.scale.setScalar(scale);
    return tankGroup;
  };

  if (zone === 'plinth') {
    // Copper & Brass Domed Pressure Boilers with Ice-Blue Sight Gauges flanking the base plinth
    for (const side of [-1, 1]) {
      group.add(buildSightBoilerTank(cx + side * (rx + 0.58), baseY + 0.15, cz - 1.2, side, 1.04));
    }
  } else if (zone === 'pendulumTrunk') {
    // Sleek matching Pressure Tanks with Ice-Blue Sight Gauges on forward flanks
    for (const side of [-1, 1]) {
      group.add(buildSightBoilerTank(cx + side * (rx + 0.72), baseY + 0.15, cz + 2.4, side, 0.88));
    }
    // Colossal Descending Brass Cylinder Counterweights on chains along Port & Starboard flanks!
    for (const side of [-1, 1]) {
      const wX = cx + side * (rx + 0.85);
      const wZ = cz - side * 1.8;
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 11.5, 6), ironMat);
      chain.position.set(wX, baseY + 2.2, wZ);
      group.add(chain);

      const weightGroup = new THREE.Group();
      weightGroup.position.set(wX, baseY + 0.9, wZ);
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 2.35, 16), goldMat);
      cyl.castShadow = true;
      weightGroup.add(cyl);

      for (const hy of [-0.95, 0.95]) {
        const cap = new THREE.Mesh(new THREE.TorusGeometry(0.59, 0.055, 7, 18), copperMat);
        cap.rotation.x = Math.PI / 2;
        cap.position.y = hy;
        weightGroup.add(cap);
      }
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 6, 12), brassMat);
      hook.position.y = 1.28;
      weightGroup.add(hook);
      group.add(weightGroup);
      animWeights.push({ mesh: weightGroup, baseY: baseY + 0.9 + side * 0.4, phase: side * 1.4, minParts: 4, spinScale: 0, clockPhase: 0 });
    }

    // Monumental Background Grandfather Pendulum Trunk sweeping smoothly behind the North (-Z) edge!
    bgPendulumPivot = new THREE.Group();
    bgPendulumPivot.position.set(cx, baseY + 8.2, cz - rz - 1.15);
    for (const rodX of [-0.14, 0.14]) {
      const lyreRod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 8.8, 8), brassMat);
      lyreRod.position.set(rodX, -4.4, 0);
      bgPendulumPivot.add(lyreRod);
    }
    const giantBob = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.45, 0.34, 24), goldMat);
    giantBob.rotation.x = Math.PI / 2;
    giantBob.position.set(0, -8.7, 0);
    bgPendulumPivot.add(giantBob);
    const bobCore = new THREE.Mesh(new THREE.CircleGeometry(0.95, 20), warmGlow);
    bobCore.position.set(0, -8.7, 0.19);
    bgPendulumPivot.add(bobCore);
    group.add(bgPendulumPivot);
  } else if (zone === 'mainspring') {
    // Sleek matching Pressure Tanks with Ice-Blue Sight Gauges on forward flanks
    for (const side of [-1, 1]) {
      group.add(buildSightBoilerTank(cx + side * (rx + 0.76), baseY + 0.15, cz + 2.6, side, 0.88));
    }
    // Giant Coiled Copper Mainspring Barrels & Grooved Brass Fusee Cones flanking the movement!
    for (const side of [-1, 1]) {
      const barrelMount = new THREE.Group();
      barrelMount.position.set(cx + side * (rx + 0.72), baseY + 1.25, cz - 1.4);

      const springDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.75, 20), copperMat);
      springDrum.rotation.z = Math.PI / 2;
      barrelMount.add(springDrum);

      const drumGear = makeClockGearMesh(1.62, 0.18, 16, brassMat, goldMat);
      drumGear.rotation.z = Math.PI / 2;
      drumGear.position.x = -side * 0.42;
      barrelMount.add(drumGear);
      animGears.push({ mesh: drumGear, axis: 'y', omega: side * 0.42, minParts: 8, angle: 0, spinScale: 0 });

      // Spiral-tapered Brass Fusee Cone forward of the mainspring barrel
      const fusee = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 1.1, 1.45, 16), goldMat);
      fusee.rotation.z = side * (Math.PI / 2);
      fusee.position.set(0, 0.1, 3.1);
      barrelMount.add(fusee);

      // Glowing Amber Hydraulic Accumulator Sphere
      const accum = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 12), warmGlow);
      accum.position.set(0, 1.35, 1.55);
      barrelMount.add(accum);

      group.add(barrelMount);
    }
  } else if (zone === 'movement') {
    // Multi-Gear Vertical Brass Movement Trains & Ruby Pivot Jewel Chatons along both flanks!
    for (const side of [-1, 1]) {
      for (const [gz, gr, gy, spd] of [
        [-2.6, 2.15, 1.5, 0.48],
        [1.4, 1.65, 1.9, -0.62],
        [4.2, 1.35, 1.2, 0.78],
      ]) {
        const gMount = new THREE.Group();
        gMount.position.set(cx + side * (rx + 0.65), baseY + gy, cz + gz);
        gMount.rotation.z = Math.PI / 2;
        const gMesh = makeClockGearMesh(gr, 0.2, 14, side > 0 ? brassMat : goldMat, copperMat);
        gMount.add(gMesh);

        const ruby = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), rubyMat);
        ruby.position.y = 0.18;
        gMount.add(ruby);

        group.add(gMount);
        animGears.push({ mesh: gMesh, axis: 'y', omega: side * spd, minParts: 11, angle: 0, spinScale: 0 });
      }
    }
  } else if (zone === 'dialHood') {
    // Monumental Backlit Roman-Numeral Clock Dial Window & Rotating Starry Moon-Phase Arch behind -Z!
    const dialZ = cz - rz - 0.65;
    const dialGroup = new THREE.Group();
    dialGroup.position.set(cx, baseY + 3.15, dialZ);

    // Mahogany & Gold Clock Hood Arch Frame
    const archBacking = new THREE.Mesh(new THREE.BoxGeometry(rx * 1.72, 5.4, 0.42), mahogany);
    archBacking.position.y = -0.35;
    dialGroup.add(archBacking);

    const dialTex = createClockFaceDialTexture();
    backlitDialMat = new THREE.MeshStandardMaterial({
      map: dialTex,
      emissive: '#fef08a',
      emissiveMap: dialTex,
      emissiveIntensity: activeParts >= 14 ? 0.68 : 0.14,
      roughness: 0.32,
    });
    const greatDial = new THREE.Mesh(new THREE.CircleGeometry(3.25, 36), backlitDialMat);
    greatDial.position.z = 0.24;
    dialGroup.add(greatDial);

    const bezel = new THREE.Mesh(new THREE.TorusGeometry(3.28, 0.16, 10, 36), goldMat);
    bezel.position.z = 0.26;
    dialGroup.add(bezel);

    // Rotating Midnight-Blue & Gold Moon-Phase Hemisphere Disc crowning the Dial Arch!
    moonPhaseDisc = new THREE.Group();
    moonPhaseDisc.position.set(0, 2.85, 0.14);
    const skyDisc = new THREE.Mesh(
      new THREE.CircleGeometry(2.05, 28),
      new THREE.MeshStandardMaterial({
        color: '#0f172a',
        emissive: '#1e3a8a',
        emissiveIntensity: 0.65,
        roughness: 0.4,
      })
    );
    moonPhaseDisc.add(skyDisc);

    for (const mSide of [-1, 1]) {
      const goldMoon = new THREE.Mesh(new THREE.CircleGeometry(0.55, 18), warmGlow);
      goldMoon.position.set(mSide * 1.15, 0, 0.03);
      moonPhaseDisc.add(goldMoon);
    }
    for (let s = 0; s < 10; s++) {
      const sa = (s / 10) * Math.PI * 2;
      const sr = 0.65 + (s % 3) * 0.45;
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), goldMat);
      star.position.set(Math.cos(sa) * sr, Math.sin(sa) * sr, 0.03);
      moonPhaseDisc.add(star);
    }
    const moonArchRim = new THREE.Mesh(
      new THREE.TorusGeometry(2.08, 0.13, 8, 24, Math.PI),
      goldMat
    );
    moonArchRim.position.set(0, 2.85, 0.22);
    dialGroup.add(moonArchRim);
    dialGroup.add(moonPhaseDisc);

    const dialLight = new THREE.PointLight('#fbbf24', 3.0, 16, 1.4);
    dialLight.position.set(0, 0.6, 1.8);
    dialGroup.add(dialLight);

    group.add(dialGroup);
  } else if (zone === 'belfryCrown' && !course.grandClock) {
    // Open-Air Swan-Neck Mahogany Pediment Scrolls, Tubular Westminster Chime Gongs & Armillary Sphere!
    const pedZ = cz - rz - 0.55;
    const pedGroup = new THREE.Group();
    pedGroup.position.set(cx, baseY + 0.4, pedZ);

    for (const side of [-1, 1]) {
      const scroll = new THREE.Mesh(
        new THREE.TorusGeometry(1.75, 0.22, 8, 20, Math.PI * 1.15),
        mahogany
      );
      scroll.position.set(side * 2.25, 2.85, 0);
      scroll.rotation.z = side > 0 ? Math.PI * 0.15 : -Math.PI * 0.15;
      pedGroup.add(scroll);

      const finialSpire = new THREE.Mesh(new THREE.ConeGeometry(0.38, 1.65, 8), goldMat);
      finialSpire.position.set(side * 3.8, 3.85, 0);
      pedGroup.add(finialSpire);
    }

    // 5 Hanging Brass Westminster Chime Tubes
    for (let t = -2; t <= 2; t++) {
      const tubeLen = 2.6 - Math.abs(t) * 0.32;
      const chimeTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.09, tubeLen, 10),
        goldMat
      );
      chimeTube.position.set(t * 0.48, 3.1 - tubeLen * 0.5, 0.15);
      pedGroup.add(chimeTube);
    }

    // Center Spinning Golden Armillary Finial Orb
    const armillary = new THREE.Group();
    armillary.position.set(0, 4.45, 0);
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.05, 8, 22), goldMat);
    const ringB = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.045, 8, 22), copperMat);
    ringB.rotation.y = Math.PI / 2;
    const coreSun = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), warmGlow);
    armillary.add(ringA, ringB, coreSun);
    pedGroup.add(armillary);
    animGears.push({ mesh: armillary, axis: 'y', omega: 0.75, minParts: 17, angle: 0, spinScale: 0 });

    group.add(pedGroup);
  }

  // =========================================================================
  // 4. OPEN-CUTAWAY GRANDFATHER CLOCK CASE PILLARS, BEVELLED GLASS & GAS LANTERNS
  // =========================================================================
  if (!course.grandClock) {
    const ribCount = Math.max(4, Math.min(7, Math.round((rz * 1.6) / 4.4)));
    const glassDoorMat = new THREE.MeshStandardMaterial({
      color: '#bae6fd',
      emissive: '#38bdf8',
      emissiveIntensity: 0.15,
      transparent: true,
      opacity: 0.18,
      roughness: 0.08,
      metalness: 0.25,
      depthWrite: false,
    });

    let pointLightCount = 0;
    for (let i = 0; i < ribCount; i++) {
      const frac = ribCount > 1 ? i / (ribCount - 1) : 0.5;
      const rzPos = cz + rz * 0.74 - frac * (rz * 1.48);

      let ribY = 0;
      for (const s of course.surfaces || []) {
        if (s.type === 'water' || s.hydraulicLift) continue;
        if (Math.abs(rzPos - s.z) <= s.d * 0.55) {
          ribY = Math.max(ribY, Math.min(s.y0 ?? 0, s.y1 ?? 0));
        }
      }

      for (const side of [-1, 1]) {
        const rib = new THREE.Group();
        rib.position.set(cx + side * (rx - 0.24), ribY, rzPos);

        if (zone === 'belfryCrown') {
          // Low open-air gilded belfry balustrade stanchion for panoramic crown views!
          const baluster = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.96, 10), mahogany);
          baluster.position.y = 0.48;
          baluster.castShadow = true;
          rib.add(baluster);

          const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), goldMat);
          finial.position.y = 1.05;
          rib.add(finial);
        } else {
          // Tall Cutaway Grandfather Clock Cabinet Pilaster (dark walnut with polished brass capital)
          const pillarMat = zone === 'movement' ? brassMat : walnutDark;
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.35, 0.34), pillarMat);
          post.position.y = 1.15;
          post.castShadow = true;
          rib.add(post);

          const capital = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.16, 0.44), goldMat);
          capital.position.y = 2.32;
          rib.add(capital);

          // Zone 2 (Pendulum Waist): Bevelled-Glass Cabinet Panes between walnut pilasters!
          if (zone === 'pendulumTrunk' && i < ribCount - 1) {
            const span = (rz * 1.48) / Math.max(1, ribCount - 1);
            const pane = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.85, span * 0.86), glassDoorMat);
            pane.position.set(side * 0.08, 1.15, -span * 0.5);
            rib.add(pane);
          }

          // Warm Victorian Golden-Amber Hanging Lantern hung from black iron right-angle bracket
          if (i % 2 === 0) {
            const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.09, 0.09), ironMat);
            bracket.position.set(-side * 0.32, 2.24, 0);
            rib.add(bracket);

            const lPivot = new THREE.Group();
            lPivot.position.set(-side * 0.62, 2.2, 0);

            const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.32, 6), ironMat);
            chain.position.y = -0.16;
            lPivot.add(chain);

            const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.095, 0.32, 6), warmGlow);
            lamp.position.y = -0.44;
            lPivot.add(lamp);

            const hood = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.15, 6), brassMat);
            hood.position.y = -0.25;
            lPivot.add(hood);

            if (pointLightCount < 2 && side === (i === 0 ? -1 : 1)) {
              const pt = new THREE.PointLight('#ffbe55', 2.8, 15.0, 1.4);
              pt.position.set(0, -0.48, 0);
              lPivot.add(pt);
              pointLightCount++;
            }

            rib.add(lPivot);
            lanterns.push({ pivot: lPivot, phase: i * 1.3 + side + rng() });
          }
        }

        group.add(rib);
      }
    }
  }

  let pendulumSpinScale = activeParts >= 7 ? 1 : 0;
  let pendulumPhase = 0;
  let moonSpinScale = activeParts >= 15 ? 1 : 0;
  let handsSpinScale = activeParts >= 18 ? 1 : 0;

  const setActiveParts = (count, opts = {}) => {
    const next = Math.max(0, Math.min(18, count));
    if (opts.justActivated && next >= (course.id || 1)) {
      spineSurgeTimer = 1.15;
    }
    activeParts = next;
  };

  const update = (realTime, dtOverride = null) => {
    const dt = dtOverride !== null ? dtOverride : lastUpdateTime === null ? 0.016 : Math.min(0.05, Math.max(0.001, realTime - lastUpdateTime));
    lastUpdateTime = realTime;

    const warmth = 0.42 + (activeParts / 18) * 0.58;
    warmGlow.emissiveIntensity = 1.75 * warmth;
    aetherGlow.emissiveIntensity = 0.6 + (activeParts >= 3 ? 0.85 : 0.0);
    if (backlitDialMat) {
      const targetDial = activeParts >= 14 ? 0.72 : 0.14;
      backlitDialMat.emissiveIntensity += (targetDial - backlitDialMat.emissiveIntensity) * Math.min(1, dt * 4);
    }

    for (const cg of animGears) {
      const target = activeParts >= (cg.minParts ?? 1) ? 1 : 0;
      cg.spinScale += (target - cg.spinScale) * Math.min(1, dt * 3.2);
      if (cg.spinScale > 0.002) {
        cg.angle += dt * cg.omega * cg.spinScale;
        cg.mesh.rotation[cg.axis] = cg.angle;
      }
    }
    for (const w of animWeights) {
      const target = activeParts >= (w.minParts ?? 4) ? 1 : 0;
      w.spinScale += (target - w.spinScale) * Math.min(1, dt * 3.0);
      if (w.spinScale > 0.002) {
        w.clockPhase += dt * 0.45 * w.spinScale;
      }
      w.mesh.position.y = w.baseY + Math.sin(w.clockPhase + w.phase) * 0.55 * w.spinScale;
    }
    if (bgPendulumPivot) {
      const target = activeParts >= 7 ? 1 : 0;
      pendulumSpinScale += (target - pendulumSpinScale) * Math.min(1, dt * 2.5);
      if (pendulumSpinScale > 0.002) {
        pendulumPhase += dt * 1.25 * pendulumSpinScale;
      }
      bgPendulumPivot.rotation.z = Math.sin(pendulumPhase) * 0.28 * pendulumSpinScale;
    }
    if (moonPhaseDisc) {
      const target = activeParts >= 15 ? 1 : 0;
      moonSpinScale += (target - moonSpinScale) * Math.min(1, dt * 2.8);
      moonPhaseDisc.rotation.z += dt * 0.08 * moonSpinScale;
    }
    if (distantHands) {
      const target = activeParts >= 18 ? 1 : 0;
      handsSpinScale += (target - handsSpinScale) * Math.min(1, dt * 3.2);
      distantHands.rotation.z -= dt * 0.25 * handsSpinScale;
    }
    for (const gl of lanterns) {
      gl.pivot.rotation.z = Math.sin(realTime * 1.6 + gl.phase) * 0.09;
      gl.pivot.rotation.x = Math.cos(realTime * 1.3 + gl.phase) * 0.06;
    }
    for (const sw of steamWisps) {
      const active = activeParts >= (sw.minParts ?? 3);
      sw.mesh.visible = active;
      if (active) {
        const cycle = (realTime * 0.85 + sw.phase) % 1;
        sw.mesh.position.y = sw.baseY + cycle * 1.35;
        sw.mesh.scale.setScalar(0.65 + cycle * 1.45);
        sw.mat.opacity = (1 - cycle) * 0.36;
      }
    }
    if (spineSurgeTimer > 0) {
      spineSurgeTimer = Math.max(0, spineSurgeTimer - dt);
    }
    const holeId = course.id || 1;
    for (const sp of powerSpines) {
      const lowerOn = holeId > 1 || activeParts >= 1;
      const upperOn = activeParts >= holeId;
      sp.lowerSpin += ((lowerOn ? 1 : 0) - sp.lowerSpin) * Math.min(1, dt * 4.5);
      sp.upperSpin += ((upperOn ? 1 : 0) - sp.upperSpin) * Math.min(1, dt * 4.5);
      const omega = sp.side * 2.2;
      sp.angle += dt * omega * sp.lowerSpin;
      sp.upperAngle += dt * omega * sp.upperSpin;
      sp.lowerShaft.rotation.y = sp.angle;
      sp.upperShaft.rotation.y = sp.upperAngle;

      const targetGap = upperOn ? 0 : 0.28;
      sp.clutchGap += (targetGap - sp.clutchGap) * Math.min(1, dt * 7.5);
      sp.clutchSleeve.position.y = sp.baseY + 1.25 + sp.clutchGap;

      sp.lowerConduitMat.emissiveIntensity += ((lowerOn ? 1.15 : 0.14) - sp.lowerConduitMat.emissiveIntensity) * Math.min(1, dt * 5);
      sp.upperConduitMat.emissiveIntensity += ((upperOn ? 1.25 : 0.14) - sp.upperConduitMat.emissiveIntensity) * Math.min(1, dt * 5);
      sp.clutchRingMat.emissive.set(upperOn ? '#34d399' : '#f59e0b');
      sp.clutchRingMat.emissiveIntensity += ((upperOn ? 1.35 : 0.28) - sp.clutchRingMat.emissiveIntensity) * Math.min(1, dt * 6);

      if (spineSurgeTimer > 0) {
        const u = 1 - spineSurgeTimer / 1.15;
        sp.surgeRing.visible = true;
        sp.surgeRing.position.y = sp.baseY - 0.5 + u * 9.1;
        sp.surgeRing.scale.setScalar(1.0 + Math.sin(u * Math.PI) * 0.48);
        sp.surgeMat.opacity = Math.sin(u * Math.PI) * 0.95;
      } else {
        sp.surgeRing.visible = false;
      }
    }
  };

  return { group, lanterns, setActiveParts, update };
}
