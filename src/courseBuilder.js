import * as THREE from 'three';
import {
  createRng,
  createPalmTree,
  createStylizedBush,
  createStylizedRock,
  createTreasureChest,
  createLootChest,
  createPirateCannon,
  createBarrelCluster,
  createSkullRock,
  createShipwreckMast,
  createPirateTorch,
  createShipAnchor,
  createHoleFlag,
} from './proceduralArt.js';
import { evalMoverState } from './physics.js';

/**
 * Procedural 3D Pirate Cove Diorama Course Builder
 * Turns any hole definition into a shaded floating pirate island diorama with:
 * - Sculpted faceted coastal cliff & sandy island underside
 * - True extruded circular cup cutout & brass rim + waving Jolly Roger flag
 * - Weathered ship-timber walls with mooring bollards & explosive powder-keg bumpers
 * - Animated pirate windmills, sliding portcullis gates, spinning capstans, swinging anchors,
 *   cursed-gold boost pads, flickering torches, and Caribbean lagoon water
 */

/** Build a flat or sloped pad with optional true recessed circular hole cutout */
function buildGreenPad(surf, cup, mats) {
  const halfW = surf.w * 0.5;
  const halfD = surf.d * 0.5;
  const containsCup =
    surf.type === 'green' &&
    surf.y0 === surf.y1 &&
    Math.abs(cup.y - surf.y0) < 0.05 &&
    cup.x > surf.x - halfW + cup.radius + 0.1 &&
    cup.x < surf.x + halfW - cup.radius - 0.1 &&
    cup.z > surf.z - halfD + cup.radius + 0.1 &&
    cup.z < surf.z + halfD - cup.radius - 0.1;

  const thickness = 0.34;
  const mat =
    surf.type === 'fast'
      ? mats.fastGreen
      : surf.type === 'sand'
      ? mats.sand
      : surf.type === 'wood'
      ? mats.wood
      : surf.type === 'boost'
      ? mats.boost
      : mats.green;

  // Sloped ramp mesh
  if (surf.slopeAxis && surf.y0 !== surf.y1) {
    const geo = new THREE.BoxGeometry(surf.w, thickness, surf.d, 1, 1, 1);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const ly = pos.getY(i);
      const lz = pos.getZ(i);
      let topY = surf.y0;
      if (surf.slopeAxis === 'z') {
        const t = (lz + halfD) / surf.d;
        topY = surf.y0 + (surf.y1 - surf.y0) * t;
      } else {
        const t = (lx + halfW) / surf.w;
        topY = surf.y0 + (surf.y1 - surf.y0) * t;
      }
      pos.setY(i, ly > 0 ? topY : Math.min(surf.y0, surf.y1) - thickness);
    }
    geo.computeVertexNormals();

    const mesh = new THREE.Mesh(geo, mat.clone());
    if (mesh.material.map) {
      mesh.material.map = mesh.material.map.clone();
      mesh.material.map.needsUpdate = true;
      if (surf.type === 'boost') {
        mesh.material.map.repeat.set(1, Math.max(1, surf.d / 1.5));
        const [bx, bz] = surf.boostDir || [0, -1];
        mesh.material.map.center.set(0.5, 0.5);
        mesh.material.map.rotation = Math.atan2(bx, -bz);
      } else {
        mesh.material.map.repeat.set(surf.w / 3.2, surf.d / 3.2);
      }
    }
    mesh.position.set(surf.x, surf.type === 'boost' ? 0.018 : 0, surf.z);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    return mesh;
  }

  // Flat surface WITH true circular cup cutout (or custom polygon perimeter)
  if (containsCup || surf.poly) {
    const shape = new THREE.Shape();
    if (surf.poly && surf.poly.length >= 3) {
      shape.moveTo(surf.poly[0][0] - surf.x, -(surf.poly[0][1] - surf.z));
      for (let i = 1; i < surf.poly.length; i++) {
        shape.lineTo(surf.poly[i][0] - surf.x, -(surf.poly[i][1] - surf.z));
      }
      shape.closePath();
    } else {
      shape.moveTo(-halfW, -halfD);
      shape.lineTo(halfW, -halfD);
      shape.lineTo(halfW, halfD);
      shape.lineTo(-halfW, halfD);
      shape.closePath();
    }

    if (containsCup) {
      const cx = cup.x - surf.x;
      const cy = -(cup.z - surf.z);
      const holePath = new THREE.Path();
      holePath.absarc(cx, cy, cup.radius, 0, Math.PI * 2, true);
      shape.holes.push(holePath);
    }

    const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
      depth: thickness,
      bevelEnabled: false,
      curveSegments: 28,
    });
    extrudeGeo.rotateX(-Math.PI / 2);
    extrudeGeo.translate(0, -thickness, 0);

    const uvAttr = extrudeGeo.attributes.uv;
    const pAttr = extrudeGeo.attributes.position;
    for (let i = 0; i < uvAttr.count; i++) {
      uvAttr.setXY(i, (pAttr.getX(i) + halfW) / 3.4, (pAttr.getZ(i) + halfD) / 3.4);
    }
    uvAttr.needsUpdate = true;

    const clonedMat = mat.clone();
    if (clonedMat.map) {
      clonedMat.map = clonedMat.map.clone();
      clonedMat.map.needsUpdate = true;
    }
    const mesh = new THREE.Mesh(extrudeGeo, clonedMat);
    mesh.position.set(surf.x, surf.y0, surf.z);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    return mesh;
  }

  // Standard flat pad / sand / fast / wood / boost
  const isOverlay = surf.type === 'sand' || surf.type === 'fast' || surf.type === 'boost';
  const h = isOverlay ? 0.035 : thickness;
  const geo = new THREE.BoxGeometry(surf.w, h, surf.d);
  const clonedMat = mat.clone();
  if (clonedMat.map) {
    clonedMat.map = clonedMat.map.clone();
    clonedMat.map.needsUpdate = true;
    if (surf.type === 'boost') {
      const [bx, bz] = surf.boostDir || [0, -1];
      const horizontal = Math.abs(bx) > Math.abs(bz);
      clonedMat.map.repeat.set(1, Math.max(1, (horizontal ? surf.w : surf.d) / 1.5));
      clonedMat.map.center.set(0.5, 0.5);
      clonedMat.map.rotation = Math.atan2(bx, -bz);
    } else {
      clonedMat.map.repeat.set(surf.w / 3.4, surf.d / 3.4);
    }
  }
  const mesh = new THREE.Mesh(geo, clonedMat);
  const yCenter = isOverlay ? surf.y0 + 0.004 : surf.y0 - h * 0.5;
  mesh.position.set(surf.x, yCenter, surf.z);
  mesh.receiveShadow = true;
  mesh.castShadow = !isOverlay;

  // Timber plank cross-grooves for ship gangplanks & docks
  if (surf.type === 'wood') {
    const group = new THREE.Group();
    group.add(mesh);
    const alongX = surf.w > surf.d * 1.35;
    if (alongX) {
      const plankCount = Math.max(3, Math.floor(surf.w / 0.55));
      for (let i = 0; i < plankCount; i++) {
        const strip = new THREE.Mesh(
          new THREE.BoxGeometry(0.045, 0.02, surf.d + 0.04),
          mats.darkWood
        );
        const x = surf.x - halfW + ((i + 0.5) / plankCount) * surf.w;
        strip.position.set(x, surf.y0 + 0.004, surf.z);
        strip.receiveShadow = true;
        group.add(strip);
      }
    } else {
      const plankCount = Math.max(3, Math.floor(surf.d / 0.55));
      for (let i = 0; i < plankCount; i++) {
        const strip = new THREE.Mesh(
          new THREE.BoxGeometry(surf.w + 0.04, 0.02, 0.045),
          mats.darkWood
        );
        const z = surf.z - halfD + ((i + 0.5) / plankCount) * surf.d;
        strip.position.set(surf.x, surf.y0 + 0.004, z);
        strip.receiveShadow = true;
        group.add(strip);
      }
    }
    return group;
  }

  return mesh;
}

/** Build sculpted floating pirate island coastal cliff & sandy shore base */
function buildFloatingIslandBase(island, cup, mats, seed) {
  const rng = createRng(seed * 97 + 13);
  const group = new THREE.Group();

  // Top coastal turf/sand rim skirt with cup cutout
  const rimShape = new THREE.Shape();
  rimShape.absellipse(0, 0, island.rx * 1.03, island.rz * 1.03, 0, Math.PI * 2, false, 0);
  if (cup && cup.y < island.baseY + 0.45) {
    const holePath = new THREE.Path();
    holePath.absarc(cup.x - island.cx, -(cup.z - island.cz), cup.radius + 0.03, 0, Math.PI * 2, true);
    rimShape.holes.push(holePath);
  }
  const rimGeo = new THREE.ExtrudeGeometry(rimShape, {
    depth: 0.42,
    bevelEnabled: false,
    curveSegments: 24,
  });
  rimGeo.rotateX(-Math.PI / 2);
  rimGeo.translate(0, -0.42, 0);
  const rim = new THREE.Mesh(rimGeo, mats.roughBorder);
  rim.position.set(island.cx, island.baseY + 0.07, island.cz);
  rim.receiveShadow = true;
  rim.castShadow = true;
  group.add(rim);

  // Mid warm sandy limestone stratum
  const soilGeo = new THREE.CylinderGeometry(0.96, 0.72, 1.38, 14);
  soilGeo.scale(island.rx, 1, island.rz);
  const sp = soilGeo.attributes.position;
  for (let i = 0; i < sp.count; i++) {
    if (sp.getY(i) < 0) {
      const jitter = 0.88 + rng() * 0.24;
      sp.setX(i, sp.getX(i) * jitter);
      sp.setZ(i, sp.getZ(i) * jitter);
    }
  }
  soilGeo.computeVertexNormals();
  const soil = new THREE.Mesh(soilGeo, mats.islandSoil);
  soil.position.set(island.cx, island.baseY - 0.96, island.cz);
  soil.castShadow = true;
  group.add(soil);

  // Tapered volcanic reef underside spire
  const rockGeo = new THREE.ConeGeometry(0.74, 2.8, 11);
  rockGeo.rotateX(Math.PI);
  rockGeo.scale(island.rx, 1, island.rz);
  const rp = rockGeo.attributes.position;
  for (let i = 0; i < rp.count; i++) {
    const jitter = 0.85 + rng() * 0.3;
    rp.setX(i, rp.getX(i) * jitter);
    rp.setZ(i, rp.getZ(i) * jitter);
  }
  rockGeo.computeVertexNormals();
  const rock = new THREE.Mesh(rockGeo, mats.islandRock);
  rock.position.set(island.cx, island.baseY - 2.9, island.cz);
  group.add(rock);

  return group;
}

/** Build weathered pirate fort timber wall segment with mooring bollard end-posts */
function buildWall(w, mats) {
  const group = new THREE.Group();
  const dx = w.x2 - w.x1;
  const dz = w.z2 - w.z1;
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const h = w.h ?? 0.48;
  const thick = w.thick ?? 0.22;

  const bodyMat = w.bouncy ? mats.bumperBase : mats.wall;
  const capMat = w.bouncy ? mats.bumperRing : mats.wallCap;

  const body = new THREE.Mesh(new THREE.BoxGeometry(thick, h, len), bodyMat);
  body.position.set((w.x1 + w.x2) * 0.5, w.y + h * 0.5, (w.z1 + w.z2) * 0.5);
  body.rotation.y = angle;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Aged brass / oak cap rail
  const cap = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.05, 0.075, len + 0.04), capMat);
  cap.position.set((w.x1 + w.x2) * 0.5, w.y + h + 0.02, (w.z1 + w.z2) * 0.5);
  cap.rotation.y = angle;
  cap.castShadow = true;
  cap.receiveShadow = true;
  group.add(cap);

  // Corner mooring posts
  const postGeo = new THREE.CylinderGeometry(thick * 0.56, thick * 0.6, h + 0.08, 10);
  const postMat = w.bouncy ? mats.bumperRing : mats.darkWood;
  for (const [px, pz] of [
    [w.x1, w.z1],
    [w.x2, w.z2],
  ]) {
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(px, w.y + (h + 0.06) * 0.5, pz);
    post.castShadow = true;
    post.receiveShadow = true;
    group.add(post);
  }

  return group;
}

/** Build bouncy Pirate Powder Keg / Rum Barrel bumper with glowing brass hoops */
function buildBumper(b, mats) {
  const group = new THREE.Group();
  group.position.set(b.x, b.y, b.z);

  // Crimson powder keg body
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(b.r * 0.9, b.r * 0.98, 0.46, 18),
    mats.bumperBase
  );
  base.position.y = 0.23;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Twin gleaming gold/brass barrel hoops
  for (const hy of [0.14, 0.36]) {
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(b.r * 0.94, 0.055, 8, 22),
      mats.bumperRing
    );
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = hy;
    hoop.castShadow = true;
    group.add(hoop);
  }

  // Glowing gold medallion lid & fuse nub on top
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(b.r * 0.72, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
    mats.bumperRing
  );
  dome.position.y = 0.44;
  dome.castShadow = true;
  group.add(dome);

  group.userData.pulse = 0;
  return group;
}

/** Build Pirate Fort Windmill / Lighthouse with tattered ship sails */
function buildWindmill(m, mats) {
  const root = new THREE.Group();
  root.position.set(m.x, m.y, m.z);

  const stoneMat = new THREE.MeshStandardMaterial({ color: '#d8cbb3', roughness: 0.8, flatShading: true });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#282c34', roughness: 0.62, flatShading: true });
  const sailMat = new THREE.MeshStandardMaterial({ color: '#f7ebd2', roughness: 0.58, side: THREE.DoubleSide });
  const redMat = new THREE.MeshStandardMaterial({ color: '#c92a2a', roughness: 0.55 });

  // Twin fort stone archway pillars
  for (const sx of [-1.18, 1.18]) {
    const pier = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.38, 1.08), stoneMat);
    pier.position.set(sx, 0.69, 0);
    pier.castShadow = true;
    pier.receiveShadow = true;
    root.add(pier);

    // Timber reinforcement beam
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 1.12), mats.darkWood);
    brace.position.set(sx, 0.25, 0);
    root.add(brace);
  }

  // Arch lintel & upper octagonal fort tower
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.46, 1.12), mats.darkWood);
  lintel.position.set(0, 1.5, 0);
  lintel.castShadow = true;
  root.add(lintel);

  const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.24, 1.88, 8), stoneMat);
  tower.position.set(0, 2.38, 0);
  tower.castShadow = true;
  tower.receiveShadow = true;
  root.add(tower);

  // Crimson pirate lookout stripe
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 1.06, 0.34, 8), redMat);
  stripe.position.set(0, 2.9, 0);
  root.add(stripe);

  // Dark pirate roof cone + gold finial
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.24, 1.18, 8), roofMat);
  roof.position.set(0, 3.82, 0);
  roof.castShadow = true;
  root.add(roof);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), mats.gold);
  finial.position.set(0, 4.46, 0);
  root.add(finial);

  // Rotating ship-sail windmill hub positioned in front of tunnel
  const hub = new THREE.Group();
  hub.position.set(0, m.hubHeight, 0.35);

  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.44, 12), mats.gold);
  axle.rotation.x = Math.PI / 2;
  hub.add(axle);

  // Ship's wheel ring around the hub
  const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 8, 18), mats.darkWood);
  wheelRing.position.z = 0.06;
  hub.add(wheelRing);

  for (let k = 0; k < 4; k++) {
    const arm = new THREE.Group();
    arm.rotation.z = (k * Math.PI) / 2;

    const spar = new THREE.Mesh(
      new THREE.BoxGeometry(m.bladeLen, 0.095, 0.085),
      mats.darkWood
    );
    spar.position.x = m.bladeLen * 0.5;
    spar.castShadow = true;
    arm.add(spar);

    const sail = new THREE.Mesh(
      new THREE.BoxGeometry(m.bladeLen * 0.76, m.bladeWidth, 0.03),
      sailMat
    );
    sail.position.set(m.bladeLen * 0.58, 0.08, 0.03);
    sail.castShadow = true;
    arm.add(sail);

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(m.bladeLen * 0.76, 0.08, 0.04),
      redMat
    );
    trim.position.set(m.bladeLen * 0.58, -0.06, 0.035);
    arm.add(trim);

    hub.add(arm);
  }
  root.add(hub);

  return { root, hub };
}

/** Build Swinging Ship's Anchor / Cannonball Pendulum on a weathered timber gallows frame */
function buildPendulum(m, mats) {
  const root = new THREE.Group();
  root.position.set(m.x, m.y, m.z);

  const pivotH = m.pivotHeight ?? 2.65;
  const armLen = m.armLen ?? 2.4;
  const bobR = m.bobRadius ?? 0.42;
  const axis = m.axis || 'x';
  const span = m.frameSpan ?? 2.35;

  // Rotate frame 90° around Y if swinging along Z axis
  const frame = new THREE.Group();
  if (axis === 'z') frame.rotation.y = Math.PI / 2;

  // Twin timber support posts on outside edges of swing
  for (const sx of [-span, span]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, pivotH + 0.25, 0.24), mats.darkWood);
    post.position.set(sx, (pivotH + 0.25) * 0.5, 0);
    post.castShadow = true;
    post.receiveShadow = true;
    frame.add(post);

    const ironBand = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.28), mats.iron);
    ironBand.position.set(sx, pivotH - 0.12, 0);
    frame.add(ironBand);
  }

  // Overhead crossbeam
  const beam = new THREE.Mesh(new THREE.BoxGeometry(span * 2 + 0.6, 0.24, 0.28), mats.darkWood);
  beam.position.set(0, pivotH + 0.08, 0);
  beam.castShadow = true;
  frame.add(beam);

  // Brass axle ring at pivot
  const pivotCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.36, 12), mats.gold);
  pivotCap.rotation.x = Math.PI / 2;
  pivotCap.position.set(0, pivotH, 0);
  frame.add(pivotCap);

  // Swinging arm + heavy iron pirate anchor/wrecking-ball bob
  const swingGroup = new THREE.Group();
  swingGroup.position.set(0, pivotH, 0);

  // Chain / iron rod
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, armLen, 8), mats.iron);
  rod.position.y = -armLen * 0.5;
  rod.castShadow = true;
  swingGroup.add(rod);

  // Heavy black iron cannonball-anchor bob with gold pirate band & flukes
  const bobGroup = new THREE.Group();
  bobGroup.position.y = -armLen;

  const sphere = new THREE.Mesh(new THREE.SphereGeometry(bobR * 0.88, 16, 14), mats.iron);
  sphere.castShadow = true;
  bobGroup.add(sphere);

  const goldBand = new THREE.Mesh(new THREE.TorusGeometry(bobR * 0.86, 0.055, 8, 20), mats.gold);
  goldBand.rotation.x = Math.PI / 2;
  bobGroup.add(goldBand);

  // Anchor flukes flaring out on the sides of the bob
  const flukeArc = new THREE.Mesh(new THREE.TorusGeometry(bobR * 0.92, 0.065, 7, 14, Math.PI), mats.iron);
  flukeArc.rotation.z = Math.PI;
  flukeArc.position.y = 0.08;
  flukeArc.castShadow = true;
  bobGroup.add(flukeArc);

  swingGroup.add(bobGroup);
  frame.add(swingGroup);
  root.add(frame);

  return { root, swingGroup, axis };
}

/** Build entire 3D pirate island diorama group for a hole */
export function buildCourseDiorama(course, mats, openedChestIndices = new Set()) {
  const root = new THREE.Group();
  const boostMeshes = [];
  const bumperMeshes = [];
  const moverRefs = [];
  const chestRefs = [];
  const torchProps = [];

  // 1. Floating island sculpted rock/soil base
  root.add(buildFloatingIslandBase(course.island, course.cup, mats, course.id));

  // 2. Surfaces
  for (const surf of course.surfaces) {
    if (surf.type === 'water') {
      const geo = new THREE.PlaneGeometry(surf.w, surf.d, 28, 28);
      const water = new THREE.Mesh(geo, mats.water);
      water.rotation.x = -Math.PI / 2;
      water.position.set(surf.x, surf.y0, surf.z);
      root.add(water);

      const bed = new THREE.Mesh(
        new THREE.PlaneGeometry(surf.w + 0.1, surf.d + 0.1),
        new THREE.MeshStandardMaterial({ color: '#073c54', roughness: 0.9 })
      );
      bed.rotation.x = -Math.PI / 2;
      bed.position.set(surf.x, surf.y0 - 0.3, surf.z);
      root.add(bed);
    } else {
      const pad = buildGreenPad(surf, course.cup, mats);
      root.add(pad);
      if (surf.type === 'boost' && pad.material?.map) {
        boostMeshes.push(pad);
      }
    }
  }

  // 3. Recessed Gold-Rimmed Treasure Cup & Waving Jolly Roger Flag
  const cup = course.cup;
  const sleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(cup.radius, cup.radius * 0.96, 0.36, 28, 1, true),
    mats.cupInner
  );
  sleeve.position.set(cup.x, cup.y - 0.18, cup.z);
  root.add(sleeve);

  const cupFloor = new THREE.Mesh(
    new THREE.CircleGeometry(cup.radius, 24),
    mats.cupInner
  );
  cupFloor.rotation.x = -Math.PI / 2;
  cupFloor.position.set(cup.x, cup.y - 0.34, cup.z);
  root.add(cupFloor);

  const rimRing = new THREE.Mesh(
    new THREE.TorusGeometry(cup.radius, 0.028, 10, 28),
    mats.cupRim
  );
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.set(cup.x, cup.y + 0.006, cup.z);
  root.add(rimRing);

  const flag = createHoleFlag(mats.jollyRogerTex);
  flag.position.set(cup.x, cup.y, cup.z);
  root.add(flag);

  // Brass compass medallion tee pad
  const teeGroup = new THREE.Group();
  const teeMat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.44, 0.025, 24),
    mats.darkWood
  );
  teeMat.receiveShadow = true;
  teeGroup.add(teeMat);
  const teeRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.025, 8, 24),
    mats.gold
  );
  teeRing.rotation.x = Math.PI / 2;
  teeRing.position.y = 0.015;
  teeGroup.add(teeRing);
  teeGroup.position.set(course.tee.x, course.tee.y + 0.005, course.tee.z);
  root.add(teeGroup);

  // 4. Walls
  for (const w of course.walls) {
    root.add(buildWall(w, mats));
  }

  // 5. Explosive Powder-Keg Bumpers
  for (const b of course.bumpers) {
    const bm = buildBumper(b, mats);
    root.add(bm);
    bumperMeshes.push(bm);
  }

  // 5b. Playable On-Course Loot Chests
  if (course.chests && course.chests.length > 0) {
    course.chests.forEach((ch, idx) => {
      const chestMesh = createLootChest(ch.item, ch.rot ?? 0);
      chestMesh.position.set(ch.x, ch.y, ch.z);
      if (openedChestIndices.has(idx)) {
        chestMesh.userData.setOpened(true, true);
      }
      root.add(chestMesh);
      chestRefs.push(chestMesh);
    });
  }

  // 6. Animated Pirate Mechanisms
  for (const m of course.movers) {
    if (m.kind === 'gate') {
      const gateGroup = new THREE.Group();
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(m.w, m.h, m.d),
        mats.movingGate
      );
      block.position.y = m.h * 0.5;
      block.castShadow = true;
      block.receiveShadow = true;
      gateGroup.add(block);

      // Iron vertical portcullis bands & gold warning bar
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(m.w + 0.03, 0.1, m.d + 0.03),
        mats.gold
      );
      stripe.position.y = m.h * 0.76;
      gateGroup.add(stripe);

      const ironBarCount = Math.max(2, Math.round(m.w / 0.45));
      for (let bi = 0; bi < ironBarCount; bi++) {
        const bx = -m.w * 0.36 + (ironBarCount > 1 ? (bi / (ironBarCount - 1)) * (m.w * 0.72) : 0);
        const strap = new THREE.Mesh(
          new THREE.BoxGeometry(0.07, m.h + 0.04, m.d + 0.04),
          mats.iron
        );
        strap.position.set(bx, m.h * 0.5, 0);
        gateGroup.add(strap);
      }

      // Deck track groove showing gate travel path
      const trackLen = Math.hypot(m.x2 - m.x1, m.z2 - m.z1) + Math.max(m.w, m.d);
      const trackAngle = Math.atan2(m.x2 - m.x1, m.z2 - m.z1);
      const track = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.02, trackLen),
        mats.iron
      );
      track.rotation.y = trackAngle;
      track.position.set((m.x1 + m.x2) * 0.5, m.y + 0.01, (m.z1 + m.z2) * 0.5);
      root.add(track);

      gateGroup.position.set(m.x1, m.y, m.z1);
      root.add(gateGroup);
      moverRefs.push({ def: m, mesh: gateGroup });
    } else if (m.kind === 'turnstile') {
      const pivot = new THREE.Group();
      pivot.position.set(m.x, m.y, m.z);

      // Wooden ship's capstan drum with iron & brass hoops
      const hubPost = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.3, m.h + 0.24, 14),
        mats.darkWood
      );
      hubPost.position.y = (m.h + 0.24) * 0.5;
      hubPost.castShadow = true;
      pivot.add(hubPost);

      const capRing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.1, 14),
        mats.gold
      );
      capRing.position.y = m.h + 0.24;
      pivot.add(capRing);

      const armPasses = m.arms === 4 ? 2 : 1;
      for (let p = 0; p < armPasses; p++) {
        const barGroup = new THREE.Group();
        barGroup.rotation.y = (p * Math.PI) / 2;

        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(m.len * 2, m.h * 0.72, m.thick),
          mats.movingGate
        );
        bar.position.y = m.h * 0.45;
        bar.castShadow = true;
        bar.receiveShadow = true;
        barGroup.add(bar);

        // Brass tips at both ends of capstan spar
        for (const endSign of [-1, 1]) {
          const tip = new THREE.Mesh(
            new THREE.BoxGeometry(0.16, m.h * 0.78, m.thick + 0.04),
            mats.gold
          );
          tip.position.set(endSign * (m.len - 0.08), m.h * 0.45, 0);
          barGroup.add(tip);
        }
        pivot.add(barGroup);
      }

      root.add(pivot);
      moverRefs.push({ def: m, mesh: pivot });
    } else if (m.kind === 'windmill') {
      const wm = buildWindmill(m, mats);
      root.add(wm.root);
      moverRefs.push({ def: m, mesh: wm.hub });
    } else if (m.kind === 'pendulum') {
      const pend = buildPendulum(m, mats);
      root.add(pend.root);
      moverRefs.push({ def: m, mesh: pend.swingGroup, axis: pend.axis });
    }
  }

  // 7. Pirate Cove Scenery Props around the island
  const isNight =
    course.weather?.timeOfDay === 'moonlit' || course.weather?.timeOfDay === 'tempest';
  let nightTorchLights = 0;
  let propSeed = course.id * 100;
  for (const s of course.scenery) {
    propSeed++;
    let prop;
    if (s.type === 'tree' || s.type === 'palm') {
      prop = createPalmTree(s.scale ?? 1, s.variant ?? propSeed);
    } else if (s.type === 'bush') {
      prop = createStylizedBush(s.scale ?? 1, propSeed);
    } else if (s.type === 'chest') {
      prop = createTreasureChest(s.scale ?? 1, s.rot ?? 0);
    } else if (s.type === 'cannon') {
      prop = createPirateCannon(s.scale ?? 1, s.rot ?? 0);
    } else if (s.type === 'barrel') {
      prop = createBarrelCluster(s.scale ?? 1, propSeed);
    } else if (s.type === 'skullRock') {
      prop = createSkullRock(s.scale ?? 1, s.rot ?? 0);
    } else if (s.type === 'shipwreck') {
      prop = createShipwreckMast(s.scale ?? 1, s.rot ?? 0);
    } else if (s.type === 'torch') {
      prop = createPirateTorch(s.scale ?? 1);
      if (isNight && nightTorchLights < 2) {
        const pt = new THREE.PointLight('#ff8c38', 2.4, 10.5, 1.6);
        pt.position.set(0, 1.65, 0);
        prop.add(pt);
        prop.userData.light = pt;
        nightTorchLights++;
      }
      torchProps.push({ prop, phase: propSeed * 1.3 });
    } else if (s.type === 'anchor') {
      prop = createShipAnchor(s.scale ?? 1, s.rot ?? 0);
    } else {
      prop = createStylizedRock(s.scale ?? 1, propSeed);
    }
    prop.position.set(s.x, s.y, s.z);
    root.add(prop);
  }

  // Per-frame diorama updater
  const update = (courseTime, realTime, ballPos) => {
    mats.water.uniforms.uTime.value = realTime;
    for (const bm of boostMeshes) {
      bm.material.map.offset.y = -(realTime * 1.45) % 1;
    }

    // Animate moving pirate mechanisms in exact sync with physics courseTime
    for (const mr of moverRefs) {
      if (mr.smashed) continue;
      const st = evalMoverState(mr.def, courseTime);
      if (mr.def.kind === 'gate') {
        mr.mesh.position.set(st.cx, mr.def.y, st.cz);
      } else if (mr.def.kind === 'turnstile') {
        mr.mesh.rotation.y = -st.angle;
      } else if (mr.def.kind === 'windmill') {
        mr.mesh.rotation.z = st.angle;
      } else if (mr.def.kind === 'pendulum') {
        // Local swingGroup swings in local XY plane (rotated by frame if axis==='z')
        // Note: frame.rotation.y = +PI/2 maps local +X to world -Z, so negate angle for axis==='z'
        mr.mesh.rotation.z = mr.axis === 'z' ? -st.theta : st.theta;
      }
    }

    // Animate playable loot chests
    for (const ch of chestRefs) {
      ch.userData.update(realTime);
    }

    // Flicker pirate brazier torches
    for (const tp of torchProps) {
      const flick = 0.9 + Math.sin(realTime * 13 + tp.phase) * 0.14 + Math.cos(realTime * 21 + tp.phase) * 0.08;
      if (tp.prop.userData.flame) {
        tp.prop.userData.flame.scale.set(1, flick, 1);
      }
      if (tp.prop.userData.core) {
        tp.prop.userData.core.scale.set(1, 0.85 + flick * 0.2, 1);
      }
      if (tp.prop.userData.light) {
        tp.prop.userData.light.intensity = 2.0 + flick * 0.9;
      }
    }

    // Animate bumper hit squash-and-stretch
    for (const bm of bumperMeshes) {
      if (bm.userData.pulse > 0.001) {
        bm.userData.pulse *= 0.86;
        const p = bm.userData.pulse;
        bm.scale.set(1 + p * 0.28, 1 - p * 0.22, 1 + p * 0.28);
      } else {
        bm.scale.set(1, 1, 1);
      }
    }

    // Animate waving Jolly Roger flag oriented downwind & lift when ball approaches cup
    const dist = Math.hypot(ballPos.x - cup.x, ballPos.z - cup.z);
    flag.userData.update(realTime, dist, course.weather?.wind);
  };

  const pulseBumper = (index) => {
    if (bumperMeshes[index] && bumperMeshes[index].visible) {
      bumperMeshes[index].userData.pulse = 1.0;
    }
  };

  const openChest = (index) => {
    if (chestRefs[index]) {
      chestRefs[index].userData.setOpened(true, false);
    }
  };

  const smashBumper = (index) => {
    if (bumperMeshes[index]) {
      bumperMeshes[index].visible = false;
    }
  };

  const smashMover = (index) => {
    if (moverRefs[index]) {
      moverRefs[index].smashed = true;
      moverRefs[index].mesh.visible = false;
    }
  };

  return { root, update, pulseBumper, openChest, smashBumper, smashMover };
}
