import * as THREE from 'three';
import {
  createRng,
  createPalmTree,
  createStylizedBush,
  createStylizedRock,
  createLootChest,
  createPirateCannon,
  createBarrelCluster,
  createSkullRock,
  createShipwreckMast,
  createPirateTorch,
  createShipAnchor,
  createHoleFlag,
  createCourseGem,
  createMiniPirate,
  createGasLamp,
  createSmokestack,
  createSteamBoiler,
  createGiantClockGear,
  createCopperPipeArch,
  createClockTower,
  createClockFaceDialTexture,
  getSharedSailclothMaterial,
} from './proceduralArt.js';
import { evalMoverState, evalSteamVentState, evalHydraulicPadState, evalShipSwell, evalFireballState } from './physics.js';
import { buildPuzzleVisuals } from './puzzleVisuals.js';
import {
  buildMountainDungeonEnvironment,
  buildMountainCupChuteAssembly,
  buildMountainArrivalChuteAssembly,
  buildFireballVisual,
  buildDungeonGolem,
  createPineTree,
  createSnowRock,
  createDungeonBrazier,
  createLavaCrystal,
  createStoneArch,
} from './mountainDungeonBuilder.js';
import {
  buildPirateShipEnvironment,
  buildCupChuteAssembly,
  buildArrivalChuteAssembly,
  buildShortcutCupVisual,
  buildShortcutTeeVisual,
  buildShipWheelMover,
  buildCannonCarriageMover,
  buildKrakenTentacleMover,
  buildBilgeGeyser,
} from './pirateShipBuilder.js';
import {
  buildGrandfatherClockEnvironment,
  buildCupHydraulicLiftAssembly,
  buildArrivalHydraulicLiftAssembly,
  buildEscapementMover,
  buildCuckooHammerMover,
  buildHydraulicPadVisual,
  buildClockworkAutomaton,
  buildVerticalLoopVisual,
} from './grandfatherClockBuilder.js';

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
function buildGreenPad(surf, cup, mats, opts = {}) {
  const { isPirateShip = false, isSteampunk = false, isMountain = false, mountainZone = null, shortcutCup = null } = opts;
  const isSnowZone = isMountain && (mountainZone === 'snowPeak' || mountainZone === 'iceCavern');
  const isCoreZone = isMountain && (mountainZone === 'magmaCaverns' || mountainZone === 'earthCore');
  const halfW = surf.w * 0.5;
  const halfD = surf.d * 0.5;
  const canCutHole = surf.type === 'green' || surf.type === 'wood';
  const containsCup =
    canCutHole &&
    surf.y0 === surf.y1 &&
    Math.abs(cup.y - surf.y0) < 0.05 &&
    cup.x > surf.x - halfW + cup.radius + 0.08 &&
    cup.x < surf.x + halfW - cup.radius - 0.08 &&
    cup.z > surf.z - halfD + cup.radius + 0.08 &&
    cup.z < surf.z + halfD - cup.radius - 0.08;

  const scRadius = shortcutCup?.radius ?? 0.36;
  const containsShortcutCup =
    Boolean(shortcutCup) &&
    canCutHole &&
    surf.y0 === surf.y1 &&
    Math.abs((shortcutCup.y ?? 0) - surf.y0) < 0.05 &&
    shortcutCup.x > surf.x - halfW + scRadius + 0.08 &&
    shortcutCup.x < surf.x + halfW - scRadius - 0.08 &&
    shortcutCup.z > surf.z - halfD + scRadius + 0.08 &&
    shortcutCup.z < surf.z + halfD - scRadius - 0.08;

  const thickness = 0.34;
  const mat =
    surf.type === 'fast'
      ? isMountain
        ? isSnowZone
          ? mats.snowFast
          : isCoreZone
          ? mats.coreFast
          : mats.dungeonFast
        : isSteampunk && mats.steampunkFast
        ? mats.steampunkFast
        : isPirateShip && mats.shipFast
        ? mats.shipFast
        : mats.fastGreen
      : surf.type === 'sand'
      ? isMountain
        ? isSnowZone
          ? mats.snowSand
          : isCoreZone
          ? mats.coreSand
          : mats.dungeonSand
        : isSteampunk && mats.steampunkSand
        ? mats.steampunkSand
        : isPirateShip && mats.shipSand
        ? mats.shipSand
        : mats.sand
      : surf.type === 'wood'
      ? mats.wood
      : surf.type === 'boost'
      ? mats.boost
      : surf.type === 'conveyor'
      ? mats.conveyor
      : isMountain
      ? isSnowZone
        ? mats.snowGreen
        : isCoreZone
        ? mats.coreGreen
        : mats.dungeonGreen
      : isSteampunk && mats.steampunkGreen
      ? mats.steampunkGreen
      : isPirateShip && mats.shipGreen
      ? mats.shipGreen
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
  if (containsCup || containsShortcutCup || surf.poly) {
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

    if (containsShortcutCup) {
      const scx = shortcutCup.x - surf.x;
      const scy = -(shortcutCup.z - surf.z);
      const scPath = new THREE.Path();
      scPath.absarc(scx, scy, scRadius, 0, Math.PI * 2, true);
      shape.holes.push(scPath);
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

  // Standard flat pad / sand / fast / wood / boost / conveyor
  const isOverlay = surf.type === 'sand' || surf.type === 'fast' || surf.type === 'boost' || surf.type === 'conveyor';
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
    } else if (surf.type === 'conveyor') {
      const [cx, cz] = surf.conveyorDir || [0, -1];
      const horizontal = Math.abs(cx) > Math.abs(cz);
      clonedMat.map.repeat.set(1, Math.max(1, (horizontal ? surf.w : surf.d) / 1.5));
      clonedMat.map.center.set(0.5, 0.5);
      clonedMat.map.rotation = Math.atan2(cx, -cz);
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

/** Build weathered pirate fort timber OR steampunk riveted copper wall segment (or invisible aether wall) */
function buildWall(w, mats, isSteampunk = false, mountainZone = null) {
  const group = new THREE.Group();
  const dx = w.x2 - w.x1;
  const dz = w.z2 - w.z1;
  const len = Math.hypot(dx, dz);
  const angle = Math.atan2(dx, dz);
  const h = w.h ?? 0.48;
  const thick = w.thick ?? 0.22;

  if (w.hidden) {
    // Invisible aether wall — exposed by the Light Ball or briefly on impact!
    const panelMat = new THREE.MeshStandardMaterial({
      color: '#fde047',
      emissive: '#f59e0b',
      emissiveIntensity: 1.15,
      transparent: true,
      opacity: 0,
      roughness: 0.15,
      metalness: 0.35,
      depthWrite: false,
    });
    const frameMat = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      emissive: '#fbbf24',
      emissiveIntensity: 1.6,
      transparent: true,
      opacity: 0,
      roughness: 0.12,
      metalness: 0.65,
      depthWrite: false,
    });

    const body = new THREE.Mesh(new THREE.BoxGeometry(thick * 0.85, h, len), panelMat);
    body.position.set((w.x1 + w.x2) * 0.5, w.y + h * 0.5, (w.z1 + w.z2) * 0.5);
    body.rotation.y = angle;
    group.add(body);

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.04, 0.06, len + 0.04), frameMat);
    topRail.position.set((w.x1 + w.x2) * 0.5, w.y + h + 0.01, (w.z1 + w.z2) * 0.5);
    topRail.rotation.y = angle;
    group.add(topRail);

    const botRail = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.04, 0.05, len + 0.04), frameMat);
    botRail.position.set((w.x1 + w.x2) * 0.5, w.y + 0.025, (w.z1 + w.z2) * 0.5);
    botRail.rotation.y = angle;
    group.add(botRail);

    const postGeo = new THREE.CylinderGeometry(thick * 0.5, thick * 0.5, h + 0.06, 8);
    for (const [px, pz] of [[w.x1, w.z1], [w.x2, w.z2]]) {
      const post = new THREE.Mesh(postGeo, frameMat);
      post.position.set(px, w.y + h * 0.5, pz);
      group.add(post);
    }

    group.visible = false;
    group.userData = { isHiddenWall: true, panelMat, frameMat, currentOpacity: 0, bumpFlash: 0 };
    return group;
  }

  const isSnowZone = mountainZone === 'snowPeak' || mountainZone === 'iceCavern';
  const isCoreZone = mountainZone === 'magmaCaverns' || mountainZone === 'earthCore';
  const bodyMat = w.bouncy
    ? mats.bumperBase
    : mountainZone
    ? isSnowZone
      ? mats.snowWall
      : isCoreZone
      ? mats.coreWall
      : mats.dungeonWall
    : isSteampunk
    ? mats.steampunkWall
    : mats.wall;
  const capMat = w.bouncy
    ? mats.bumperRing
    : mountainZone
    ? isSnowZone
      ? mats.snowWallCap
      : isCoreZone
      ? mats.coreWallCap
      : mats.dungeonWallCap
    : isSteampunk
    ? mats.steampunkWallCap
    : mats.wallCap;

  if (isSteampunk && !w.bouncy) {
    const midX = (w.x1 + w.x2) * 0.5;
    const midZ = (w.z1 + w.z2) * 0.5;

    const body = new THREE.Mesh(new THREE.BoxGeometry(thick * 0.92, h, len), bodyMat);
    body.position.set(midX, w.y + h * 0.5, midZ);
    body.rotation.y = angle;
    body.castShadow = true;
    body.receiveShadow = true;
    group.add(body);

    // Sleek gleaming gold-brass top rail
    const cap = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.055, 0.085, len + 0.04), capMat);
    cap.position.set(midX, w.y + h + 0.02, midZ);
    cap.rotation.y = angle;
    cap.castShadow = true;
    cap.receiveShadow = true;
    group.add(cap);

    // Slim gleaming brass base molding strip along the bottom edge
    const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(thick + 0.045, 0.05, len + 0.02), capMat);
    baseTrim.position.set(midX, w.y + 0.025, midZ);
    baseTrim.rotation.y = angle;
    baseTrim.receiveShadow = true;
    group.add(baseTrim);

    // Refined chamfered/square gleaming brass corner posts with small brass cap finials
    const postGeo = new THREE.BoxGeometry(thick + 0.08, h + 0.09, thick + 0.08);
    const finialGeo = new THREE.CylinderGeometry(thick * 0.36, thick * 0.44, 0.06, 8);
    for (const [px, pz] of [
      [w.x1, w.z1],
      [w.x2, w.z2],
    ]) {
      const post = new THREE.Mesh(postGeo, mats.brass);
      post.position.set(px, w.y + (h + 0.07) * 0.5, pz);
      post.castShadow = true;
      post.receiveShadow = true;
      group.add(post);

      const finial = new THREE.Mesh(finialGeo, capMat);
      finial.position.set(px, w.y + h + 0.095, pz);
      group.add(finial);
    }

    return group;
  }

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
  const postMat = w.bouncy
    ? mats.bumperRing
    : mountainZone
    ? capMat
    : isSteampunk
    ? mats.brass
    : mats.darkWood;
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

/** Build flat open-spoke sculptural gleaming brass floor gear */
function buildFloorGear(m, mats) {
  const group = new THREE.Group();
  const r = m.r ?? 1.4;

  // Open-spoke gleaming brass outer ring (emerald turf clearly visible inside!)
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.84, r * 0.072, 10, 36), mats.brass);
  rim.rotation.x = Math.PI / 2;
  rim.scale.z = 0.45; // Flatten torus height to sit low & rollable on the turf
  rim.position.y = 0.026;
  rim.castShadow = true;
  rim.receiveShadow = true;
  group.add(rim);

  // Inner brass hub collar & copper center cap
  const hubRing = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.048, 18), mats.brass);
  hubRing.position.y = 0.024;
  hubRing.receiveShadow = true;
  group.add(hubRing);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.21, 0.14, 16), mats.copper);
  hub.position.y = 0.08;
  hub.castShadow = true;
  hub.receiveShadow = true;
  group.add(hub);

  const hubCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.05, 8), mats.gold || mats.brass);
  hubCap.position.y = 0.16;
  group.add(hubCap);

  const teethCount = 16;
  for (let i = 0; i < teethCount; i++) {
    const a = (i / teethCount) * Math.PI * 2;
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(r * 0.15, 0.044, r * 0.20), mats.brass);
    tooth.position.set(Math.sin(a) * r * 0.96, 0.022, Math.cos(a) * r * 0.96);
    tooth.rotation.y = a;
    tooth.receiveShadow = true;
    group.add(tooth);
  }

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(r * 0.085, 0.048, r * 1.62), mats.brass);
    spoke.position.y = 0.024;
    spoke.rotation.y = a;
    spoke.receiveShadow = true;
    group.add(spoke);
  }

  group.position.set(m.x, m.y + 0.002, m.z);
  return group;
}

/** Build spring-loaded brass steam piston */
function buildSteamPiston(m, mats) {
  const group = new THREE.Group();
  const h = m.h ?? 0.54;
  const w = m.w ?? 0.65;
  const d = m.d ?? 0.72;
  const angle = Math.atan2(m.dirX ?? 1, m.dirZ ?? 0);

  // Static housing mounted at base
  const housing = new THREE.Mesh(new THREE.BoxGeometry(d * 0.9, h * 1.05, 0.45), mats.copper);
  housing.position.set(m.x - (m.dirX ?? 1) * 0.2, m.y + h * 0.52, m.z - (m.dirZ ?? 0) * 0.2);
  housing.rotation.y = angle;
  housing.castShadow = true;
  group.add(housing);

  // Moving ram head
  const ramGroup = new THREE.Group();
  const head = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats.castIron);
  head.position.y = h * 0.5;
  head.castShadow = true;
  head.receiveShadow = true;
  ramGroup.add(head);

  const brassPlate = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, h * 0.3, d + 0.05), mats.brass);
  brassPlate.position.y = h * 0.78;
  ramGroup.add(brassPlate);

  // Telescoping chrome rod connecting ram back to base
  const rodLen = (m.strokeLen ?? 2.0) + 0.3;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, rodLen, 10), mats.steampunkWallCap);
  rod.rotation.x = Math.PI / 2;
  rod.position.set(0, h * 0.48, -rodLen * 0.5);
  const rodPivot = new THREE.Group();
  rodPivot.rotation.y = angle;
  rodPivot.add(rod);
  ramGroup.add(rodPivot);

  ramGroup.position.set(m.x, m.y, m.z);
  group.add(ramGroup);

  return { group, ramGroup };
}

/** Build timed floor steam vent geyser */
function buildSteamVent(v, mats) {
  const group = new THREE.Group();
  const r = v.r ?? 0.85;

  const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.75, 0.08, 8, 20), mats.brass);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.04;
  group.add(rim);

  const grate = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.72, 0.035, 16), mats.castIron);
  grate.position.y = 0.02;
  group.add(grate);

  const warnMat = new THREE.MeshStandardMaterial({
    color: '#fb923c',
    emissive: '#f97316',
    emissiveIntensity: 0,
    transparent: true,
    opacity: 0.7,
    roughness: 0.2,
  });
  const glowDisc = new THREE.Mesh(new THREE.CircleGeometry(r * 0.62, 16), warnMat);
  glowDisc.rotation.x = -Math.PI / 2;
  glowDisc.position.y = 0.045;
  group.add(glowDisc);

  // Rising steam rings
  const rings = [];
  for (let i = 0; i < 4; i++) {
    const rMat = new THREE.MeshStandardMaterial({
      color: '#f8fafc',
      emissive: '#bae6fd',
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0,
      roughness: 0.9,
      depthWrite: false,
    });
    const puff = new THREE.Mesh(new THREE.TorusGeometry(r * 0.42, 0.14, 7, 14), rMat);
    puff.rotation.x = Math.PI / 2;
    group.add(puff);
    rings.push({ mesh: puff, mat: rMat, offset: i * 0.25 });
  }

  group.position.set(v.x, v.y + 0.005, v.z);
  return { group, def: v, warnMat, rings };
}

/** Build paired pneumatic brass intake & exhaust tubes (supports gated & hidden tunnels + conduit pipes) */
function buildPneumaticTube(tb, mats) {
  const group = new THREE.Group();
  const color = tb.color || '#38bdf8';
  const isHidden = Boolean(tb.hidden);
  const ringMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: isHidden ? 0.15 : 0.95,
    roughness: 0.18,
    metalness: 0.35,
    transparent: isHidden,
    opacity: isHidden ? 0.25 : 1.0,
  });

  // Intake funnel (sucks ball in) — hidden tunnels disguise themselves as flush dark-iron medallions until exposed!
  const inGroup = new THREE.Group();
  const inBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.56, isHidden ? 0.08 : 0.28, 16),
    isHidden ? mats.castIron : mats.brass
  );
  inBase.position.y = isHidden ? 0.04 : 0.14;
  inBase.castShadow = !isHidden;
  inGroup.add(inBase);

  const inHollow = new THREE.Mesh(new THREE.CircleGeometry(0.38, 16), mats.cupInner);
  inHollow.rotation.x = -Math.PI / 2;
  inHollow.position.y = isHidden ? 0.085 : 0.285;
  inGroup.add(inHollow);

  const inCollar = new THREE.Mesh(new THREE.TorusGeometry(0.46, isHidden ? 0.04 : 0.065, 8, 18), ringMat);
  inCollar.rotation.x = Math.PI / 2;
  inCollar.position.y = isHidden ? 0.085 : 0.28;
  inGroup.add(inCollar);

  const inSpinRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.035, 6, 14), ringMat);
  inSpinRing.rotation.x = Math.PI / 2;
  inSpinRing.position.y = isHidden ? 0.14 : 0.34;
  inGroup.add(inSpinRing);

  // Optional locked brass iris hatch lid when requiresGateId is set
  let hatchLid = null;
  if (tb.requiresGateId) {
    hatchLid = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.44, 0.07, 12), mats.castIron);
    disc.position.y = isHidden ? 0.1 : 0.3;
    hatchLid.add(disc);
    const crossA = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.09, 0.09), mats.brass);
    crossA.position.y = isHidden ? 0.11 : 0.31;
    hatchLid.add(crossA);
    const crossB = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.76), mats.brass);
    crossB.position.y = isHidden ? 0.11 : 0.31;
    hatchLid.add(crossB);
    inGroup.add(hatchLid);
  }

  inGroup.position.set(tb.inX, tb.inY, tb.inZ);
  group.add(inGroup);

  // Exhaust cannon-pipe (shoots ball out)
  const outGroup = new THREE.Group();
  const [ox, oz] = tb.outDir || [0, -1];
  const outAngle = Math.atan2(ox, oz);

  const outBase = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 0.44, 14), mats.copper);
  outBase.position.y = 0.22;
  outBase.castShadow = true;
  outGroup.add(outBase);

  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.35, 0.62, 14), mats.brass);
  nozzle.rotation.x = Math.PI / 2;
  nozzle.position.set(0, 0.31, 0.31);
  nozzle.castShadow = true;
  outGroup.add(nozzle);

  const outCollar = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.055, 8, 16), ringMat);
  outCollar.position.set(0, 0.31, 0.62);
  outGroup.add(outCollar);

  outGroup.position.set(tb.outX, tb.outY, tb.outZ);
  outGroup.rotation.y = outAngle;
  group.add(outGroup);

  // Optional glowing holographic aether path arc for hidden tunnels (revealed by Light Ball!)
  // or physical curved copper conduit pipe if tb.showPipe is set!
  let hiddenArcMat = null;
  let hiddenArcMesh = null;
  if (isHidden || tb.showPipe) {
    const pStart = new THREE.Vector3(tb.inX, tb.inY + 0.16, tb.inZ);
    const pEnd = new THREE.Vector3(tb.outX, tb.outY + 0.25, tb.outZ);
    const mid = pStart.clone().lerp(pEnd, 0.5);
    mid.y = isHidden ? Math.min(tb.inY, tb.outY) + (tb.arcY ?? 1.4) : Math.max(tb.inY, tb.outY) + (tb.arcY ?? 0.9);
    if (tb.arcX !== undefined) mid.x = tb.arcX;
    if (tb.arcZ !== undefined) mid.z = tb.arcZ;
    const curve = new THREE.QuadraticBezierCurve3(pStart, mid, pEnd);
    if (tb.showPipe) {
      const pipeGeo = new THREE.TubeGeometry(curve, 24, 0.22, 10, false);
      const pipeMesh = new THREE.Mesh(pipeGeo, mats.copper);
      pipeMesh.castShadow = true;
      group.add(pipeMesh);
    } else {
      const arcGeo = new THREE.TubeGeometry(curve, 26, 0.075, 8, false);
      hiddenArcMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      hiddenArcMesh = new THREE.Mesh(arcGeo, hiddenArcMat);
      hiddenArcMesh.visible = false;
      group.add(hiddenArcMesh);
    }
  }

  return { group, def: tb, inSpinRing, ringMat, hatchLid, isHidden, hiddenArcMat, hiddenArcMesh };
}

/** Build bouncy Pirate Powder Keg OR Steampunk Copper Aether-Coil Accumulator Bumper */
function buildBumper(b, mats, isSteampunk = false) {
  const group = new THREE.Group();
  group.position.set(b.x, b.y, b.z);

  if (isSteampunk) {
    // Sleek low-profile brass bell / gong bumper with warm cream-amber glowing dome
    const flange = new THREE.Mesh(
      new THREE.CylinderGeometry(b.r * 1.04, b.r * 1.12, 0.075, 20),
      mats.castIron || mats.iron
    );
    flange.position.y = 0.038;
    flange.receiveShadow = true;
    group.add(flange);

    const bellCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(b.r * 0.88, b.r * 0.98, 0.16, 20),
      mats.brass || mats.bumperRing
    );
    bellCollar.position.y = 0.15;
    bellCollar.castShadow = true;
    bellCollar.receiveShadow = true;
    group.add(bellCollar);

    const bellRing = new THREE.Mesh(
      new THREE.TorusGeometry(b.r * 0.91, 0.045, 10, 24),
      mats.gold || mats.brass
    );
    bellRing.rotation.x = Math.PI / 2;
    bellRing.position.y = 0.23;
    bellRing.castShadow = true;
    group.add(bellRing);

    // Warm glowing cream-amber lantern dome
    const glassDome = new THREE.Mesh(
      new THREE.SphereGeometry(b.r * 0.78, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.54),
      new THREE.MeshStandardMaterial({
        color: '#fff2bd',
        emissive: '#f59e0b',
        emissiveIntensity: 1.35,
        roughness: 0.14,
        metalness: 0.2,
      })
    );
    glassDome.position.y = 0.22;
    group.add(glassDome);

    const terminal = new THREE.Mesh(
      new THREE.SphereGeometry(b.r * 0.18, 12, 10),
      mats.gold
    );
    terminal.position.y = 0.24 + b.r * 0.78;
    group.add(terminal);

    group.userData.pulse = 0;
    return group;
  }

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

/** Build Pirate Fort Windmill OR Monumental Steampunk Brass Steam-Turbine Archway */
function buildWindmill(m, mats, isSteampunk = false) {
  const root = new THREE.Group();
  root.position.set(m.x, m.y, m.z);
  const hubHeight = m.hubHeight ?? 1.55;
  const bladeLen = m.bladeLen ?? 1.5;
  const bladeWidth = m.bladeWidth ?? m.bladeW ?? 0.34;

  if (isSteampunk) {
    const copperMat = mats.copper || mats.brass;
    const brassMat = mats.brass || mats.gold;
    const ironMat = mats.castIron || mats.iron;

    // Twin riveted copper boiler columns flanking the fairway tunnel
    for (const sx of [-1.22, 1.22]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 1.65, 14), copperMat);
      col.position.set(sx, 0.825, 0);
      col.castShadow = true;
      col.receiveShadow = true;
      root.add(col);

      for (const by of [0.22, 0.85, 1.48]) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.37, 0.05, 7, 16), brassMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(sx, by, 0);
        root.add(ring);
      }
    }

    // Cast-iron steam header beam & copper crossover pipe arch
    const header = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.42, 0.88), ironMat);
    header.position.set(0, 1.72, 0);
    header.castShadow = true;
    root.add(header);

    const steamDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.86, 1.35, 12), copperMat);
    steamDrum.position.set(0, 2.52, 0);
    steamDrum.castShadow = true;
    root.add(steamDrum);

    const brassDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.76, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5),
      brassMat
    );
    brassDome.position.set(0, 3.18, 0);
    root.add(brassDome);

    const whistle = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.52, 10), mats.gold);
    whistle.position.set(0, 4.05, 0);
    root.add(whistle);

    // Glowing Brass Pressure Dial on the turbine housing
    const dial = new THREE.Mesh(
      new THREE.CircleGeometry(0.32, 16),
      new THREE.MeshStandardMaterial({
        color: '#fef3c7',
        emissive: '#f59e0b',
        emissiveIntensity: 0.75,
        roughness: 0.2,
      })
    );
    dial.position.set(0, 2.55, 0.84);
    root.add(dial);

    // 4-Bladed Perforated Brass & Copper Fan Turbine spinning across the tunnel
    const hub = new THREE.Group();
    hub.position.set(0, hubHeight, 0.35);

    const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.42, 14), brassMat);
    boss.rotation.x = Math.PI / 2;
    hub.add(boss);

    const gearRing = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.06, 8, 20), ironMat);
    gearRing.position.z = 0.05;
    hub.add(gearRing);

    for (let k = 0; k < 4; k++) {
      const arm = new THREE.Group();
      arm.rotation.z = (k * Math.PI) / 2;

      const spar = new THREE.Mesh(new THREE.BoxGeometry(bladeLen, 0.1, 0.08), ironMat);
      spar.position.x = bladeLen * 0.5;
      spar.castShadow = true;
      arm.add(spar);

      const vane = new THREE.Mesh(
        new THREE.BoxGeometry(bladeLen * 0.74, bladeWidth, 0.04),
        brassMat
      );
      vane.position.set(bladeLen * 0.58, 0.05, 0.03);
      vane.castShadow = true;
      arm.add(vane);

      const copperTip = new THREE.Mesh(
        new THREE.BoxGeometry(bladeLen * 0.74, 0.08, 0.048),
        copperMat
      );
      copperTip.position.set(bladeLen * 0.58, -0.08, 0.034);
      arm.add(copperTip);

      hub.add(arm);
    }
    root.add(hub);
    return { root, hub };
  }

  const stoneMat = new THREE.MeshStandardMaterial({ color: '#d8cbb3', roughness: 0.8, flatShading: true });
  const roofMat = new THREE.MeshStandardMaterial({ color: '#282c34', roughness: 0.62, flatShading: true });
  const sailMat = mats.pirateSailcloth || getSharedSailclothMaterial(true);
  const redMat = new THREE.MeshStandardMaterial({ color: '#c92a2a', roughness: 0.55 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#c49a62', roughness: 0.88 });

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
  hub.position.set(0, hubHeight, 0.35);

  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.44, 12), mats.gold);
  axle.rotation.x = Math.PI / 2;
  hub.add(axle);

  // Ship's wheel ring around the hub
  const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 8, 18), mats.darkWood);
  wheelRing.position.z = 0.06;
  hub.add(wheelRing);

  const bladeSailLen = bladeLen * 0.76;
  const bladeSailGeo = new THREE.PlaneGeometry(bladeSailLen, bladeWidth, 10, 5);
  const bsPos = bladeSailGeo.attributes.position;
  for (let i = 0; i < bsPos.count; i++) {
    const u = bsPos.getX(i) / Math.max(1e-4, bladeSailLen * 0.5);
    const v = bsPos.getY(i) / Math.max(1e-4, bladeWidth * 0.5);
    const sparPin = 0.35 + 0.65 * Math.max(0, (v + 1) * 0.5);
    const camber = (1 - u * u * 0.45) * (1 - v * v * 0.35) * 0.072 * sparPin;
    bsPos.setZ(i, camber);
  }
  bladeSailGeo.computeVertexNormals();
  const lashingGeo = new THREE.TorusGeometry(0.062, 0.013, 5, 10);

  for (let k = 0; k < 4; k++) {
    const arm = new THREE.Group();
    arm.rotation.z = (k * Math.PI) / 2;

    const spar = new THREE.Mesh(
      new THREE.BoxGeometry(bladeLen, 0.095, 0.085),
      mats.darkWood
    );
    spar.position.x = bladeLen * 0.5;
    spar.castShadow = true;
    arm.add(spar);

    const sail = new THREE.Mesh(bladeSailGeo, sailMat);
    sail.position.set(bladeLen * 0.58, 0.06, 0.035);
    sail.castShadow = true;
    sail.receiveShadow = true;
    arm.add(sail);

    for (let r = 0; r < 4; r++) {
      const rx = bladeLen * (0.28 + r * 0.21);
      const lash = new THREE.Mesh(lashingGeo, ropeMat);
      lash.rotation.y = Math.PI / 2;
      lash.position.set(rx, -0.01, 0.012);
      arm.add(lash);
    }

    hub.add(arm);
  }
  root.add(hub);

  return { root, hub };
}

/** Build Swinging Ship's Anchor / Cannonball Pendulum OR Steampunk Brass Grand Clock Pendulum */
function buildPendulum(m, mats, isSteampunk = false) {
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

  const postMat = isSteampunk ? mats.castIron : mats.darkWood;
  const trimMat = isSteampunk ? mats.brass : mats.iron;

  // Twin support posts on outside edges of swing
  for (const sx of [-span, span]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, pivotH + 0.25, 0.24), postMat);
    post.position.set(sx, (pivotH + 0.25) * 0.5, 0);
    post.castShadow = true;
    post.receiveShadow = true;
    frame.add(post);

    const ironBand = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.16, 0.3), trimMat);
    ironBand.position.set(sx, pivotH - 0.12, 0);
    frame.add(ironBand);
  }

  // Overhead crossbeam
  const beam = new THREE.Mesh(new THREE.BoxGeometry(span * 2 + 0.6, 0.24, 0.28), postMat);
  beam.position.set(0, pivotH + 0.08, 0);
  beam.castShadow = true;
  frame.add(beam);

  // Brass axle ring at pivot
  const pivotCap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.38, 14), mats.brass || mats.gold);
  pivotCap.rotation.x = Math.PI / 2;
  pivotCap.position.set(0, pivotH, 0);
  frame.add(pivotCap);

  // Swinging arm + bob
  const swingGroup = new THREE.Group();
  swingGroup.position.set(0, pivotH, 0);

  const rod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, armLen, 8),
    isSteampunk ? mats.brass : mats.iron
  );
  rod.position.y = -armLen * 0.5;
  rod.castShadow = true;
  swingGroup.add(rod);

  const bobGroup = new THREE.Group();
  bobGroup.position.y = -armLen;

  if (isSteampunk) {
    // Gleaming lenticular Victorian brass clock pendulum disc!
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(bobR * 1.04, bobR * 1.04, bobR * 0.42, 22), mats.brass);
    disc.rotation.x = Math.PI / 2;
    disc.castShadow = true;
    bobGroup.add(disc);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(bobR * 0.96, 0.06, 8, 22), mats.gold);
    bobGroup.add(rim);

    const boss = new THREE.Mesh(new THREE.SphereGeometry(bobR * 0.42, 12, 10), mats.copper);
    boss.scale.set(1, 1, 0.65);
    bobGroup.add(boss);
  } else {
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(bobR * 0.88, 16, 14), mats.iron);
    sphere.castShadow = true;
    bobGroup.add(sphere);

    const goldBand = new THREE.Mesh(new THREE.TorusGeometry(bobR * 0.86, 0.055, 8, 20), mats.gold);
    goldBand.rotation.x = Math.PI / 2;
    bobGroup.add(goldBand);

    const flukeArc = new THREE.Mesh(new THREE.TorusGeometry(bobR * 0.92, 0.065, 7, 14, Math.PI), mats.iron);
    flukeArc.rotation.z = Math.PI;
    flukeArc.position.y = 0.08;
    flukeArc.castShadow = true;
    bobGroup.add(flukeArc);
  }

  swingGroup.add(bobGroup);
  frame.add(swingGroup);
  root.add(frame);

  return { root, swingGroup, axis };
}

/** Build sculpted open-cutaway Haunted Ghost Galleon Hull framing Hole 18 */
function buildHauntedShipHull(mats) {
  const group = new THREE.Group();
  const hullDark =
    mats.hullDark ||
    new THREE.MeshStandardMaterial({ color: '#2b1d16', roughness: 0.82 });
  const hullDarkExtrude = mats.hullDarkExtrude || hullDark;
  const hullMid =
    mats.hullMid ||
    new THREE.MeshStandardMaterial({ color: '#3f2a1e', roughness: 0.78 });
  const ghostGlow = new THREE.MeshStandardMaterial({
    color: '#5eead4',
    emissive: '#14b8a6',
    emissiveIntensity: 1.2,
    roughness: 0.2,
  });

  // Tapered ship hull deck apron & lower hull (sized for the extended 6-stage Ghost Galleon)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-4.35, -19.0);
  hullShape.lineTo(4.35, -19.0);
  hullShape.lineTo(4.75, -5.0);
  hullShape.lineTo(4.75, 12.8);
  hullShape.lineTo(4.1, 18.2);
  hullShape.lineTo(0, 22.0); // Sharp ship prow at z = -22.0 (shape +Y maps to -Z after rotateX)
  hullShape.lineTo(-4.1, 18.2);
  hullShape.lineTo(-4.75, 12.8);
  hullShape.lineTo(-4.75, -5.0);
  hullShape.closePath();

  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 1.55,
    bevelEnabled: true,
    bevelThickness: 0.16,
    bevelSize: 0.14,
    bevelSegments: 2,
  });
  hullGeo.rotateX(-Math.PI / 2);
  hullGeo.translate(0, -1.78, 0);
  const hullMesh = new THREE.Mesh(hullGeo, hullDarkExtrude);
  hullMesh.receiveShadow = true;
  hullMesh.castShadow = true;
  group.add(hullMesh);

  // Tapered underside keel spine
  const keel = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.4, 38.5), hullDark);
  keel.position.set(0, -2.35, -0.8);
  keel.castShadow = true;
  group.add(keel);

  // Ornate bowsprit spar jutting out the front prow
  const bowsprit = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.24, 5.8, 8), hullMid);
  bowsprit.rotation.x = Math.PI / 2 - 0.26;
  bowsprit.position.set(0, 2.25, -22.8);
  bowsprit.castShadow = true;
  group.add(bowsprit);

  // Raised stern castle frame & glowing ghostly stern windows behind the tee
  const sternWall = new THREE.Mesh(new THREE.BoxGeometry(8.0, 1.75, 0.45), hullMid);
  sternWall.position.set(0, 0.7, 18.6);
  sternWall.castShadow = true;
  group.add(sternWall);
  for (const wx of [-2.4, -0.8, 0.8, 2.4]) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.64, 0.52), ghostGlow);
    win.position.set(wx, 0.8, 18.6);
    group.add(win);
  }

  // 9 pairs of open-cutaway curved ship ribs framing port & starboard gunwales
  // (open overhead so the camera has a crystal-clear unobstructed view of the deck!)
  const ribZPositions = [16.2, 12.2, 8.0, 3.8, -0.4, -4.8, -8.8, -12.6, -16.6];
  const lanterns = [];
  let ghostLights = 0;

  for (let i = 0; i < ribZPositions.length; i++) {
    const rz = ribZPositions[i];
    const baseY = rz < -14.0 ? 1.5 : rz < -5.8 ? 0.9 : 0;
    const xOut = rz < -16.0 ? 3.55 : Math.abs(rz - 0.5) < 4.5 ? 4.12 : 3.92;

    for (const side of [-1, 1]) {
      const rib = new THREE.Group();
      rib.position.set(side * xOut, baseY, rz);

      // Lower upright timber
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.9, 0.34), hullMid);
      post.position.set(0, 0.88, 0);
      post.rotation.z = -side * 0.14;
      post.castShadow = true;
      rib.add(post);

      // Upper inward-curving cutaway rafter stub
      const arch = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.35, 0.3), hullDark);
      arch.position.set(-side * 0.38, 2.22, 0);
      arch.rotation.z = side * 0.56;
      arch.castShadow = true;
      rib.add(arch);

      // Iron rib strap
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.38), mats.iron);
      strap.position.set(-side * 0.08, 1.68, 0);
      rib.add(strap);

      // Swaying ghostly emerald lantern on alternating ribs
      if (i % 2 === 0) {
        const lPivot = new THREE.Group();
        lPivot.position.set(-side * 0.65, 2.48, 0);

        const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.45, 5), mats.iron);
        chain.position.y = -0.22;
        lPivot.add(chain);

        const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.32, 6), ghostGlow);
        housing.position.y = -0.54;
        lPivot.add(housing);

        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.14, 6), mats.iron);
        cap.position.y = -0.35;
        lPivot.add(cap);

        if (ghostLights < 2 && side === (i === 0 ? -1 : 1)) {
          const pt = new THREE.PointLight('#2dd4bf', 2.6, 13.0, 1.5);
          pt.position.set(0, -0.6, 0);
          lPivot.add(pt);
          ghostLights++;
        }

        rib.add(lPivot);
        lanterns.push({ pivot: lPivot, phase: i * 1.4 + side });
      }

      group.add(rib);
    }
  }

  return { group, lanterns };
}

/** Build Monumental 4-Level Open-Cutaway Victorian Grand Clocktower Chassis for Steampunk Hole 18 */
function buildGrandClockStructure(course, mats) {
  const group = new THREE.Group();
  const animGears = [];
  const lanterns = [];
  const belfryBells = [];

  const mahogany =
    mats.mahogany ||
    new THREE.MeshStandardMaterial({ color: '#3b1f14', roughness: 0.62, metalness: 0.12 });
  const darkBronze = new THREE.MeshStandardMaterial({ color: '#2b241d', roughness: 0.52, metalness: 0.68 });
  const warmGlow = new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: '#f59e0b',
    emissiveIntensity: 1.55,
    roughness: 0.15,
  });
  const aetherTeal = new THREE.MeshStandardMaterial({
    color: '#5eead4',
    emissive: '#0d9488',
    emissiveIntensity: 1.15,
    roughness: 0.2,
  });

  // Helper to construct a decorative toothed brass cogwheel in any orientation
  const makeGearMesh = (radius, thickness, teeth, mat, hubMat) => {
    const g = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.86, thickness * 0.55, 8, 24), mat);
    rim.rotation.x = Math.PI / 2;
    g.add(rim);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.25, radius * 0.28, thickness * 1.25, 14), hubMat);
    g.add(hub);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.12, thickness * 0.72, radius * 1.66), mat);
      spoke.rotation.y = a;
      g.add(spoke);
    }
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.15, thickness * 0.9, radius * 0.24), mat);
      tooth.position.set(Math.sin(a) * radius * 0.98, 0, Math.cos(a) * radius * 0.98);
      tooth.rotation.y = a;
      g.add(tooth);
    }
    return g;
  };

  // ---- 1. STEPPED MAHOGANY & CAST-IRON GRAND CLOCK CHASSIS UNDER ALL 4 LEVELS ----
  // Level 1 Pendulum Vault base plinth (z: 8.8..18.6, y = 0)
  const lvl1Base = new THREE.Mesh(new THREE.BoxGeometry(11.6, 2.2, 10.2), mahogany);
  lvl1Base.position.set(0, -1.44, 13.7);
  lvl1Base.castShadow = true;
  lvl1Base.receiveShadow = true;
  group.add(lvl1Base);

  const lvl1Trim = new THREE.Mesh(new THREE.BoxGeometry(11.9, 0.22, 10.5), mats.brass);
  lvl1Trim.position.set(0, -0.36, 13.7);
  group.add(lvl1Trim);

  // Under-chasm structural brass girder frame & sump floor (holds the submerged spinning gears!)
  const sumpFloor = new THREE.Mesh(new THREE.BoxGeometry(14.2, 0.9, 34.0), darkBronze);
  sumpFloor.position.set(0, -1.4, -2.5);
  sumpFloor.receiveShadow = true;
  group.add(sumpFloor);

  // Exposed horizontal submerged gears gleaming beneath the Level 1->2 & Level 2->3 chasms!
  const submergedSpecs = [
    { x: -1.6, y: -0.68, z: 7.5, r: 1.9, omega: 0.55 },
    { x: 1.9, y: -0.68, z: 7.2, r: 1.65, omega: -0.64 },
    { x: -2.4, y: -0.68, z: -5.0, r: 2.0, omega: 0.48 },
    { x: 2.3, y: -0.68, z: -5.2, r: 1.85, omega: -0.52 },
  ];
  for (const sp of submergedSpecs) {
    const g = makeGearMesh(sp.r, 0.22, 14, mats.brass, mats.copper);
    g.position.set(sp.x, sp.y, sp.z);
    group.add(g);
    animGears.push({ mesh: g, axis: 'y', omega: sp.omega });
  }

  // Level 2 Escapement Mezzanine mahogany & iron chassis (z: -3.2..6.2, y = 1.6)
  const lvl2Base = new THREE.Mesh(new THREE.BoxGeometry(13.2, 2.6, 9.5), mahogany);
  lvl2Base.position.set(0, -0.04, 1.5);
  lvl2Base.castShadow = true;
  lvl2Base.receiveShadow = true;
  group.add(lvl2Base);

  const lvl2Trim = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.22, 9.8), mats.brass);
  lvl2Trim.position.set(0, 1.25, 1.5);
  group.add(lvl2Trim);

  // Level 3 Great Clock Face octagonal drum housing (center = (0, -12.2), y = 3.2)
  const drumGeo = new THREE.CylinderGeometry(5.85, 6.2, 3.8, 8);
  drumGeo.rotateY(Math.PI / 8);
  const lvl3Drum = new THREE.Mesh(drumGeo, mahogany);
  lvl3Drum.position.set(0, 0.96, -12.2);
  lvl3Drum.castShadow = true;
  lvl3Drum.receiveShadow = true;
  group.add(lvl3Drum);

  const bezelRingGeo = new THREE.CylinderGeometry(5.98, 5.98, 0.26, 8);
  bezelRingGeo.rotateY(Math.PI / 8);
  const lvl3Bezel = new THREE.Mesh(bezelRingGeo, mats.brass);
  lvl3Bezel.position.set(0, 2.86, -12.2);
  group.add(lvl3Bezel);

  // ---- 2. THE ILLUMINATED GREAT CLOCK FACE DIAL OVERLAY (LEVEL 3, y = 3.2) ----
  const dialTex = createClockFaceDialTexture();
  const dialMat = new THREE.MeshStandardMaterial({
    map: dialTex,
    emissive: '#fbbf24',
    emissiveMap: dialTex,
    emissiveIntensity: 0.12,
    roughness: 0.48,
    metalness: 0.16,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const dialDisc = new THREE.Mesh(new THREE.CircleGeometry(5.04, 48), dialMat);
  dialDisc.rotation.x = -Math.PI / 2;
  dialDisc.position.set(0, 3.208, -12.2);
  dialDisc.receiveShadow = true;
  group.add(dialDisc);

  // Glowing golden brass inlay rim & 8 jewel studs framing the clock dial
  const dialRim = new THREE.Mesh(new THREE.TorusGeometry(5.04, 0.036, 8, 48), mats.gold);
  dialRim.rotation.x = Math.PI / 2;
  dialRim.position.set(0, 3.214, -12.2);
  group.add(dialRim);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stud = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), warmGlow);
    stud.position.set(Math.cos(a) * 5.42, 3.74, -12.2 + Math.sin(a) * 5.42);
    group.add(stud);
  }

  // ---- 3. LEVEL 4 BELFRY CROWN PEDESTAL & MONUMENTAL GOTHIC CLOCK PEDIMENT ----
  const lvl4Base = new THREE.Mesh(new THREE.BoxGeometry(8.0, 5.4, 5.2), mahogany);
  lvl4Base.position.set(0, 1.76, -23.0);
  lvl4Base.castShadow = true;
  lvl4Base.receiveShadow = true;
  group.add(lvl4Base);

  const lvl4Trim = new THREE.Mesh(new THREE.BoxGeometry(8.3, 0.24, 5.5), mats.gold);
  lvl4Trim.position.set(0, 4.46, -23.0);
  group.add(lvl4Trim);

  // Grand Belfry Crown Arch & Twin Gilded Spires behind the Cup (z = -25.45)
  const pediment = new THREE.Group();
  pediment.position.set(0, 4.8, -25.45);

  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.75, 4.4, 0.75), mahogany);
    pillar.position.set(side * 2.55, 2.1, 0);
    pillar.castShadow = true;
    pediment.add(pillar);

    const brassBand = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.22, 0.86), mats.brass);
    brassBand.position.set(side * 2.55, 3.9, 0);
    pediment.add(brassBand);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.56, 2.2, 6), mats.gold);
    spire.position.set(side * 2.55, 5.4, 0);
    spire.castShadow = true;
    pediment.add(spire);

    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), warmGlow);
    orb.position.set(side * 2.55, 6.62, 0);
    pediment.add(orb);
  }

  // Sweeping gilded belfry arch over the cup sanctuary
  const crownArch = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.26, 10, 28, Math.PI), mats.brass);
  crownArch.position.set(0, 3.6, 0);
  crownArch.castShadow = true;
  pediment.add(crownArch);

  const keystoneFinial = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.5, 6), mats.gold);
  keystoneFinial.position.set(0, 6.85, 0);
  pediment.add(keystoneFinial);

  // Three golden decorative belfry chime bells silhouetted inside the arch
  for (const [bx, by, sc] of [[-1.05, 5.1, 0.82], [0, 5.55, 1.05], [1.05, 5.1, 0.82]]) {
    const bPivot = new THREE.Group();
    bPivot.position.set(bx, by, 0);
    const bMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * sc, 0.36 * sc, 0.48 * sc, 14), mats.gold);
    bMesh.position.y = -0.28 * sc;
    bMesh.castShadow = true;
    bPivot.add(bMesh);
    const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.09 * sc, 8, 8), darkBronze);
    clapper.position.y = -0.52 * sc;
    bPivot.add(clapper);
    pediment.add(bPivot);
    belfryBells.push({ pivot: bPivot, phase: bx * 1.7 });
  }

  // Colossal spinning Golden Sunburst Crown Gear majestically framed behind the pediment!
  const crownGearMount = new THREE.Group();
  crownGearMount.position.set(0, 4.2, -0.75);
  crownGearMount.rotation.x = Math.PI / 2;
  const crownGear = makeGearMesh(3.4, 0.24, 18, mats.gold, mats.copper);
  crownGearMount.add(crownGear);
  pediment.add(crownGearMount);
  animGears.push({ mesh: crownGear, axis: 'y', omega: 0.34, minParts: 18 });

  // Master Pediment Clock Dial & Hour/Minute Hands (poised at 11:59 until Hole 18 is sunk -> springs to life!)
  const masterDialGroup = new THREE.Group();
  masterDialGroup.position.set(0, 4.15, 0.22);
  const masterDialTex = createClockFaceDialTexture();
  const masterDialMat = new THREE.MeshStandardMaterial({
    map: masterDialTex,
    emissive: '#fbbf24',
    emissiveMap: masterDialTex,
    emissiveIntensity: 0.28,
    roughness: 0.28,
  });
  const masterDial = new THREE.Mesh(new THREE.CircleGeometry(1.18, 28), masterDialMat);
  masterDialGroup.add(masterDial);
  const masterBezel = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.08, 8, 28), mats.gold);
  masterDialGroup.add(masterBezel);

  const hourPivot = new THREE.Group();
  hourPivot.position.z = 0.05;
  hourPivot.rotation.z = 0.06; // ~11:59
  const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.62, 0.04), mats.gold);
  hourHand.position.y = 0.24;
  hourPivot.add(hourHand);
  masterDialGroup.add(hourPivot);

  const minutePivot = new THREE.Group();
  minutePivot.position.z = 0.07;
  minutePivot.rotation.z = 0.14; // ~11:59
  const minuteHand = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.88, 0.04), mats.brass);
  minuteHand.position.y = 0.36;
  minutePivot.add(minuteHand);
  masterDialGroup.add(minutePivot);

  const centerCap = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), warmGlow);
  centerCap.position.z = 0.08;
  masterDialGroup.add(centerCap);
  pediment.add(masterDialGroup);

  const belfryLight = new THREE.PointLight('#fbbf24', 3.4, 15.5, 1.4);
  belfryLight.position.set(0, 3.8, 1.6);
  pediment.add(belfryLight);

  group.add(pediment);

  // ---- 4. EXPOSED VERTICAL INTERLOCKING FLANK GEARS & CUTAWAY CLOCK CASE RIBS ----
  const flankGears = [
    { x: -6.2, y: 0.4, z: 13.8, r: 2.1, omega: 0.55 },
    { x: 6.2, y: 0.4, z: 13.8, r: 2.1, omega: -0.55 },
    { x: -7.1, y: 1.5, z: 3.4, r: 2.4, omega: -0.45 },
    { x: -7.1, y: 1.9, z: -0.8, r: 1.95, omega: 0.55 },
    { x: 7.1, y: 1.5, z: 3.4, r: 2.4, omega: 0.45 },
    { x: 7.1, y: 1.9, z: -0.8, r: 1.95, omega: -0.55 },
    { x: -6.3, y: 3.3, z: -12.2, r: 2.25, omega: 0.42 },
    { x: 6.3, y: 3.3, z: -12.2, r: 2.25, omega: -0.42 },
  ];
  for (const fg of flankGears) {
    const mount = new THREE.Group();
    mount.position.set(fg.x, fg.y, fg.z);
    mount.rotation.z = Math.PI / 2;
    const g = makeGearMesh(fg.r, 0.22, 14, mats.brass, mats.copper);
    mount.add(g);
    group.add(mount);
    animGears.push({ mesh: g, axis: 'y', omega: fg.omega });
  }

  // Open-cutaway arched mahogany & brass ribs + warm hanging Victorian gas lanterns along flanks
  const ribSpecs = [
    { z: 16.5, x: 5.85, y: 0.0, light: true },
    { z: 10.6, x: 5.85, y: 0.0, light: false },
    { z: 4.5, x: 6.65, y: 1.6, light: false },
    { z: -2.2, x: 6.65, y: 1.6, light: true },
    { z: -12.2, x: 5.75, y: 3.2, light: false },
    { z: -22.2, x: 4.05, y: 4.8, light: false },
  ];

  for (let i = 0; i < ribSpecs.length; i++) {
    const rs = ribSpecs[i];
    for (const side of [-1, 1]) {
      const rib = new THREE.Group();
      rib.position.set(side * rs.x, rs.y, rs.z);

      const post = new THREE.Mesh(new THREE.BoxGeometry(0.36, 2.35, 0.36), mahogany);
      post.position.set(0, 1.15, 0);
      post.rotation.z = -side * 0.1;
      post.castShadow = true;
      rib.add(post);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.18, 0.44), mats.brass);
      cap.position.set(-side * 0.12, 2.28, 0);
      rib.add(cap);

      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.14, 0.14), darkBronze);
      arm.position.set(-side * 0.42, 2.34, 0);
      rib.add(arm);

      const lPivot = new THREE.Group();
      lPivot.position.set(-side * 0.76, 2.28, 0);
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.38, 5), darkBronze);
      chain.position.y = -0.19;
      lPivot.add(chain);
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.11, 0.32, 6),
        i % 2 === 0 ? warmGlow : aetherTeal
      );
      glass.position.y = -0.48;
      lPivot.add(glass);
      const hood = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.14, 6), mats.brass);
      hood.position.y = -0.3;
      lPivot.add(hood);

      if (rs.light && side === (i === 0 ? -1 : 1)) {
        const pt = new THREE.PointLight(i === 0 ? '#fbbf24' : '#38bdf8', 2.8, 15.0, 1.45);
        pt.position.set(0, -0.5, 0);
        lPivot.add(pt);
      }

      rib.add(lPivot);
      lanterns.push({ pivot: lPivot, phase: i * 1.3 + side });
      group.add(rib);
    }
  }

  // Hanging ornate brass clock counterweights suspended underneath Tier 1 South edge!
  for (const [wx, wy, h] of [[-3.2, -3.2, 2.4], [0, -3.6, 2.8], [3.2, -3.0, 2.2]]) {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, h + 1.2, 6), mats.brass);
    chain.position.set(wx, wy + h * 0.5 + 0.6, 17.6);
    group.add(chain);
    const weight = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.35, 12), mats.gold);
    weight.position.set(wx, wy, 17.6);
    group.add(weight);
  }

  // ---- 5. 4-TIER POWER RELAY CONDUITS & 6 ZONE INDICATOR LANTERNS ----
  const tierConduitMats = [];
  const zone6Mats = [];
  const mkRelayMat = (emissiveColor, baseIntensity) =>
    new THREE.MeshStandardMaterial({
      color: '#1e293b',
      emissive: emissiveColor,
      emissiveIntensity: baseIntensity,
      roughness: 0.22,
      metalness: 0.4,
    });

  const t12Mat = mkRelayMat('#f59e0b', 0.85);
  const t23Mat = mkRelayMat('#fbbf24', 0.72);
  const t34Mat = mkRelayMat('#facc15', 0.25);
  tierConduitMats.push(t12Mat, t23Mat, t34Mat);

  for (const side of [-1, 1]) {
    // Tier 1 -> Tier 2 conduit
    const c12 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 5.65, 0.12, 13.8),
      new THREE.Vector3(side * 5.65, 0.25, 8.8),
      new THREE.Vector3(side * 6.35, 1.72, 5.2),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(c12, 18, 0.085, 8, false), t12Mat));

    // Tier 2 -> Tier 3 conduit
    const c23 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 6.35, 1.72, 1.5),
      new THREE.Vector3(side * 6.35, 1.85, -3.0),
      new THREE.Vector3(side * 5.35, 3.32, -8.8),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(c23, 18, 0.085, 8, false), t23Mat));

    // Tier 3 -> Tier 4 conduit
    const c34 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 5.35, 3.32, -13.8),
      new THREE.Vector3(side * 4.85, 3.65, -17.4),
      new THREE.Vector3(side * 3.75, 4.92, -21.8),
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(c34, 18, 0.085, 8, false), t34Mat));
  }

  // 6 Zone Relay Beacons along the 4 tiers (Zones 1-5 glowing on arrival; Zone 6 Crown beacons ignite at 18/18)
  const zoneBeacons = [
    { x: -5.45, y: 0.42, z: 16.0, color: '#f59e0b', lit: true },
    { x: 5.45, y: 0.42, z: 16.0, color: '#fbbf24', lit: true },
    { x: -6.35, y: 2.02, z: 3.8, color: '#ea580c', lit: true },
    { x: 6.35, y: 2.02, z: 3.8, color: '#f43f5e', lit: true },
    { x: -5.45, y: 3.62, z: -12.2, color: '#38bdf8', lit: true },
    { x: -3.65, y: 5.22, z: -22.6, color: '#facc15', lit: false, z6: true },
    { x: 3.65, y: 5.22, z: -22.6, color: '#facc15', lit: false, z6: true },
  ];
  for (const zb of zoneBeacons) {
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.42, 10), mats.brass);
    ped.position.set(zb.x, zb.y - 0.22, zb.z);
    group.add(ped);
    const jMat = mkRelayMat(zb.color, zb.lit ? 1.25 : 0.14);
    const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), jMat);
    jewel.position.set(zb.x, zb.y + 0.16, zb.z);
    group.add(jewel);
    if (zb.z6) zone6Mats.push(jMat);
  }

  return {
    group,
    animGears,
    lanterns,
    belfryBells,
    masterDialMat,
    hourPivot,
    minutePivot,
    dialMat,
    tierConduitMats,
    zone6Mats,
    belfryLight,
  };
}

/** Build a falling haunted ship wreckage obstacle mesh (barrel, beam, crate, or keg) */
function buildFallingObstacleMesh(obs, mats) {
  const root = new THREE.Group();
  const baseY = obs.y ?? 0;

  if (obs.kind === 'barrel') {
    const barrels = createBarrelCluster(1.12, Math.round(Math.abs(obs.x * 17 + obs.z * 31)));
    root.add(barrels);
    root.position.set(obs.x, baseY, obs.z);
  } else if (obs.kind === 'keg') {
    const keg = buildBumper({ x: 0, y: 0, z: 0, r: obs.r ?? 0.48 }, mats);
    root.add(keg);
    root.position.set(obs.x, baseY, obs.z);
  } else if (obs.kind === 'crate') {
    const w = obs.w ?? 1.25;
    const d = obs.d ?? 1.05;
    const h = obs.h ?? 0.72;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats.darkWood);
    body.position.y = h * 0.5;
    body.castShadow = true;
    body.receiveShadow = true;
    root.add(body);

    // Diagonal wood cross-brace & iron corner straps
    const brace = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.11, d + 0.04), mats.wallCap);
    brace.position.y = h * 0.5;
    root.add(brace);

    const ironTrim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.05, 0.09, d + 0.05), mats.iron);
    ironTrim.position.y = h - 0.07;
    root.add(ironTrim);

    // Subtle cursed emerald rune clasp on top
    const rune = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.1, 0),
      new THREE.MeshStandardMaterial({
        color: '#5eead4',
        emissive: '#14b8a6',
        emissiveIntensity: 0.9,
        roughness: 0.2,
      })
    );
    rune.position.y = h + 0.08;
    root.add(rune);

    root.position.set(obs.x, baseY, obs.z);
  } else if (obs.kind === 'beam') {
    const dx = obs.x2 - obs.x1;
    const dz = obs.z2 - obs.z1;
    const len = Math.hypot(dx, dz);
    const thick = obs.thick ?? 0.34;
    const h = obs.h ?? 0.52;

    const beam = new THREE.Mesh(new THREE.BoxGeometry(len, h, thick), mats.darkWood);
    beam.position.y = h * 0.5;
    beam.castShadow = true;
    beam.receiveShadow = true;
    root.add(beam);

    // Iron bands near both ends of the fallen mast beam
    for (const endFrac of [-0.36, 0.36]) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.14, h + 0.04, thick + 0.05), mats.iron);
      band.position.set(len * endFrac, h * 0.5, 0);
      root.add(band);
    }

    root.position.set((obs.x1 + obs.x2) * 0.5, baseY, (obs.z1 + obs.z2) * 0.5);
    root.rotation.y = -Math.atan2(dz, dx);
  }

  // Impact drop shadow ring on the deck while falling
  const shadowR = obs.kind === 'beam' ? 0.95 : obs.kind === 'crate' ? 0.82 : 0.62;
  const shadowMat = new THREE.MeshBasicMaterial({
    color: '#070b12',
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(shadowR, 20), shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  const cx = obs.kind === 'beam' ? (obs.x1 + obs.x2) * 0.5 : obs.x;
  const cz = obs.kind === 'beam' ? (obs.z1 + obs.z2) * 0.5 : obs.z;
  shadowDisc.position.set(cx, baseY + 0.025, cz);
  shadowDisc.visible = false;

  root.visible = false;
  return {
    def: obs,
    mesh: root,
    shadowDisc,
    shadowMat,
    baseY,
    state: 'hidden', // 'hidden' | 'falling' | 'landed' | 'smashed'
    dropElapsed: 0,
    squash: 0,
    onLanded: null,
  };
}

/** Build entire 3D pirate island diorama group for a hole */
export function buildCourseDiorama(course, mats, openedChestIndices = new Set(), ownedKeys = new Set()) {
  const root = new THREE.Group();
  const isSteampunk = course.theme === 'steampunk';
  const isMountain = course.theme === 'mountain';
  const isPirateShip = Boolean(course.pirateShip);
  const isGrandfatherClock = Boolean(course.grandfatherClock);
  const isMountainDungeon = Boolean(course.mountainDungeon);
  const mountainZone = course.mountainDungeon?.zone || null;
  const boostMeshes = [];
  const conveyorMeshes = [];
  const hydraulicPadRefs = [];
  const hiddenWallRefs = new Map();
  const steamVentRefs = [];
  const fireballRefs = [];
  const tubeRefs = [];
  const loopRefs = [];
  const steampunkAnimProps = [];
  const openGateIdSet = new Set();
  const openGateTimes = new Map();
  let lightBallStrength = 0;
  const bumperMeshes = [];
  const moverRefs = [];
  const chestRefs = [];
  const gemRefs = [];
  const pirateRefs = [];
  const fallingRefs = [];
  const torchProps = [];
  let ghostLanterns = [];
  let clockAnimGears = [];
  let clockBelfryBells = [];
  let grandClockCtrl = null;
  let clockActiveParts = Math.max(0, (course.id || 1) - 1);
  let clockHandsActiveSpin = 0;
  let clockFinaleTimer = 0;
  let pirateShipEnv = null;
  let grandfatherClockEnv = null;
  let mountainEnv = null;
  let mainCupChute = null;
  let mainArrivalChute = null;
  let shortcutCupVis = null;
  let shortcutCupChute = null;
  let shortcutArrivalChute = null;
  let cupSurface = null;

  // 1. Pirate Galleon 6-Zone Ship Architecture — OR Grandfather Clock 6-Zone Interior — OR Mountain/Dungeon — OR Floating Island!
  if (isPirateShip) {
    pirateShipEnv = buildPirateShipEnvironment(course, mats);
    root.add(pirateShipEnv.group);
  } else if (isGrandfatherClock) {
    grandfatherClockEnv = buildGrandfatherClockEnvironment(course, mats);
    root.add(grandfatherClockEnv.group);
    if (course.grandClock) {
      const clock = buildGrandClockStructure(course, mats);
      root.add(clock.group);
      ghostLanterns = clock.lanterns;
      clockAnimGears = clock.animGears;
      clockBelfryBells = clock.belfryBells;
      grandClockCtrl = clock;
    }
  } else if (isMountainDungeon) {
    mountainEnv = buildMountainDungeonEnvironment(course, mats);
    root.add(mountainEnv.group);
  } else if (course.hauntedShip) {
    const ship = buildHauntedShipHull(mats);
    root.add(ship.group);
    ghostLanterns = ship.lanterns;
  } else if (course.grandClock) {
    const clock = buildGrandClockStructure(course, mats);
    root.add(clock.group);
    ghostLanterns = clock.lanterns;
    clockAnimGears = clock.animGears;
    clockBelfryBells = clock.belfryBells;
    grandClockCtrl = clock;
  } else {
    root.add(buildFloatingIslandBase(course.island, course.cup, mats, course.id));
  }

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
        new THREE.MeshStandardMaterial({
          color: isSteampunk ? '#1f120b' : isPirateShip ? '#041b24' : '#073c54',
          roughness: 0.88,
        })
      );
      bed.rotation.x = -Math.PI / 2;
      bed.position.set(surf.x, surf.y0 - 0.3, surf.z);
      root.add(bed);
    } else if (surf.type === 'lava') {
      const geo = new THREE.PlaneGeometry(surf.w, surf.d, 28, 28);
      const lava = new THREE.Mesh(geo, mats.lava);
      lava.rotation.x = -Math.PI / 2;
      lava.position.set(surf.x, surf.y0, surf.z);
      root.add(lava);

      const magmaBed = new THREE.Mesh(
        new THREE.PlaneGeometry(surf.w + 0.1, surf.d + 0.1),
        new THREE.MeshBasicMaterial({ color: '#450a03' })
      );
      magmaBed.rotation.x = -Math.PI / 2;
      magmaBed.position.set(surf.x, surf.y0 - 0.32, surf.z);
      root.add(magmaBed);
    } else if (surf.hydraulicLift) {
      const hPad = buildHydraulicPadVisual(surf, evalHydraulicPadState, mats);
      root.add(hPad.group);
      hydraulicPadRefs.push({ vis: hPad, surf });
    } else {
      const pad = buildGreenPad(surf, course.cup, mats, {
        isPirateShip,
        isSteampunk,
        isMountain,
        mountainZone,
        shortcutCup: course.shortcutCup || null,
      });
      root.add(pad);
      if (
        (surf.type === 'green' || surf.type === 'wood') &&
        surf.y0 === surf.y1 &&
        Math.abs(course.cup.y - surf.y0) < 0.05 &&
        course.cup.x > surf.x - surf.w * 0.5 + course.cup.radius + 0.08 &&
        course.cup.x < surf.x + surf.w * 0.5 - course.cup.radius - 0.08 &&
        course.cup.z > surf.z - surf.d * 0.5 + course.cup.radius + 0.08 &&
        course.cup.z < surf.z + surf.d * 0.5 - course.cup.radius - 0.08
      ) {
        cupSurface = surf;
      }
      if (surf.type === 'boost' && pad.material?.map) {
        boostMeshes.push(pad);
      }
      if (surf.type === 'conveyor' && pad.material?.map) {
        conveyorMeshes.push({ mesh: pad, def: surf });
      }
    }
  }

  // 3. Recessed Gold-Rimmed Treasure Cup, Cutaway Ship Chute & Waving Jolly Roger Flag
  const cup = course.cup;
  let cupRevealed = !course.hiddenCup;
  let cupRevealAnim = cupRevealed ? 1 : 0;

  const cupGroup = new THREE.Group();
  cupGroup.visible = cupRevealed;
  root.add(cupGroup);

  const sleeve = new THREE.Mesh(
    new THREE.CylinderGeometry(cup.radius, cup.radius * 0.96, 0.36, 28, 1, true),
    mats.cupInner
  );
  sleeve.position.set(cup.x, cup.y - 0.18, cup.z);
  cupGroup.add(sleeve);

  if (isPirateShip) {
    const hullEdgeX = (cup.x >= 0 ? 1 : -1) * ((course.island?.rx ?? 5.5) + 0.5);
    mainCupChute = buildCupChuteAssembly(
      cup,
      course.pirateShip.chuteStyle || 'speakingTube',
      { isShortcut: false, hullSideX: hullEdgeX },
      mats
    );
    cupGroup.add(mainCupChute.group);

    if (course.id > 1) {
      mainArrivalChute = buildArrivalChuteAssembly(
        course.tee,
        course.pirateShip.arrivalStyle || course.pirateShip.chuteStyle || 'speakingTube',
        { isShortcut: false },
        mats
      );
      root.add(mainArrivalChute.group);
    }
  } else if (isGrandfatherClock) {
    const hullEdgeX = (cup.x >= 0 ? 1 : -1) * ((course.island?.rx ?? 5.5) + 0.5);
    mainCupChute = buildCupHydraulicLiftAssembly(
      cup,
      course.grandfatherClock.liftStyle || 'hydraulicRam',
      { isShortcut: false, hullSideX: hullEdgeX },
      mats
    );
    cupGroup.add(mainCupChute.group);

    if (course.id > 1) {
      mainArrivalChute = buildArrivalHydraulicLiftAssembly(
        course.tee,
        course.grandfatherClock.arrivalStyle || course.grandfatherClock.liftStyle || 'hydraulicRam',
        { isShortcut: false },
        mats
      );
      root.add(mainArrivalChute.group);
    }
  } else if (isMountainDungeon) {
    const hullEdgeX = (cup.x >= 0 ? 1 : -1) * ((course.island?.rx ?? 5.5) + 0.5);
    mainCupChute = buildMountainCupChuteAssembly(
      cup,
      course.mountainDungeon.chuteStyle || 'stoneShaft',
      { isShortcut: false, hullSideX: hullEdgeX },
      mats
    );
    cupGroup.add(mainCupChute.group);

    if (course.id > 1) {
      mainArrivalChute = buildMountainArrivalChuteAssembly(
        course.tee,
        course.mountainDungeon.arrivalStyle || course.mountainDungeon.chuteStyle || 'stoneShaft',
        { isShortcut: false },
        mats
      );
      root.add(mainArrivalChute.group);
    }
  } else {
    const cupFloor = new THREE.Mesh(
      new THREE.CircleGeometry(cup.radius, 24),
      mats.cupInner
    );
    cupFloor.rotation.x = -Math.PI / 2;
    cupFloor.position.set(cup.x, cup.y - 0.34, cup.z);
    cupGroup.add(cupFloor);
  }

  // 3b. Secret Captain's Shortcut Cup / Golden Overdrive Express Lift & Forward Bonus Tee
  if (course.shortcutCup) {
    shortcutCupVis = buildShortcutCupVisual(course.shortcutCup, mats);
    root.add(shortcutCupVis.group);
    shortcutCupChute = isGrandfatherClock
      ? buildCupHydraulicLiftAssembly(
          { ...course.shortcutCup, radius: course.shortcutCup.radius ?? 0.36 },
          'sightGlass',
          { isShortcut: true },
          mats
        )
      : buildCupChuteAssembly(
          { ...course.shortcutCup, radius: course.shortcutCup.radius ?? 0.36 },
          'speakingTube',
          { isShortcut: true },
          mats
        );
    root.add(shortcutCupChute.group);
  }
  if (course.shortcutTee) {
    root.add(buildShortcutTeeVisual(course.shortcutTee, mats));
    shortcutArrivalChute = isGrandfatherClock
      ? buildArrivalHydraulicLiftAssembly(
          course.shortcutTee,
          'sightGlass',
          { isShortcut: true },
          mats
        )
      : buildArrivalChuteAssembly(
          course.shortcutTee,
          'speakingTube',
          { isShortcut: true },
          mats
        );
    root.add(shortcutArrivalChute.group);
  }

  const rimRing = new THREE.Mesh(
    new THREE.TorusGeometry(cup.radius, 0.028, 10, 28),
    mats.cupRim
  );
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.set(cup.x, cup.y + 0.006, cup.z);
  cupGroup.add(rimRing);

  const flagRevealGroup = new THREE.Group();
  flagRevealGroup.position.set(cup.x, cup.y, cup.z);
  const flag = createHoleFlag(
    isSteampunk ? mats.steampunkFlagTex : isMountain ? mats.mountainFlagTex : mats.jollyRogerTex,
    isSteampunk || isMountain
  );
  flagRevealGroup.add(flag);
  cupGroup.add(flagRevealGroup);

  // Seamless turf cap covering the hidden cup cutout until revealed
  let cupCover = null;
  if (course.hiddenCup) {
    const coverGeo = new THREE.CircleGeometry(cup.radius + 0.025, 32);
    coverGeo.rotateX(-Math.PI / 2);
    const uvAttr = coverGeo.attributes.uv;
    const pAttr = coverGeo.attributes.position;
    const surf = cupSurface || { x: cup.x, z: cup.z, w: 5.6, d: 4.6 };
    const halfW = surf.w * 0.5;
    const halfD = surf.d * 0.5;
    for (let i = 0; i < uvAttr.count; i++) {
      const localX = cup.x - surf.x + pAttr.getX(i);
      const localZ = cup.z - surf.z + pAttr.getZ(i);
      uvAttr.setXY(i, (localX + halfW) / 3.4, (localZ + halfD) / 3.4);
    }
    uvAttr.needsUpdate = true;

    const coverBaseMat =
      cupSurface?.type === 'wood'
        ? mats.wood
        : isPirateShip && mats.shipGreen
        ? mats.shipGreen
        : mats.green;
    const coverMat = coverBaseMat.clone();
    if (coverMat.map) {
      coverMat.map = coverMat.map.clone();
      coverMat.map.needsUpdate = true;
    }
    cupCover = new THREE.Mesh(coverGeo, coverMat);
    cupCover.position.set(cup.x, cup.y + 0.001, cup.z);
    cupCover.receiveShadow = true;
    root.add(cupCover);
  }

  // Distinct rectangular mini-golf tee box (bright mat + twin side tee markers + start line)
  const teeGroup = new THREE.Group();

  // Warm wooden OR gleaming brass outer frame (rectangular — unmistakably different from the circular cup)
  const teeFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.022, 0.62),
    isSteampunk ? mats.brass : mats.wood
  );
  teeFrame.position.y = 0.011;
  teeFrame.receiveShadow = true;
  teeGroup.add(teeFrame);

  // Crisp bright turf OR rich dark walnut wood tee mat inset
  const teeTurfMat = isSteampunk
    ? mats.walnutDark
    : new THREE.MeshStandardMaterial({
        color: '#2eb872',
        roughness: 0.82,
        metalness: 0.02,
      });
  const teePad = new THREE.Mesh(
    new THREE.BoxGeometry(1.04, 0.026, 0.48),
    teeTurfMat
  );
  teePad.position.y = 0.013;
  teePad.receiveShadow = true;
  teeGroup.add(teePad);

  // Crisp white painted OR brass-inlaid tee stripe & start chevron
  const teeLineMat = isSteampunk
    ? mats.gold
    : new THREE.MeshStandardMaterial({
        color: '#f8fafc',
        roughness: 0.5,
        metalness: 0.05,
      });
  const teeStripe = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.006, 0.045),
    teeLineMat
  );
  teeStripe.position.y = 0.028;
  teeGroup.add(teeStripe);

  // Small forward-pointing start chevron on front of tee mat
  const chevGeo = new THREE.BoxGeometry(0.16, 0.006, 0.036);
  const chevL = new THREE.Mesh(chevGeo, teeLineMat);
  chevL.position.set(-0.05, 0.028, -0.15);
  chevL.rotation.y = Math.PI / 4;
  teeGroup.add(chevL);
  const chevR = new THREE.Mesh(chevGeo, teeLineMat);
  chevR.position.set(0.05, 0.028, -0.15);
  chevR.rotation.y = -Math.PI / 4;
  teeGroup.add(chevR);

  // Twin classic red golf tee-box markers OR glowing Steampunk amber filament vacuum-bulbs
  const teeMarkerMat = isSteampunk
    ? new THREE.MeshStandardMaterial({
        color: '#fef08a',
        emissive: '#f59e0b',
        emissiveIntensity: 1.15,
        roughness: 0.18,
      })
    : new THREE.MeshStandardMaterial({
        color: '#ef4444',
        roughness: 0.35,
        metalness: 0.1,
      });
  for (const side of [-1, 1]) {
    const markerBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.08, 0.03, 12),
      mats.gold
    );
    markerBase.position.set(side * 0.5, 0.035, 0);
    teeGroup.add(markerBase);

    const markerOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.078, 14, 12),
      teeMarkerMat
    );
    markerOrb.position.set(side * 0.5, 0.095, 0);
    markerOrb.castShadow = true;
    teeGroup.add(markerOrb);
  }

  teeGroup.position.set(course.tee.x, course.tee.y + 0.002, course.tee.z);
  root.add(teeGroup);

  // 4. Walls (including invisible aether walls exposed by Light Ball)
  for (let wi = 0; wi < course.walls.length; wi++) {
    const w = course.walls[wi];
    const wm = buildWall(w, mats, isSteampunk, mountainZone);
    root.add(wm);
    if (w.hidden) {
      hiddenWallRefs.set(wi, wm);
    }
  }

  // 5. Explosive Powder-Keg OR Steampunk Copper Aether-Coil Bumpers
  for (const b of course.bumpers) {
    const bm = buildBumper(b, mats, isSteampunk);
    root.add(bm);
    bumperMeshes.push(bm);
  }

  // 5b. Playable On-Course Loot Chests
  if (course.chests && course.chests.length > 0) {
    course.chests.forEach((ch, idx) => {
      if (openedChestIndices.has(idx)) {
        chestRefs.push(null);
        return;
      }
      const chestMesh = createLootChest(ch.item, ch.rot ?? 0);
      chestMesh.position.set(ch.x, ch.y, ch.z);
      if (ch.dropOnAllPiratesKnocked) {
        chestMesh.userData.setHidden(true);
      }
      root.add(chestMesh);
      chestRefs.push(chestMesh);
    });
  }

  // 5b2. Collectible Mystery Gems on the green
  if (course.gems && course.gems.length > 0) {
    course.gems.forEach((gem, idx) => {
      const gemMesh = createCourseGem(gem.color, idx * 1.05);
      gemMesh.position.set(gem.x, gem.y, gem.z);
      root.add(gemMesh);
      gemRefs.push(gemMesh);
    });
  }

  // 5b3. Cute Mini-Pirate Hole Guards OR Wind-Up Brass Tick-Bot Automatons OR Dungeon Golems
  if (course.pirates && course.pirates.length > 0) {
    course.pirates.forEach((p, idx) => {
      const pirateMesh = isSteampunk
        ? buildClockworkAutomaton(idx)
        : isMountain
        ? buildDungeonGolem(idx)
        : createMiniPirate(idx);
      pirateMesh.position.set(p.x, p.y ?? 0, p.z);
      root.add(pirateMesh);
      pirateRefs.push(pirateMesh);
    });
  }

  // 5c. Pre-built Haunted Ship Falling Wreckage Obstacles (hidden until dropped!)
  if (course.fallingObstacles && course.fallingObstacles.length > 0) {
    course.fallingObstacles.forEach((obs) => {
      const ref = buildFallingObstacleMesh(obs, mats);
      root.add(ref.mesh);
      root.add(ref.shadowDisc);
      fallingRefs.push(ref);
    });
  }

  // 5d. Zelda-Style Interactive Dungeon Puzzle Visuals & Glowing Rune Signposting
  const puzzleVis = buildPuzzleVisuals(course, mats, ownedKeys);
  root.add(puzzleVis.root);
  let activeCrystalState = 'blue';
  const frozenMoverSet = new Set();
  const frozenMoverTargetAngles = new Map();

  // 6. Animated Pirate Mechanisms
  for (const m of course.movers) {
    if (m.kind === 'gate') {
      const gateGroup = new THREE.Group();
      const block = new THREE.Mesh(
        new THREE.BoxGeometry(m.w, m.h, m.d),
        isSteampunk ? mats.steampunkWall : mats.movingGate
      );
      block.position.y = m.h * 0.5;
      block.castShadow = true;
      block.receiveShadow = true;
      gateGroup.add(block);

      // Iron vertical portcullis bands / riveted brass steam-valve straps & gold warning bar
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(m.w + 0.03, 0.1, m.d + 0.03),
        isSteampunk ? mats.brass : mats.gold
      );
      stripe.position.y = m.h * 0.76;
      gateGroup.add(stripe);

      const ironBarCount = Math.max(2, Math.round(m.w / 0.45));
      for (let bi = 0; bi < ironBarCount; bi++) {
        const bx = -m.w * 0.36 + (ironBarCount > 1 ? (bi / (ironBarCount - 1)) * (m.w * 0.72) : 0);
        const strap = new THREE.Mesh(
          new THREE.BoxGeometry(0.07, m.h + 0.04, m.d + 0.04),
          isSteampunk ? mats.copper : mats.iron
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
      const isClockHands = m.style === 'clockHands' || isSteampunk;
      const armH = m.h ?? 0.54;
      const armLen = m.len ?? m.armLen ?? 1.6;
      const armThick = m.thick ?? m.armThick ?? 0.24;

      // Central hub (gilded clockwork spindle for steampunk vs wooden ship capstan)
      const hubPost = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.34, armH + 0.26, 16),
        isClockHands ? mats.castIron : mats.darkWood
      );
      hubPost.position.y = (armH + 0.26) * 0.5;
      hubPost.castShadow = true;
      pivot.add(hubPost);

      const capRing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.32, 0.12, 16),
        isClockHands ? mats.brass : mats.gold
      );
      capRing.position.y = armH + 0.26;
      pivot.add(capRing);

      if (isClockHands) {
        const jewel = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.18, 0),
          new THREE.MeshStandardMaterial({
            color: '#f59e0b',
            emissive: '#d97706',
            emissiveIntensity: 1.15,
            roughness: 0.15,
          })
        );
        jewel.position.y = armH + 0.44;
        pivot.add(jewel);
      }

      const armPasses = m.arms === 4 ? 2 : 1;
      for (let p = 0; p < armPasses; p++) {
        const barGroup = new THREE.Group();
        barGroup.rotation.y = (p * Math.PI) / 2;

        const bar = new THREE.Mesh(
          new THREE.BoxGeometry(armLen * 2, armH * 0.72, armThick),
          isClockHands ? mats.castIron : mats.movingGate
        );
        bar.position.y = armH * 0.45;
        bar.castShadow = true;
        bar.receiveShadow = true;
        barGroup.add(bar);

        if (isClockHands) {
          const goldSpine = new THREE.Mesh(
            new THREE.BoxGeometry(armLen * 1.92, armH * 0.26, armThick + 0.05),
            mats.gold
          );
          goldSpine.position.y = armH * 0.66;
          barGroup.add(goldSpine);
        }

        // Brass / cathedral spade tips at both ends
        for (const endSign of [-1, 1]) {
          const tip = new THREE.Mesh(
            isClockHands
              ? new THREE.OctahedronGeometry(armThick * 0.85, 0)
              : new THREE.BoxGeometry(0.16, armH * 0.78, armThick + 0.04),
            mats.gold
          );
          tip.position.set(endSign * (armLen - 0.08), armH * 0.45, 0);
          if (isClockHands) tip.scale.set(1.4, 1.15, 0.85);
          barGroup.add(tip);
        }
        pivot.add(barGroup);
      }

      root.add(pivot);
      moverRefs.push({ def: m, mesh: pivot });
    } else if (m.kind === 'escapement') {
      const esc = buildEscapementMover(m, mats);
      root.add(esc.root);
      moverRefs.push({ def: m, mesh: esc.root, updateEscapement: esc.updateEscapement });
    } else if (m.kind === 'windmill') {
      const wm = buildWindmill(m, mats, isSteampunk);
      root.add(wm.root);
      moverRefs.push({ def: m, mesh: wm.hub });
    } else if (m.kind === 'shipWheel') {
      const sw = buildShipWheelMover(m, mats);
      root.add(sw.root);
      moverRefs.push({ def: m, mesh: sw.hub });
    } else if (m.kind === 'pendulum') {
      const pend = buildPendulum(m, mats, isSteampunk);
      root.add(pend.root);
      moverRefs.push({ def: m, mesh: pend.swingGroup, axis: pend.axis });
    } else if (m.kind === 'gear') {
      const gearMesh = buildFloorGear(m, mats);
      root.add(gearMesh);
      moverRefs.push({
        def: m,
        mesh: gearMesh,
        curAngle: m.phase || 0,
        spinScale: m.activateGateId ? 0 : 1,
      });
    } else if (m.kind === 'piston') {
      const pist = buildSteamPiston(m, mats);
      root.add(pist.group);
      moverRefs.push({ def: m, mesh: pist.ramGroup, fullGroup: pist.group });
    } else if (m.kind === 'cannonCarriage') {
      const cc = buildCannonCarriageMover(m, mats);
      root.add(cc.group);
      moverRefs.push({
        def: m,
        mesh: cc.ramGroup,
        fullGroup: cc.group,
        updateCannonFx: cc.updateCannonFx,
      });
    } else if (m.kind === 'krakenTentacle') {
      const kt = buildKrakenTentacleMover(m, mats);
      root.add(kt.root);
      moverRefs.push({ def: m, mesh: kt.root, updateTentacle: kt.updateTentacle });
    } else if (m.kind === 'cuckooHammer') {
      const ch = buildCuckooHammerMover(m, mats);
      root.add(ch.group);
      moverRefs.push({
        def: m,
        mesh: ch.ramGroup,
        fullGroup: ch.group,
        updateCannonFx: ch.updateCuckooFx,
      });
    }
  }

  // 6b. Steampunk Steam Vent Geysers & Pirate Bilge Water Geysers
  if (course.steamVents && course.steamVents.length > 0) {
    for (const v of course.steamVents) {
      const sv = v.style === 'bilge' || isPirateShip ? buildBilgeGeyser(v, mats) : buildSteamVent(v, mats);
      root.add(sv.group);
      steamVentRefs.push(sv);
    }
  }

  // 6c. Steampunk Pneumatic Brass Tubes
  if (course.tubes && course.tubes.length > 0) {
    for (const tb of course.tubes) {
      const tr = buildPneumaticTube(tb, mats);
      root.add(tr.group);
      tubeRefs.push(tr);
    }
  }

  // 6c2. Steampunk Vertical 3D Loop-the-Loop Tracks
  if (course.loops && course.loops.length > 0) {
    for (const lp of course.loops) {
      const lr = buildVerticalLoopVisual(lp, mats);
      root.add(lr.group);
      loopRefs.push(lr);
    }
  }

  // 6d. Volcanic Fireball Hazards
  if (course.fireballs && course.fireballs.length > 0) {
    course.fireballs.forEach((fb, idx) => {
      const fbv = buildFireballVisual(fb, idx < 2);
      root.add(fbv.group);
      fireballRefs.push({ def: fb, vis: fbv });
    });
  }

  // 7. Scenery Props around the island (Pirate Cove & Steampunk Alley)
  const isNight =
    course.weather?.timeOfDay === 'moonlit' ||
    course.weather?.timeOfDay === 'moonlit_aloft' ||
    course.weather?.timeOfDay === 'moonlit_cabin' ||
    course.weather?.timeOfDay === 'tempest' ||
    course.weather?.timeOfDay === 'bilge_glow' ||
    course.weather?.timeOfDay === 'gaslight' ||
    course.weather?.timeOfDay === 'clockwork_night' ||
    isMountainDungeon;
  const maxFireLights = isMountainDungeon ? 6 : 2;
  let nightTorchLights = 0;
  let propSeed = course.id * 100;
  for (const s of course.scenery) {
    propSeed++;
    let prop;
    if (s.type === 'tree' || s.type === 'palm') {
      prop = createPalmTree(s.scale ?? 1, s.variant ?? propSeed);
    } else if (s.type === 'bush') {
      prop = createStylizedBush(s.scale ?? 1, propSeed);
    } else if (s.type === 'cannon') {
      prop = createPirateCannon(s.scale ?? 1, s.rot ?? 0);
    } else if (s.type === 'barrel') {
      prop = createBarrelCluster(s.scale ?? 1, propSeed);
    } else if (s.type === 'skullRock') {
      prop = createSkullRock(s.scale ?? 1, s.rot ?? 0);
    } else if (s.type === 'shipwreck') {
      prop = createShipwreckMast(s.scale ?? 1, s.rot ?? 0);
      steampunkAnimProps.push(prop);
    } else if (s.type === 'torch') {
      prop = createPirateTorch(s.scale ?? 1);
      if (isNight && nightTorchLights < maxFireLights) {
        const pt = new THREE.PointLight('#ff8c38', 2.4, 10.5, 1.6);
        pt.position.set(0, 1.65, 0);
        prop.add(pt);
        prop.userData.light = pt;
        nightTorchLights++;
      }
      torchProps.push({ prop, phase: propSeed * 1.3 });
    } else if (s.type === 'dungeonBrazier') {
      prop = createDungeonBrazier(s.scale ?? 1, propSeed);
      if (isNight && nightTorchLights < maxFireLights) {
        const pt = new THREE.PointLight('#ff842b', 3.4, 15.0, 1.5);
        pt.position.set(0, 1.25, 0);
        prop.add(pt);
        prop.userData.light = pt;
        nightTorchLights++;
      }
      torchProps.push({ prop, phase: propSeed * 1.3 });
    } else if (s.type === 'pineTree') {
      prop = createPineTree(s.scale ?? 1, propSeed);
    } else if (s.type === 'snowRock') {
      prop = createSnowRock(s.scale ?? 1, propSeed);
    } else if (s.type === 'lavaCrystal') {
      prop = createLavaCrystal(s.scale ?? 1, propSeed);
    } else if (s.type === 'stoneArch') {
      prop = createStoneArch(s.scale ?? 1);
    } else if (s.type === 'anchor') {
      prop = createShipAnchor(s.scale ?? 1, s.rot ?? 0);
    } else if (s.type === 'gaslamp') {
      prop = createGasLamp(s.scale ?? 1);
      if (isNight && nightTorchLights < 2) {
        const pt = new THREE.PointLight('#fbbf24', 2.2, 11.0, 1.6);
        pt.position.set(0, 2.85, 0);
        prop.add(pt);
        nightTorchLights++;
      }
      steampunkAnimProps.push(prop);
    } else if (s.type === 'smokestack') {
      prop = createSmokestack(s.scale ?? 1);
      steampunkAnimProps.push(prop);
    } else if (s.type === 'boiler') {
      prop = createSteamBoiler(s.scale ?? 1, s.rot ?? 0);
    } else if (s.type === 'giantGear') {
      prop = createGiantClockGear(s.scale ?? 1, s.rot ?? 0);
      steampunkAnimProps.push(prop);
    } else if (s.type === 'pipeArch') {
      prop = createCopperPipeArch(s.scale ?? 1);
    } else if (s.type === 'clockTower') {
      prop = createClockTower(s.scale ?? 1, s.rot ?? 0);
      steampunkAnimProps.push(prop);
    } else {
      prop = createStylizedRock(s.scale ?? 1, propSeed);
    }
    prop.position.set(s.x, s.y, s.z);
    root.add(prop);
  }

  // Per-frame diorama updater
  const update = (courseTime, realTime, ballPos, dt = 0.016, liveWind = null) => {
    const activeWind = liveWind || course.weather?.wind || null;
    const swellRoll = course.shipSwell ? evalShipSwell(course, courseTime).angleRad : 0;
    mats.water.uniforms.uTime.value = realTime;
    if (mats.moonlitOcean) {
      mats.moonlitOcean.uniforms.uTime.value = realTime;
    }
    if (mats.lava) {
      mats.lava.uniforms.uTime.value = realTime;
    }
    for (const bm of boostMeshes) {
      bm.material.map.offset.y = -(realTime * 1.45) % 1;
    }
    for (const cm of conveyorMeshes) {
      const reversed = Boolean(cm.def.reversibleId && openGateIdSet.has(cm.def.reversibleId));
      const [cx, cz] = cm.def.conveyorDir || [0, -1];
      const baseRot = Math.atan2(cx, -cz);
      cm.mesh.material.map.rotation = reversed ? baseRot + Math.PI : baseRot;
      const spd = (cm.def.conveyorSpeed || 4.2) * 0.32;
      cm.mesh.material.map.offset.y = -(realTime * spd) % 1;
      if (reversed) {
        cm.mesh.material.emissive.set('#059669');
        cm.mesh.material.emissiveIntensity = 0.45;
      } else {
        cm.mesh.material.emissive.set('#000000');
        cm.mesh.material.emissiveIntensity = 0;
      }
    }

    // Smoothly expose invisible aether walls when Light Ball is glowing (or flash on bump)
    for (const [, hw] of hiddenWallRefs) {
      const ud = hw.userData;
      if (ud.smashed) {
        hw.visible = false;
        continue;
      }
      if (ud.bumpFlash > 0.001) {
        ud.bumpFlash = Math.max(0, ud.bumpFlash - dt * 1.1);
      }
      const pulse = 0.88 + Math.sin(realTime * 4.2) * 0.12;
      const targetVis = Math.max(lightBallStrength, ud.bumpFlash);
      ud.currentOpacity += (targetVis - ud.currentOpacity) * Math.min(1, dt * 10);
      if (ud.currentOpacity > 0.015) {
        hw.visible = true;
        ud.panelMat.opacity = ud.currentOpacity * 0.36 * pulse;
        ud.frameMat.opacity = ud.currentOpacity * 0.92;
      } else {
        hw.visible = false;
      }
    }

    // Animate Steampunk steam vents
    for (const sv of steamVentRefs) {
      const isOff = sv.def.offGateId && openGateIdSet.has(sv.def.offGateId);
      if (isOff) {
        sv.warnMat.emissiveIntensity = 0;
        for (const r of sv.rings) r.mat.opacity = 0;
        continue;
      }
      const st = evalSteamVentState(sv.def, courseTime);
      if (st.state === 'warning') {
        sv.warnMat.emissiveIntensity = 0.6 + st.intensity * 1.4;
        for (const r of sv.rings) r.mat.opacity = 0;
      } else if (st.state === 'erupting') {
        sv.warnMat.emissiveIntensity = 2.0;
        for (const r of sv.rings) {
          const cycle = (realTime * 2.4 + r.offset) % 1;
          r.mesh.position.y = 0.12 + cycle * 1.85;
          r.mesh.scale.setScalar(0.55 + cycle * 1.25);
          r.mat.opacity = (1 - cycle) * 0.65 * st.intensity;
        }
      } else {
        sv.warnMat.emissiveIntensity = 0.12;
        for (const r of sv.rings) r.mat.opacity = 0;
      }
    }

    // Animate Steampunk pneumatic tube vortex rings, hidden tunnel reveals & gated iris hatches
    for (const tr of tubeRefs) {
      const unlocked = !tr.def.requiresGateId || openGateIdSet.has(tr.def.requiresGateId);
      if (tr.hatchLid) {
        tr.hatchLid.visible = !unlocked;
      }
      if (tr.isHidden) {
        const reveal = Math.max(0.16, lightBallStrength);
        tr.ringMat.opacity = reveal;
        tr.ringMat.emissiveIntensity = unlocked ? 0.15 + lightBallStrength * 1.45 : 0.05;
        if (tr.hiddenArcMesh && tr.hiddenArcMat) {
          const showArc = lightBallStrength > 0.03;
          tr.hiddenArcMesh.visible = showArc;
          tr.hiddenArcMat.opacity = lightBallStrength * (0.45 + Math.sin(realTime * 5.2) * 0.15);
        }
      }
      tr.inSpinRing.visible = unlocked;
      if (unlocked) {
        const baseRingY = tr.isHidden ? 0.14 : 0.3;
        tr.inSpinRing.position.y = baseRingY + Math.sin(realTime * 4.5) * 0.05;
        tr.inSpinRing.scale.setScalar(0.92 + Math.sin(realTime * 4.5) * 0.1);
      }
    }
    for (const sp of steampunkAnimProps) {
      sp.userData.update?.(realTime, activeWind);
    }

    // Animate Grand Clocktower exposed interlocking gears, master dial hands & decorative belfry bells
    const fullClockActive = clockActiveParts >= 18;
    if (clockFinaleTimer > 0) {
      clockFinaleTimer = Math.min(4.0, clockFinaleTimer + dt);
    }
    const cascadeU = fullClockActive
      ? clockFinaleTimer > 0
        ? clockFinaleTimer
        : 4.0
      : 0;
    for (const cg of clockAnimGears) {
      const req = cg.minParts ?? 17;
      let spdMul = fullClockActive ? 1.65 : clockActiveParts >= req ? 1.0 : 0.0;
      if (fullClockActive && cascadeU < 1.65 && (cg.minParts ?? 0) >= 18) {
        spdMul = cascadeU > 1.2 ? ((cascadeU - 1.2) / 0.45) * 1.65 : 0;
      }
      if (spdMul > 0) {
        cg.angle = (cg.angle ?? 0) + dt * cg.omega * spdMul;
        cg.mesh.rotation[cg.axis] = cg.angle;
      }
    }
    if (grandClockCtrl) {
      const t12Active = fullClockActive && cascadeU >= 0.05;
      const t3Active = fullClockActive && cascadeU >= 0.6;
      const t4Active = fullClockActive && cascadeU >= 1.2;

      if (grandClockCtrl.tierConduitMats) {
        const [m12, m23, m34] = grandClockCtrl.tierConduitMats;
        m12.emissiveIntensity += ((t12Active ? 1.85 : 0.85) - m12.emissiveIntensity) * Math.min(1, dt * 6);
        m23.emissiveIntensity += ((t3Active ? 1.85 : 0.72) - m23.emissiveIntensity) * Math.min(1, dt * 6);
        m34.emissiveIntensity += ((t4Active ? 1.95 : 0.25) - m34.emissiveIntensity) * Math.min(1, dt * 6);
      }
      if (grandClockCtrl.dialMat) {
        const targetFloorDial = t3Active ? 0.82 : 0.12;
        grandClockCtrl.dialMat.emissiveIntensity +=
          (targetFloorDial - grandClockCtrl.dialMat.emissiveIntensity) * Math.min(1, dt * 4.5);
      }
      if (grandClockCtrl.zone6Mats) {
        for (const jm of grandClockCtrl.zone6Mats) {
          jm.emissiveIntensity += ((t4Active ? 1.75 : 0.14) - jm.emissiveIntensity) * Math.min(1, dt * 6);
        }
      }
      if (grandClockCtrl.belfryLight) {
        const targetLight = t4Active ? 7.0 : 3.4;
        grandClockCtrl.belfryLight.intensity +=
          (targetLight - grandClockCtrl.belfryLight.intensity) * Math.min(1, dt * 5);
      }

      const targetDialGlow = t4Active ? 1.45 : 0.28;
      grandClockCtrl.masterDialMat.emissiveIntensity +=
        (targetDialGlow - grandClockCtrl.masterDialMat.emissiveIntensity) * Math.min(1, dt * 5);

      if (fullClockActive && cascadeU >= 1.2 && cascadeU < 1.9) {
        // Snap hands crisply from 11:59 (0.06 / 0.14) onto 12:00 Midnight (0 / 0)!
        grandClockCtrl.hourPivot.rotation.z += (0 - grandClockCtrl.hourPivot.rotation.z) * Math.min(1, dt * 14);
        grandClockCtrl.minutePivot.rotation.z += (0 - grandClockCtrl.minutePivot.rotation.z) * Math.min(1, dt * 14);
      } else {
        const handsCanSweep = fullClockActive && cascadeU >= 1.9;
        clockHandsActiveSpin += ((handsCanSweep ? 1 : 0) - clockHandsActiveSpin) * Math.min(1, dt * 3.5);
        if (clockHandsActiveSpin > 0.002) {
          grandClockCtrl.minutePivot.rotation.z -= dt * 1.45 * clockHandsActiveSpin;
          grandClockCtrl.hourPivot.rotation.z -= dt * 0.22 * clockHandsActiveSpin;
        }
      }
    }
    for (const bb of clockBelfryBells) {
      const bellsLive = fullClockActive && cascadeU >= 1.2;
      const bellAmp = bellsLive ? 0.34 : 0.09;
      const bellSpd = bellsLive ? 3.2 : 1.6;
      bb.pivot.rotation.z = Math.sin(realTime * bellSpd + bb.phase) * bellAmp;
    }

    // Sway haunted ship ghostly lanterns, pirate galleon, grandfather clock & mountain dungeon environments
    pirateShipEnv?.update(realTime, activeWind, swellRoll);
    grandfatherClockEnv?.update(realTime, dt);
    mountainEnv?.update(realTime);
    for (const lr of loopRefs) {
      lr.update(realTime, dt);
    }
    for (const fb of fireballRefs) {
      const st = evalFireballState(fb.def, courseTime);
      fb.vis.update(st, realTime);
    }
    for (const hp of hydraulicPadRefs) {
      const liftGateId = hp.surf.hydraulicLift.activateGateId;
      const isLiftActive = !liftGateId || openGateIdSet.has(liftGateId);
      const activatedAt = liftGateId && openGateTimes.has(liftGateId) ? openGateTimes.get(liftGateId) : 0;
      hp.vis.update(courseTime, isLiftActive, activatedAt);
    }
    mainCupChute?.update(realTime, dt);
    shortcutCupChute?.update(realTime, dt);
    mainArrivalChute?.update?.(realTime, dt);
    shortcutArrivalChute?.update?.(realTime, dt);
    if (shortcutCupVis && course.shortcutCup) {
      const scUnlocked =
        !course.shortcutCup.requiresGateId || openGateIdSet.has(course.shortcutCup.requiresGateId);
      shortcutCupVis.update(realTime, ballPos, activeWind, scUnlocked);
    }
    for (const gl of ghostLanterns) {
      gl.pivot.rotation.z = Math.sin(realTime * 1.9 + gl.phase) * 0.12;
      gl.pivot.rotation.x = Math.cos(realTime * 1.5 + gl.phase) * 0.08;
    }

    // Animate falling haunted ship wreckage dropping from the rafters
    for (let i = 0; i < fallingRefs.length; i++) {
      const fr = fallingRefs[i];
      if (fr.state === 'falling') {
        fr.dropElapsed += dt;
        const dur = 0.42;
        const u = Math.min(1, fr.dropElapsed / dur);
        // Accelerating gravity fall
        const dropHeight = (1 - u * u) * 9.5;
        fr.mesh.position.y = fr.baseY + dropHeight;
        fr.shadowDisc.visible = true;
        fr.shadowDisc.scale.setScalar(0.35 + u * 0.7);
        fr.shadowMat.opacity = 0.18 + u * 0.48;

        if (u >= 1) {
          fr.state = 'landed';
          fr.mesh.position.y = fr.baseY;
          fr.shadowDisc.visible = false;
          fr.squash = 1.0;
          const cb = fr.onLanded;
          fr.onLanded = null;
          cb?.(i);
        }
      } else if (fr.state === 'landed' && fr.squash > 0.001) {
        fr.squash *= 0.82;
        const s = fr.squash;
        fr.mesh.scale.set(1 + s * 0.22, 1 - s * 0.18, 1 + s * 0.22);
        if (fr.squash <= 0.002) {
          fr.squash = 0;
          fr.mesh.scale.set(1, 1, 1);
        }
      }
    }

    // Animate moving pirate mechanisms in exact sync with physics courseTime
    for (let mi = 0; mi < moverRefs.length; mi++) {
      const mr = moverRefs[mi];
      if (mr.smashed) continue;
      const isOffByGate = Boolean(mr.def.offGateId && openGateIdSet.has(mr.def.offGateId));
      const hasActivate = Boolean(mr.def.activateGateId);
      const isActivated = !hasActivate || openGateIdSet.has(mr.def.activateGateId);
      const moverTime =
        hasActivate && isActivated && openGateTimes.has(mr.def.activateGateId)
          ? Math.max(0, courseTime - openGateTimes.get(mr.def.activateGateId))
          : courseTime;
      const isFrozen = frozenMoverSet.has(mi) || isOffByGate;
      if (
        (isOffByGate || (hasActivate && !isActivated)) &&
        (mr.def.kind === 'piston' || mr.def.kind === 'cannonCarriage' || mr.def.kind === 'cuckooHammer')
      ) {
        mr.mesh.position.set(mr.def.x, mr.def.y, mr.def.z);
        mr.updateCannonFx?.(0, false, realTime);
        continue;
      }
      const isCrystalRetracted = Boolean(mr.def.crystalColor && activeCrystalState === mr.def.crystalColor);

      if (mr.def.kind === 'gate') {
        const st = isFrozen ? { cx: mr.mesh.position.x, cz: mr.mesh.position.z } : evalMoverState(mr.def, moverTime);
        const targetY = isCrystalRetracted || isFrozen ? mr.def.y - mr.def.h - 0.12 : mr.def.y;
        const curY = mr.mesh.position.y + (targetY - mr.mesh.position.y) * Math.min(1, dt * 10);
        mr.mesh.position.set(st.cx, curY, st.cz);
      } else if (mr.def.kind === 'turnstile') {
        if (hasActivate && !isActivated) {
          mr.mesh.rotation.y = -(mr.def.dormantAngle ?? 0);
        } else if (!isFrozen) {
          const st = evalMoverState(mr.def, moverTime);
          mr.mesh.rotation.y = -st.angle;
        } else if (frozenMoverTargetAngles.has(mi)) {
          const targetY = -frozenMoverTargetAngles.get(mi);
          mr.mesh.rotation.y += (targetY - mr.mesh.rotation.y) * Math.min(1, dt * 10);
        }
      } else if (mr.def.kind === 'escapement') {
        const st =
          hasActivate && !isActivated
            ? { angle: mr.def.dormantAngle ?? 0, stepCount: 0 }
            : isFrozen
            ? { angle: frozenMoverTargetAngles.get(mi) ?? 0, stepCount: 0 }
            : evalMoverState(mr.def, moverTime);
        mr.updateEscapement?.(st, isFrozen || (hasActivate && !isActivated));
      } else if (mr.def.kind === 'windmill' || mr.def.kind === 'shipWheel') {
        if (hasActivate && !isActivated) {
          mr.mesh.rotation.z = mr.def.phase ?? 0;
        } else if (!isFrozen) {
          const st = evalMoverState(mr.def, moverTime);
          mr.mesh.rotation.z = st.angle;
        }
      } else if (mr.def.kind === 'pendulum') {
        if (isFrozen || (hasActivate && !isActivated)) {
          // Lock pendulum raised cleanly to the side out of the ball's path!
          const targetAngle = (mr.def.maxAngle ?? 0.84) * 1.08;
          const targetZ = mr.axis === 'z' ? -targetAngle : targetAngle;
          mr.mesh.rotation.z += (targetZ - mr.mesh.rotation.z) * Math.min(1, dt * 6);
        } else {
          const st = evalMoverState(mr.def, moverTime);
          mr.mesh.rotation.z = mr.axis === 'z' ? -st.theta : st.theta;
        }
      } else if (mr.def.kind === 'gear') {
        if (!isFrozen) {
          const isStarted = !mr.def.activateGateId || openGateIdSet.has(mr.def.activateGateId);
          if (mr.def.activateGateId) {
            mr.spinScale += ((isStarted ? 1 : 0) - mr.spinScale) * Math.min(1, dt * 3.5);
            mr.curAngle += dt * (mr.def.omega ?? 2.4) * mr.spinScale;
            mr.mesh.rotation.y = mr.curAngle;
          } else {
            const st = evalMoverState(mr.def, moverTime);
            mr.mesh.rotation.y = st.angle;
          }
        }
      } else if (mr.def.kind === 'piston' || mr.def.kind === 'cannonCarriage' || mr.def.kind === 'cuckooHammer') {
        if (!isFrozen) {
          const st = evalMoverState(mr.def, moverTime);
          mr.mesh.position.set(st.cx, mr.def.y, st.cz);
          mr.updateCannonFx?.(st.ext, st.punching, realTime);
        } else {
          mr.updateCannonFx?.(0, false, realTime);
        }
      } else if (mr.def.kind === 'krakenTentacle') {
        const st = isFrozen ? { theta: 0 } : evalMoverState(mr.def, moverTime);
        mr.updateTentacle?.(st.theta ?? 0, isFrozen, realTime, dt);
      }
    }

    // Animate Zelda puzzle props, barriers & rune lines
    puzzleVis.update(realTime, dt);

    // Animate playable loot chests
    for (const ch of chestRefs) {
      if (ch) {
        ch.userData.update(realTime, dt);
      }
    }

    // Animate collectible mystery gems
    for (const g of gemRefs) {
      g.userData.update(realTime, dt);
    }

    // Animate hidden cup reveal pop-in
    if (cupRevealed && cupRevealAnim < 1) {
      cupRevealAnim = Math.min(1, cupRevealAnim + dt / 0.65);
      const u = cupRevealAnim;
      // Smooth ease-out-back curve for crisp magical reveal
      const c1 = 1.70158;
      const c3 = c1 + 1;
      const pop = 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2);
      rimRing.scale.setScalar(Math.max(0.01, pop));
      flagRevealGroup.position.y = cup.y - (1 - Math.min(1, pop)) * 2.5;
      flagRevealGroup.scale.setScalar(Math.max(0.01, Math.min(1, u * 1.4)));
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
    if (cupRevealed) {
      const dist = Math.hypot(ballPos.x - cup.x, ballPos.z - cup.z);
      flag.userData.update(realTime, dist, activeWind);
    }
  };

  const collectGem = (index) => {
    if (gemRefs[index]) {
      gemRefs[index].userData.collect();
    }
  };

  const revealCup = () => {
    if (cupRevealed) return;
    cupRevealed = true;
    cupRevealAnim = 0;
    if (cupCover) {
      cupCover.visible = false;
    }
    cupGroup.visible = true;
    rimRing.scale.setScalar(0.01);
    flagRevealGroup.position.y = cup.y - 2.5;
    flagRevealGroup.scale.setScalar(0.01);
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

  const dropChest = (index) => {
    if (chestRefs[index]) {
      chestRefs[index].userData.dropIn();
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

  const dropFallingObstacle = (index, onLanded) => {
    const fr = fallingRefs[index];
    if (!fr || fr.state !== 'hidden') return false;
    fr.state = 'falling';
    fr.dropElapsed = 0;
    fr.onLanded = onLanded;
    fr.mesh.visible = true;
    fr.mesh.position.y = fr.baseY + 9.5;
    fr.shadowDisc.visible = true;
    return true;
  };

  const smashFallingObstacle = (index) => {
    const fr = fallingRefs[index];
    if (fr) {
      fr.state = 'smashed';
      fr.mesh.visible = false;
      fr.shadowDisc.visible = false;
    }
  };

  const freezeMover = (index, targetAngle = null) => {
    frozenMoverSet.add(index);
    if (targetAngle !== null) {
      frozenMoverTargetAngles.set(index, targetAngle);
    }
  };

  const setLightBallActive = (activeOrStrength) => {
    lightBallStrength =
      typeof activeOrStrength === 'number'
        ? Math.max(0, Math.min(1, activeOrStrength))
        : activeOrStrength
        ? 1
        : 0;
    puzzleVis.setLightBallActive?.(lightBallStrength);
  };

  const flashHiddenWall = (wallIdx) => {
    const hw = hiddenWallRefs.get(wallIdx);
    if (hw && hw.userData && !hw.userData.smashed) {
      hw.userData.bumpFlash = 1.0;
    }
  };

  const smashHiddenWall = (wallIdx) => {
    const hw = hiddenWallRefs.get(wallIdx);
    if (hw && hw.userData) {
      hw.userData.smashed = true;
      hw.visible = false;
    }
  };

  const setOpenGates = (gateIds, courseTime = 0) => {
    const nextSet = new Set(gateIds || []);
    for (const id of Array.from(openGateIdSet)) {
      if (!nextSet.has(id)) {
        openGateIdSet.delete(id);
        openGateTimes.delete(id);
      }
    }
    for (const id of nextSet) {
      if (!openGateIdSet.has(id)) {
        openGateIdSet.add(id);
        openGateTimes.set(id, courseTime);
      }
    }
  };

  const setCrystalState = (state) => {
    activeCrystalState = state;
    puzzleVis.setCrystalState(state);
  };

  const syncPirates = (pirateStates, realTime, dt = 0.016) => {
    if (!pirateStates) return;
    for (let i = 0; i < pirateRefs.length; i++) {
      const mesh = pirateRefs[i];
      const st = pirateStates[i];
      if (mesh && st) {
        mesh.userData.sync(st, realTime, dt);
      }
    }
  };

  /** Sync diorama chests, gems, cup, bumpers, movers, and puzzles to a GolfPhysics instance (VS Mode per-user state) */
  const syncFromPhysics = (phys) => {
    if (!phys) return;
    for (let i = 0; i < chestRefs.length; i++) {
      const ch = chestRefs[i];
      if (!ch) continue;
      const hidden = phys.hiddenChests.has(i);
      ch.visible = !hidden;
      if (!hidden) {
        ch.userData.setOpened(phys.openedChests.has(i), true);
      }
    }
    for (let i = 0; i < gemRefs.length; i++) {
      const g = gemRefs[i];
      if (!g) continue;
      const collected = phys.collectedGems.has(i);
      if (g.userData?.setCollected) {
        g.userData.setCollected(collected);
      } else {
        g.visible = !collected;
      }
    }
    cupRevealed = Boolean(phys.cupRevealed);
    if (cupCover) cupCover.visible = !cupRevealed;
    cupGroup.visible = cupRevealed;
    if (cupRevealed) {
      rimRing.scale.setScalar(1);
      flagRevealGroup.position.y = cup.y;
      flagRevealGroup.scale.setScalar(1);
    }
    for (let i = 0; i < bumperMeshes.length; i++) {
      if (bumperMeshes[i]) {
        bumperMeshes[i].visible = !phys.destroyedBumpers.has(i);
      }
    }
    for (let i = 0; i < moverRefs.length; i++) {
      if (moverRefs[i]) {
        const smashed = phys.destroyedMovers.has(i);
        moverRefs[i].smashed = smashed;
        moverRefs[i].mesh.visible = !smashed;
      }
    }
    frozenMoverSet.clear();
    frozenMoverTargetAngles.clear();
    for (const idx of phys.frozenMovers) {
      frozenMoverSet.add(idx);
      if (phys.frozenMoverAngles.has(idx)) {
        frozenMoverTargetAngles.set(idx, phys.frozenMoverAngles.get(idx));
      }
    }
    for (const [wi, hw] of hiddenWallRefs) {
      if (hw?.userData) {
        hw.userData.smashed = Boolean(phys.destroyedWalls?.has(wi));
        if (hw.userData.smashed) hw.visible = false;
      }
    }
    activeCrystalState = phys.crystalState || 'blue';
    setOpenGates(phys.openGates, phys.courseTime || 0);
    if (phys.gateOpenTimes) {
      for (const [gid, t] of phys.gateOpenTimes) {
        if (openGateIdSet.has(gid)) {
          openGateTimes.set(gid, t);
        }
      }
    }
    puzzleVis.syncFromPhysics(phys);
  };

  const triggerCupChute = ({ viaShortcut = false, overPar = false } = {}) => {
    if (viaShortcut && shortcutCupChute) {
      shortcutCupChute.triggerIris('open');
      return shortcutCupChute.exitCurve;
    }
    if (mainCupChute) {
      if (overPar && mainCupChute.scupperCurve) {
        mainCupChute.triggerIris('reject');
        return mainCupChute.scupperCurve;
      }
      mainCupChute.triggerIris('open');
      return mainCupChute.exitCurve;
    }
    return null;
  };

  const getArrivalChuteCurve = ({ viaShortcut = false } = {}) => {
    if (viaShortcut && shortcutArrivalChute) {
      shortcutArrivalChute.triggerArrival?.();
      return shortcutArrivalChute.arrivalCurve;
    }
    if (mainArrivalChute) {
      mainArrivalChute.triggerArrival?.();
      return mainArrivalChute.arrivalCurve;
    }
    return null;
  };

  const triggerLoopApex = (loopIdx) => {
    loopRefs[loopIdx]?.triggerApex?.();
  };

  const setClockActivation = (activeParts, opts = {}) => {
    clockActiveParts = Math.max(0, Math.min(18, activeParts));
    grandfatherClockEnv?.setActiveParts?.(clockActiveParts, opts);
    mainCupChute?.setPowered?.(clockActiveParts >= (course.id || 1));
    if (grandClockCtrl && clockActiveParts >= 18 && opts.justActivated && clockFinaleTimer === 0) {
      clockFinaleTimer = 0.001;
    }
  };

  return {
    root,
    update,
    pulseBumper,
    openChest,
    dropChest,
    collectGem,
    revealCup,
    smashBumper,
    smashMover,
    dropFallingObstacle,
    smashFallingObstacle,
    freezeMover,
    setCrystalState,
    setLightBallActive,
    flashHiddenWall,
    smashHiddenWall,
    setOpenGates,
    syncPirates,
    syncFromPhysics,
    triggerCupChute,
    getArrivalChuteCurve,
    triggerLoopApex,
    setClockActivation,
    puzzleVis,
  };
}
