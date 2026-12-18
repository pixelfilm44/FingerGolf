import * as THREE from 'three';
import { createRng } from './proceduralArt.js';

/**
 * Procedural 3D Mountain Peak, Firelit Dungeons & Center of the Earth Environment Builder
 * Powers Realm III ("Frostpeak Depths"):
 *   - Zone 1 (Holes 1–3):   snowPeak      — Alpine snow-capped mountain summit & cavern portal
 *   - Zone 2 (Holes 4–6):   iceCavern     — Frosted subterranean ice vaults lit by warm wall sconces
 *   - Zone 3 (Holes 7–10):  torchDungeon  — Medieval stone dungeons lit by flickering torchlight & braziers
 *   - Zone 4 (Holes 11–13): obsidianCrypt — Deep volcanic catacombs over glowing magma fissures
 *   - Zone 5 (Holes 14–16): magmaCaverns  — Basalt bridges above a churning lava sea & lava waterfalls
 *   - Zone 6 (Holes 17–18): earthCore     — Center of the Earth surrounded by lava, fireballs & core rings
 */

function makeFlameCluster(scale = 1, seed = 1) {
  const g = new THREE.Group();
  const outer = new THREE.Mesh(
    new THREE.ConeGeometry(0.18 * scale, 0.48 * scale, 7),
    new THREE.MeshBasicMaterial({ color: '#ff6b1a', transparent: true, opacity: 0.92 })
  );
  outer.position.y = 0.22 * scale;
  g.add(outer);

  const inner = new THREE.Mesh(
    new THREE.ConeGeometry(0.1 * scale, 0.32 * scale, 6),
    new THREE.MeshBasicMaterial({ color: '#fef08a' })
  );
  inner.position.y = 0.17 * scale;
  g.add(inner);

  return { group: g, outer, inner, phase: seed * 1.7 };
}

function makeTorchSconce(x, y, z, rotY, addLight = true, lightColor = '#ff842b', lightIntensity = 3.6, lightDist = 17, seed = 1) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  group.rotation.y = rotY;

  const ironMat = new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.52, metalness: 0.78 });
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.28), ironMat);
  bracket.position.set(0, 0, 0.14);
  group.add(bracket);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.04, 0.56, 7), ironMat);
  shaft.position.set(0, 0.24, 0.26);
  shaft.rotation.x = 0.22;
  group.add(shaft);

  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.09, 0.14, 8), ironMat);
  bowl.position.set(0, 0.52, 0.32);
  group.add(bowl);

  const flame = makeFlameCluster(0.95, seed);
  flame.group.position.set(0, 0.56, 0.32);
  group.add(flame.group);

  let light = null;
  if (addLight) {
    light = new THREE.PointLight(lightColor, lightIntensity, lightDist, 1.45);
    light.position.set(0, 0.85, 0.45);
    group.add(light);
  }

  return { group, flame, light, baseIntensity: lightIntensity };
}

/** Build the dramatic cutaway environment surrounding each Frostpeak Depths chamber */
export function buildMountainDungeonEnvironment(course, mats) {
  const group = new THREE.Group();
  const zone = course.mountainDungeon?.zone || 'snowPeak';
  const isl = course.island || { cx: 0, cz: 0, rx: 6, rz: 8, baseY: -0.22 };
  const rng = createRng(course.id * 97 + 17);

  const animTorches = [];
  const animLavaFalls = [];
  const animCoreRings = [];

  const spanX = Math.max(7.2, isl.rx + 2.4);
  const spanZ = Math.max(9.0, isl.rz + 2.4);
  const minX = isl.cx - spanX;
  const maxX = isl.cx + spanX;
  const minZ = isl.cz - spanZ;
  const maxZ = isl.cz + spanZ;
  const baseY = isl.baseY ?? -0.25;

  // Under-course mountain / dungeon pedestal base
  if (zone === 'snowPeak') {
    const rockMat = new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.92, flatShading: true });
    const snowMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.72, flatShading: true });

    const peakBase = new THREE.Mesh(
      new THREE.CylinderGeometry(Math.max(isl.rx, isl.rz) * 1.15, Math.max(isl.rx, isl.rz) * 1.75, 7.5, 10),
      rockMat
    );
    peakBase.position.set(isl.cx, baseY - 3.8, isl.cz);
    peakBase.scale.set(isl.rx / Math.max(isl.rx, isl.rz), 1, isl.rz / Math.max(isl.rx, isl.rz));
    peakBase.receiveShadow = true;
    group.add(peakBase);

    const snowCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(Math.max(isl.rx, isl.rz) * 1.17, Math.max(isl.rx, isl.rz) * 1.24, 0.75, 10),
      snowMat
    );
    snowCollar.position.set(isl.cx, baseY - 0.35, isl.cz);
    snowCollar.scale.set(isl.rx / Math.max(isl.rx, isl.rz), 1, isl.rz / Math.max(isl.rx, isl.rz));
    group.add(snowCollar);

    // Ring of distant alpine snow-capped peaks around the horizon (keeping +Z camera side low/open)
    for (let i = 0; i < 12; i++) {
      const ang = Math.PI * 0.75 + (i / 11) * Math.PI * 1.5;
      const dist = 24 + rng() * 14;
      const h = 10 + rng() * 12;
      const r = 4.5 + rng() * 3.5;
      const px = isl.cx + Math.cos(ang) * dist;
      const pz = isl.cz + Math.sin(ang) * dist;
      const mtn = new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), rockMat);
      mtn.position.set(px, baseY - 2 + h * 0.42, pz);
      mtn.rotation.y = rng() * Math.PI;
      group.add(mtn);

      const cap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.48, h * 0.46, 6), snowMat);
      cap.position.set(px, baseY - 2 + h * 0.71, pz);
      cap.rotation.y = mtn.rotation.y;
      group.add(cap);
    }

    // Hole 3 Mountain Cavern Entrance Portal behind the cup
    if (course.id === 3) {
      const portalGroup = new THREE.Group();
      portalGroup.position.set(course.cup.x, course.cup.y, course.cup.z - 1.35);
      const stoneMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.88, flatShading: true });
      for (const sx of [-1.25, 1.25]) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.75, 2.8, 0.9), stoneMat);
        pil.position.set(sx, 1.3, 0);
        pil.castShadow = true;
        portalGroup.add(pil);
      }
      const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.75, 1.05), stoneMat);
      lintel.position.set(0, 2.85, 0);
      lintel.castShadow = true;
      portalGroup.add(lintel);

      const voidArch = new THREE.Mesh(
        new THREE.BoxGeometry(1.75, 2.3, 0.45),
        new THREE.MeshBasicMaterial({ color: '#090d16' })
      );
      voidArch.position.set(0, 1.15, -0.15);
      portalGroup.add(voidArch);

      const sL = makeTorchSconce(-0.92, 1.75, 0.48, 0, true, '#ff8c38', 3.2, 12, 31);
      const sR = makeTorchSconce(0.92, 1.75, 0.48, 0, true, '#ff8c38', 3.2, 12, 37);
      portalGroup.add(sL.group, sR.group);
      animTorches.push(sL, sR);
      group.add(portalGroup);
    }
  } else {
    // Subterranean cutaway stone/ice/obsidian floor + back (-Z) and side (-X/+X) walls (front +Z left open for camera!)
    const isIce = zone === 'iceCavern';
    const isTorch = zone === 'torchDungeon';
    const isObsidian = zone === 'obsidianCrypt';
    const isMagma = zone === 'magmaCaverns' || zone === 'earthCore';

    const wallMat = isIce
      ? new THREE.MeshStandardMaterial({ color: '#1e3a5f', roughness: 0.72, flatShading: true })
      : isTorch
      ? mats.dungeonWall || new THREE.MeshStandardMaterial({ color: '#3b3532', roughness: 0.86 })
      : new THREE.MeshStandardMaterial({ color: '#1f1615', roughness: 0.82, flatShading: true });

    const trimMat = isIce
      ? new THREE.MeshStandardMaterial({ color: '#7dd3fc', roughness: 0.25, metalness: 0.15, transparent: true, opacity: 0.82 })
      : mats.dungeonWallCap || new THREE.MeshStandardMaterial({ color: '#44403c', roughness: 0.65 });

    // Under-platform rock plinth
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(isl.rx * 1.9, 1.6, isl.rz * 1.9),
      wallMat
    );
    plinth.position.set(isl.cx, baseY - 0.85, isl.cz);
    plinth.receiveShadow = true;
    group.add(plinth);

    // Pit floor or Lava Sea below
    if (isMagma) {
      const lavaSea = new THREE.Mesh(new THREE.PlaneGeometry(86, 86, 40, 40), mats.lava);
      lavaSea.rotation.x = -Math.PI / 2;
      lavaSea.position.set(isl.cx, baseY - 1.65, isl.cz);
      group.add(lavaSea);

      // Warm upward lava glow lights
      const lavaGlow1 = new THREE.PointLight('#ff5500', 4.2, 34, 1.3);
      lavaGlow1.position.set(isl.cx - 4, baseY - 0.2, isl.cz - 3);
      const lavaGlow2 = new THREE.PointLight('#ff6b1a', 4.2, 34, 1.3);
      lavaGlow2.position.set(isl.cx + 4, baseY - 0.2, isl.cz + 2);
      group.add(lavaGlow1, lavaGlow2);
    } else if (isObsidian) {
      const chasmFloor = new THREE.Mesh(
        new THREE.PlaneGeometry(60, 60),
        new THREE.MeshStandardMaterial({ color: '#140805', roughness: 0.92 })
      );
      chasmFloor.rotation.x = -Math.PI / 2;
      chasmFloor.position.set(isl.cx, baseY - 2.1, isl.cz);
      group.add(chasmFloor);

      // Glowing magma fissures across the crypt floor below
      const crackMat = new THREE.MeshBasicMaterial({ color: '#f97316' });
      for (let c = 0; c < 6; c++) {
        const crack = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 16), crackMat);
        crack.rotation.x = -Math.PI / 2;
        crack.rotation.z = (c * 0.55) - 1.2;
        crack.position.set(isl.cx + (c - 2.5) * 3.2, baseY - 2.05, isl.cz - 1.5);
        group.add(crack);
      }
    } else {
      const pitFloor = new THREE.Mesh(
        new THREE.PlaneGeometry(56, 56),
        new THREE.MeshStandardMaterial({ color: isIce ? '#08182b' : '#120c09', roughness: 0.94 })
      );
      pitFloor.rotation.x = -Math.PI / 2;
      pitFloor.position.set(isl.cx, baseY - 2.2, isl.cz);
      group.add(pitFloor);
    }

    // Back wall (-Z) & Left/Right cutaway walls (-X, +X) — +Z front is open for clean camera sightlines!
    const wallH = 6.2;
    const backW = spanX * 2 + 2.4;
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(backW, wallH, 1.2), wallMat);
    backWall.position.set(isl.cx, baseY + wallH * 0.5 - 1.8, minZ - 0.6);
    backWall.receiveShadow = true;
    group.add(backWall);

    const sideD = spanZ * 2 + 0.6;
    for (const side of [-1, 1]) {
      const sx = isl.cx + side * (spanX + 0.6);
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(1.2, wallH, sideD), wallMat);
      sideWall.position.set(sx, baseY + wallH * 0.5 - 1.8, isl.cz);
      sideWall.receiveShadow = true;
      group.add(sideWall);

      // Buttress pillars & glowing sconces along side walls
      const pillarCount = 3;
      for (let pi = 0; pi < pillarCount; pi++) {
        const pz = minZ + 2.2 + (pi / Math.max(1, pillarCount - 1)) * (sideD - 4.4);
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.65, wallH + 0.5, 0.72), trimMat);
        pil.position.set(sx - side * 0.55, baseY + wallH * 0.5 - 1.7, pz);
        pil.castShadow = true;
        group.add(pil);

        // Place real flickering PointLight torches on key pillars (4–6 total lights per dungeon)
        if (pi !== 1 || isTorch || isObsidian) {
          const torch = makeTorchSconce(
            sx - side * 0.92,
            baseY + 2.05,
            pz,
            side > 0 ? -Math.PI / 2 : Math.PI / 2,
            animTorches.length < 5,
            isMagma ? '#ff6b1a' : '#ff8c32',
            isIce ? 3.4 : isTorch ? 4.2 : 3.6,
            18,
            course.id * 13 + pi * 5 + (side > 0 ? 1 : 0)
          );
          group.add(torch.group);
          animTorches.push(torch);
        }
      }
    }

    // Back wall buttresses & central firelight torches
    for (const bxFrac of [-0.55, 0, 0.55]) {
      const bx = isl.cx + bxFrac * spanX;
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.75, wallH + 0.5, 0.65), trimMat);
      pil.position.set(bx, baseY + wallH * 0.5 - 1.7, minZ + 0.1);
      group.add(pil);
      if (bxFrac === 0 || isTorch) {
        const torch = makeTorchSconce(
          bx,
          baseY + 2.25,
          minZ + 0.45,
          0,
          animTorches.length < 6,
          isMagma ? '#ff6b1a' : '#ff8c32',
          4.0,
          18,
          course.id * 19 + Math.round(bxFrac * 10)
        );
        group.add(torch.group);
        animTorches.push(torch);
      }
    }

    // Zone-specific dramatic subterranean details
    if (isIce) {
      // Translucent jagged ice crystal spires along back & sides
      const iceMat = new THREE.MeshStandardMaterial({
        color: '#bae6fd',
        emissive: '#0284c7',
        emissiveIntensity: 0.25,
        roughness: 0.18,
        metalness: 0.12,
        transparent: true,
        opacity: 0.85,
        flatShading: true,
      });
      for (let i = 0; i < 8; i++) {
        const sx = isl.cx + (i % 2 === 0 ? -1 : 1) * (spanX - 0.5);
        const sz = minZ + 1.5 + i * 1.9;
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.45 + (i % 3) * 0.16, 2.4 + (i % 3) * 0.7, 5), iceMat);
        spire.position.set(sx, baseY + 3.2, sz);
        spire.rotation.x = Math.PI;
        group.add(spire);
      }
    }

    if (isMagma) {
      // Flowing vertical lava waterfalls on back wall
      for (const lx of [isl.cx - spanX * 0.42, isl.cx + spanX * 0.42]) {
        const fallMat = new THREE.MeshBasicMaterial({ color: '#ff6b1a' });
        const fall = new THREE.Mesh(new THREE.PlaneGeometry(1.4, wallH + 0.6), fallMat);
        fall.position.set(lx, baseY + wallH * 0.5 - 1.7, minZ + 0.08);
        group.add(fall);
        animLavaFalls.push({ mesh: fall, mat: fallMat, phase: lx });
      }
    }

    if (zone === 'earthCore') {
      // Colossal glowing Center-of-the-Earth Planetary Core Sphere & rotating energy rings in the rear chasm
      const coreBackdrop = new THREE.Group();
      coreBackdrop.position.set(isl.cx, baseY + 2.4, minZ - 4.5);

      const innerCore = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.6, 2),
        new THREE.MeshBasicMaterial({ color: '#fef08a' })
      );
      coreBackdrop.add(innerCore);

      const outerCore = new THREE.Mesh(
        new THREE.IcosahedronGeometry(3.2, 2),
        new THREE.MeshBasicMaterial({ color: '#f97316', transparent: true, opacity: 0.48, wireframe: true })
      );
      coreBackdrop.add(outerCore);
      animCoreRings.push({ mesh: outerCore, speedX: 0.25, speedY: 0.4 });

      for (let ri = 0; ri < 2; ri++) {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(4.2 + ri * 1.1, 0.12, 8, 36),
          new THREE.MeshBasicMaterial({ color: ri === 0 ? '#fb923c' : '#facc15', transparent: true, opacity: 0.75 })
        );
        ring.rotation.x = 0.6 + ri * 0.8;
        coreBackdrop.add(ring);
        animCoreRings.push({ mesh: ring, speedX: 0.35 * (ri === 0 ? 1 : -1), speedY: 0.55 });
      }

      const coreLight = new THREE.PointLight('#ff7b1a', 5.0, 38, 1.2);
      coreBackdrop.add(coreLight);
      group.add(coreBackdrop);
    }
  }

  const update = (realTime) => {
    for (const t of animTorches) {
      const f = 0.88 + Math.sin(realTime * 14 + t.flame.phase) * 0.16 + Math.cos(realTime * 23 + t.flame.phase) * 0.08;
      t.flame.outer.scale.set(1, f, 1);
      t.flame.inner.scale.set(1, 0.85 + f * 0.2, 1);
      if (t.light) {
        t.light.intensity = t.baseIntensity * (0.88 + f * 0.18);
      }
    }
    for (const lf of animLavaFalls) {
      const pulse = 0.82 + Math.sin(realTime * 4.5 + lf.phase) * 0.18;
      lf.mat.color.setRGB(1.0, 0.36 * pulse + 0.12, 0.04);
    }
    for (const cr of animCoreRings) {
      cr.mesh.rotation.x += 0.008 * cr.speedX;
      cr.mesh.rotation.y += 0.012 * cr.speedY;
    }
  };

  return { group, update };
}

/** Build downward mountain/dungeon descent chute below the cup (or Earth Core Altar on Hole 18) */
export function buildMountainCupChuteAssembly(cup, chuteStyle = 'stoneShaft', opts = {}, mats = {}) {
  const group = new THREE.Group();
  const isShortcut = Boolean(opts.isShortcut);
  const hullSideX = opts.hullSideX ?? (cup.x >= 0 ? 4.4 : -4.4);
  const sideSign = hullSideX >= cup.x ? 1 : -1;

  const stoneMat =
    chuteStyle === 'iceShaft'
      ? mats.snowWall || mats.dungeonWall
      : chuteStyle === 'coreShaft' || chuteStyle === 'coreAltar'
      ? mats.coreWall || mats.dungeonWall
      : mats.dungeonWall || mats.wall;
  const trimMat = mats.iron || mats.dungeonWallCap;
  const goldMat = mats.gold;

  if (chuteStyle === 'coreAltar' && !isShortcut) {
    const cupFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(cup.radius * 0.95, cup.radius * 0.95, 0.06, 20),
      goldMat
    );
    cupFloor.position.set(cup.x, cup.y - 0.32, cup.z);
    group.add(cupFloor);

    const altar = new THREE.Mesh(
      new THREE.CylinderGeometry(cup.radius + 0.34, cup.radius + 0.72, 1.15, 10),
      stoneMat
    );
    altar.position.set(cup.x, cup.y - 0.9, cup.z);
    group.add(altar);

    const emberRing = new THREE.Mesh(
      new THREE.TorusGeometry(cup.radius + 0.52, 0.065, 8, 24),
      new THREE.MeshBasicMaterial({ color: '#fb923c' })
    );
    emberRing.rotation.x = Math.PI / 2;
    emberRing.position.set(cup.x, cup.y - 0.5, cup.z);
    group.add(emberRing);

    return {
      group,
      exitCurve: null,
      scupperCurve: null,
      triggerIris: () => {},
      update: () => {},
    };
  }

  // Downward cutaway stone chute tube
  const pTop = new THREE.Vector3(cup.x, cup.y - 0.25, cup.z);
  const pMid = new THREE.Vector3(cup.x + sideSign * 0.35, cup.y - 1.35, cup.z + 0.15);
  const pBot = new THREE.Vector3(cup.x + sideSign * 0.95, cup.y - 2.9, cup.z + 0.25);
  const exitCurve = new THREE.CatmullRomCurve3([pTop, pMid, pBot]);

  const tubeGeo = new THREE.TubeGeometry(exitCurve, 14, 0.28, 10, false);
  const tube = new THREE.Mesh(tubeGeo, stoneMat);
  group.add(tube);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 7, 16), trimMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(cup.x, cup.y - 0.36, cup.z);
  group.add(collar);

  // Side reject chute for over-par balls in Par or Die
  let scupperCurve = null;
  if (!isShortcut) {
    const outX = hullSideX + sideSign * 0.45;
    scupperCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(cup.x, cup.y - 0.15, cup.z),
      new THREE.Vector3(cup.x + sideSign * 0.5, cup.y - 0.25, cup.z),
      new THREE.Vector3(outX, cup.y - 0.4, cup.z + 0.2),
      new THREE.Vector3(outX + sideSign * 1.8, cup.y + 0.35, cup.z + 0.4),
      new THREE.Vector3(outX + sideSign * 3.3, cup.y - 1.8, cup.z + 0.65),
    ]);
  }

  return {
    group,
    exitCurve,
    scupperCurve,
    triggerIris: () => {},
    update: () => {},
  };
}

/** Build overhead arrival rock/ice/obsidian shaft curving down onto the hole's Tee (Holes 2..18) */
export function buildMountainArrivalChuteAssembly(tee, arrivalStyle = 'stoneShaft', opts = {}, mats = {}) {
  const group = new THREE.Group();
  const sideSign = opts.sideSign ?? (tee.x >= 0 ? 1 : -1);
  const stoneMat =
    arrivalStyle === 'iceShaft'
      ? mats.snowWall || mats.dungeonWall
      : arrivalStyle === 'coreShaft'
      ? mats.coreWall || mats.dungeonWall
      : mats.dungeonWall || mats.wall;

  const pTop = new THREE.Vector3(tee.x + sideSign * 1.9, tee.y + 4.1, tee.z + 1.05);
  const pMid = new THREE.Vector3(tee.x + sideSign * 0.95, tee.y + 2.0, tee.z + 0.65);
  const pNozzle = new THREE.Vector3(tee.x + sideSign * 0.24, tee.y + 0.96, tee.z + 0.32);
  const pipeCurve = new THREE.CatmullRomCurve3([pTop, pMid, pNozzle]);

  const chuteMesh = new THREE.Mesh(new THREE.TubeGeometry(pipeCurve, 14, 0.25, 10, false), stoneMat);
  group.add(chuteMesh);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.045, 7, 14), mats.iron || mats.dungeonWallCap);
  rim.position.copy(pNozzle);
  rim.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), pipeCurve.getTangentAt(1));
  group.add(rim);

  const arrivalCurve = new THREE.CatmullRomCurve3([
    pTop,
    pMid,
    pNozzle,
    new THREE.Vector3(tee.x + sideSign * 0.06, tee.y + 0.42, tee.z + 0.1),
    new THREE.Vector3(tee.x, tee.y + 0.19, tee.z),
  ]);

  return { group, arrivalCurve };
}

/** Build multi-layered 3D Fireball hazard visual with trailing embers, launch telegraph & ground shadow reticle */
export function buildFireballVisual(fb, addLight = false) {
  const group = new THREE.Group();
  const r = fb.r ?? 0.36;

  const orbGroup = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(r * 0.68, 14, 12),
    new THREE.MeshBasicMaterial({ color: '#fef9c3' })
  );
  orbGroup.add(core);

  const shell = new THREE.Mesh(
    new THREE.IcosahedronGeometry(r * 1.05, 0),
    new THREE.MeshBasicMaterial({ color: '#ff6b1a', transparent: true, opacity: 0.85, wireframe: false })
  );
  orbGroup.add(shell);

  const aura = new THREE.Mesh(
    new THREE.SphereGeometry(r * 1.32, 12, 10),
    new THREE.MeshBasicMaterial({ color: '#ef4444', transparent: true, opacity: 0.32, depthWrite: false })
  );
  orbGroup.add(aura);

  if (addLight) {
    const pt = new THREE.PointLight('#ff6b1a', 2.4, 7.5, 1.5);
    orbGroup.add(pt);
  }
  group.add(orbGroup);

  // 3 trailing ember spheres
  const trailMeshes = [];
  for (let i = 0; i < 3; i++) {
    const tr = new THREE.Mesh(
      new THREE.SphereGeometry(r * (0.48 - i * 0.11), 8, 8),
      new THREE.MeshBasicMaterial({ color: i === 0 ? '#fb923c' : '#ef4444', transparent: true, opacity: 0.72 - i * 0.18 })
    );
    group.add(tr);
    trailMeshes.push(tr);
  }

  // Crisp ground shadow / danger ring directly under the fireball so players can read 3D arcs
  const shadowRingMat = new THREE.MeshBasicMaterial({
    color: '#ff6b1a',
    transparent: true,
    opacity: 0.55,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const shadowRing = new THREE.Mesh(new THREE.RingGeometry(r * 0.75, r * 1.15, 22), shadowRingMat);
  shadowRing.rotation.x = -Math.PI / 2;
  group.add(shadowRing);

  // Telegraph ring at magma launch point for 'arc' fireballs
  let warnRing = null;
  let warnMat = null;
  if (fb.kind === 'arc') {
    warnMat = new THREE.MeshBasicMaterial({
      color: '#fde047',
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    warnRing = new THREE.Mesh(new THREE.RingGeometry(r * 0.8, r * 1.45, 22), warnMat);
    warnRing.rotation.x = -Math.PI / 2;
    warnRing.position.set(fb.x1 ?? 0, (fb.y1 ?? -0.4) + 0.08, fb.z1 ?? 0);
    group.add(warnRing);
  }

  const update = (st, realTime) => {
    if (!st.active) {
      orbGroup.visible = false;
      shadowRing.visible = false;
      for (const tr of trailMeshes) tr.visible = false;
      if (warnRing && warnMat) {
        if (st.telegraph > 0) {
          warnRing.visible = true;
          warnMat.opacity = 0.4 + Math.sin(realTime * 28) * 0.35;
          warnRing.scale.setScalar(0.6 + st.telegraph * 0.85);
        } else {
          warnRing.visible = false;
        }
      }
      return;
    }

    if (warnRing) warnRing.visible = false;
    orbGroup.visible = true;
    orbGroup.position.set(st.x, st.y, st.z);
    shell.rotation.x = realTime * 6.5;
    shell.rotation.y = realTime * 8.2;
    const pulse = 0.94 + Math.sin(realTime * 22) * 0.1;
    orbGroup.scale.setScalar(pulse);

    const vx = st.vx || 0;
    const vz = st.vz || 0;
    const spd = Math.hypot(vx, vz) || 1;
    const nx = vx / spd;
    const nz = vz / spd;
    for (let i = 0; i < trailMeshes.length; i++) {
      const tr = trailMeshes[i];
      tr.visible = true;
      const lag = (i + 1) * 0.24;
      tr.position.set(st.x - nx * lag, st.y + (fb.kind === 'arc' ? (i + 1) * 0.06 : 0), st.z - nz * lag);
    }

    shadowRing.visible = true;
    const groundY = (fb.y ?? 0) + 0.03;
    shadowRing.position.set(st.x, Math.min(st.y - 0.1, groundY), st.z);
    const heightScale = Math.max(0.45, 1.15 - Math.max(0, st.y - groundY) * 0.16);
    shadowRing.scale.setScalar(heightScale);
    shadowRingMat.opacity = 0.35 + heightScale * 0.35;
  };

  return { group, update };
}

/** Stylized Stone & Ember Dungeon Golem guardian (Realm III counterpart to Mini-Pirates) */
export function buildDungeonGolem(variant = 0) {
  const group = new THREE.Group();
  const bodyPivot = new THREE.Group();
  group.add(bodyPivot);

  const stoneMat = new THREE.MeshStandardMaterial({
    color: variant % 2 === 0 ? '#44403c' : '#334155',
    roughness: 0.88,
    flatShading: true,
  });
  const emberMat = new THREE.MeshStandardMaterial({
    color: '#fb923c',
    emissive: '#ea580c',
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.32, 16),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.32, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.015;
  group.add(shadow);

  const warnRingMat = new THREE.MeshBasicMaterial({
    color: '#fb923c',
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const warnRing = new THREE.Mesh(new THREE.RingGeometry(0.38, 0.52, 22), warnRingMat);
  warnRing.rotation.x = -Math.PI / 2;
  warnRing.position.y = 0.028;
  warnRing.visible = false;
  group.add(warnRing);

  const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), stoneMat);
  torso.position.y = 0.36;
  torso.castShadow = true;
  bodyPivot.add(torso);

  const coreGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), emberMat);
  coreGem.position.set(0, 0.36, 0.22);
  bodyPivot.add(coreGem);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.26), stoneMat);
  head.position.set(0, 0.66, 0.02);
  head.castShadow = true;
  bodyPivot.add(head);

  for (const sx of [-0.07, 0.07]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), emberMat);
    eye.position.set(sx, 0.67, 0.15);
    bodyPivot.add(eye);
  }

  const armGeo = new THREE.BoxGeometry(0.12, 0.26, 0.14);
  const leftArm = new THREE.Mesh(armGeo, stoneMat);
  leftArm.position.set(-0.32, 0.38, 0.04);
  bodyPivot.add(leftArm);
  const rightArm = new THREE.Mesh(armGeo, stoneMat);
  rightArm.position.set(0.32, 0.38, 0.04);
  bodyPivot.add(rightArm);

  let knockedElapsed = 0;
  let removed = false;

  group.userData.sync = (state, realTime, dt = 0.016) => {
    if (removed) return;
    if (state.state === 'knocked') {
      warnRing.visible = false;
      knockedElapsed += dt;
      const fallU = Math.min(1, knockedElapsed / 0.24);
      bodyPivot.rotation.x = -fallU * (Math.PI * 0.52);
      bodyPivot.position.y = Math.sin(fallU * Math.PI) * 0.28;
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
    if (moving) {
      bodyPivot.position.y = Math.abs(Math.sin(realTime * 9)) * 0.05;
      leftArm.rotation.x = Math.sin(realTime * 9) * 0.45;
      rightArm.rotation.x = -Math.sin(realTime * 9) * 0.45;
    }

    const windup = state.grabWindup || 0;
    if (state.throwAnim > 0) {
      warnRing.visible = false;
      const fling = Math.sin((state.throwAnim / 0.55) * Math.PI);
      bodyPivot.position.y = fling * 0.22;
      leftArm.position.y = 0.38 + fling * 0.22;
      rightArm.position.y = 0.38 + fling * 0.22;
    } else if (windup > 0) {
      const frac = Math.min(1, windup / (state.grabWindupMax || 0.62));
      warnRing.visible = true;
      warnRing.scale.setScalar(0.85 + frac * 0.55);
      warnRingMat.color.set(frac > 0.5 ? '#ef4444' : '#fb923c');
    } else {
      warnRing.visible = false;
    }
  };

  return group;
}

/** Snow-laden alpine pine tree scenery prop */
export function createPineTree(scale = 1, seed = 1) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.16, 0.8, 7),
    new THREE.MeshStandardMaterial({ color: '#5c3a21', roughness: 0.9 })
  );
  trunk.position.y = 0.4;
  trunk.castShadow = true;
  group.add(trunk);

  const foliageMat = new THREE.MeshStandardMaterial({ color: '#1e4d3b', roughness: 0.85, flatShading: true });
  const snowMat = new THREE.MeshStandardMaterial({ color: '#f1f5f9', roughness: 0.72, flatShading: true });
  for (let i = 0; i < 3; i++) {
    const r = (0.85 - i * 0.2) * scale;
    const h = (1.1 - i * 0.15) * scale;
    const y = (0.95 + i * 0.65) * scale;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), foliageMat);
    cone.position.y = y;
    cone.castShadow = true;
    group.add(cone);

    const snowCap = new THREE.Mesh(new THREE.ConeGeometry(r * 0.65, h * 0.48, 7), snowMat);
    snowCap.position.y = y + h * 0.28;
    group.add(snowCap);
  }
  group.rotation.y = seed * 0.9;
  return group;
}

/** Frosted granite alpine boulder prop */
export function createSnowRock(scale = 1, seed = 1) {
  const group = new THREE.Group();
  const rock = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.55 * scale, 0),
    new THREE.MeshStandardMaterial({ color: '#64748b', roughness: 0.9, flatShading: true })
  );
  rock.scale.set(1.15, 0.82, 1.0);
  rock.position.y = 0.3 * scale;
  rock.castShadow = true;
  group.add(rock);

  const cap = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.42 * scale, 0),
    new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.72, flatShading: true })
  );
  cap.scale.set(1.1, 0.45, 0.95);
  cap.position.y = 0.56 * scale;
  group.add(cap);
  group.rotation.y = seed * 1.1;
  return group;
}

/** Standing iron firelight brazier prop for dungeons (lights up the room with flickering firelight) */
export function createDungeonBrazier(scale = 1, seed = 1) {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: '#27272a', roughness: 0.5, metalness: 0.78 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * scale, 0.34 * scale, 0.52 * scale, 8), ironMat);
  base.position.y = 0.26 * scale;
  base.castShadow = true;
  group.add(base);

  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.44 * scale, 0.24 * scale, 0.22 * scale, 8), ironMat);
  bowl.position.y = 0.6 * scale;
  group.add(bowl);

  const coals = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36 * scale, 0.24 * scale, 0.08 * scale, 8),
    new THREE.MeshBasicMaterial({ color: '#ea580c' })
  );
  coals.position.y = 0.68 * scale;
  group.add(coals);

  const flame = makeFlameCluster(1.25 * scale, seed);
  flame.group.position.y = 0.7 * scale;
  group.add(flame.group);

  group.userData.flame = flame.outer;
  group.userData.core = flame.inner;
  return group;
}

/** Glowing magma crystal cluster prop */
export function createLavaCrystal(scale = 1, seed = 1) {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: '#fb923c',
    emissive: '#ea580c',
    emissiveIntensity: 0.85,
    roughness: 0.22,
    flatShading: true,
  });
  for (let i = 0; i < 3; i++) {
    const h = (0.75 + i * 0.28) * scale;
    const shard = new THREE.Mesh(new THREE.ConeGeometry(0.18 * scale, h, 5), mat);
    shard.position.set((i - 1) * 0.16 * scale, h * 0.48, (i === 1 ? -0.1 : 0.08) * scale);
    shard.rotation.z = (i - 1) * 0.28;
    group.add(shard);
  }
  group.rotation.y = seed * 1.4;
  return group;
}

/** Carved stone dungeon archway prop */
export function createStoneArch(scale = 1) {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: '#44403c', roughness: 0.86, flatShading: true });
  for (const sx of [-1.25 * scale, 1.25 * scale]) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.42 * scale, 2.2 * scale, 0.46 * scale), stoneMat);
    p.position.set(sx, 1.1 * scale, 0);
    p.castShadow = true;
    group.add(p);
  }
  const top = new THREE.Mesh(new THREE.BoxGeometry(3.0 * scale, 0.44 * scale, 0.52 * scale), stoneMat);
  top.position.set(0, 2.32 * scale, 0);
  top.castShadow = true;
  group.add(top);
  return group;
}
