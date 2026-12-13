import * as THREE from 'three';
import {
  createRng,
  createHoleFlag,
  createRiggedSail,
  createJibSail,
  createShipMastPennant,
  getSharedSailclothMaterial,
} from './proceduralArt.js';

/**
 * Procedural 3D Pirate Galleon Architecture, Cutaway Chutes, Scuppers & Ship Contraptions
 * Powers the 18-hole vertical descent from the Crow's Nest (Hole 1) down to Davy Jones' Keel (Hole 18).
 */

/** Build a half-open cutaway 3D chute mesh along a CatmullRomCurve3 so the ball is visible inside! */
function buildCutawayTubeMesh(curve, radius, segments, radialSegs, outerMat, innerMat, bandMat, bandCount = 5) {
  const group = new THREE.Group();

  // Back/bottom 235° cradle trough (open toward camera/top so you watch the ball rattle inside!)
  const frames = curve.computeFrenetFrames(segments, false);
  const pts = curve.getPoints(segments);
  const arcStart = -Math.PI * 0.15;
  const arcLen = Math.PI * 1.3;

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= segments; i++) {
    const P = pts[i];
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const u = i / segments;

    // Orient opening upward/frontward (+Y / +Z) for crisp camera visibility
    const upRef = new THREE.Vector3(0.15, 0.72, 0.68).normalize();
    const T = frames.tangents[i];
    let openDir = upRef.clone().addScaledVector(T, -upRef.dot(T));
    if (openDir.lengthSq() < 1e-4) {
      openDir.copy(N);
    } else {
      openDir.normalize();
    }
    const sideDir = new THREE.Vector3().crossVectors(T, openDir).normalize();

    for (let j = 0; j <= radialSegs; j++) {
      const v = j / radialSegs;
      // Leave the open window centered around openDir (angle = 0), build cradle around the back
      const theta = Math.PI * 0.36 + v * arcLen;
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

  // Darker inner liner slightly inset
  const innerMatDouble = innerMat.clone();
  innerMatDouble.side = THREE.BackSide;
  const innerCradle = new THREE.Mesh(cradleGeo, innerMatDouble);
  innerCradle.scale.setScalar(0.985);
  group.add(innerCradle);

  // Full 360° retaining bands / grate hoops spaced along the chute so it reads as an enclosed pipe with cutaway grates
  const hoopGeo = new THREE.TorusGeometry(radius * 1.05, 0.038, 7, 18);
  for (let b = 0; b <= bandCount; b++) {
    const t = Math.min(0.98, Math.max(0.02, b / Math.max(1, bandCount)));
    const pt = curve.getPointAt(t);
    const tan = curve.getTangentAt(t);
    const hoop = new THREE.Mesh(hoopGeo, bandMat);
    hoop.position.copy(pt);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
    hoop.quaternion.copy(q);
    hoop.castShadow = true;
    group.add(hoop);
  }

  return group;
}

/**
 * Build Cup Iris Trapdoor, Cutaway Exit Chute to the deck below, AND Side Scupper Diverter Pipe
 * for the "Par or Die" Over-Par gag!
 */
export function buildCupChuteAssembly(cup, chuteStyle = 'speakingTube', opts = {}, mats = {}) {
  const group = new THREE.Group();
  const isShortcut = Boolean(opts.isShortcut);
  const hullSideX = opts.hullSideX ?? (cup.x >= 0 ? 4.4 : -4.4);
  const sideSign = hullSideX >= cup.x ? 1 : -1;

  const brassMat = mats.brass || mats.gold;
  const goldMat = mats.gold;
  const ironMat = mats.castIron || mats.iron;
  const darkWoodMat = mats.darkWood;
  const copperMat = mats.copper || brassMat;

  // 1. Mechanical Brass Iris Hatch at the bottom of the cup (y = cup.y - 0.25)
  const irisGroup = new THREE.Group();
  irisGroup.position.set(cup.x, cup.y - 0.25, cup.z);

  const irisMat = new THREE.MeshStandardMaterial({
    color: isShortcut ? '#fbbf24' : '#b48234',
    emissive: isShortcut ? '#b45309' : '#1e1b18',
    emissiveIntensity: isShortcut ? 0.45 : 0.1,
    roughness: 0.3,
    metalness: 0.78,
  });

  const leftLeaf = new THREE.Mesh(
    new THREE.CylinderGeometry(cup.radius * 0.94, cup.radius * 0.94, 0.045, 16, 1, false, 0, Math.PI),
    irisMat
  );
  const rightLeaf = new THREE.Mesh(
    new THREE.CylinderGeometry(cup.radius * 0.94, cup.radius * 0.94, 0.045, 16, 1, false, Math.PI, Math.PI),
    irisMat
  );
  irisGroup.add(leftLeaf, rightLeaf);
  group.add(irisGroup);

  // If Hole 18 keel vault, build sunken treasure shrine vault base instead of lower exit tube
  if (chuteStyle === 'keelVault' && !isShortcut) {
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(cup.radius + 0.28, cup.radius + 0.55, 0.9, 12),
      goldMat
    );
    pedestal.position.set(cup.x, cup.y - 0.78, cup.z);
    group.add(pedestal);

    return {
      group,
      exitCurve: null,
      scupperCurve: null,
      triggerIris: () => {},
      update: () => {},
    };
  }

  // 2. Spiraling Cutaway Exit Chute descending to the deck below (y = cup.y - 0.28 -> cup.y - 4.8)
  const p0 = new THREE.Vector3(cup.x, cup.y - 0.22, cup.z);
  const p1 = new THREE.Vector3(cup.x + sideSign * 0.35, cup.y - 1.15, cup.z + 0.45);
  const p2 = new THREE.Vector3(cup.x - sideSign * 0.85, cup.y - 2.35, cup.z + 0.95);
  const p3 = new THREE.Vector3(cup.x + sideSign * 0.45, cup.y - 3.55, cup.z + 0.35);
  const p4 = new THREE.Vector3(cup.x, cup.y - 4.75, cup.z - 0.25);
  const exitCurve = new THREE.CatmullRomCurve3([p0, p1, p2, p3, p4]);

  let outerMat = brassMat;
  let bandMat = goldMat;
  if (isShortcut) {
    outerMat = goldMat;
    bandMat = brassMat;
  } else if (chuteStyle === 'mastChute') {
    outerMat = mats.wood || darkWoodMat;
    bandMat = darkWoodMat;
  } else if (chuteStyle === 'bilgePipe') {
    outerMat = copperMat;
    bandMat = ironMat;
  }

  const innerMat = new THREE.MeshStandardMaterial({
    color: isShortcut ? '#451a03' : chuteStyle === 'bilgePipe' ? '#0d3b3e' : '#1e1915',
    emissive: isShortcut ? '#d97706' : chuteStyle === 'bilgePipe' ? '#0d9488' : '#000000',
    emissiveIntensity: isShortcut ? 0.35 : chuteStyle === 'bilgePipe' ? 0.28 : 0,
    roughness: 0.55,
  });

  const chuteMesh = buildCutawayTubeMesh(exitCurve, 0.3, 30, 12, outerMat, innerMat, bandMat, 6);
  group.add(chuteMesh);

  // Flared intake collar directly beneath the cup slab
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.38, 16), bandMat);
  collar.position.set(cup.x, cup.y - 0.44, cup.z);
  group.add(collar);

  // 3. "Par or Die" Side Scupper Diverter Pipe (spits Over-Par balls comically out the hull side!)
  let scupperCurve = null;
  let scupperFlap = null;
  if (!isShortcut) {
    const scupperY = cup.y - 0.32;
    const mouthX = hullSideX + sideSign * 0.35;
    const pipeStart = new THREE.Vector3(cup.x + sideSign * 0.28, scupperY, cup.z);
    const pipeMid = new THREE.Vector3((cup.x + mouthX) * 0.5, scupperY - 0.08, cup.z + 0.15);
    const pipeMouth = new THREE.Vector3(mouthX, scupperY - 0.16, cup.z + 0.22);

    const pipeBuildCurve = new THREE.QuadraticBezierCurve3(pipeStart, pipeMid, pipeMouth);
    const scupperGeo = new THREE.TubeGeometry(pipeBuildCurve, 14, 0.22, 10, false);
    const scupperPipe = new THREE.Mesh(scupperGeo, ironMat);
    scupperPipe.castShadow = true;
    group.add(scupperPipe);

    // Flared brass scupper mouth & hinged clank flap at the outer hull edge
    const mouthGroup = new THREE.Group();
    mouthGroup.position.copy(pipeMouth);
    mouthGroup.rotation.z = -sideSign * Math.PI * 0.5;

    const bellRim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.22, 0.22, 14), brassMat);
    mouthGroup.add(bellRim);

    scupperFlap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 12), goldMat);
    scupperFlap.position.set(0, 0.13, 0);
    mouthGroup.add(scupperFlap);
    group.add(mouthGroup);

    // Full ballistic curve for Over-Par ball spit: inside cup -> through scupper pipe -> flying arc overboard!
    scupperCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cup.x, cup.y - 0.14, cup.z),
      pipeStart,
      pipeMouth,
      new THREE.Vector3(mouthX + sideSign * 1.65, scupperY + 0.42, cup.z + 0.45),
      new THREE.Vector3(mouthX + sideSign * 3.4, scupperY - 1.9, cup.z + 0.75),
    ]);
  }

  let irisMode = 'closed'; // 'closed' | 'open' | 'reject'
  let irisAnim = 0;

  const triggerIris = (mode = 'open') => {
    irisMode = mode;
    irisAnim = 0;
    if (mode === 'reject') {
      irisMat.color.set('#ef4444');
      irisMat.emissive.set('#dc2626');
      irisMat.emissiveIntensity = 1.1;
    } else if (mode === 'open') {
      irisMat.emissive.set('#10b981');
      irisMat.emissiveIntensity = 0.55;
    }
  };

  const update = (realTime, dt = 0.016) => {
    if (irisMode === 'open') {
      irisAnim = Math.min(1, irisAnim + dt * 5.5);
      leftLeaf.position.z = -irisAnim * cup.radius * 0.92;
      rightLeaf.position.z = irisAnim * cup.radius * 0.92;
    } else if (irisMode === 'reject') {
      irisAnim = Math.min(1, irisAnim + dt * 3.2);
      // Shake & pop open the outer scupper flap when spitting ball out!
      irisGroup.position.y = cup.y - 0.25 + Math.sin(irisAnim * Math.PI * 6) * 0.03 * (1 - irisAnim);
      if (scupperFlap) {
        const openFlap = irisAnim > 0.22 ? Math.min(1, (irisAnim - 0.22) * 4.5) : 0;
        scupperFlap.rotation.x = openFlap * 1.35;
      }
    }
  };

  return { group, exitCurve, scupperCurve, triggerIris, update };
}

/**
 * Build Overhead Arrival Chute curving in from the upper flank onto a hole's Tee (Holes 2..18)
 * Positioned off the flank so it never obstructs camera sightlines or forward putts.
 */
export function buildArrivalChuteAssembly(tee, chuteStyle = 'speakingTube', opts = {}, mats = {}) {
  const group = new THREE.Group();
  const isShortcut = Boolean(opts.isShortcut);
  const sideSign = opts.sideSign ?? (tee.x >= 0 ? 1 : -1);

  const brassMat = mats.brass || mats.gold;
  const goldMat = mats.gold;
  const ironMat = mats.castIron || mats.iron;
  const copperMat = mats.copper || brassMat;
  const darkWoodMat = mats.darkWood;

  // Pipe curves gracefully down from upper deck flank and stops cleanly 1.05u above & behind tee
  const pTop = new THREE.Vector3(tee.x + sideSign * 2.1, tee.y + 4.2, tee.z + 1.15);
  const pUpper = new THREE.Vector3(tee.x + sideSign * 1.35, tee.y + 2.55, tee.z + 0.92);
  const pElbow = new THREE.Vector3(tee.x + sideSign * 0.62, tee.y + 1.38, tee.z + 0.62);
  const pNozzle = new THREE.Vector3(tee.x + sideSign * 0.22, tee.y + 0.96, tee.z + 0.36);

  const pipeCurve = new THREE.CatmullRomCurve3([pTop, pUpper, pElbow, pNozzle]);

  let outerMat = brassMat;
  let bandMat = goldMat;
  if (isShortcut) {
    outerMat = goldMat;
    bandMat = brassMat;
  } else if (chuteStyle === 'mastChute') {
    outerMat = mats.wood || darkWoodMat;
    bandMat = darkWoodMat;
  } else if (chuteStyle === 'bilgePipe') {
    outerMat = copperMat;
    bandMat = ironMat;
  }

  const innerMat = new THREE.MeshStandardMaterial({
    color: isShortcut ? '#451a03' : '#1b1917',
    roughness: 0.6,
  });

  const chuteMesh = buildCutawayTubeMesh(pipeCurve, 0.27, 22, 10, outerMat, innerMat, bandMat, 4);
  group.add(chuteMesh);

  // Flared brass delivery nozzle aimed onto the tee pad
  const tan = pipeCurve.getTangentAt(1);
  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.27, 0.24, 14, 1, true), bandMat);
  nozzle.position.copy(pNozzle);
  nozzle.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
  group.add(nozzle);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.042, 7, 16), isShortcut ? goldMat : brassMat);
  rim.position.copy(pNozzle);
  rim.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
  group.add(rim);

  // Full ball drop curve: slides down cutaway pipe -> hops out nozzle -> settles cleanly onto tee center
  const arrivalCurve = new THREE.CatmullRomCurve3([
    pTop,
    pUpper,
    pElbow,
    pNozzle,
    new THREE.Vector3(tee.x + sideSign * 0.07, tee.y + 0.42, tee.z + 0.12),
    new THREE.Vector3(tee.x, tee.y + 0.19, tee.z),
  ]);

  return { group, arrivalCurve };
}

/** Build Golden Captain's Shortcut Cup & Flag visual */
export function buildShortcutCupVisual(sc, mats) {
  const group = new THREE.Group();
  const r = sc.radius ?? 0.36;

  const sleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(r, r * 0.95, 0.34, 24, 1, true),
    mats.cupInner
  );
  sleeve.position.set(sc.x, sc.y - 0.17, sc.z);
  group.add(sleeve);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.038, 10, 26), mats.gold);
  rim.rotation.x = Math.PI / 2;
  rim.position.set(sc.x, sc.y + 0.01, sc.z);
  group.add(rim);

  // Spinning golden star beacon ring around the shortcut cup
  const haloMat = new THREE.MeshBasicMaterial({
    color: '#fde047',
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const halo = new THREE.Mesh(new THREE.RingGeometry(r + 0.08, r + 0.2, 24), haloMat);
  halo.rotation.x = -Math.PI / 2;
  halo.position.set(sc.x, sc.y + 0.016, sc.z);
  group.add(halo);

  // Mini golden compass pips around rim
  const spinGroup = new THREE.Group();
  spinGroup.position.set(sc.x, sc.y + 0.03, sc.z);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const pip = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), mats.gold);
    pip.position.set(Math.cos(a) * (r + 0.14), 0.02, Math.sin(a) * (r + 0.14));
    spinGroup.add(pip);
  }
  group.add(spinGroup);

  const flagHolder = new THREE.Group();
  flagHolder.position.set(sc.x, sc.y, sc.z);
  const flag = createHoleFlag(mats.shortcutFlagTex || mats.jollyRogerTex);
  flag.scale.setScalar(0.88);
  flagHolder.add(flag);
  group.add(flagHolder);

  const update = (realTime, ballPos, wind, unlocked = true) => {
    group.visible = unlocked;
    if (!unlocked) return;
    spinGroup.rotation.y = realTime * 1.8;
    haloMat.opacity = 0.55 + Math.sin(realTime * 4.5) * 0.22;
    const dist = Math.hypot(ballPos.x - sc.x, ballPos.z - sc.z);
    flag.userData.update?.(realTime, dist, wind);
  };

  return { group, update };
}

/** Build Golden Star Bonus Tee Mat for holes with a Captain's Shortcut arrival! */
export function buildShortcutTeeVisual(st, mats) {
  const group = new THREE.Group();
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.024, 0.54), mats.gold);
  frame.position.y = 0.012;
  frame.receiveShadow = true;
  group.add(frame);

  const pad = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.028, 0.42),
    new THREE.MeshStandardMaterial({ color: '#10b981', roughness: 0.72, metalness: 0.08 })
  );
  pad.position.y = 0.015;
  pad.receiveShadow = true;
  group.add(pad);

  for (const side of [-1, 1]) {
    const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.075, 0), mats.gold);
    star.position.set(side * 0.4, 0.09, 0);
    group.add(star);
  }

  group.position.set(st.x, (st.y ?? 0) + 0.003, st.z);
  return group;
}

/**
 * Ship Contraption 1: Grand Rotating Ship's Helm Wheel Archway (mover.kind === 'shipWheel')
 * Drop-in visual sibling of windmill with 8 turned helm spokes & 4 broad sail-paddles.
 */
export function buildShipWheelMover(m, mats) {
  const root = new THREE.Group();
  root.position.set(m.x, m.y, m.z);

  const woodMat = mats.darkWood;
  const brassMat = mats.brass || mats.gold;
  const sailMat = mats.pirateSailcloth || getSharedSailclothMaterial(true);
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#c49a62', roughness: 0.88 });

  // Twin carved oak helm binnacle posts flanking the fairway tunnel
  for (const sx of [-1.22, 1.22]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.62, 0.78), woodMat);
    post.position.set(sx, 0.81, 0);
    post.castShadow = true;
    post.receiveShadow = true;
    root.add(post);

    const band = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.14, 0.84), brassMat);
    band.position.set(sx, 1.42, 0);
    root.add(band);
  }

  // Carved Captain's Helm Crossbeam & Brass Compass Binnacle Dome on top
  const beam = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.36, 0.82), woodMat);
  beam.position.set(0, 1.72, 0);
  beam.castShadow = true;
  root.add(beam);

  const binnacle = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.46, 0.52, 10), brassMat);
  binnacle.position.set(0, 2.14, 0);
  root.add(binnacle);

  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 10), mats.gold);
  dome.position.set(0, 2.45, 0);
  root.add(dome);

  // Rotating 8-spoked Ship's Helm Wheel + 4 physical sail-paddles at z = +0.35
  const hub = new THREE.Group();
  hub.position.set(0, m.hubHeight, 0.35);

  const centerBoss = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.36, 14), brassMat);
  centerBoss.rotation.x = Math.PI / 2;
  hub.add(centerBoss);

  const outerWheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.085, 8, 24), woodMat);
  outerWheelRim.castShadow = true;
  hub.add(outerWheelRim);

  const brassInlayRim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.032, 6, 24), mats.gold);
  brassInlayRim.position.z = 0.06;
  hub.add(brassInlayRim);

  // 8 turned wooden helm handles around the wheel
  for (let s = 0; s < 8; s++) {
    const a = (s / 8) * Math.PI * 2;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.05, 1.92, 8), woodMat);
    handle.rotation.z = a + Math.PI / 2;
    hub.add(handle);

    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), mats.gold);
    knob.position.set(Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0);
    hub.add(knob);
  }

  // 4 broad cambered sailcloth-wrapped helm paddles matching exact physics bladeLen & bladeWidth
  const paddleLen = m.bladeLen * 0.72;
  const paddleGeo = new THREE.PlaneGeometry(paddleLen, m.bladeWidth, 10, 5);
  const pPos = paddleGeo.attributes.position;
  for (let i = 0; i < pPos.count; i++) {
    const u = pPos.getX(i) / Math.max(1e-4, paddleLen * 0.5);
    const v = pPos.getY(i) / Math.max(1e-4, m.bladeWidth * 0.5);
    // Cambered wind-filled sail pocket pinned tighter near the wooden spar edge (v -> -1)
    const sparPin = 0.35 + 0.65 * Math.max(0, (v + 1) * 0.5);
    const camber = (1 - u * u * 0.45) * (1 - v * v * 0.35) * 0.075 * sparPin;
    pPos.setZ(i, camber);
  }
  paddleGeo.computeVertexNormals();

  const lashingGeo = new THREE.TorusGeometry(0.068, 0.014, 5, 10);
  for (let k = 0; k < 4; k++) {
    const arm = new THREE.Group();
    arm.rotation.z = (k * Math.PI) / 2;

    const spar = new THREE.Mesh(new THREE.BoxGeometry(m.bladeLen, 0.11, 0.09), woodMat);
    spar.position.x = m.bladeLen * 0.5;
    spar.castShadow = true;
    arm.add(spar);

    const paddle = new THREE.Mesh(paddleGeo, sailMat);
    paddle.position.set(m.bladeLen * 0.6, 0.045, 0.032);
    paddle.castShadow = true;
    paddle.receiveShadow = true;
    arm.add(paddle);

    // Hemp roband lashings tying the sailcloth blade onto the wooden helm spar
    for (let r = 0; r < 4; r++) {
      const rx = m.bladeLen * (0.3 + r * 0.2);
      const lash = new THREE.Mesh(lashingGeo, ropeMat);
      lash.rotation.y = Math.PI / 2;
      lash.position.set(rx, -0.01, 0.01);
      arm.add(lash);
    }

    hub.add(arm);
  }

  root.add(hub);
  return { root, hub };
}

/**
 * Ship Contraption 2: Recoiling Broadside Naval Cannon on Wheeled Oak Carriage (mover.kind === 'cannonCarriage')
 * Fires out the gunport with a muzzle flash, recoils across the deck on wooden tracks, then rolls back!
 */
export function buildCannonCarriageMover(m, mats) {
  const group = new THREE.Group();
  const h = m.h ?? 0.56;
  const w = m.w ?? 0.78;
  const d = m.d ?? 0.85;
  const dirX = m.dirX ?? 1;
  const dirZ = m.dirZ ?? 0;
  // Recoil moves along (dirX, dirZ), so the cannon barrel aims OPPOSITE (-dirX, -dirZ) out the gunport!
  const recoilAngle = Math.atan2(dirX, dirZ);

  const woodMat = mats.darkWood;
  const ironMat = mats.castIron || mats.iron;
  const brassMat = mats.brass || mats.gold;

  // Deck recoil guide planks & iron breach-rope bollards
  const strokeLen = m.strokeLen ?? 2.8;
  const trackGroup = new THREE.Group();
  trackGroup.position.set(m.x + dirX * strokeLen * 0.5, m.y + 0.012, m.z + dirZ * strokeLen * 0.5);
  trackGroup.rotation.y = recoilAngle;
  for (const sx of [-0.26, 0.26]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.022, strokeLen + 0.7), ironMat);
    rail.position.x = sx;
    trackGroup.add(rail);
  }
  group.add(trackGroup);

  // Moving Naval Cannon Carriage (ramGroup)
  const ramGroup = new THREE.Group();
  ramGroup.position.set(m.x, m.y, m.z);

  const oriented = new THREE.Group();
  oriented.rotation.y = recoilAngle;
  ramGroup.add(oriented);

  // Stepped oak naval carriage cheeks
  const carriageBody = new THREE.Mesh(new THREE.BoxGeometry(w * 0.82, h * 0.58, d * 0.92), woodMat);
  carriageBody.position.y = h * 0.36;
  carriageBody.castShadow = true;
  carriageBody.receiveShadow = true;
  oriented.add(carriageBody);

  // 4 iron-rimmed wooden truck wheels
  const wheelGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.08, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  for (const wx of [-w * 0.44, w * 0.44]) {
    for (const wz of [-d * 0.3, d * 0.3]) {
      const wheel = new THREE.Mesh(wheelGeo, ironMat);
      wheel.position.set(wx, 0.14, wz);
      wheel.castShadow = true;
      oriented.add(wheel);
    }
  }

  // Heavy cast-iron cannon barrel pointing toward -Z in local recoil space (out the gunport!)
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.23, d * 1.18, 14), ironMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.set(0, h * 0.74, -0.08);
  barrel.castShadow = true;
  oriented.add(barrel);

  const cascabel = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), brassMat);
  cascabel.position.set(0, h * 0.74, d * 0.52);
  oriented.add(cascabel);

  const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.032, 7, 14), brassMat);
  muzzleRing.position.set(0, h * 0.74, -d * 0.65);
  oriented.add(muzzleRing);

  // Sizzling touch-hole fuse spark & firing muzzle flash puff!
  const sparkMat = new THREE.MeshBasicMaterial({ color: '#fde047' });
  const fuseSpark = new THREE.Mesh(new THREE.OctahedronGeometry(0.085, 0), sparkMat);
  fuseSpark.position.set(0, h * 0.96, d * 0.32);
  oriented.add(fuseSpark);

  const flashMat = new THREE.MeshBasicMaterial({
    color: '#fb923c',
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const muzzleFlash = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), flashMat);
  muzzleFlash.position.set(0, h * 0.74, -d * 0.85);
  oriented.add(muzzleFlash);

  group.add(ramGroup);

  const updateCannonFx = (ext, punching, realTime) => {
    const s = 0.7 + Math.sin(realTime * 28) * 0.3;
    fuseSpark.scale.setScalar(punching ? 1.5 : ext < 0.05 ? s * 1.25 : 0.45);
    if (punching) {
      muzzleFlash.visible = true;
      const p = 1 - Math.min(1, ext);
      muzzleFlash.scale.setScalar(0.8 + (1 - p) * 1.1);
      flashMat.opacity = Math.max(0, p * 0.85);
    } else {
      muzzleFlash.visible = false;
      flashMat.opacity = 0;
    }
  };

  return { group, ramGroup, updateCannonFx };
}

/**
 * Ship Contraption 3: Sweeping Bioluminescent Kraken Tentacle (mover.kind === 'krakenTentacle')
 * Bursts through a shattered hull breach in the bilge and sweeps across the deck!
 */
export function buildKrakenTentacleMover(m, mats) {
  const root = new THREE.Group();
  root.position.set(m.x, m.y, m.z);

  const skinMat = new THREE.MeshStandardMaterial({
    color: '#5b21b6',
    emissive: '#2e1065',
    emissiveIntensity: 0.45,
    roughness: 0.38,
    flatShading: true,
  });
  const suckerMat = new THREE.MeshStandardMaterial({
    color: '#2dd4bf',
    emissive: '#14b8a6',
    emissiveIntensity: 1.25,
    roughness: 0.2,
  });
  const foamMat = new THREE.MeshBasicMaterial({
    color: '#5eead4',
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  // Shattered timber & glowing seawater breach ring at tentacle base
  const breachRing = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.58, 18), foamMat);
  breachRing.rotation.x = -Math.PI / 2;
  breachRing.position.y = 0.02;
  root.add(breachRing);

  for (let s = 0; s < 6; s++) {
    const a = (s / 6) * Math.PI * 2;
    const shard = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.36, 4), mats.darkWood);
    shard.position.set(Math.cos(a) * 0.42, 0.14, Math.sin(a) * 0.42);
    shard.rotation.z = -Math.cos(a) * 0.45;
    shard.rotation.x = Math.sin(a) * 0.45;
    root.add(shard);
  }

  // Sweeping tentacle arm pivot (rotates around Y to match physics segment from base -> tip)
  const armPivot = new THREE.Group();
  root.add(armPivot);

  const len = m.len ?? 2.5;
  const thick = m.thick ?? 0.3;
  const segCount = 7;

  const curlGroup = new THREE.Group();
  armPivot.add(curlGroup);

  for (let i = 0; i < segCount; i++) {
    const u0 = i / segCount;
    const u1 = (i + 1) / segCount;
    const segLen = len / segCount;
    const r0 = thick * (1.12 - u0 * 0.72);
    const r1 = thick * (1.12 - u1 * 0.72);
    const archY = Math.sin(u0 * Math.PI) * 0.24 + 0.18;

    const seg = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, segLen * 1.08, 9), skinMat);
    seg.rotation.x = Math.PI / 2;
    seg.position.set(0, archY, (i + 0.5) * segLen);
    seg.castShadow = true;
    curlGroup.add(seg);

    // Glowing bioluminescent suction cups along both flanks
    if (i < segCount - 1) {
      for (const side of [-1, 1]) {
        const sucker = new THREE.Mesh(new THREE.SphereGeometry(r0 * 0.36, 7, 6), suckerMat);
        sucker.position.set(side * r0 * 0.85, archY - 0.03, (i + 0.5) * segLen);
        curlGroup.add(sucker);
      }
    }
  }

  // Curled tip finial
  const tipCurl = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.065, 6, 12, Math.PI * 1.3), skinMat);
  tipCurl.rotation.y = Math.PI / 2;
  tipCurl.position.set(0, 0.34, len - 0.05);
  curlGroup.add(tipCurl);

  const updateTentacle = (theta, isFrozen, realTime, dt = 0.016) => {
    breachRing.scale.setScalar(0.92 + Math.sin(realTime * 4.2) * 0.1);
    if (isFrozen) {
      // Shocked/banished tentacle rears straight up out of the fairway!
      curlGroup.rotation.x += (-Math.PI * 0.48 - curlGroup.rotation.x) * Math.min(1, dt * 7);
    } else {
      curlGroup.rotation.x += (0 - curlGroup.rotation.x) * Math.min(1, dt * 8);
      armPivot.rotation.y = theta;
    }
  };

  return { root, armPivot, updateTentacle };
}

/** Build Barnacle-Encrusted Bilge Water Geyser Grate (pirate-ship variant of steamVents) */
export function buildBilgeGeyser(v, mats) {
  const group = new THREE.Group();
  const r = v.r ?? 0.95;

  const ironMat = mats.castIron || mats.iron;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.72, 0.085, 8, 18), ironMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.04;
  group.add(rim);

  const grate = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.7, r * 0.7, 0.035, 14), mats.darkWood);
  grate.position.y = 0.018;
  group.add(grate);

  // Barnacle bumps around the leaking grate
  const barnacleMat = new THREE.MeshStandardMaterial({ color: '#94a3b8', roughness: 0.85, flatShading: true });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.4;
    const b = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.12, 6), barnacleMat);
    b.position.set(Math.cos(a) * r * 0.74, 0.06, Math.sin(a) * r * 0.74);
    group.add(b);
  }

  const warnMat = new THREE.MeshStandardMaterial({
    color: '#2dd4bf',
    emissive: '#0d9488',
    emissiveIntensity: 0,
    transparent: true,
    opacity: 0.78,
    roughness: 0.15,
  });
  const glowDisc = new THREE.Mesh(new THREE.CircleGeometry(r * 0.62, 16), warnMat);
  glowDisc.rotation.x = -Math.PI / 2;
  glowDisc.position.y = 0.045;
  group.add(glowDisc);

  // Rising bioluminescent seawater splash rings
  const rings = [];
  for (let i = 0; i < 4; i++) {
    const rMat = new THREE.MeshStandardMaterial({
      color: '#ccfbf1',
      emissive: '#2dd4bf',
      emissiveIntensity: 0.65,
      transparent: true,
      opacity: 0,
      roughness: 0.35,
      depthWrite: false,
    });
    const puff = new THREE.Mesh(new THREE.TorusGeometry(r * 0.4, 0.13, 7, 14), rMat);
    puff.rotation.x = Math.PI / 2;
    group.add(puff);
    rings.push({ mesh: puff, mat: rMat, offset: i * 0.25 });
  }

  group.position.set(v.x, v.y + 0.005, v.z);
  return { group, def: v, warnMat, rings };
}

/** Build miniature perspective-scaled Pirate Galleon + Ocean far below the High Rigging holes (Holes 1–3)! */
function buildDistantLowerGalleon(mats) {
  const group = new THREE.Group();
  const hullDark =
    mats.hullDark ||
    new THREE.MeshStandardMaterial({ color: '#2b1b12', roughness: 0.82 });
  const hullDarkExtrude = mats.hullDarkExtrude || hullDark;
  const deckWood =
    mats.deckWoodExtrude ||
    mats.wood ||
    new THREE.MeshStandardMaterial({ color: '#8f5d34', roughness: 0.8 });
  const sailMat = mats.pirateSailcloth || getSharedSailclothMaterial(true);
  const jibMat = mats.sailcloth || getSharedSailclothMaterial(false);
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#c49a62', roughness: 0.88 });

  // Broad realistic moonlit ocean surface 15.5 units below the crow's nest / yardarms
  const oceanMat = mats.moonlitOcean || mats.water;
  if (mats.moonlitOcean) {
    mats.moonlitOcean.uniforms.uHullCenter.value.set(0.0, -1.5);
    mats.moonlitOcean.uniforms.uHullRadii.value.set(6.0, 19.5);
  }
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(230, 230, 72, 72), oceanMat);
  sea.rotation.x = -Math.PI / 2;
  sea.position.y = -15.5;
  group.add(sea);

  // Full galleon hull silhouette resting on the waves below
  const ship = new THREE.Group();
  ship.position.set(0, -14.8, -0.5);

  const hullShape = new THREE.Shape();
  hullShape.moveTo(-4.8, -16.0);
  hullShape.lineTo(4.8, -16.0);
  hullShape.lineTo(5.6, -3.0);
  hullShape.lineTo(5.6, 11.0);
  hullShape.lineTo(4.4, 16.5);
  hullShape.lineTo(0, 21.5);
  hullShape.lineTo(-4.4, 16.5);
  hullShape.lineTo(-5.6, 11.0);
  hullShape.lineTo(-5.6, -3.0);
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 2.2, bevelEnabled: false });
  hullGeo.rotateX(-Math.PI / 2);
  const hullMesh = new THREE.Mesh(hullGeo, hullDarkExtrude);
  ship.add(hullMesh);

  const deckGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.15, bevelEnabled: false });
  deckGeo.rotateX(-Math.PI / 2);
  const deckMesh = new THREE.Mesh(deckGeo, deckWood);
  deckMesh.scale.set(0.92, 1, 0.95);
  deckMesh.position.y = 2.15;
  ship.add(deckMesh);

  // Bowsprit jutting forward over the sea
  const sprit = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, 7.5, 8), hullDark);
  sprit.rotation.x = Math.PI / 2 - 0.25;
  sprit.position.set(0, 2.8, -23.5);
  ship.add(sprit);

  // Warm glowing stern-castle & bow lanterns down on the distant galleon hull
  const distantLampMat = new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: '#f59e0b',
    emissiveIntensity: 1.85,
    roughness: 0.2,
  });
  for (const [lx, ly, lz] of [[-2.4, 3.1, 15.6], [0, 3.35, 15.9], [2.4, 3.1, 15.6], [0, 2.9, -18.5]]) {
    const pip = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), distantLampMat);
    pip.position.set(lx, ly, lz);
    ship.add(pip);
  }

  // Billowing lower main-course & fore-course rigged sails partway down the masts
  const sails = [];
  const pennants = [];
  for (const [mz, sw, sy] of [[3.5, 9.6, 7.2], [-8.5, 8.3, 6.6]]) {
    const spar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, sw + 1.4, 8), hullDark);
    spar.rotation.z = Math.PI / 2;
    spar.position.set(0, sy + 1.85, mz);
    ship.add(spar);

    const courseSail = createRiggedSail({
      width: sw,
      height: 3.7,
      segX: 16,
      segY: 9,
      maxBelly: 0.92,
      footArch: 0.17,
      crimsonStripe: true,
      hasReefPoints: true,
      hasSheetRopes: true,
      sailMaterial: sailMat,
      ropeMaterial: ropeMat,
      phase: mz * 0.6,
    });
    courseSail.group.position.set(0, sy + 1.8, mz - 0.08);
    ship.add(courseSail.group);
    sails.push(courseSail);
  }

  // Triangular bowsprit jib / forestay headsail catching the moonlit breeze over the bow wake
  const bowJib = createJibSail({
    topPoint: new THREE.Vector3(0, 8.9, -8.7),
    tackPoint: new THREE.Vector3(0, 3.65, -26.4),
    clewPoint: new THREE.Vector3(0, 3.25, -14.8),
    segU: 12,
    segV: 10,
    maxBelly: 0.78,
    sailMaterial: jibMat,
    ropeMaterial: ropeMat,
    phase: 1.1,
  });
  ship.add(bowJib.group);
  sails.push(bowJib);

  // Tilted stern-castle ensign staff & streaming pirate banner above the stern lanterns
  const sternStaff = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.07, 3.1, 7), hullDark);
  sternStaff.position.set(0, 4.45, 16.4);
  sternStaff.rotation.x = 0.28;
  ship.add(sternStaff);

  const sternPennant = createShipMastPennant({
    length: 2.6,
    height: 0.56,
    texture: mats.jollyRogerTex,
    headwayMph: 5.2,
    phase: 2.1,
  });
  sternPennant.position.set(0, 5.82, 16.82);
  ship.add(sternPennant);
  pennants.push(sternPennant);

  group.add(ship);
  return { group, ship, sails, pennants };
}

/**
 * Build the complete 6-Zone Pirate Galleon Surroundings for any Pirate Ship Hole!
 */
export function buildPirateShipEnvironment(course, mats) {
  const group = new THREE.Group();
  const spec = course.pirateShip || {};
  const zone = spec.zone || 'weatherDeck';
  const isl = course.island || { cx: 0, cz: 0, rx: 6, rz: 9, baseY: -0.25 };
  const rng = createRng(course.id * 131 + 7);

  const lanterns = [];
  const animTentacles = [];
  let billowingSails = [];
  let shipPennants = [];

  const hullDark =
    mats.hullDark ||
    new THREE.MeshStandardMaterial({ color: '#2b1b13', roughness: 0.82 });
  const hullMid =
    mats.hullMid ||
    new THREE.MeshStandardMaterial({ color: '#452c1e', roughness: 0.78 });
  const mahogany =
    mats.mahogany ||
    new THREE.MeshStandardMaterial({ color: '#4a2118', roughness: 0.62, metalness: 0.1 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#c49a62', roughness: 0.9 });
  const sailMat = mats.pirateSailcloth || getSharedSailclothMaterial(true);
  const plainSailMat = mats.sailcloth || getSharedSailclothMaterial(false);
  const ironMat = mats.castIron || mats.iron;
  const brassMat = mats.brass || mats.gold;

  // =========================================================================
  // ZONE 1: HIGH RIGGING & MASTS (Holes 1–3: Crow's Nest, Yardarms, Ratlines)
  // =========================================================================
  if (zone === 'rigging') {
    const lower = buildDistantLowerGalleon(mats);
    group.add(lower.group);
    billowingSails = [...lower.sails];
    shipPennants = [...lower.pennants];

    // Massive Mainmast & Foremast timber trunks rising from the distant ship right up under the tee & cup!
    const mastPillars = spec.masts || [
      { x: course.tee.x, z: course.tee.z, topY: course.tee.y - 0.08, r: 0.62 },
      { x: course.cup.x, z: course.cup.z, topY: course.cup.y - 0.12, r: 0.54 },
    ];
    for (const mp of mastPillars) {
      const h = 15.5 + mp.topY;
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(mp.r * 0.85, mp.r * 1.28, h, 12), hullMid);
      mast.position.set(mp.x, mp.topY - h * 0.5, mp.z);
      mast.castShadow = true;
      group.add(mast);

      // Trestle-tree timber platform bracket supporting the yardarm/crow's nest
      const trestle = new THREE.Mesh(new THREE.BoxGeometry(mp.r * 3.8, 0.32, mp.r * 3.8), hullDark);
      trestle.position.set(mp.x, mp.topY - 0.22, mp.z);
      group.add(trestle);

      // Hemp rope woolding bands around the mast
      for (const wy of [-0.6, -2.2, -4.4]) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(mp.r * 0.92, 0.07, 6, 14), ropeMat);
        band.rotation.x = Math.PI / 2;
        band.position.set(mp.x, mp.topY + wy, mp.z);
        group.add(band);
      }

      // Diagonal shroud cables stretching down to the ship's channels below!
      for (const side of [-1, 1]) {
        for (const zOff of [-0.65, 0.65]) {
          const pTop = new THREE.Vector3(mp.x + side * mp.r * 1.4, mp.topY - 0.25, mp.z + zOff);
          const pBot = new THREE.Vector3(side * 5.2, -12.6, mp.z + zOff * 2.4);
          const len = pTop.distanceTo(pBot);
          const mid = pTop.clone().lerp(pBot, 0.5);
          const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, len, 5), ropeMat);
          shroud.position.copy(mid);
          shroud.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            pBot.clone().sub(pTop).normalize()
          );
          group.add(shroud);
        }
      }
    }

    // Hole 1 signature: Carved Wooden Crow's Nest Bucket rail wrapping around the aft side of the tee!
    if (spec.crowsNest) {
      const nestR = 2.65;
      const staveCount = 14;
      for (let i = 0; i <= staveCount; i++) {
        // Wrap 210° around the back/sides of the Crow's Nest tee, leaving the front (-Z) wide open to putt!
        const a = -Math.PI * 0.08 + (i / staveCount) * Math.PI * 1.16;
        const sx = course.tee.x + Math.cos(a) * nestR;
        const sz = course.tee.z + Math.sin(a) * nestR;
        const stave = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.95, 0.14), hullMid);
        stave.position.set(sx, course.tee.y + 0.35, sz);
        stave.rotation.y = -a + Math.PI / 2;
        stave.castShadow = true;
        group.add(stave);
      }
      const nestHoop = new THREE.Mesh(
        new THREE.TorusGeometry(nestR, 0.065, 7, 22, Math.PI * 1.16),
        ironMat
      );
      nestHoop.rotation.x = Math.PI / 2;
      nestHoop.rotation.z = -Math.PI * 0.08;
      nestHoop.position.set(course.tee.x, course.tee.y + 0.72, course.tee.z);
      group.add(nestHoop);

      // Brass lookout spyglass mounted on the Crow's Nest rim!
      const spyglass = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.075, 0.72, 10), brassMat);
      spyglass.rotation.x = Math.PI / 2 - 0.2;
      spyglass.rotation.z = -0.35;
      spyglass.position.set(course.tee.x - nestR * 0.92, course.tee.y + 0.94, course.tee.z + 0.25);
      group.add(spyglass);
    }

    // Extended Horizontal Yardarm Spars & Billowing Topgallant Canvas Sails beneath the platforms!
    const sparSpan = Math.max(10.5, isl.rx * 2.4);
    for (const sz of [course.tee.z - 1.2, course.cup.z + 0.8]) {
      const spar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.22, sparSpan * 0.5, 10), hullMid);
      spar.rotation.z = Math.PI / 2;
      const sparL = spar.clone();
      sparL.position.set(-sparSpan * 0.25, -0.48, sz);
      const sparR = spar.clone();
      sparR.rotation.z = -Math.PI / 2;
      sparR.position.set(sparSpan * 0.25, -0.48, sz);
      group.add(sparL, sparR);

      // Diagonal yardarm lift lines from center mast truss underside out to port & starboard yard tips
      for (const side of [-1, 1]) {
        const pIn = new THREE.Vector3(side * 0.45, -0.26, sz);
        const pTip = new THREE.Vector3(side * sparSpan * 0.47, -0.46, sz);
        const liftLen = pIn.distanceTo(pTip);
        const liftRope = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, liftLen, 5), ropeMat);
        liftRope.position.copy(pIn).lerp(pTip, 0.5);
        liftRope.quaternion.setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          pTip.clone().sub(pIn).normalize()
        );
        group.add(liftRope);
      }

      // Close-up rigged topgallant sail with woven stitched panels, scalloped foot, reef knittles & clew sheets
      const topSail = createRiggedSail({
        width: sparSpan * 0.84,
        height: 3.05,
        segX: 20,
        segY: 10,
        maxBelly: 0.72,
        footArch: 0.16,
        crimsonStripe: true,
        hasReefPoints: true,
        hasSheetRopes: true,
        sailMaterial: sailMat,
        ropeMaterial: ropeMat,
        phase: sz * 0.7,
      });
      topSail.group.position.set(0, -0.52, sz - 0.08);
      group.add(topSail.group);
      billowingSails.push(topSail);
    }

    // Masthead swallowtail commission streamer mounted off the outer flank so it streams high over the sea
    const pennantSide = course.tee.x <= 0 ? -1 : 1;
    const jackStaff = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.042, 2.05, 8), hullMid);
    jackStaff.position.set(course.tee.x + pennantSide * 2.45, course.tee.y + 1.0, course.tee.z + 0.45);
    jackStaff.castShadow = true;
    group.add(jackStaff);

    const jackFinial = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), brassMat);
    jackFinial.position.set(course.tee.x + pennantSide * 2.45, course.tee.y + 2.05, course.tee.z + 0.45);
    group.add(jackFinial);

    const aloftPennant = createShipMastPennant({
      length: 2.15,
      height: 0.38,
      texture: mats.piratePennantTex,
      headwayMph: 5.0,
      phase: course.id * 1.1,
    });
    aloftPennant.position.set(course.tee.x + pennantSide * 2.45, course.tee.y + 1.92, course.tee.z + 0.45);
    group.add(aloftPennant);
    shipPennants.push(aloftPennant);

    // Warm swaying brass masthead storm-lantern casting golden firelight against cool moonlight
    const rigLampGlow = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#f59e0b',
      emissiveIntensity: 1.55,
      roughness: 0.2,
    });
    const rigLanternPivot = new THREE.Group();
    rigLanternPivot.position.set(course.tee.x + 1.85, course.tee.y + 1.55, course.tee.z - 0.85);
    const rigBracket = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.08), ironMat);
    rigBracket.position.set(-0.24, 0.04, 0);
    rigLanternPivot.add(rigBracket);
    const rigChain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.34, 5), ironMat);
    rigChain.position.y = -0.17;
    rigLanternPivot.add(rigChain);
    const rigLamp = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.12, 0.32, 6), rigLampGlow);
    rigLamp.position.y = -0.44;
    rigLanternPivot.add(rigLamp);
    const rigHood = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.14, 6), brassMat);
    rigHood.position.y = -0.25;
    rigLanternPivot.add(rigHood);
    const rigLight = new THREE.PointLight('#ff9838', 2.35, 12.5, 1.5);
    rigLight.position.set(0, -0.48, 0);
    rigLanternPivot.add(rigLight);
    group.add(rigLanternPivot);
    lanterns.push({ pivot: rigLanternPivot, phase: 0.7, light: rigLight, baseInt: 2.35 });

    const update = (realTime, activeWind = null, swellRoll = 0) => {
      // Gently heave, pitch & roll the distant lower galleon in lockstep with the moonlit ocean swells!
      const oceanRoll = swellRoll || Math.sin(realTime * 0.92) * 0.026 + Math.sin(realTime * 1.51) * 0.011;
      const oceanPitch = Math.cos(realTime * 0.83) * 0.016;
      const oceanHeave = Math.sin(realTime * 1.08) * 0.13;
      if (lower.ship) {
        lower.ship.position.y = -14.8 + oceanHeave;
        lower.ship.rotation.z = oceanRoll;
        lower.ship.rotation.x = oceanPitch;
      }

      const wind = activeWind || course.weather?.wind || null;
      for (const bs of billowingSails) {
        bs.update?.(realTime, wind, oceanRoll);
      }
      for (const sp of shipPennants) {
        sp.userData.update?.(realTime, wind);
      }
      for (const gl of lanterns) {
        gl.pivot.rotation.z = Math.sin(realTime * 1.8 + gl.phase) * 0.12 - oceanRoll * 0.8;
        gl.pivot.rotation.x = Math.cos(realTime * 1.4 + gl.phase) * 0.08;
        if (gl.light) {
          gl.light.intensity = gl.baseInt + Math.sin(realTime * 7.5 + gl.phase) * 0.22;
        }
      }
    };
    return { group, lanterns, update };
  }

  // =========================================================================
  // ZONES 2–6: SCULPTED SHIP HULL CHASSIS (Weather Deck -> Cabins -> Gun Deck -> Hold -> Bilge)
  // =========================================================================
  const rx = Math.max(4.6, isl.rx + 0.85);
  const rz = Math.max(7.2, isl.rz + 1.15);
  const cx = isl.cx;
  const cz = isl.cz;
  const baseY = isl.baseY ?? -0.25;

  // Surrounding Moonlit Ocean (Weather Deck)
  if (zone === 'weatherDeck') {
    const oceanMat = mats.moonlitOcean || mats.water;
    if (mats.moonlitOcean) {
      mats.moonlitOcean.uniforms.uHullCenter.value.set(cx, cz);
      mats.moonlitOcean.uniforms.uHullRadii.value.set(rx * 1.04, rz * 1.06);
    }
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(230, 230, 72, 72), oceanMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -2.65;
    group.add(sea);
  }

  // Sculpted Galleon Hull Apron with Cup & ShortcutCup cutouts so exit tubes stay 100% visible below!
  const hullShape = new THREE.Shape();
  const isProw = Boolean(spec.bowsprit || zone === 'bilge' && course.id === 18);
  hullShape.moveTo(-rx * 0.92, -rz * 0.96);
  hullShape.lineTo(rx * 0.92, -rz * 0.96);
  hullShape.lineTo(rx, -rz * 0.35);
  hullShape.lineTo(rx, rz * 0.58);
  if (isProw) {
    hullShape.lineTo(rx * 0.76, rz * 0.86);
    hullShape.lineTo(0, rz * 1.14);
    hullShape.lineTo(-rx * 0.76, rz * 0.86);
  } else {
    hullShape.lineTo(rx * 0.88, rz * 0.96);
    hullShape.lineTo(-rx * 0.88, rz * 0.96);
  }
  hullShape.lineTo(-rx, rz * 0.58);
  hullShape.lineTo(-rx, -rz * 0.35);
  hullShape.closePath();

  // Punch clean circular shaft openings through the ship deck apron under every cup so you watch the ball go down the tube!
  const cupsToCut = [course.cup];
  if (course.shortcutCup) cupsToCut.push(course.shortcutCup);
  for (const c of cupsToCut) {
    if (!c) continue;
    const holePath = new THREE.Path();
    holePath.absarc(c.x - cx, -(c.z - cz), (c.radius ?? 0.36) + 0.38, 0, Math.PI * 2, true);
    hullShape.holes.push(holePath);
  }

  const chassisMat = zone === 'cabins' ? mahogany : zone === 'bilge' ? hullDark : hullMid;
  const chassisExtrudeMat =
    zone === 'cabins'
      ? mats.mahoganyExtrude || mahogany
      : zone === 'bilge'
      ? mats.hullDarkExtrude || hullDark
      : mats.hullMidExtrude || hullMid;
  const hullDepth = zone === 'weatherDeck' ? 2.35 : 1.35;
  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: hullDepth,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.12,
    bevelSegments: 2,
  });
  hullGeo.rotateX(-Math.PI / 2);
  hullGeo.translate(cx, baseY - hullDepth + 0.04, cz);
  const hullMesh = new THREE.Mesh(hullGeo, chassisExtrudeMat);
  hullMesh.receiveShadow = true;
  hullMesh.castShadow = true;
  group.add(hullMesh);

  // Flooded Bilge Water Sheet sloshing inside the ship's lower hull ribs (Holes 17–18)!
  if (zone === 'bilge') {
    const bilgeWaterGeo = new THREE.ShapeGeometry(hullShape, 20);
    const bPos = bilgeWaterGeo.attributes.position;
    const bUv = bilgeWaterGeo.attributes.uv;
    for (let i = 0; i < bPos.count; i++) {
      bUv.setXY(
        i,
        THREE.MathUtils.clamp((bPos.getX(i) + rx) / Math.max(0.01, rx * 2), 0, 1),
        THREE.MathUtils.clamp((bPos.getY(i) + rz) / Math.max(0.01, rz * 2), 0, 1)
      );
    }
    bUv.needsUpdate = true;
    const bilgeWater = new THREE.Mesh(bilgeWaterGeo, mats.water);
    bilgeWater.rotation.x = -Math.PI / 2;
    bilgeWater.position.set(cx, baseY + 0.14, cz);
    group.add(bilgeWater);
  }

  // Golden hull molding strake along port & starboard flanks on Weather Deck & Cabins
  if (zone === 'weatherDeck' || zone === 'cabins') {
    for (const side of [-1, 1]) {
      const strake = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, rz * 1.45), mats.gold);
      strake.position.set(cx + side * (rx + 0.08), baseY - 0.38, cz);
      group.add(strake);
    }
  }

  // Keel spine underneath the ship
  const keel = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.15, rz * 1.85), hullDark);
  keel.position.set(cx, baseY - hullDepth - 0.45, cz);
  group.add(keel);

  // Optional Bowsprit & Gilded Figurehead jutting off the ship's prow (Hole 7 & Hole 18)
  if (isProw) {
    const prowZ = cz - rz * 1.14;
    const sprit = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.25, 5.6, 8), hullMid);
    sprit.rotation.x = Math.PI / 2 - 0.26;
    sprit.position.set(cx, baseY + 1.45, prowZ - 2.1);
    sprit.castShadow = true;
    group.add(sprit);

    const figurehead = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), mats.gold);
    figurehead.scale.set(0.75, 1.35, 1.25);
    figurehead.position.set(cx, baseY + 0.55, prowZ - 0.55);
    group.add(figurehead);

    // On open-air Forecastle Weather Deck (Hole 7), rig a billowing moonlit bowsprit jib & prow jack over the bow wake!
    if (zone === 'weatherDeck') {
      const prowJib = createJibSail({
        topPoint: new THREE.Vector3(cx, baseY + 4.35, prowZ + 0.45),
        tackPoint: new THREE.Vector3(cx, baseY + 2.15, prowZ - 4.65),
        clewPoint: new THREE.Vector3(cx, baseY + 1.45, prowZ - 0.75),
        segU: 14,
        segV: 10,
        maxBelly: 0.62,
        sailMaterial: plainSailMat,
        ropeMaterial: ropeMat,
        phase: 0.8,
      });
      group.add(prowJib.group);
      billowingSails.push(prowJib);

      const jackStaff = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.035, 1.15, 7), hullMid);
      jackStaff.position.set(cx, baseY + 2.68, prowZ - 4.78);
      group.add(jackStaff);

      const prowPennant = createShipMastPennant({
        length: 1.45,
        height: 0.3,
        texture: mats.piratePennantTex,
        headwayMph: 5.5,
        phase: 1.9,
      });
      prowPennant.position.set(cx, baseY + 3.2, prowZ - 4.78);
      group.add(prowPennant);
      shipPennants.push(prowPennant);
    }
  }

  // Zone-specific Stern Gallery Windows / Taffrail Lanterns / Davy Jones Keel Shrine
  if (zone === 'weatherDeck' && spec.sternCastle) {
    const taffrail = new THREE.Mesh(new THREE.BoxGeometry(rx * 1.62, 0.95, 0.32), hullMid);
    taffrail.position.set(cx, 0.45, cz + rz * 0.94);
    taffrail.castShadow = true;
    group.add(taffrail);

    // Angled port-quarter Taffrail Ensign Staff & billowing Jolly Roger stern banner clear of camera center!
    const ensignX = cx - rx * 0.76;
    const ensignZ = cz + rz * 0.94;
    const ensignStaff = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.056, 2.45, 8), hullMid);
    ensignStaff.position.set(ensignX, 1.92, ensignZ + 0.34);
    ensignStaff.rotation.x = 0.32;
    ensignStaff.castShadow = true;
    group.add(ensignStaff);

    const ensignFinial = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 10), brassMat);
    ensignFinial.position.set(ensignX, 3.08, ensignZ + 0.72);
    group.add(ensignFinial);

    const sternEnsign = createShipMastPennant({
      length: 1.85,
      height: 0.54,
      texture: mats.jollyRogerTex,
      headwayMph: 4.4,
      phase: course.id * 0.9,
    });
    sternEnsign.position.set(ensignX, 2.86, ensignZ + 0.65);
    group.add(sternEnsign);
    shipPennants.push(sternEnsign);

    const glowMat = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#f59e0b',
      emissiveIntensity: 1.4,
      roughness: 0.2,
    });
    for (const lx of [-2.3, 0, 2.3]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.65, 8), brassMat);
      post.position.set(cx + lx, 1.25, cz + rz * 0.94);
      group.add(post);
      const lamp = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), glowMat);
      lamp.position.set(cx + lx, 1.65, cz + rz * 0.94);
      group.add(lamp);
      if (lx === 0) {
        const sternLight = new THREE.PointLight('#ff9838', 2.5, 14.5, 1.5);
        sternLight.position.set(cx, 1.85, cz + rz * 0.88);
        group.add(sternLight);
      }
    }
  } else if (zone === 'weatherDeck') {
    // Warm binnacle / bulwark brass lantern casting golden light onto the moonlit foredeck
    const deckGlow = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#f59e0b',
      emissiveIntensity: 1.45,
      roughness: 0.2,
    });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.82, 8), brassMat);
    post.position.set(cx - rx * 0.82, 0.85, cz + rz * 0.42);
    group.add(post);
    const lamp = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), deckGlow);
    lamp.position.set(cx - rx * 0.82, 1.35, cz + rz * 0.42);
    group.add(lamp);
    const deckLight = new THREE.PointLight('#ff9838', 2.35, 13.5, 1.5);
    deckLight.position.set(cx - rx * 0.72, 1.5, cz + rz * 0.42);
    group.add(deckLight);
  } else if (zone === 'cabins') {
    // Glowing Amber Stained-Glass Captain's Stern Gallery Windows behind the North (-Z) wall!
    const galleryZ = cz - rz * 0.94;
    const wallW = rx * 1.65;
    const transom = new THREE.Mesh(new THREE.BoxGeometry(wallW, 2.35, 0.38), mahogany);
    transom.position.set(cx, 1.05, galleryZ);
    transom.rotation.x = -0.1;
    transom.castShadow = true;
    group.add(transom);

    const topCrown = new THREE.Mesh(new THREE.BoxGeometry(wallW + 0.4, 0.22, 0.48), mats.gold);
    topCrown.position.set(cx, 2.26, galleryZ - 0.12);
    group.add(topCrown);

    const glassMat = new THREE.MeshStandardMaterial({
      color: '#fde68a',
      emissive: '#d97706',
      emissiveIntensity: 1.35,
      roughness: 0.15,
    });
    const paneCount = 4;
    for (let p = 0; p < paneCount; p++) {
      const wx = cx - wallW * 0.34 + (p / (paneCount - 1)) * (wallW * 0.68);
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.28, 0.44), glassMat);
      pane.position.set(wx, 1.12, galleryZ);
      pane.rotation.x = -0.1;
      group.add(pane);

      // Mullion crossbars
      const barV = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.32, 0.48), mats.gold);
      barV.position.copy(pane.position);
      barV.rotation.x = -0.1;
      group.add(barV);
    }
  } else if (zone === 'bilge' && spec.keelShrine) {
    // Monumental Davy Jones' Sunken Treasure Arch & Kraken Crown framing Hole 18's final keel cup!
    const shrineZ = course.cup.z - 2.3;
    const shrineY = course.cup.y;
    const tealGlow = new THREE.MeshStandardMaterial({
      color: '#5eead4',
      emissive: '#0d9488',
      emissiveIntensity: 1.45,
      roughness: 0.2,
    });
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.24, 8, 22, Math.PI), hullDark);
    arch.position.set(0, shrineY + 0.4, shrineZ);
    group.add(arch);

    const goldCrown = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), mats.gold);
    goldCrown.position.set(0, shrineY + 2.75, shrineZ);
    group.add(goldCrown);

    for (const side of [-1, 1]) {
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), tealGlow);
      gem.position.set(side * 1.85, shrineY + 1.45, shrineZ + 0.2);
      group.add(gem);
    }
    const shrineLight = new THREE.PointLight('#2dd4bf', 3.2, 14, 1.4);
    shrineLight.position.set(0, shrineY + 2.2, shrineZ + 1.2);
    group.add(shrineLight);
  }

  // Open-Cutaway Port & Starboard Ship Ribs, Gunports, Brig Bars, Lanterns & Kraken Tentacles!
  const ribCount = Math.max(4, Math.min(9, Math.round((rz * 1.65) / 4.2)));
  const lanternGlowMat = new THREE.MeshStandardMaterial({
    color: zone === 'bilge' ? '#5eead4' : zone === 'hold' ? '#fbbf24' : '#fef08a',
    emissive: zone === 'bilge' ? '#14b8a6' : '#ea580c',
    emissiveIntensity: 1.35,
    roughness: 0.2,
  });
  let pointLightCount = 0;

  for (let i = 0; i < ribCount; i++) {
    const frac = ribCount > 1 ? i / (ribCount - 1) : 0.5;
    const rzPos = cz + rz * 0.74 - frac * (rz * 1.48);
    // Estimate local deck elevation for tall multi-tier holes
    let ribY = 0;
    for (const s of course.surfaces || []) {
      if (s.type === 'water') continue;
      if (Math.abs(rzPos - s.z) <= s.d * 0.55) {
        ribY = Math.max(ribY, Math.min(s.y0 ?? 0, s.y1 ?? 0));
      }
    }
    const taper = isProw && frac > 0.78 ? 1 - (frac - 0.78) * 0.85 : 1.0;
    const xOut = (rx - 0.32) * taper;

    for (const side of [-1, 1]) {
      const rib = new THREE.Group();
      rib.position.set(cx + side * xOut, ribY, rzPos);

      if (zone === 'weatherDeck') {
        // Low weathered oak bulwark stanchion & belaying pin rail (stays low for open-air horizon!)
        const stanchion = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.92, 0.28), hullMid);
        stanchion.position.y = 0.44;
        stanchion.castShadow = true;
        rib.add(stanchion);

        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), brassMat);
        cap.position.y = 0.95;
        rib.add(cap);
      } else {
        // Interior open-cutaway curved hull rib framing Cabins, Gun Deck, Cargo Hold & Bilge!
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.05, 0.34), chassisMat);
        post.position.y = 0.98;
        post.rotation.z = -side * 0.12;
        post.castShadow = true;
        rib.add(post);

        const knee = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.2, 0.28), hullDark);
        knee.position.set(-side * 0.34, 2.28, 0);
        knee.rotation.z = side * 0.54;
        knee.castShadow = true;
        rib.add(knee);

        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.15, 0.38), ironMat);
        strap.position.set(-side * 0.06, 1.72, 0);
        rib.add(strap);

        // Gun Deck: Open square broadside gunport & propped crimson port-lid between ribs!
        if (zone === 'gunDeck' && i < ribCount - 1) {
          const portFrame = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.78, 0.92), hullDark);
          portFrame.position.set(0.05 * side, 0.65, -1.6);
          rib.add(portFrame);

          const lid = new THREE.Mesh(
            new THREE.BoxGeometry(0.08, 0.74, 0.86),
            new THREE.MeshStandardMaterial({ color: '#991b1b', roughness: 0.7 })
          );
          lid.position.set(side * 0.35, 1.22, -1.6);
          lid.rotation.z = -side * 0.85;
          rib.add(lid);
        }

        // Hold / Brig: Wrought-iron prison bars along cell bays!
        if (zone === 'hold' && spec.brigBars && i < ribCount - 1) {
          for (let b = -1; b <= 1; b++) {
            const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.75, 6), ironMat);
            bar.position.set(0, 0.88, -1.5 + b * 0.42);
            rib.add(bar);
          }
        }

        // Swaying ship's lantern hung from alternating cutaway ribs
        if (i % 2 === 0) {
          const lPivot = new THREE.Group();
          lPivot.position.set(-side * 0.62, 2.48, 0);

          const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 5), ironMat);
          chain.position.y = -0.21;
          lPivot.add(chain);

          const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.3, 6), lanternGlowMat);
          lamp.position.y = -0.5;
          lPivot.add(lamp);

          const hood = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.14, 6), brassMat);
          hood.position.y = -0.32;
          lPivot.add(hood);

          if (pointLightCount < 2 && side === (i === 0 ? -1 : 1)) {
            const ptColor = zone === 'bilge' ? '#2dd4bf' : '#ff9f43';
            const pt = new THREE.PointLight(ptColor, 2.5, 13.5, 1.5);
            pt.position.set(0, -0.55, 0);
            lPivot.add(pt);
            pointLightCount++;
          }

          rib.add(lPivot);
          lanterns.push({ pivot: lPivot, phase: i * 1.4 + side });
        }

        // Bilge Zone (Holes 17–18): Coiling background Kraken Tentacles invading through hull cracks!
        if (zone === 'bilge' && i % 2 === 1) {
          const tentPivot = new THREE.Group();
          tentPivot.position.set(-side * 0.15, 0.15, -0.8);
          const tMat = new THREE.MeshStandardMaterial({
            color: '#4c1d95',
            emissive: '#14b8a6',
            emissiveIntensity: 0.28,
            roughness: 0.4,
            flatShading: true,
          });
          for (let seg = 0; seg < 5; seg++) {
            const u = seg / 5;
            const r = 0.22 * (1 - u * 0.65);
            const piece = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.8, r, 0.48, 7), tMat);
            piece.position.set(-side * u * 0.45, u * 1.55, Math.sin(u * 3) * 0.2);
            piece.rotation.z = side * (0.2 + u * 0.45);
            tentPivot.add(piece);
          }
          rib.add(tentPivot);
          animTentacles.push({ pivot: tentPivot, phase: i * 1.9 + side + rng() * 2, side });
        }
      }

      group.add(rib);
    }
  }

  // Truncated Weathered Mast Trunk passing vertically through interior/weather decks where specified!
  if (spec.mastPillars) {
    for (const mp of spec.mastPillars) {
      const my = mp.y ?? 0;
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.48, 3.8, 12), hullMid);
      mast.position.set(mp.x, my + 1.85, mp.z);
      mast.castShadow = true;
      group.add(mast);

      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.62, 0.22, 12), brassMat);
      collar.position.set(mp.x, my + 0.11, mp.z);
      group.add(collar);

      for (const wy of [0.95, 2.15, 3.25]) {
        const woolding = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 6, 14), ropeMat);
        woolding.rotation.x = Math.PI / 2;
        woolding.position.set(mp.x, my + wy, mp.z);
        group.add(woolding);
      }

      // On open Weather Decks (e.g. Hole 6 Mainmast), rig outboard shrouds, an outboard yardarm sail & masthead streamer!
      if (zone === 'weatherDeck') {
        const outSign = mp.x < cx ? -1 : 1;
        for (const zOff of [-1.1, 1.1]) {
          const pTop = new THREE.Vector3(mp.x, my + 3.45, mp.z);
          const pRail = new THREE.Vector3(mp.x + outSign * 1.15, my + 0.55, mp.z + zOff);
          const sLen = pTop.distanceTo(pRail);
          const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, sLen, 5), ropeMat);
          shroud.position.copy(pTop).lerp(pRail, 0.5);
          shroud.quaternion.setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            pRail.clone().sub(pTop).normalize()
          );
          group.add(shroud);
        }

        // Outboard half-yard & billowing main-course wing extending out over the ocean water (never over the fairway!)
        const outSpan = 3.6;
        const outSpar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.14, outSpan, 8), hullMid);
        outSpar.rotation.z = outSign * (Math.PI / 2);
        outSpar.position.set(mp.x + outSign * (outSpan * 0.5 + 0.25), my + 3.2, mp.z);
        outSpar.castShadow = true;
        group.add(outSpar);

        const wingSail = createRiggedSail({
          width: outSpan * 0.9,
          height: 2.35,
          segX: 14,
          segY: 8,
          maxBelly: 0.48,
          footArch: 0.16,
          crimsonStripe: true,
          hasReefPoints: true,
          hasSheetRopes: true,
          sailMaterial: sailMat,
          ropeMaterial: ropeMat,
          phase: mp.x * 0.5,
        });
        wingSail.group.position.set(mp.x + outSign * (outSpan * 0.5 + 0.28), my + 3.16, mp.z - 0.06);
        group.add(wingSail.group);
        billowingSails.push(wingSail);

        const mastStreamer = createShipMastPennant({
          length: 1.95,
          height: 0.36,
          texture: mats.piratePennantTex,
          headwayMph: 4.8,
          phase: 1.3,
        });
        mastStreamer.position.set(mp.x, my + 3.74, mp.z);
        group.add(mastStreamer);
        shipPennants.push(mastStreamer);
      }
    }
  }

  const update = (realTime, activeWind = null, swellRoll = 0) => {
    const wind = activeWind || course.weather?.wind || null;
    const roll = swellRoll || (zone === 'weatherDeck' ? Math.sin(realTime * 0.85) * 0.016 : 0);
    for (const bs of billowingSails) {
      bs.update?.(realTime, wind, roll);
    }
    for (const sp of shipPennants) {
      sp.userData.update?.(realTime, wind);
    }
    for (const gl of lanterns) {
      gl.pivot.rotation.z = Math.sin(realTime * 1.9 + gl.phase) * 0.13 - roll * 0.6;
      gl.pivot.rotation.x = Math.cos(realTime * 1.5 + gl.phase) * 0.08;
    }
    for (const kt of animTentacles) {
      kt.pivot.rotation.z = Math.sin(realTime * 1.7 + kt.phase) * 0.18;
      kt.pivot.rotation.x = Math.cos(realTime * 1.3 + kt.phase) * 0.12;
    }
  };

  return { group, lanterns, update };
}
