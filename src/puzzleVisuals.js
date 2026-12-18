import * as THREE from 'three';

/**
 * Procedural 3D Zelda-Style Pirate Dungeon Puzzle Visuals
 * - Recessed Sun Floor Switches (Hole 3)
 * - Glowing Fuse Kegs & Bombable Cracked Walls (Hole 6)
 * - Red/Blue Crystal Switches (Hole 7)
 * - Lightable Pirate Braziers & Spectral Golden Bridges (Hole 9)
 * - Carved Golden Eye Switches (Hole 11)
 * - Wind-God Weathervane Totem (Hole 13)
 * - Musical Ship Bells I / II / III (Hole 15)
 * - Copper Storm Conduit / Lightning Rod (Hole 17)
 * - Floating Emerald Cursed Seals & Ghostly Cup Chains (Hole 18)
 * - Glowing Inlaid Turf Rune Lines signposting switch -> target connections
 */

function createRunePlateTexture(label, fg = '#ffd166', bg = '#1e293b') {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = fg;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 112, 112);
  ctx.fillStyle = fg;
  ctx.font = 'bold 64px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 64, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildFloorSwitch(n) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);
  const r = n.r ?? 0.56;

  // Stone bezel ring
  const bezel = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 1.08, r * 1.15, 0.06, 8),
    new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.85, flatShading: true })
  );
  bezel.position.y = 0.03;
  bezel.receiveShadow = true;
  group.add(bezel);

  // Depressible glowing pressure plate (custom color or default cyan)
  const plateColor = n.color || '#38bdf8';
  const plateMat = new THREE.MeshStandardMaterial({
    color: plateColor,
    emissive: plateColor,
    emissiveIntensity: 0.72,
    roughness: 0.35,
  });
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.86, r * 0.9, 0.09, 8), plateMat);
  plate.position.y = 0.075;
  group.add(plate);

  // Inner carved sun emblem ring
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(r * 0.52, 0.035, 6, 18),
    new THREE.MeshStandardMaterial({ color: '#fef08a', emissive: '#f59e0b', emissiveIntensity: 0.7 })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.125;
  group.add(ring);

  return { group, plate, plateMat, ring, activated: false };
}

function buildClockWheel(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);
  const r = n.r ?? 0.62;
  const color = n.color || '#f59e0b';

  // Flush dark iron base ring
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 1.05, r * 1.12, 0.05, 16),
    mats.castIron || new THREE.MeshStandardMaterial({ color: '#2e333a', roughness: 0.55, metalness: 0.72 })
  );
  base.position.y = 0.025;
  base.receiveShadow = true;
  group.add(base);

  // Rotating brass cogwheel
  const wheelPivot = new THREE.Group();
  wheelPivot.position.y = 0.075;
  const brassMat = mats.brass || new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.82 });

  const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.72, 0.075, 8, 20), brassMat);
  rim.rotation.x = Math.PI / 2;
  wheelPivot.add(rim);

  for (let i = 0; i < 4; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(r * 1.44, 0.055, 0.085), brassMat);
    spoke.rotation.y = (i / 4) * Math.PI;
    wheelPivot.add(spoke);
  }
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.06, 0.16), brassMat);
    tooth.position.set(Math.sin(a) * r * 0.88, 0, Math.cos(a) * r * 0.88);
    tooth.rotation.y = a;
    wheelPivot.add(tooth);
  }
  group.add(wheelPivot);

  // Colored glowing jewel hub
  const gemMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 1.05,
    roughness: 0.18,
    metalness: 0.35,
  });
  const gem = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.34, r * 0.38, 0.12, 12), gemMat);
  gem.position.y = 0.11;
  group.add(gem);

  // Outer glowing indicator ring
  const ringMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(r * 1.02, r * 1.18, 24), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.018;
  group.add(ring);

  return { group, wheelPivot, gemMat, ringMat, curAngle: 0, targetAngle: 0, pulse: 0 };
}

function buildHelmWheel(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);
  const r = n.r ?? 0.62;
  const color = n.color || '#38bdf8';

  const woodMat = mats.darkWood || new THREE.MeshStandardMaterial({ color: '#5c361d', roughness: 0.75 });
  const brassMat = mats.brass || mats.gold || new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.82 });

  // Oak binnacle pedestal base
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.48, 10), woodMat);
  ped.position.y = 0.24;
  ped.castShadow = true;
  group.add(ped);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 12), brassMat);
  collar.position.y = 0.48;
  group.add(collar);

  // Upright spinning Ship's Helm Wheel mounted on binnacle
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(0, 0.76, 0);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.048, 8, 20), woodMat);
  rim.castShadow = true;
  wheelPivot.add(rim);

  const innerBrass = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 16), brassMat);
  wheelPivot.add(innerBrass);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 1.02, 7), woodMat);
    spoke.rotation.z = a;
    spoke.castShadow = true;
    wheelPivot.add(spoke);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), brassMat);
    tip.position.set(-Math.sin(a) * 0.52, Math.cos(a) * 0.52, 0);
    wheelPivot.add(tip);
  }

  const gemMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 1.1,
    roughness: 0.18,
    metalness: 0.4,
  });
  const hubGem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 12), gemMat);
  hubGem.rotation.x = Math.PI / 2;
  wheelPivot.add(hubGem);
  group.add(wheelPivot);

  const ringMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.7,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.92, r * 1.1, 24), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.018;
  group.add(ring);

  return { group, wheelPivot, gemMat, ringMat, curAngle: 0, targetAngle: 0, pulse: 0 };
}

function buildFuseKeg(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);
  const r = n.r ?? 0.48;

  const kegMat = new THREE.MeshStandardMaterial({
    color: '#e03131',
    emissive: '#991b1b',
    emissiveIntensity: 0.55,
    roughness: 0.42,
  });
  const body = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.88, r * 0.96, 0.58, 16), kegMat);
  body.position.y = 0.29;
  body.castShadow = true;
  group.add(body);

  for (const hy of [0.16, 0.44]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(r * 0.94, 0.045, 7, 18), mats.gold);
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = hy;
    group.add(hoop);
  }

  // Lit sizzling fuse on top
  const cord = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.03, 0.22, 6),
    new THREE.MeshStandardMaterial({ color: '#d4a373', roughness: 0.9 })
  );
  cord.position.set(0, 0.68, 0);
  cord.rotation.z = 0.25;
  group.add(cord);

  const spark = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.11, 0),
    new THREE.MeshBasicMaterial({ color: '#ffd43b' })
  );
  spark.position.set(0.05, 0.8, 0);
  group.add(spark);

  return { group, spark, kegMat, activated: false };
}

function buildCrystalSwitch(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  const ped = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.36, 0.34, 8),
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.8, flatShading: true })
  );
  ped.position.y = 0.17;
  ped.castShadow = true;
  group.add(ped);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 6, 16), mats.gold);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.34;
  group.add(ring);

  const crystalMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 1.15,
    roughness: 0.12,
    metalness: 0.25,
    flatShading: true,
  });
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), crystalMat);
  crystal.scale.set(0.85, 1.45, 0.85);
  crystal.position.y = 0.72;
  crystal.castShadow = true;
  group.add(crystal);

  return { group, crystal, crystalMat, pulse: 0 };
}

function buildBrazier(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  // Stone bowl pedestal
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.34, 0.38, 8),
    new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.85, flatShading: true })
  );
  base.position.y = 0.19;
  base.castShadow = true;
  group.add(base);

  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.24, 0.2, 8),
    mats.iron
  );
  bowl.position.y = 0.44;
  bowl.castShadow = true;
  group.add(bowl);

  const coals = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.26, 0.08, 8),
    new THREE.MeshStandardMaterial({ color: '#1e1b18', roughness: 0.95 })
  );
  coals.position.y = 0.52;
  group.add(coals);

  // Flame cones (visible when lit)
  const flameGroup = new THREE.Group();
  flameGroup.position.y = 0.56;
  const outerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 0.62, 7),
    new THREE.MeshBasicMaterial({ color: '#ff6b1a', transparent: true, opacity: 0.92 })
  );
  outerFlame.position.y = 0.3;
  flameGroup.add(outerFlame);

  const innerFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.13, 0.42, 6),
    new THREE.MeshBasicMaterial({ color: '#fff3bf' })
  );
  innerFlame.position.y = 0.22;
  flameGroup.add(innerFlame);

  // Glowing ground ring showing ignition radius
  const ringMat = new THREE.MeshBasicMaterial({
    color: n.lit ? '#ff922b' : '#94a3b8',
    transparent: true,
    opacity: n.lit ? 0.55 : 0.35,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.54, 24), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.015;
  group.add(ring);

  flameGroup.visible = Boolean(n.lit);
  group.add(flameGroup);

  return { group, flameGroup, outerFlame, innerFlame, ringMat, activated: Boolean(n.lit) };
}

function buildFirePit(n) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  const r = n.r ?? 0.68;

  // Low glowing ember bed flush with the turf so the ball rolls cleanly through it
  const emberMat = new THREE.MeshStandardMaterial({
    color: '#2b1208',
    emissive: '#ff4d00',
    emissiveIntensity: 0.9,
    roughness: 0.9,
  });
  const emberBed = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.82, 0.04, 14), emberMat);
  emberBed.position.y = 0.02;
  group.add(emberBed);

  // Small low perimeter hearth stones (purely visual, pass-through)
  const stoneMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.9, flatShading: true });
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const stone = new THREE.Mesh(new THREE.DodecahedronGeometry(0.09, 0), stoneMat);
    stone.position.set(Math.cos(ang) * r * 0.82, 0.05, Math.sin(ang) * r * 0.82);
    stone.scale.set(1.1, 0.65, 1.0);
    group.add(stone);
  }

  // Dancing multi-tongue campfire flames
  const flames = [];
  const outerMat = new THREE.MeshBasicMaterial({ color: '#ff6b1a', transparent: true, opacity: 0.88 });
  const innerMat = new THREE.MeshBasicMaterial({ color: '#fff3bf', transparent: true, opacity: 0.95 });

  const specs = [
    { x: 0, z: 0, rad: 0.24, h: 0.72, inner: false, phase: 0 },
    { x: 0, z: 0, rad: 0.13, h: 0.48, inner: true, phase: 0.6 },
    { x: 0.2, z: 0.14, rad: 0.15, h: 0.46, inner: false, phase: 1.4 },
    { x: -0.22, z: 0.1, rad: 0.14, h: 0.42, inner: false, phase: 2.5 },
    { x: 0.05, z: -0.2, rad: 0.16, h: 0.5, inner: false, phase: 3.7 },
  ];
  for (const sp of specs) {
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(sp.rad, sp.h, 7),
      sp.inner ? innerMat : outerMat
    );
    cone.position.set(sp.x, 0.04 + sp.h * 0.5, sp.z);
    group.add(cone);
    flames.push({ mesh: cone, baseY: 0.04 + sp.h * 0.5, phase: sp.phase });
  }

  // Glowing ground ring showing roll-through ignition zone
  const ringMat = new THREE.MeshBasicMaterial({
    color: '#ff922b',
    transparent: true,
    opacity: 0.62,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(r * 0.88, r * 1.02, 28), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.015;
  group.add(ring);

  const light = new THREE.PointLight('#ff6b1a', 2.4, 7.5, 1.5);
  light.position.set(0, 0.65, 0);
  group.add(light);

  return { group, flames, ringMat, light, activated: true };
}

function buildEyeSwitch(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  // Carved temple stone totem
  const pillar = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.88, 0.56),
    new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.78, flatShading: true })
  );
  pillar.position.y = 0.44;
  pillar.castShadow = true;
  group.add(pillar);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.1, 0.64), mats.gold);
  cap.position.y = 0.9;
  group.add(cap);

  // Glowing golden/crimson Zelda Eye orb floating in center
  const irisMat = new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    emissive: '#d97706',
    emissiveIntensity: 1.0,
    roughness: 0.2,
  });
  const eyeBall = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), irisMat);
  eyeBall.position.y = 0.56;
  group.add(eyeBall);

  const pupil = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.26, 0.52),
    new THREE.MeshBasicMaterial({ color: '#0f172a' })
  );
  pupil.position.y = 0.56;
  group.add(pupil);

  // Target beacon ring on deck
  const ringMat = new THREE.MeshBasicMaterial({
    color: '#fbbf24',
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 22), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.015;
  group.add(ring);

  return { group, eyeBall, irisMat, ringMat, activated: false };
}

function buildWindVane(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.16, 1.15, 8),
    mats.darkWood
  );
  post.position.y = 0.575;
  post.castShadow = true;
  group.add(post);

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.38, 0.16, 8),
    new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.8 })
  );
  base.position.y = 0.08;
  group.add(base);

  const spinner = new THREE.Group();
  spinner.position.y = 1.18;

  const arrowMat = new THREE.MeshStandardMaterial({
    color: '#38bdf8',
    emissive: '#0284c7',
    emissiveIntensity: 0.9,
    roughness: 0.25,
  });
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.95), mats.gold);
  spinner.add(shaft);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.34, 4), arrowMat);
  head.rotation.x = -Math.PI / 2;
  head.position.z = -0.52;
  spinner.add(head);

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.28, 0.26), arrowMat);
  tail.position.z = 0.42;
  spinner.add(tail);

  group.add(spinner);

  const ringMat = new THREE.MeshBasicMaterial({
    color: '#38bdf8',
    transparent: true,
    opacity: 0.5,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.48, 22), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.015;
  group.add(ring);

  return { group, spinner, arrowMat, ringMat, activated: false };
}

function buildBell(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 1.15, 8), mats.darkWood);
  post.position.y = 0.575;
  post.castShadow = true;
  group.add(post);

  const bellPivot = new THREE.Group();
  bellPivot.position.y = 0.98;

  const bellMat = new THREE.MeshStandardMaterial({
    color: '#f59e0b',
    emissive: '#78350f',
    emissiveIntensity: 0.35,
    metalness: 0.72,
    roughness: 0.28,
  });
  const bellBody = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, 0.36, 14), bellMat);
  bellBody.position.y = -0.2;
  bellBody.castShadow = true;
  bellPivot.add(bellBody);

  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), mats.iron);
  clapper.position.y = -0.38;
  bellPivot.add(clapper);
  group.add(bellPivot);

  // Roman numeral plaque on top (I, II, III)
  const numeral = n.order === 1 ? 'I' : n.order === 2 ? 'II' : 'III';
  const tex = createRunePlateTexture(numeral, '#fde047', '#1e293b');
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.36, 0.06),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  plaque.position.y = 1.32;
  group.add(plaque);

  const ringMat = new THREE.MeshBasicMaterial({
    color: '#fbbf24',
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.38, 0.46, 20), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.015;
  group.add(ring);

  return { group, bellPivot, bellMat, ringMat, swing: 0, activated: false };
}

function buildStormConduit(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.4, 0.22, 8),
    new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.8 })
  );
  base.position.y = 0.11;
  group.add(base);

  const rodMat = new THREE.MeshStandardMaterial({
    color: '#d97706',
    metalness: 0.78,
    roughness: 0.26,
  });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 1.35, 8), rodMat);
  rod.position.y = 0.82;
  rod.castShadow = true;
  group.add(rod);

  const coilMat = new THREE.MeshStandardMaterial({
    color: '#74c0fc',
    emissive: '#3b82f6',
    emissiveIntensity: 0.9,
    roughness: 0.2,
  });
  for (const cy of [0.55, 0.85, 1.15]) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.032, 6, 16), coilMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.y = cy;
    group.add(coil);
  }

  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), coilMat);
  orb.position.y = 1.56;
  group.add(orb);

  const ringMat = new THREE.MeshBasicMaterial({
    color: '#74c0fc',
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 22), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.015;
  group.add(ring);

  return { group, orb, coilMat, ringMat, activated: false };
}

function buildCursedSeal(n) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  const sealMat = new THREE.MeshStandardMaterial({
    color: '#2dd4bf',
    emissive: '#0d9488',
    emissiveIntensity: 1.35,
    roughness: 0.15,
    flatShading: true,
  });

  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), sealMat);
  crystal.scale.set(0.9, 1.35, 0.9);
  crystal.position.y = 0.55;
  group.add(crystal);

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(0.44, 0.035, 6, 20),
    new THREE.MeshBasicMaterial({ color: '#5eead4', transparent: true, opacity: 0.75 })
  );
  halo.rotation.x = Math.PI / 2;
  halo.position.y = 0.55;
  group.add(halo);

  const groundRing = new THREE.Mesh(
    new THREE.RingGeometry(0.38, 0.48, 22),
    new THREE.MeshBasicMaterial({
      color: '#2dd4bf',
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  groundRing.rotation.x = -Math.PI / 2;
  groundRing.position.y = 0.016;
  group.add(groundRing);

  return { group, crystal, halo, activated: false };
}

function buildPuzzleGate(g, mats, course = null) {
  if (g.kind === 'bridge') {
    const group = new THREE.Group();
    const bridgeColor = g.color || '#eab308';
    const bridgeMat = new THREE.MeshStandardMaterial({
      color: bridgeColor,
      emissive: bridgeColor,
      emissiveIntensity: 0.48,
      roughness: 0.36,
      metalness: 0.38,
      transparent: true,
      opacity: 0.94,
    });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(g.w, 0.2, g.d), bridgeMat);
    deck.position.set(g.x, (g.y0 ?? 0) - 0.1, g.z);
    deck.receiveShadow = true;
    deck.castShadow = true;
    group.add(deck);

    // Sleek brass side edge rails & cross-ribs so drawbridges look unmistakably mechanical
    const railMat = mats.brass || mats.gold;
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, g.d + 0.04), railMat);
      rail.position.set(g.x + side * (g.w * 0.5 - 0.055), (g.y0 ?? 0) + 0.03, g.z);
      group.add(rail);
    }

    const open = Boolean(g.openInitially);
    group.visible = open;
    return { def: g, group, open, anim: open ? 1 : 0 };
  }

  const group = new THREE.Group();
  const dx = g.x2 - g.x1;
  const dz = g.z2 - g.z1;
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const h = g.h ?? 0.68;
  const thick = g.thick ?? 0.28;

  const isCracked = g.kind === 'crackedWall';
  const isHiddenDoor = g.kind === 'hiddenDoor';
  const isLockedDoor = g.kind === 'lockedDoor';
  const zone = course?.mountainDungeon?.zone || null;

  if (isHiddenDoor) {
    if (g.style === 'steampunkVault') {
      const ironMat = mats.castIron || new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.48, metalness: 0.78 });
      const brassMat = mats.brass || mats.gold || new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.84 });

      const body = new THREE.Mesh(new THREE.BoxGeometry(thick, h, len), ironMat);
      body.position.set(0, h * 0.5, 0);
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.06, 0.08, len + 0.06), brassMat);
      cap.position.set(0, h + 0.03, 0);
      group.add(cap);

      const seamMat = new THREE.MeshBasicMaterial({
        color: g.color || '#f59e0b',
        transparent: true,
        opacity: 0.55,
      });
      for (const side of [-1, 1]) {
        const seam = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.04, h * 0.88, 0.05), seamMat);
        seam.position.set(0, h * 0.44, side * len * 0.44);
        group.add(seam);
      }

      // Central brass gear medallion
      const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, thick + 0.06, 12), brassMat);
      badge.rotation.z = Math.PI / 2;
      badge.position.set(0, h * 0.52, 0);
      group.add(badge);

      group.position.set((g.x1 + g.x2) * 0.5, g.y ?? 0, (g.z1 + g.z2) * 0.5);
      group.rotation.y = angle;
      const open = Boolean(g.openInitially);
      if (open) {
        group.position.y = (g.y ?? 0) - h - 0.15;
        group.visible = false;
      }
      return { def: g, group, h, baseY: g.y ?? 0, open, anim: open ? 1 : 0, isCracked: false, isHiddenDoor: true, isSteampunkVault: true, seamMat };
    }

    const wallMat =
      zone === 'snowPeak' || zone === 'iceCavern'
        ? mats.snowWall || mats.dungeonWall
        : zone === 'magmaCaverns' || zone === 'earthCore'
        ? mats.coreWall || mats.dungeonWall
        : mats.dungeonWall || mats.wall;
    const capMat =
      zone === 'snowPeak' || zone === 'iceCavern'
        ? mats.snowWallCap || mats.dungeonWallCap
        : zone === 'magmaCaverns' || zone === 'earthCore'
        ? mats.coreWallCap || mats.dungeonWallCap
        : mats.dungeonWallCap || mats.wallCap;

    const body = new THREE.Mesh(new THREE.BoxGeometry(thick, h, len), wallMat);
    body.position.set(0, h * 0.5, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.04, 0.06, len + 0.04), capMat);
    cap.position.set(0, h + 0.02, 0);
    group.add(cap);

    // Subtle Zelda-style masonry seam lines & faint glowing rune crack so attentive players spot it
    const seamMat = new THREE.MeshBasicMaterial({
      color: g.color || '#fde047',
      transparent: true,
      opacity: 0.22,
    });
    const topSeam = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.03, 0.035, len * 0.9), seamMat);
    topSeam.position.set(0, h * 0.84, 0);
    group.add(topSeam);
    for (const side of [-1, 1]) {
      const sideSeam = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.03, h * 0.84, 0.035), seamMat);
      sideSeam.position.set(0, h * 0.42, side * len * 0.42);
      group.add(sideSeam);
    }

    group.position.set((g.x1 + g.x2) * 0.5, g.y ?? 0, (g.z1 + g.z2) * 0.5);
    group.rotation.y = angle;
    const open = Boolean(g.openInitially);
    if (open) {
      group.position.y = (g.y ?? 0) - h - 0.15;
      group.visible = false;
    }
    return { def: g, group, h, baseY: g.y ?? 0, open, anim: open ? 1 : 0, isCracked: false, isHiddenDoor: true, seamMat };
  }

  if (isLockedDoor) {
    const keyColor = g.color || '#38bdf8';
    const doorWoodMat = new THREE.MeshStandardMaterial({
      color: '#291e1a',
      roughness: 0.72,
      metalness: 0.15,
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(thick, h, len), doorWoodMat);
    body.position.set(0, h * 0.5, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    const ironMat = mats.castIron || mats.iron || new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.85, roughness: 0.3 });
    for (const py of [h * 0.25, h * 0.72]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.04, 0.08, len * 0.96), ironMat);
      band.position.set(0, py, 0);
      group.add(band);
    }
    for (const endZ of [-len * 0.48, len * 0.48]) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.14, h + 0.18, 0.22), mats.dungeonWallCap || ironMat);
      pillar.position.set(0, (h + 0.18) * 0.5, endZ);
      pillar.castShadow = true;
      group.add(pillar);
    }

    const runeMat = new THREE.MeshStandardMaterial({
      color: keyColor,
      emissive: keyColor,
      emissiveIntensity: 0.9,
      roughness: 0.25,
    });
    const runeStrip = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.05, 0.07, len * 0.76), runeMat);
    runeStrip.position.set(0, h * 0.48, 0);
    group.add(runeStrip);

    // Floating 3D Padlock emblem centered above the door
    const lockGroup = new THREE.Group();
    lockGroup.position.set(0, h + 0.26, 0);
    const lockMat = new THREE.MeshStandardMaterial({
      color: keyColor,
      emissive: keyColor,
      emissiveIntensity: 0.85,
      metalness: 0.75,
      roughness: 0.22,
    });
    const lockBody = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.16), lockMat);
    lockGroup.add(lockBody);
    const shackle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 8, 16, Math.PI), ironMat);
    shackle.position.y = 0.14;
    lockGroup.add(shackle);
    group.add(lockGroup);

    group.position.set((g.x1 + g.x2) * 0.5, g.y ?? 0, (g.z1 + g.z2) * 0.5);
    group.rotation.y = angle;
    const open = Boolean(g.openInitially);
    if (open) {
      group.position.y = (g.y ?? 0) - h - 0.15;
      group.visible = false;
    }
    return {
      def: g,
      group,
      h,
      baseY: g.y ?? 0,
      baseX: (g.x1 + g.x2) * 0.5,
      baseZ: (g.z1 + g.z2) * 0.5,
      open,
      anim: open ? 1 : 0,
      isCracked: false,
      isLockedDoor: true,
      lockGroup,
      lockMat,
      shake: 0,
    };
  }

  // Switch walls are heavy armored steel/iron metal with a glowing color-coded circuit band
  const bodyMat = new THREE.MeshStandardMaterial({
    color: isCracked ? '#57534e' : '#4b5563',
    emissive: isCracked ? '#7c2d12' : '#111827',
    emissiveIntensity: isCracked ? 0.35 : 0.22,
    roughness: isCracked ? 0.78 : 0.26,
    metalness: isCracked ? 0.1 : 0.88,
    flatShading: isCracked,
  });

  const body = new THREE.Mesh(new THREE.BoxGeometry(thick, h, len), bodyMat);
  body.position.set(0, h * 0.5, 0);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Glowing color-coded circuit trim or molten fissure cracks
  const trimMat = new THREE.MeshBasicMaterial({
    color: isCracked ? '#fb923c' : g.color || '#38bdf8',
  });
  const trim = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.05, 0.11, len * 0.94), trimMat);
  trim.position.set(0, h * 0.52, 0);
  group.add(trim);

  if (isCracked) {
    // Diagonal glowing crack marks so players immediately recognize a bombable Zelda wall!
    for (const offset of [-len * 0.24, 0, len * 0.24]) {
      const crack = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.05, h * 0.7, 0.07), trimMat);
      crack.position.set(0, h * 0.5, offset);
      crack.rotation.x = 0.45;
      group.add(crack);
    }
  } else {
    // Armored vertical steel ribs & brushed steel top cap so switch walls look unmistakably metal
    const ribMat = new THREE.MeshStandardMaterial({
      color: '#94a3b8',
      roughness: 0.22,
      metalness: 0.92,
    });
    const ribCount = Math.max(2, Math.round(len / 0.7));
    for (let ri = 0; ri < ribCount; ri++) {
      const rz = -len * 0.4 + (ribCount > 1 ? (ri / (ribCount - 1)) * (len * 0.8) : 0);
      const rib = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.04, h + 0.02, 0.08), ribMat);
      rib.position.set(0, h * 0.5, rz);
      group.add(rib);
    }
    const cap = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.07, 0.08, len + 0.06), ribMat);
    cap.position.set(0, h + 0.02, 0);
    group.add(cap);
  }

  group.position.set((g.x1 + g.x2) * 0.5, g.y ?? 0, (g.z1 + g.z2) * 0.5);
  group.rotation.y = angle;

  const open = Boolean(g.openInitially);
  if (open) {
    group.position.y = (g.y ?? 0) - h - 0.15;
    group.visible = false;
  }

  return { def: g, group, h, baseY: g.y ?? 0, open, anim: open ? 1 : 0, isCracked };
}

function buildUnderGear(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  const r = n.r ?? 0.78;
  const gearR = n.gearRadius ?? 0.92;
  const brassMat = mats.brass || mats.gold || new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.84 });
  const copperMat = mats.copper || brassMat;
  const ironMat = mats.castIron || mats.iron || new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.5, metalness: 0.78 });
  const goldMat = mats.gold || brassMat;

  // Twin cast-iron gantry arch columns straddling the rolling lane
  const spanX = r + 0.24;
  const archH = 1.32;
  for (const sx of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, archH, 10), ironMat);
    post.position.set(sx * spanX, archH * 0.5, 0);
    post.castShadow = true;
    group.add(post);

    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.1, 10), brassMat);
    foot.position.set(sx * spanX, 0.05, 0);
    group.add(foot);
  }

  // Overhead horizontal axle beam
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, spanX * 2 + 0.22, 12), ironMat);
  axle.rotation.z = Math.PI / 2;
  axle.position.set(0, archH, 0);
  axle.castShadow = true;
  group.add(axle);

  // Suspended vertical brass cogwheel (in YZ plane, spinning around X so its bottom teeth hover just above ball height!)
  const wheelPivot = new THREE.Group();
  wheelPivot.position.set(0, archH, 0);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(gearR * 0.84, 0.075, 8, 24), brassMat);
  rim.rotation.y = Math.PI / 2;
  rim.castShadow = true;
  wheelPivot.add(rim);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.18, 14), copperMat);
  hub.rotation.z = Math.PI / 2;
  wheelPivot.add(hub);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.08, gearR * 1.62, 0.08), brassMat);
    spoke.rotation.x = a;
    wheelPivot.add(spoke);
  }

  const teethCount = 14;
  for (let i = 0; i < teethCount; i++) {
    const a = (i / teethCount) * Math.PI * 2;
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.11, gearR * 0.22, gearR * 0.16), goldMat);
    tooth.position.set(0, Math.cos(a) * gearR * 0.96, Math.sin(a) * gearR * 0.96);
    tooth.rotation.x = -a;
    tooth.castShadow = true;
    wheelPivot.add(tooth);
  }
  group.add(wheelPivot);

  // Glowing status hub gems on both sides of the axle
  const statusMat = new THREE.MeshStandardMaterial({
    color: '#94a3b8',
    emissive: '#f59e0b',
    emissiveIntensity: 0.35,
    roughness: 0.2,
  });
  for (const sx of [-1, 1]) {
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.13, 0), statusMat);
    gem.position.set(sx * (spanX + 0.04), archH + 0.18, 0);
    group.add(gem);
  }

  // Flush floor trigger strip underneath the gear
  const stripMat = new THREE.MeshBasicMaterial({
    color: n.color || '#f59e0b',
    transparent: true,
    opacity: 0.32,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const floorRing = new THREE.Mesh(new THREE.RingGeometry(r * 0.56, r * 0.72, 24), stripMat);
  floorRing.rotation.x = -Math.PI / 2;
  floorRing.position.y = 0.016;
  group.add(floorRing);

  return {
    group,
    wheelPivot,
    statusMat,
    stripMat,
    omega: n.omega ?? 2.6,
    spinScale: 0,
    angle: 0,
    activated: false,
  };
}

function buildImpactPad(n, mats) {
  const group = new THREE.Group();
  group.position.set(n.x, n.y ?? 0, n.z);

  const w = n.w ?? 6.0;
  const d = n.d ?? 3.4;
  const brassMat = mats.brass || mats.gold || new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.84 });
  const ironMat = mats.castIron || mats.iron || new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.52, metalness: 0.76 });

  const plateGroup = new THREE.Group();
  plateGroup.position.y = 0.022;

  const padMat = new THREE.MeshStandardMaterial({
    color: '#926c28',
    emissive: '#d97706',
    emissiveIntensity: 0.24,
    roughness: 0.34,
    metalness: 0.78,
  });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(w, 0.055, d), padMat);
  plate.receiveShadow = true;
  plateGroup.add(plate);

  // Brass border rails around the impact deck
  for (const sz of [-1, 1]) {
    const railZ = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.07, 0.12), brassMat);
    railZ.position.set(0, 0.01, sz * (d * 0.5 - 0.04));
    plateGroup.add(railZ);
  }
  for (const sx of [-1, 1]) {
    const railX = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.07, d + 0.08), brassMat);
    railX.position.set(sx * (w * 0.5 - 0.04), 0.01, 0);
    plateGroup.add(railX);
  }

  // 4 corner spring rivets & central impact bullseye emblem
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const spring = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.09, 10), ironMat);
      spring.position.set(sx * (w * 0.5 - 0.28), 0.015, sz * (d * 0.5 - 0.28));
      plateGroup.add(spring);
    }
  }

  const ringMat = new THREE.MeshBasicMaterial({
    color: n.color || '#f59e0b',
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const targetRing = new THREE.Mesh(new THREE.RingGeometry(0.75, 0.96, 28), ringMat);
  targetRing.rotation.x = -Math.PI / 2;
  targetRing.position.y = 0.032;
  plateGroup.add(targetRing);

  const innerRing = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.42, 24), ringMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.032;
  plateGroup.add(innerRing);

  group.add(plateGroup);

  return { group, plateGroup, padMat, ringMat, slamAnim: 0, activated: false };
}

function buildCupSealVisual(cup, style = 'ghostly', mats = {}) {
  const group = new THREE.Group();
  const baseY = cup.y + 0.03;
  group.position.set(cup.x, baseY, cup.z);

  if (style === 'brassLid') {
    const brassMat = mats.brass || mats.gold || new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.86 });
    const copperMat = mats.copper || new THREE.MeshStandardMaterial({ color: '#b8623b', roughness: 0.35, metalness: 0.8 });
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#fbbf24',
      emissive: '#f59e0b',
      emissiveIntensity: 0.9,
      roughness: 0.22,
    });

    const lidBody = new THREE.Mesh(
      new THREE.CylinderGeometry(cup.radius + 0.07, cup.radius + 0.1, 0.09, 24),
      brassMat
    );
    lidBody.castShadow = true;
    group.add(lidBody);

    const domeCap = new THREE.Mesh(
      new THREE.CylinderGeometry(cup.radius * 0.55, cup.radius * 0.78, 0.07, 20),
      copperMat
    );
    domeCap.position.y = 0.07;
    group.add(domeCap);

    // Brass latch handle on top
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.026, 8, 16, Math.PI), brassMat);
    handle.position.y = 0.11;
    group.add(handle);

    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(cup.radius + 0.11, 0.035, 8, 24), ringMat);
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.y = 0.02;
    group.add(outerRing);

    return {
      group,
      outerRing,
      ringMat,
      style: 'brassLid',
      baseX: cup.x,
      baseY,
      baseZ: cup.z,
      sealed: true,
      popping: false,
      popElapsed: 0,
    };
  }

  const ringMat = new THREE.MeshStandardMaterial({
    color: '#2dd4bf',
    emissive: '#0d9488',
    emissiveIntensity: 1.25,
    roughness: 0.2,
  });
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(cup.radius + 0.08, cup.radius + 0.12, 0.07, 16),
    new THREE.MeshStandardMaterial({
      color: '#0f172a',
      emissive: '#134e4a',
      emissiveIntensity: 0.65,
      roughness: 0.5,
    })
  );
  group.add(disc);

  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(cup.radius + 0.1, 0.045, 8, 24), ringMat);
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.y = 0.05;
  group.add(outerRing);

  // Twin crossed ghostly chains over the cup
  for (const rotY of [Math.PI / 4, -Math.PI / 4]) {
    const chain = new THREE.Mesh(new THREE.BoxGeometry(cup.radius * 2.1, 0.06, 0.08), ringMat);
    chain.position.y = 0.08;
    chain.rotation.y = rotY;
    group.add(chain);
  }

  return { group, outerRing, ringMat, style: 'ghostly', baseX: cup.x, baseY, baseZ: cup.z, sealed: true };
}

function buildRuneLine(rl) {
  const pts = rl.points || [];
  if (pts.length < 2) return null;
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({
    color: rl.color || '#38bdf8',
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });

  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1, z1] = pts[i];
    const [x2, y2, z2] = pts[i + 1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.01) continue;
    const seg = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.014, len), mat);
    seg.position.set((x1 + x2) * 0.5, (y1 + y2) * 0.5 + 0.016, (z1 + z2) * 0.5);
    seg.lookAt(x2, y2 + 0.016, z2);
    group.add(seg);
  }

  return { group, mat, solved: false, id: rl.id };
}

function buildDungeonKeyVisual(k) {
  const group = new THREE.Group();
  group.position.set(k.x, k.y ?? 0, k.z);
  const color = k.color || '#38bdf8';

  const keyMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 1.05,
    metalness: 0.85,
    roughness: 0.18,
  });

  const keyPivot = new THREE.Group();
  keyPivot.position.y = 0.54;

  // Ornate bow ring
  const bow = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.036, 8, 18), keyMat);
  bow.position.y = 0.2;
  keyPivot.add(bow);

  const innerGem = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.07, 0),
    new THREE.MeshBasicMaterial({ color: '#ffffff' })
  );
  innerGem.position.y = 0.2;
  keyPivot.add(innerGem);

  // Shaft & bit teeth
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.44, 10), keyMat);
  shaft.position.y = -0.08;
  keyPivot.add(shaft);

  const tooth1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.055, 0.045), keyMat);
  tooth1.position.set(0.07, -0.22, 0);
  keyPivot.add(tooth1);

  const tooth2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.055, 0.045), keyMat);
  tooth2.position.set(0.055, -0.13, 0);
  keyPivot.add(tooth2);

  group.add(keyPivot);

  // Floor rune aura disc
  const ringMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.44, 24), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;
  group.add(ring);

  const light = new THREE.PointLight(color, 1.35, 4.8, 1.6);
  light.position.set(0, 0.72, 0);
  group.add(light);

  return { def: k, group, keyPivot, ringMat, collected: false };
}

export function buildPuzzleVisuals(course, mats, ownedKeys = new Set()) {
  const root = new THREE.Group();
  const nodeRefs = [];
  const gateRefs = new Map();
  const keyRefs = new Map();
  const runeLineRefs = [];
  let cupSealRef = null;
  let lightBallStrength = 0;

  if (course.runeLines) {
    for (const rl of course.runeLines) {
      const ref = buildRuneLine(rl);
      if (ref) {
        root.add(ref.group);
        runeLineRefs.push(ref);
      }
    }
  }

  if (course.puzzleGates) {
    for (const g of course.puzzleGates) {
      const ref = buildPuzzleGate(g, mats, course);
      if (g.openInitially && !ref.isCracked && g.kind !== 'bridge') {
        ref.open = true;
        ref.anim = 1;
        ref.group.position.y = ref.baseY - (ref.h + 0.15);
        ref.group.visible = false;
      }
      root.add(ref.group);
      gateRefs.set(g.id, ref);
    }
  }

  if (course.puzzleNodes) {
    for (const n of course.puzzleNodes) {
      let ref = null;
      if (n.kind === 'floorSwitch') ref = buildFloorSwitch(n);
      else if (n.kind === 'clockWheel') ref = buildClockWheel(n, mats);
      else if (n.kind === 'helmWheel') ref = buildHelmWheel(n, mats);
      else if (n.kind === 'fuseKeg') ref = buildFuseKeg(n, mats);
      else if (n.kind === 'crystalSwitch') ref = buildCrystalSwitch(n, mats);
      else if (n.kind === 'brazier') ref = buildBrazier(n, mats);
      else if (n.kind === 'firePit') ref = buildFirePit(n);
      else if (n.kind === 'eyeSwitch') ref = buildEyeSwitch(n, mats);
      else if (n.kind === 'windVane') ref = buildWindVane(n, mats);
      else if (n.kind === 'bell') ref = buildBell(n, mats);
      else if (n.kind === 'stormConduit') ref = buildStormConduit(n, mats);
      else if (n.kind === 'cursedSeal') ref = buildCursedSeal(n);
      else if (n.kind === 'underGear') ref = buildUnderGear(n, mats);
      else if (n.kind === 'impactPad') ref = buildImpactPad(n, mats);

      if (ref) {
        ref.kind = n.kind;
        ref.def = n;
        root.add(ref.group);
        nodeRefs.push(ref);
      } else {
        nodeRefs.push(null);
      }
    }
  }

  if (course.dungeonKeys) {
    for (const k of course.dungeonKeys) {
      const ref = buildDungeonKeyVisual(k);
      if (ownedKeys && ownedKeys.has(k.id)) {
        ref.collected = true;
        ref.group.visible = false;
      }
      root.add(ref.group);
      keyRefs.set(k.id, ref);
    }
  }

  if (course.cupSealed) {
    cupSealRef = buildCupSealVisual(course.cup, course.cupSealStyle || 'ghostly', mats);
    root.add(cupSealRef.group);
  }

  const activateNode = (index, extra = {}) => {
    const ref = nodeRefs[index];
    if (!ref) return;
    ref.activated = true;
    if (ref.kind === 'floorSwitch') {
      ref.plate.position.y = 0.032;
      ref.plateMat.color.set('#facc15');
      ref.plateMat.emissive.set('#ca8a04');
      ref.plateMat.emissiveIntensity = 1.25;
    } else if (ref.kind === 'fuseKeg') {
      ref.group.visible = false;
    } else if (ref.kind === 'brazier') {
      ref.flameGroup.visible = true;
      ref.ringMat.color.set('#ff922b');
      ref.ringMat.opacity = 0.6;
    } else if (ref.kind === 'eyeSwitch') {
      ref.irisMat.color.set('#34d399');
      ref.irisMat.emissive.set('#059669');
      ref.ringMat.color.set('#34d399');
    } else if (ref.kind === 'windVane') {
      ref.arrowMat.color.set('#34d399');
      ref.arrowMat.emissive.set('#10b981');
      ref.ringMat.color.set('#34d399');
    } else if (ref.kind === 'bell') {
      ref.swing = 1.0;
      ref.bellMat.color.set('#34d399');
      ref.bellMat.emissive.set('#059669');
      ref.bellMat.emissiveIntensity = 0.8;
      ref.ringMat.color.set('#34d399');
    } else if (ref.kind === 'stormConduit') {
      ref.coilMat.color.set('#fde047');
      ref.coilMat.emissive.set('#eab308');
      ref.coilMat.emissiveIntensity = 1.6;
      ref.ringMat.color.set('#fde047');
    } else if (ref.kind === 'cursedSeal') {
      ref.group.visible = false;
    } else if (ref.kind === 'underGear') {
      ref.statusMat.color.set('#34d399');
      ref.statusMat.emissive.set('#10b981');
      ref.statusMat.emissiveIntensity = 1.45;
      ref.stripMat.color.set('#34d399');
      ref.stripMat.opacity = 0.78;
    } else if (ref.kind === 'impactPad') {
      ref.slamAnim = 1.0;
      ref.padMat.emissive.set('#10b981');
      ref.padMat.emissiveIntensity = 0.72;
      ref.ringMat.color.set('#34d399');
    }
  };

  const resetBells = (groupName) => {
    for (const ref of nodeRefs) {
      if (ref && ref.kind === 'bell' && ref.def.group === groupName) {
        ref.activated = false;
        ref.swing = 0.6;
        ref.bellMat.color.set('#f59e0b');
        ref.bellMat.emissive.set('#78350f');
        ref.bellMat.emissiveIntensity = 0.35;
        ref.ringMat.color.set('#fbbf24');
      }
    }
  };

  const setCrystalState = (state) => {
    const isRed = state === 'red';
    for (const ref of nodeRefs) {
      if (ref && ref.kind === 'crystalSwitch') {
        ref.pulse = 1.0;
        ref.crystalMat.color.set(isRed ? '#f43f5e' : '#38bdf8');
        ref.crystalMat.emissive.set(isRed ? '#e11d48' : '#0284c7');
      }
    }
  };

  const openGate = (id, shatter = false) => {
    const ref = gateRefs.get(id);
    if (!ref) return;
    ref.open = true;
    if (ref.isCracked || shatter) {
      ref.shattered = true;
      ref.group.visible = false;
    } else if (ref.def.kind === 'bridge') {
      ref.group.visible = true;
    }
  };

  const setGateOpen = (id, isOpen) => {
    const ref = gateRefs.get(id);
    if (!ref || ref.shattered) return;
    ref.open = Boolean(isOpen);
    if (ref.def.kind === 'bridge') {
      ref.group.visible = ref.open;
    } else if (!ref.open) {
      ref.group.visible = true;
    }
  };

  const collectKey = (keyId) => {
    const ref = keyRefs.get(keyId);
    if (ref) {
      ref.collected = true;
      ref.group.visible = false;
    }
  };

  const shakeLockedDoor = (gateId) => {
    const ref = gateRefs.get(gateId);
    if (ref && ref.isLockedDoor) {
      ref.shake = 1.0;
    }
  };

  const setLightBallActive = (strength) => {
    lightBallStrength = typeof strength === 'number' ? Math.max(0, Math.min(1, strength)) : strength ? 1 : 0;
  };

  const turnClockWheel = (index) => {
    const ref = nodeRefs[index];
    if (!ref || (ref.kind !== 'clockWheel' && ref.kind !== 'helmWheel')) return;
    ref.targetAngle += ref.kind === 'helmWheel' ? Math.PI : Math.PI * 0.5;
    ref.pulse = 1.0;
  };

  const unsealCup = () => {
    if (cupSealRef) {
      cupSealRef.sealed = false;
      if (cupSealRef.style === 'brassLid') {
        cupSealRef.popping = true;
        cupSealRef.popElapsed = 0;
      } else {
        cupSealRef.group.visible = false;
      }
    }
  };

  const markSolved = () => {
    for (const rl of runeLineRefs) {
      rl.solved = true;
      rl.mat.color.set('#fde047');
      rl.mat.opacity = 0.85;
    }
  };

  const update = (realTime, dt = 0.016) => {
    // Animate puzzle nodes
    for (let i = 0; i < nodeRefs.length; i++) {
      const ref = nodeRefs[i];
      if (!ref) continue;
      if (ref.kind === 'fuseKeg' && !ref.activated) {
        const s = 0.8 + Math.sin(realTime * 22 + i) * 0.25;
        ref.spark.scale.setScalar(s);
        ref.spark.rotation.y = realTime * 8;
      } else if (ref.kind === 'crystalSwitch') {
        ref.crystal.rotation.y = realTime * 2.2;
        ref.crystal.position.y = 0.72 + Math.sin(realTime * 3.4 + i) * 0.05;
        if (ref.pulse > 0.01) {
          ref.pulse *= 0.86;
          ref.crystal.scale.set(0.85 + ref.pulse * 0.3, 1.45 + ref.pulse * 0.3, 0.85 + ref.pulse * 0.3);
        }
      } else if (ref.kind === 'brazier' && ref.activated) {
        const f = 0.88 + Math.sin(realTime * 15 + i * 2) * 0.16;
        ref.outerFlame.scale.set(1, f, 1);
        ref.innerFlame.scale.set(1, 0.9 + f * 0.15, 1);
      } else if (ref.kind === 'firePit') {
        for (const fl of ref.flames) {
          const sy = 0.84 + Math.sin(realTime * 16 + fl.phase) * 0.22;
          const sx = 0.92 + Math.cos(realTime * 11 + fl.phase) * 0.1;
          fl.mesh.scale.set(sx, sy, sx);
        }
        ref.ringMat.opacity = 0.45 + Math.sin(realTime * 5 + i) * 0.2;
        ref.light.intensity = 2.1 + Math.sin(realTime * 14 + i) * 0.45;
      } else if (ref.kind === 'eyeSwitch') {
        ref.eyeBall.position.y = 0.56 + Math.sin(realTime * 2.8) * 0.04;
      } else if (ref.kind === 'windVane') {
        const spd = ref.activated ? 4.2 : 1.3;
        ref.spinner.rotation.y += dt * spd;
      } else if (ref.kind === 'bell') {
        if (ref.swing > 0.005) {
          ref.swing *= Math.exp(-3.2 * dt);
          ref.bellPivot.rotation.z = Math.sin(realTime * 20) * ref.swing * 0.45;
        } else {
          ref.bellPivot.rotation.z = Math.sin(realTime * 2 + i) * 0.04;
        }
      } else if (ref.kind === 'stormConduit') {
        ref.orb.rotation.y = realTime * (ref.activated ? 6.5 : 2.0);
        ref.orb.position.y = 1.56 + Math.sin(realTime * 4) * 0.05;
      } else if (ref.kind === 'cursedSeal' && !ref.activated) {
        ref.crystal.rotation.y = realTime * 2.4 + i;
        ref.crystal.position.y = 0.55 + Math.sin(realTime * 3.2 + i) * 0.08;
        ref.halo.rotation.z = realTime * 1.8;
      } else if (ref.kind === 'underGear') {
        const targetSpin = ref.activated ? 1 : 0;
        ref.spinScale += (targetSpin - ref.spinScale) * Math.min(1, dt * 3.8);
        if (ref.spinScale > 0.002) {
          ref.angle += dt * ref.omega * ref.spinScale;
          ref.wheelPivot.rotation.x = ref.angle;
        }
      } else if (ref.kind === 'impactPad') {
        if (ref.slamAnim > 0.005) {
          ref.slamAnim = Math.max(0, ref.slamAnim - dt * 2.2);
          const dip = Math.sin(ref.slamAnim * Math.PI * 2.5) * ref.slamAnim * 0.055;
          ref.plateGroup.position.y = 0.022 - Math.abs(dip);
        } else {
          ref.plateGroup.position.y = ref.activated ? 0.014 : 0.022;
        }
      } else if (ref.kind === 'clockWheel' || ref.kind === 'helmWheel') {
        ref.curAngle += (ref.targetAngle - ref.curAngle) * Math.min(1, dt * 8.5);
        if (ref.kind === 'helmWheel') {
          ref.wheelPivot.rotation.z = ref.curAngle;
        } else {
          ref.wheelPivot.rotation.y = ref.curAngle;
        }
        if (ref.pulse > 0.01) {
          ref.pulse = Math.max(0, ref.pulse - dt * 2.4);
        }
        ref.gemMat.emissiveIntensity = 0.95 + Math.sin(realTime * 4 + i) * 0.2 + ref.pulse * 1.4;
        ref.ringMat.opacity = 0.52 + Math.sin(realTime * 3.6 + i) * 0.18 + ref.pulse * 0.28;
      }
    }

    // Animate barriers smoothly lowering (open) or rising back up (closed)
    for (const ref of gateRefs.values()) {
      if (ref.isHiddenDoor && ref.seamMat && !ref.isSteampunkVault) {
        ref.seamMat.opacity = 0.18 + lightBallStrength * 0.78 + Math.sin(realTime * 3.2) * 0.04;
      }
      if (ref.isLockedDoor && !ref.open) {
        if (ref.lockGroup) {
          ref.lockGroup.rotation.y = Math.sin(realTime * 2.2) * 0.25;
        }
        if (ref.shake > 0.01) {
          ref.shake = Math.max(0, ref.shake - dt * 2.8);
          const jitter = Math.sin(realTime * 55) * 0.07 * ref.shake;
          ref.group.position.x = ref.baseX + jitter;
          if (ref.lockMat) ref.lockMat.emissive.set('#ef4444');
        } else {
          ref.group.position.x = ref.baseX;
          if (ref.lockMat) ref.lockMat.emissive.set(ref.def.color || '#38bdf8');
        }
      }
      if (ref.isCracked || ref.shattered || ref.def.kind === 'bridge') continue;
      if (ref.open && ref.anim < 1) {
        ref.anim = Math.min(1, ref.anim + dt * 2.8);
        ref.group.position.y = ref.baseY - ref.anim * (ref.h + 0.15);
        if (ref.anim >= 1) ref.group.visible = false;
      } else if (!ref.open && ref.anim > 0) {
        ref.group.visible = true;
        ref.anim = Math.max(0, ref.anim - dt * 2.8);
        ref.group.position.y = ref.baseY - ref.anim * (ref.h + 0.15);
      }
    }

    // Animate collectible floating Dungeon Keys
    for (const kRef of keyRefs.values()) {
      if (kRef.collected) continue;
      kRef.keyPivot.rotation.y = realTime * 2.1;
      kRef.keyPivot.position.y = 0.56 + Math.sin(realTime * 3.4) * 0.07;
      kRef.ringMat.opacity = 0.48 + Math.sin(realTime * 4.2) * 0.22;
    }

    // Pulse cup seal or animate spring-loaded brass lid popping off!
    if (cupSealRef) {
      if (cupSealRef.popping) {
        cupSealRef.popElapsed += dt;
        const t = cupSealRef.popElapsed;
        const yOff = 6.8 * t - 11.0 * t * t;
        cupSealRef.group.position.set(
          cupSealRef.baseX + t * 2.2,
          cupSealRef.baseY + yOff,
          cupSealRef.baseZ - t * 1.4
        );
        cupSealRef.group.rotation.x = t * 7.5;
        cupSealRef.group.rotation.z = -t * 5.2;
        if (t >= 1.15) {
          cupSealRef.popping = false;
          cupSealRef.group.visible = false;
        }
      } else if (cupSealRef.sealed) {
        cupSealRef.outerRing.rotation.z = realTime * 1.4;
        cupSealRef.ringMat.emissiveIntensity = 1.0 + Math.sin(realTime * 4) * 0.35;
      }
    }

    // Pulse rune lines softly
    for (const rl of runeLineRefs) {
      if (!rl.solved) {
        rl.mat.opacity = 0.35 + Math.sin(realTime * 3.2) * 0.18;
      }
    }
  };

  /** Sync all puzzle visuals to a given GolfPhysics instance (used on turn switches in VS Mode) */
  const syncFromPhysics = (phys) => {
    if (!phys) return;
    for (let i = 0; i < nodeRefs.length; i++) {
      const ref = nodeRefs[i];
      if (!ref) continue;
      const isAct = phys.activatedNodes.has(i);
      ref.activated = isAct;
      if (ref.kind === 'floorSwitch') {
        ref.plate.position.y = isAct ? 0.032 : 0.075;
        ref.plateMat.color.set(isAct ? '#facc15' : '#94a3b8');
        ref.plateMat.emissive.set(isAct ? '#ca8a04' : '#1e293b');
        ref.plateMat.emissiveIntensity = isAct ? 1.25 : 0.2;
      } else if (ref.kind === 'fuseKeg') {
        ref.group.visible = !isAct;
      } else if (ref.kind === 'brazier') {
        ref.flameGroup.visible = isAct;
        ref.ringMat.color.set(isAct ? '#ff922b' : '#64748b');
        ref.ringMat.opacity = isAct ? 0.6 : 0.25;
      } else if (ref.kind === 'eyeSwitch') {
        ref.irisMat.color.set(isAct ? '#34d399' : '#fbbf24');
        ref.irisMat.emissive.set(isAct ? '#059669' : '#b45309');
        ref.ringMat.color.set(isAct ? '#34d399' : '#fbbf24');
      } else if (ref.kind === 'windVane') {
        ref.arrowMat.color.set(isAct ? '#34d399' : '#38bdf8');
        ref.arrowMat.emissive.set(isAct ? '#10b981' : '#0284c7');
        ref.ringMat.color.set(isAct ? '#34d399' : '#38bdf8');
      } else if (ref.kind === 'bell') {
        ref.bellMat.color.set(isAct ? '#34d399' : '#f59e0b');
        ref.bellMat.emissive.set(isAct ? '#059669' : '#78350f');
        ref.bellMat.emissiveIntensity = isAct ? 0.8 : 0.35;
        ref.ringMat.color.set(isAct ? '#34d399' : '#fbbf24');
      } else if (ref.kind === 'stormConduit') {
        ref.coilMat.color.set(isAct ? '#fde047' : '#60a5fa');
        ref.coilMat.emissive.set(isAct ? '#eab308' : '#1d4ed8');
        ref.coilMat.emissiveIntensity = isAct ? 1.6 : 0.45;
        ref.ringMat.color.set(isAct ? '#fde047' : '#60a5fa');
      } else if (ref.kind === 'cursedSeal') {
        ref.group.visible = !isAct;
      } else if (ref.kind === 'underGear') {
        ref.spinScale = isAct ? 1 : 0;
        ref.statusMat.color.set(isAct ? '#34d399' : '#94a3b8');
        ref.statusMat.emissive.set(isAct ? '#10b981' : '#f59e0b');
        ref.statusMat.emissiveIntensity = isAct ? 1.45 : 0.35;
        ref.stripMat.color.set(isAct ? '#34d399' : ref.def.color || '#f59e0b');
        ref.stripMat.opacity = isAct ? 0.78 : 0.32;
      } else if (ref.kind === 'impactPad') {
        ref.slamAnim = 0;
        ref.plateGroup.position.y = isAct ? 0.014 : 0.022;
        ref.padMat.emissive.set(isAct ? '#10b981' : '#d97706');
        ref.padMat.emissiveIntensity = isAct ? 0.72 : 0.24;
        ref.ringMat.color.set(isAct ? '#34d399' : ref.def.color || '#f59e0b');
      }
    }

    setCrystalState(phys.crystalState || 'blue');

    for (const [id, ref] of gateRefs.entries()) {
      const isOpen = phys.openGates.has(id);
      ref.open = isOpen;
      ref.anim = isOpen ? 1 : 0;
      if (ref.isCracked) {
        ref.group.visible = !isOpen;
      } else if (ref.def.kind === 'bridge') {
        ref.group.visible = isOpen;
      } else {
        ref.group.position.y = (ref.baseY ?? 0) - ref.anim * ((ref.h ?? 0.8) + 0.14);
        ref.group.visible = !isOpen;
      }
    }

    for (const [keyId, kRef] of keyRefs.entries()) {
      const isCollected = Boolean(phys.ownedKeys?.has(keyId));
      kRef.collected = isCollected;
      kRef.group.visible = !isCollected;
    }

    if (cupSealRef) {
      cupSealRef.sealed = Boolean(phys.cupSealed);
      cupSealRef.popping = false;
      cupSealRef.group.position.set(cupSealRef.baseX, cupSealRef.baseY, cupSealRef.baseZ);
      cupSealRef.group.rotation.set(0, 0, 0);
      cupSealRef.group.visible = Boolean(phys.cupSealed);
    }

    const anySolved = phys.solvedGroups.size > 0;
    for (const rl of runeLineRefs) {
      rl.solved = anySolved;
      rl.mat.color.set(anySolved ? '#fde047' : '#38bdf8');
      if (anySolved) rl.mat.opacity = 0.85;
    }
  };

  return {
    root,
    update,
    activateNode,
    resetBells,
    setCrystalState,
    openGate,
    setGateOpen,
    collectKey,
    shakeLockedDoor,
    setLightBallActive,
    turnClockWheel,
    unsealCup,
    markSolved,
    syncFromPhysics,
  };
}
