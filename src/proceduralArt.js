import * as THREE from 'three';

/**
 * Procedural 3D Shaded Pirate Cove Art Factory
 * Generates all textures, normal maps, shaders, lighting rigs, and stylized 3D pirate diorama props
 * using pure math & offscreen canvases — zero external art files.
 */

// Deterministic seeded pseudo-random helper for repeatable procedural scenery
export function createRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// ============================================================
// 1. PROCEDURAL TEXTURES & NORMAL MAPS
// ============================================================

/** Lush tropical island mowed striped golf turf */
export function createTurfTexture(primary = '#49b563', secondary = '#3ca055') {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const stripes = 8;
  const stripeW = size / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? primary : secondary;
    ctx.fillRect(i * stripeW, 0, stripeW, size);

    const grad = ctx.createLinearGradient(i * stripeW, 0, (i + 1) * stripeW, 0);
    grad.addColorStop(0, 'rgba(255,250,220,0.06)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.05)');
    ctx.fillStyle = grad;
    ctx.fillRect(i * stripeW, 0, stripeW, size);
  }

  const rng = createRng(42);
  for (let i = 0; i < 6500; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const light = rng() > 0.5;
    ctx.fillStyle = light ? 'rgba(225,255,205,0.08)' : 'rgba(15,60,28,0.08)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Weathered sea-moss emerald ship canvas / Captain's baize putting surface */
export function createShipCanvasTurfTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Nautical sea-moss emerald canvas strips laid over deck planks
  const panels = 8;
  const pw = size / panels;
  for (let i = 0; i < panels; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#2f9b64' : '#268655';
    ctx.fillRect(i * pw, 0, pw, size);

    // Subtle canvas weave & plank bevel shading
    const grad = ctx.createLinearGradient(i * pw, 0, (i + 1) * pw, 0);
    grad.addColorStop(0, 'rgba(255, 244, 210, 0.08)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
    grad.addColorStop(1, 'rgba(10, 35, 22, 0.12)');
    ctx.fillStyle = grad;
    ctx.fillRect(i * pw, 0, pw, size);

    // Stitched sailcloth seam lines
    ctx.strokeStyle = 'rgba(18, 56, 36, 0.38)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(i * pw, 0);
    ctx.lineTo(i * pw, size);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(235, 218, 172, 0.22)';
    ctx.setLineDash([7, 7]);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(i * pw + 4, 0);
    ctx.lineTo(i * pw + 4, size);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Fine sailcloth cross-hatch weave & weathered sea-moss flecks
  const rng = createRng(512);
  for (let y = 0; y < size; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(255, 250, 225, 0.03)' : 'rgba(8, 34, 20, 0.035)';
    ctx.fillRect(0, y, size, 2);
  }
  for (let i = 0; i < 4800; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.fillStyle = rng() > 0.48 ? 'rgba(195, 245, 205, 0.07)' : 'rgba(12, 48, 28, 0.08)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Small brass deck grommets at canvas corners
  for (let gx = pw; gx < size; gx += pw * 2) {
    for (let gy = 64; gy < size; gy += 128) {
      ctx.strokeStyle = 'rgba(228, 185, 92, 0.42)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(gx, gy, 4.2, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Coiled hemp rigging rope & spilled black-powder grit hazard trap texture */
export function createShipRopeTrapTextures() {
  const size = 256;
  const diff = document.createElement('canvas');
  diff.width = size;
  diff.height = size;
  const ctx = diff.getContext('2d');

  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;
  const bCtx = bump.getContext('2d');

  // Dark gunpowder-stained timber bed
  ctx.fillStyle = '#4a3524';
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#383838';
  bCtx.fillRect(0, 0, size, size);

  // Braided hemp rope coils & coarse powder grit
  const rng = createRng(909);
  for (let row = 0; row < 16; row++) {
    const y = (row + 0.5) * (size / 16);
    const ropeTone = row % 2 === 0 ? '#c99b5b' : '#b58648';
    ctx.strokeStyle = ropeTone;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();

    bCtx.strokeStyle = '#d8d8d8';
    bCtx.lineWidth = 10;
    bCtx.beginPath();
    bCtx.moveTo(0, y);
    bCtx.lineTo(size, y);
    bCtx.stroke();

    // Diagonal rope twist strands
    ctx.strokeStyle = 'rgba(58, 34, 14, 0.45)';
    ctx.lineWidth = 2.5;
    bCtx.strokeStyle = '#555555';
    bCtx.lineWidth = 2.5;
    for (let x = -16; x < size + 16; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, y - 5);
      ctx.lineTo(x + 8, y + 5);
      ctx.stroke();

      bCtx.beginPath();
      bCtx.moveTo(x, y - 5);
      bCtx.lineTo(x + 8, y + 5);
      bCtx.stroke();
    }
  }

  // Spilled black-powder & barnacle grit flecks
  for (let i = 0; i < 1800; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const dark = rng() > 0.35;
    ctx.fillStyle = dark ? 'rgba(28, 24, 22, 0.24)' : 'rgba(245, 220, 175, 0.2)';
    ctx.fillRect(x, y, 2.5, 2.5);
  }

  const map = new THREE.CanvasTexture(diff);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bump);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}

/** Glossy spilled rum / sea-spray slick fast-zone deck texture */
export function createShipRumSlickTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#38b2ac');
  grad.addColorStop(0.5, '#4fd1c5');
  grad.addColorStop(1, '#2c9c96');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle plank lines underneath glossy wet sheen
  for (let i = 0; i < 6; i++) {
    const x = (i * size) / 6;
    ctx.strokeStyle = 'rgba(12, 64, 68, 0.28)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }

  // Shimmering wet streak highlights
  ctx.strokeStyle = 'rgba(230, 255, 252, 0.38)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) {
    const x = 16 + ((i * 47) % (size - 32));
    const y = (i * 53) % size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, (y + 52) % size === 0 ? size : Math.min(size, y + 52));
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Golden Captain's Shortcut Pennant texture (star compass + golden skull emblem) */
export function createShortcutFlagTexture() {
  const w = 256;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#78350f');
  bg.addColorStop(0.5, '#b45309');
  bg.addColorStop(1, '#451a03');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  // 8-point golden compass star
  const cx = w * 0.44;
  const cy = h * 0.5;
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 44 : 17;
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.arc(cx, cy, 10, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Rippled Caribbean cove sand diffuse & bump maps */
export function createSandTextures() {
  const size = 256;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dCtx = diffCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const dImg = dCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);
  const rng = createRng(99);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const wave = Math.sin(u * 5 + Math.sin(v * 2) * 0.9) * 0.5 + 0.5;
      const grain = (rng() - 0.5) * 16;

      dImg.data[idx] = Math.min(255, Math.max(0, 236 + wave * 17 + grain));
      dImg.data[idx + 1] = Math.min(255, Math.max(0, 206 + wave * 16 + grain * 0.8));
      dImg.data[idx + 2] = Math.min(255, Math.max(0, 142 + wave * 15 + grain * 0.6));
      dImg.data[idx + 3] = 255;

      const h = Math.min(255, Math.max(0, 95 + wave * 130 + grain * 1.4));
      bImg.data[idx] = h;
      bImg.data[idx + 1] = h;
      bImg.data[idx + 2] = h;
      bImg.data[idx + 3] = 255;
    }
  }
  dCtx.putImageData(dImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap };
}

/**
 * High-detail procedural sawn timber & planked woodgrain diffuse + 3D bump-map generator.
 * Produces seamless multi-plank boards with cathedral growth rings, fiber-bending knots,
 * stretched longitudinal oak/mahogany vessel pores, chamfered caulked seams, and trunnel pegs.
 */
export function createRichWoodTextures({
  size = 512,
  seed = 314,
  planks = 6,
  vertical = true,
  hasJoints = true,
  hasPegs = true,
  baseRGB = [148, 96, 56],
  darkGrainRGB = [72, 40, 20],
  highlightRGB = [188, 130, 80],
  seamAlpha = 0.72,
  ringStrength = 0.58,
} = {}) {
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dCtx = diffCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const dImg = dCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);
  const rng = createRng(seed);

  const plankW = size / planks;
  const plankDefs = [];
  for (let p = 0; p < planks; p++) {
    const knotCount = rng() > 0.3 ? 1 : 2;
    const knots = [];
    for (let k = 0; k < knotCount; k++) {
      knots.push({
        across: (0.22 + rng() * 0.56) * plankW,
        along: (0.14 + rng() * 0.72) * size,
        r: 7 + rng() * 9,
        pull: (rng() > 0.5 ? 1 : -1) * (1.6 + rng() * 1.6),
      });
    }
    plankDefs.push({
      tone: (rng() - 0.5) * 26,
      warmth: (rng() - 0.5) * 14,
      freq: 0.24 + rng() * 0.2,
      centerOff: (rng() - 0.45) * plankW * 0.55,
      phaseA: rng() * Math.PI * 2,
      phaseB: rng() * Math.PI * 2,
      joint: Math.floor(((p * 0.37 + 0.19 + rng() * 0.12) % 1) * size),
      knots,
    });
  }

  // Stretched 16:1 longitudinal wood pore table (seamless along grain)
  const bands = 32; // 512 / 16 = 32 longitudinal bands
  const poreTable = new Float32Array(size * bands);
  for (let i = 0; i < poreTable.length; i++) {
    poreTable[i] = rng() - 0.5;
  }

  const twoPiOverSize = (Math.PI * 2) / size;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const across = vertical ? x : y;
      const along = vertical ? y : x;

      const pIdx = Math.min(planks - 1, Math.floor(across / plankW));
      const pd = plankDefs[pIdx];
      const localAcross = across - pIdx * plankW;
      const edgeDist = Math.min(localAcross, plankW - localAcross);
      const alongRad = along * twoPiOverSize;

      // Fiber-parting wood knots
      let knotPull = 0;
      let knotDark = 0;
      for (let k = 0; k < pd.knots.length; k++) {
        const kn = pd.knots[k];
        const da = localAcross - kn.across;
        let dl = along - kn.along;
        if (dl > size * 0.5) dl -= size;
        if (dl < -size * 0.5) dl += size;
        const distSq = da * da + dl * dl * 0.42;
        knotPull += (kn.pull * da) / (6 + distSq * 0.035);
        const rSq = kn.r * kn.r;
        if (distSq < rSq) {
          const u = Math.sqrt(distSq) / kn.r;
          const rings = 0.5 + 0.5 * Math.cos(u * Math.PI * 3.5);
          knotDark = Math.max(knotDark, (1 - u) * (0.65 + 0.35 * rings));
        }
      }

      // Cathedral / heartwood growth rings
      const acrossCentered = localAcross - plankW * 0.5 - pd.centerOff;
      const wave =
        Math.sin(alongRad * 2 + pd.phaseA) * 2.3 +
        Math.sin(alongRad * 5 + pd.phaseB) * 0.85 +
        Math.cos(alongRad * 9 + pd.phaseA * 0.7) * 0.35;
      const ringArg = Math.abs(acrossCentered) * pd.freq + wave + knotPull;
      const latewood = Math.pow(0.5 + 0.5 * Math.sin(ringArg), 1.75);
      const fineGrain = 0.5 + 0.5 * Math.sin(across * 1.35 + wave * 1.7 + knotPull * 1.4);

      // Interpolated stretched longitudinal vessel pores
      const bandF = (along / size) * bands;
      const b0 = Math.floor(bandF) % bands;
      const b1 = (b0 + 1) % bands;
      const bf = bandF - Math.floor(bandF);
      const acIdx = across % size;
      const pore =
        poreTable[acIdx * bands + b0] * (1 - bf) + poreTable[acIdx * bands + b1] * bf;

      // Blend base timber, highlight earlywood, and dark latewood growth rings
      const grainMix = latewood * ringStrength + fineGrain * 0.22;
      const hiMix = Math.max(0, 1 - latewood * 1.35) * 0.38;

      let r =
        baseRGB[0] * (1 - grainMix - hiMix) +
        darkGrainRGB[0] * grainMix +
        highlightRGB[0] * hiMix +
        pd.tone +
        pd.warmth * 0.5 +
        pore * 26;
      let g =
        baseRGB[1] * (1 - grainMix - hiMix) +
        darkGrainRGB[1] * grainMix +
        highlightRGB[1] * hiMix +
        pd.tone * 0.78 +
        pore * 20;
      let b =
        baseRGB[2] * (1 - grainMix - hiMix) +
        darkGrainRGB[2] * grainMix +
        highlightRGB[2] * hiMix +
        pd.tone * 0.55 -
        pd.warmth * 0.25 +
        pore * 15;

      let bumpH = 148 - latewood * 48 - fineGrain * 16 + pore * 38;

      // Darken & recess knot heart
      if (knotDark > 0) {
        const kd = knotDark * 0.72;
        r = r * (1 - kd) + darkGrainRGB[0] * 0.55 * kd;
        g = g * (1 - kd) + darkGrainRGB[1] * 0.5 * kd;
        b = b * (1 - kd) + darkGrainRGB[2] * 0.45 * kd;
        bumpH -= knotDark * 42;
      }

      // Plank longitudinal beveled edge & caulked seam
      if (edgeDist < 2.2) {
        const s = (1 - edgeDist / 2.2) * seamAlpha;
        r *= 1 - s * 0.82;
        g *= 1 - s * 0.85;
        b *= 1 - s * 0.86;
        bumpH = 22 + edgeDist * 32;
      } else if (edgeDist < 5.5) {
        const bevel = (5.5 - edgeDist) / 3.3;
        const isSunSide = localAcross < 6;
        const delta = isSunSide ? bevel * 16 : -bevel * 11;
        r += delta;
        g += delta * 0.82;
        b += delta * 0.65;
        bumpH += isSunSide ? bevel * 24 : -bevel * 16;
      }

      // Staggered cross-plank butt joints & trunnel pegs
      if (hasJoints) {
        let jd = Math.abs(along - pd.joint);
        if (jd > size * 0.5) jd = size - jd;
        if (jd < 1.8) {
          const js = (1 - jd / 1.8) * seamAlpha * 0.92;
          r *= 1 - js * 0.8;
          g *= 1 - js * 0.83;
          b *= 1 - js * 0.85;
          bumpH = 26;
        } else if (jd < 4.2) {
          const jb = (4.2 - jd) / 2.4;
          r += jb * 10;
          g += jb * 8;
          b += jb * 5;
          bumpH += jb * 14;
        } else if (hasPegs && jd > 8 && jd < 17) {
          const pegOff1 = localAcross - plankW * 0.23;
          const pegOff2 = localAcross - plankW * 0.77;
          const pjl = jd - 12.5;
          const pdSq = Math.min(pegOff1 * pegOff1, pegOff2 * pegOff2) + pjl * pjl;
          if (pdSq < 9.5) {
            const rim = pdSq > 5.2 ? 0.62 : 0.25;
            r *= 1 - rim * 0.55;
            g *= 1 - rim * 0.58;
            b *= 1 - rim * 0.6;
            bumpH = pdSq > 5.2 ? 68 : 168;
          }
        }
      }

      const idx = (y * size + x) * 4;
      dImg.data[idx] = Math.min(255, Math.max(0, r));
      dImg.data[idx + 1] = Math.min(255, Math.max(0, g));
      dImg.data[idx + 2] = Math.min(255, Math.max(0, b));
      dImg.data[idx + 3] = 255;

      const bh = Math.min(255, Math.max(0, bumpH));
      bImg.data[idx] = bh;
      bImg.data[idx + 1] = bh;
      bImg.data[idx + 2] = bh;
      bImg.data[idx + 3] = 255;
    }
  }

  dCtx.putImageData(dImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const map = new THREE.CanvasTexture(diffCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = 4;

  return { map, bumpMap };
}

function cloneWoodTexWithRepeat(texPair, rx, ry) {
  const map = texPair.map.clone();
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(rx, ry);
  map.colorSpace = THREE.SRGBColorSpace;
  map.needsUpdate = true;

  const bumpMap = texPair.bumpMap.clone();
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(rx, ry);
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

let _sharedPropWoodMat = null;
function getSharedPropWoodMat() {
  if (!_sharedPropWoodMat) {
    const t = createRichWoodTextures({
      size: 256,
      seed: 929,
      planks: 4,
      vertical: false,
      hasJoints: true,
      hasPegs: false,
      baseRGB: [116, 68, 38],
      darkGrainRGB: [52, 26, 12],
      highlightRGB: [158, 98, 56],
      ringStrength: 0.62,
    });
    _sharedPropWoodMat = new THREE.MeshStandardMaterial({
      map: t.map,
      bumpMap: t.bumpMap,
      bumpScale: 0.055,
      roughness: 0.68,
      metalness: 0.06,
    });
  }
  return _sharedPropWoodMat;
}

/** Weathered pirate fort timber & stone wall texture */
export function createWallTexture() {
  return createRichWoodTextures({
    size: 256,
    seed: 777,
    planks: 4,
    vertical: false,
    hasJoints: true,
    hasPegs: true,
    baseRGB: [154, 104, 63],
    darkGrainRGB: [78, 44, 22],
    highlightRGB: [194, 140, 88],
    ringStrength: 0.56,
  });
}


/** Weathered teak ship deck plank texture */
export function createDeckTexture() {
  return createRichWoodTextures({
    size: 512,
    seed: 314,
    planks: 6,
    vertical: true,
    hasJoints: true,
    hasPegs: true,
    baseRGB: [184, 126, 72],
    darkGrainRGB: [104, 62, 30],
    highlightRGB: [220, 164, 104],
    ringStrength: 0.54,
  });
}


/** Cursed Gold / Trade Wind boost pad animated chevron texture */
export function createBoostTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#0f8c82';
  ctx.fillRect(0, 0, size, size);

  // Subtle gold side trim rails
  ctx.fillStyle = 'rgba(255, 212, 82, 0.35)';
  ctx.fillRect(0, 0, 14, size);
  ctx.fillRect(size - 14, 0, 14, size);

  // Glowing golden trade-wind chevrons pointing along +Y (UV)
  ctx.lineWidth = 24;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = -1; i < 3; i++) {
    const y = i * 96 + 48;
    ctx.strokeStyle = 'rgba(255, 224, 102, 0.96)';
    ctx.beginPath();
    ctx.moveTo(36, y + 42);
    ctx.lineTo(128, y - 22);
    ctx.lineTo(220, y + 42);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}


/** Jolly Roger pirate pennant canvas texture */
export function createJollyRogerTexture() {
  const w = 256;
  const h = 144;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep pirate black-charcoal banner with crimson border stripe
  ctx.fillStyle = '#1b1d22';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#c92a2a';
  ctx.fillRect(0, 0, w, 14);
  ctx.fillRect(0, h - 14, w, 14);
  ctx.fillStyle = '#ffd166';
  ctx.fillRect(0, 14, w, 4);
  ctx.fillRect(0, h - 18, w, 4);

  // Crossed bones behind skull (centered slightly left of pennant taper)
  const cx = w * 0.36;
  const cy = h * 0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = '#f8f5ec';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  for (const ang of [-0.48, 0.48]) {
    ctx.save();
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(-38, 0);
    ctx.lineTo(38, 0);
    ctx.stroke();
    ctx.fillStyle = '#f8f5ec';
    for (const sx of [-38, 38]) {
      ctx.beginPath();
      ctx.arc(sx, -5, 5, 0, Math.PI * 2);
      ctx.arc(sx, 5, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Stylized skull cranium
  ctx.fillStyle = '#fcfaf2';
  ctx.beginPath();
  ctx.arc(0, -6, 22, 0, Math.PI * 2);
  ctx.fill();
  // Jaw
  ctx.fillRect(-12, 8, 24, 14);

  // Eye sockets & nose
  ctx.fillStyle = '#1b1d22';
  ctx.beginPath();
  ctx.arc(-8, -6, 5.5, 0, Math.PI * 2);
  ctx.arc(8, -6, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 1);
  ctx.lineTo(-3.5, 8);
  ctx.lineTo(3.5, 8);
  ctx.closePath();
  ctx.fill();

  // Teeth slits
  ctx.strokeStyle = '#1b1d22';
  ctx.lineWidth = 2;
  for (const tx of [-6, 0, 6]) {
    ctx.beginPath();
    ctx.moveTo(tx, 13);
    ctx.lineTo(tx, 22);
    ctx.stroke();
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


/** Golf ball procedural dimple normal map + pearl ivory albedo with pirate gold & crimson band */
export function createGolfBallTextures() {
  const w = 512;
  const h = 256;

  const nCanvas = document.createElement('canvas');
  nCanvas.width = w;
  nCanvas.height = h;
  const nCtx = nCanvas.getContext('2d');
  const nImg = nCtx.createImageData(w, h);

  const aCanvas = document.createElement('canvas');
  aCanvas.width = w;
  aCanvas.height = h;
  const aCtx = aCanvas.getContext('2d');
  aCtx.fillStyle = '#fdfaf2';
  aCtx.fillRect(0, 0, w, h);

  // Pirate crimson & doubloon-gold equator band so ball spin is crystal clear!
  aCtx.fillStyle = '#c92a2a';
  aCtx.fillRect(0, h * 0.465, w, h * 0.07);
  aCtx.fillStyle = '#ffd166';
  aCtx.fillRect(0, h * 0.488, w, h * 0.024);

  const rows = 14;
  const cols = 28;
  const dimples = [];
  for (let r = 1; r < rows; r++) {
    const v = r / rows;
    const lat = (v - 0.5) * Math.PI;
    const rowCols = Math.max(6, Math.round(cols * Math.cos(lat)));
    for (let c = 0; c < rowCols; c++) {
      const u = (c + (r % 2) * 0.5) / rowCols;
      dimples.push({ u, v, cosLat: Math.max(0.25, Math.cos(lat)) });
    }
  }

  const dimpleRadius = 0.027;
  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      let nx = 0;
      let ny = 0;
      let nz = 1;

      for (let i = 0; i < dimples.length; i++) {
        const d = dimples[i];
        let du = u - d.u;
        if (du > 0.5) du -= 1;
        if (du < -0.5) du += 1;
        const dx = du * d.cosLat * 2.0;
        const dy = v - d.v;
        const distSq = dx * dx + dy * dy;
        const radSq = dimpleRadius * dimpleRadius;
        if (distSq < radSq) {
          const dist = Math.sqrt(distSq) / dimpleRadius;
          const slope = dist * 0.72;
          const angle = Math.atan2(dy, dx);
          nx = Math.cos(angle) * slope;
          ny = Math.sin(angle) * slope;
          nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
          break;
        }
      }

      const idx = (y * w + x) * 4;
      nImg.data[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      nImg.data[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      nImg.data[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      nImg.data[idx + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0);

  const normalMap = new THREE.CanvasTexture(nCanvas);
  normalMap.wrapS = THREE.RepeatWrapping;
  normalMap.wrapT = THREE.ClampToEdgeWrapping;

  const map = new THREE.CanvasTexture(aCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;

  return { map, normalMap };
}

/** Soft circular radial shadow texture for grounded contact shadows */
export function createSoftShadowTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(18, 22, 16, 0.58)');
  grad.addColorStop(0.55, 'rgba(18, 22, 16, 0.24)');
  grad.addColorStop(1, 'rgba(18, 22, 16, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

// ============================================================
// 2. PROCEDURAL SHADERS (TROPICAL PIRATE SKY DOME & CARIBBEAN WATER)
// ============================================================

/** Dynamic Pirate Cove sky dome supporting Morning, Sunset, Overcast, Moonlit Stars & Lightning Flashes */
export function createSkyDome() {
  const geo = new THREE.SphereGeometry(195, 32, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color('#165a96') },
      uMidColor: { value: new THREE.Color('#4eb7dc') },
      uHorizonColor: { value: new THREE.Color('#ffe0a8') },
      uBottomColor: { value: new THREE.Color('#8cd3dc') },
      uSunDir: { value: new THREE.Vector3(0.58, 0.52, -0.62).normalize() },
      uSunColor: { value: new THREE.Color('#ffe8b3') },
      uSunGlow: { value: 0.52 },
      uMoonMode: { value: 0.0 },
      uStarIntensity: { value: 0.0 },
      uFlash: { value: 0.0 },
      uTime: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uBottomColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunGlow;
      uniform float uMoonMode;
      uniform float uStarIntensity;
      uniform float uFlash;
      uniform float uTime;
      varying vec3 vWorldPos;

      float hash31(vec3 p) {
        p = fract(p * vec3(443.897, 441.423, 437.195));
        p += dot(p, p.yzx + 19.19);
        return fract((p.x + p.y) * p.z);
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = dir.y;
        vec3 col;
        if (h >= 0.0) {
          float t1 = smoothstep(0.0, 0.26, h);
          float t2 = smoothstep(0.20, 0.85, h);
          col = mix(uHorizonColor, uMidColor, t1);
          col = mix(col, uTopColor, t2);
        } else {
          float tb = smoothstep(0.0, -0.45, h);
          col = mix(uHorizonColor, uBottomColor, tb);
        }

        // Crisp twinkling night stars down toward the ocean horizon
        if (uStarIntensity > 0.01 && h > 0.012) {
          vec3 grid = floor(dir * 138.0);
          float rnd = hash31(grid);
          if (rnd > 0.9912) {
            float twinkle = 0.56 + 0.44 * sin(uTime * (2.1 + fract(rnd * 73.1) * 4.4) + rnd * 120.0);
            float starMask = smoothstep(0.012, 0.20, h);
            vec3 starTint = mix(vec3(0.80, 0.90, 1.0), vec3(1.0, 0.96, 0.88), fract(rnd * 31.7));
            col += starTint * starMask * twinkle * uStarIntensity * 1.22;
          }
        }

        // Sun halo or luminous silver full moon disc with subtle lunar maria & double halo
        float sunAmt = max(dot(dir, uSunDir), 0.0);
        if (uMoonMode > 0.5) {
          float outerHalo = pow(sunAmt, 9.0) * 0.28 + pow(sunAmt, 34.0) * 0.36;
          float moonDisc = smoothstep(0.9952, 0.9966, sunAmt);
          float maria = 0.88 + 0.12 * sin(dir.x * 92.0 + dir.y * 116.0 - dir.z * 64.0);
          col += uSunColor * (outerHalo + moonDisc * 1.28 * maria) * uSunGlow;
        } else {
          col += uSunColor * pow(sunAmt, 12.0) * 0.48 * uSunGlow;
          col += mix(uSunColor, vec3(1.0), 0.5) * pow(sunAmt, 140.0) * 0.92 * uSunGlow;
        }

        // Electric blue-white storm lightning sky flash
        if (uFlash > 0.001) {
          col = mix(col, vec3(0.78, 0.89, 1.0), clamp(uFlash * 0.72, 0.0, 0.85));
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  return new THREE.Mesh(geo, mat);
}

/** Realistic normal-perturbed Fresnel water with multi-octave ripples, sky reflection & specular glints */
export function createWaterMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color('#0c6e8c') },
      uShallowColor: { value: new THREE.Color('#2ad8c6') },
      uFoamColor: { value: new THREE.Color('#eafffc') },
      uLightDir: { value: new THREE.Vector3(-0.36, 0.32, -0.88).normalize() },
      uLightColor: { value: new THREE.Color('#d8ecff') },
      uSkyColor: { value: new THREE.Color('#183661') },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;
      void main() {
        vUv = uv;
        vec3 pos = position;
        vec4 wp0 = modelMatrix * vec4(pos, 1.0);
        float w =
          sin(wp0.x * 1.45 + wp0.z * 0.85 + uTime * 1.85) * 0.026 +
          cos(wp0.x * 0.92 - wp0.z * 1.65 + uTime * 1.55) * 0.022 +
          sin(wp0.x * 2.75 - wp0.z * 2.15 - uTime * 2.45) * 0.012;
        pos.z += w;
        vWave = w;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uFoamColor;
      uniform vec3 uLightDir;
      uniform vec3 uLightColor;
      uniform vec3 uSkyColor;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vWave;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float valueNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        float a = hash21(i);
        float b = hash21(i + vec2(1.0, 0.0));
        float c = hash21(i + vec2(0.0, 1.0));
        float d = hash21(i + vec2(1.0, 1.0));
        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
      }

      float waterHeight(vec2 p, float t) {
        mat2 rot1 = mat2(0.80, -0.60, 0.60, 0.80);
        mat2 rot2 = mat2(0.60, 0.80, -0.80, 0.60);
        float h = 0.0;
        h += (valueNoise(p * 1.15 + vec2(t * 0.42, -t * 0.31)) - 0.5) * 0.52;
        p = rot1 * p;
        h += (valueNoise(p * 2.35 + vec2(-t * 0.58, t * 0.46)) - 0.5) * 0.28;
        p = rot2 * p;
        h += (valueNoise(p * 4.80 + vec2(t * 0.85, t * 0.62)) - 0.5) * 0.14;
        return h;
      }

      void main() {
        float edgeX = min(vUv.x, 1.0 - vUv.x);
        float edgeY = min(vUv.y, 1.0 - vUv.y);
        float edge = min(edgeX, edgeY);

        vec2 p = vWorldPos.xz;
        float eps = 0.08;
        float hC = waterHeight(p, uTime);
        float hX = waterHeight(p + vec2(eps, 0.0), uTime);
        float hZ = waterHeight(p + vec2(0.0, eps), uTime);
        vec3 N = normalize(vec3(-(hX - hC) / eps * 0.28, 1.0, -(hZ - hC) / eps * 0.28));

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        // Schlick Fresnel reflection + directional wave-facet relief + depth color absorption
        float fresnel = 0.11 + 0.89 * pow(1.0 - max(dot(N, V), 0.0), 3.4);
        float waveFacet = pow(clamp(dot(N, L) * 0.5 + 0.5, 0.0, 1.0), 1.6);
        float shallowMix = clamp(0.28 + hC * 0.42 + waveFacet * 0.34 + vWave * 3.5 + smoothstep(0.28, 0.0, edge) * 0.36, 0.0, 1.0);
        vec3 baseCol = mix(uDeepColor, uShallowColor, shallowMix);

        // Organic refracted FBM caustic shimmer
        float c1 = valueNoise(p * 2.4 + N.xz * 2.1 + vec2(uTime * 0.45, -uTime * 0.35));
        float c2 = valueNoise(p * 3.8 - N.xz * 1.7 + vec2(-uTime * 0.52, uTime * 0.48));
        float caustic = smoothstep(0.50, 0.86, (c1 + c2) * 0.5);
        baseCol += uShallowColor * caustic * 0.34;

        // Sky reflection & crisp dual-lobe specular glints
        vec3 reflCol = mix(uSkyColor, uLightColor, 0.34);
        vec3 col = mix(baseCol, reflCol, clamp(fresnel * 0.72, 0.0, 0.82));
        float specBroad = pow(max(dot(N, H), 0.0), 28.0) * 0.36;
        float specSharp = pow(max(dot(N, H), 0.0), 180.0) * 1.55;
        col += uLightColor * (specBroad + specSharp);

        // Organic noise-broken shoreline foam
        float foamNoise = valueNoise(p * 3.4 + vec2(uTime * 0.3, -uTime * 0.25));
        float foamEdge = smoothstep(0.09 + foamNoise * 0.05, 0.012, edge);
        col = mix(col, uFoamColor, foamEdge * (0.55 + foamNoise * 0.38));

        gl_FragColor = vec4(col, 0.93);
      }
    `,
  });
}

/**
 * Vast Open-Sea Moonlit Ocean Shader for the Pirate Galleon (Holes 1–7):
 * Multi-directional 3D ocean swells, 4-octave FBM wave normals, Schlick Fresnel night-sky
 * reflection, subsurface crest scatter, glittering silver moonpath, and frothy ship-hull wake!
 */
export function createMoonlitOceanMaterial() {
  return new THREE.ShaderMaterial({
    transparent: false,
    uniforms: {
      uTime: { value: 0 },
      uDeepColor: { value: new THREE.Color('#020916') },
      uCrestColor: { value: new THREE.Color('#0d3b5e') },
      uFoamColor: { value: new THREE.Color('#dbeafe') },
      uHorizonColor: { value: new THREE.Color('#17345e') },
      uSkyMidColor: { value: new THREE.Color('#081836') },
      uFogColor: { value: new THREE.Color('#0b1d38') },
      uLightDir: { value: new THREE.Vector3(-0.36, 0.26, -0.89).normalize() },
      uLightColor: { value: new THREE.Color('#e2f1ff') },
      uHullCenter: { value: new THREE.Vector2(0.0, -0.5) },
      uHullRadii: { value: new THREE.Vector2(5.8, 18.5) },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying float vSwell;
      varying float vCrest;

      void main() {
        vec3 pos = position;
        vec4 wp0 = modelMatrix * vec4(pos, 1.0);
        vec2 xz = wp0.xz;

        // 4 non-orthogonal open-ocean swell trains streaming aft (+Z) as the galleon sails forward (-Z)
        float ph1 = dot(xz, vec2(0.11, 0.16)) + uTime * 1.15;
        float ph2 = dot(xz, vec2(-0.15, 0.12)) + uTime * 0.92;
        float ph3 = dot(xz, vec2(0.24, -0.19)) - uTime * 1.38;
        float ph4 = dot(xz, vec2(-0.31, -0.26)) + uTime * 1.72;

        float w1 = (pow(0.5 + 0.5 * sin(ph1), 1.55) - 0.45) * 0.48;
        float w2 = (pow(0.5 + 0.5 * sin(ph2), 1.45) - 0.45) * 0.34;
        float w3 = sin(ph3) * 0.15;
        float w4 = cos(ph4) * 0.09;

        // Gently calm vertex displacement right inside the ship's timber hull footprint
        float hTotal = w1 + w2 + w3 + w4;
        pos.z += hTotal;

        vSwell = hTotal;
        vCrest = clamp((hTotal + 0.18) * 1.15, 0.0, 1.0);
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uCrestColor;
      uniform vec3 uFoamColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSkyMidColor;
      uniform vec3 uFogColor;
      uniform vec3 uLightDir;
      uniform vec3 uLightColor;
      uniform vec2 uHullCenter;
      uniform vec2 uHullRadii;

      varying vec3 vWorldPos;
      varying float vSwell;
      varying float vCrest;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      // 4-octave rotated scrolling ocean surface height (broad swells + wind chop + capillary ripples)
      float oceanSurface(vec2 p, float t) {
        mat2 m1 = mat2(0.80, -0.60, 0.60, 0.80);
        mat2 m2 = mat2(0.60, 0.80, -0.80, 0.60);
        float h = 0.0;
        // Octave 1: Broad rolling ocean swells
        h += (vnoise(p * 0.16 + vec2(t * 0.11, t * 0.24)) - 0.5) * 1.25;
        p = m1 * p;
        // Octave 2: Cross-swell sea state
        h += (vnoise(p * 0.38 + vec2(-t * 0.19, t * 0.31)) - 0.5) * 0.58;
        p = m2 * p;
        // Octave 3: Wind-driven chop facets
        h += (vnoise(p * 0.95 + vec2(t * 0.36, -t * 0.28)) - 0.5) * 0.24;
        p = m1 * p;
        // Octave 4: Fine capillary moon-glint ripples
        h += (vnoise(p * 2.35 + vec2(-t * 0.52, t * 0.44)) - 0.5) * 0.095;
        return h;
      }

      void main() {
        vec2 xz = vWorldPos.xz;
        float distOrigin = length(xz);

        // Attenuate fine micro-normal frequency slightly in the far distance to prevent aliasing shimmer
        float eps = mix(0.14, 0.42, clamp(distOrigin / 95.0, 0.0, 1.0));
        float hC = oceanSurface(xz, uTime);
        float hX = oceanSurface(xz + vec2(eps, 0.0), uTime);
        float hZ = oceanSurface(xz + vec2(0.0, eps), uTime);

        // Combine macro vertex swell gradient with 4-octave FBM micro-facet normal
        vec3 N = normalize(vec3(
          -(hX - hC) / eps * 0.54,
          1.0,
          -(hZ - hC) / eps * 0.54
        ));

        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);

        // 1. Deep Atlantic water body + 3D directional moonlit wave-face shading & subsurface crest scatter
        float crestFactor = clamp(vCrest * 0.62 + (hC + 0.48) * 0.46, 0.0, 1.0);
        float moonFacet = pow(clamp(dot(N, L) * 0.55 + 0.45, 0.0, 1.0), 1.75);
        vec3 waterBody = mix(uDeepColor, uCrestColor, clamp(crestFactor * 0.52 + moonFacet * 0.48, 0.0, 1.0));
        float sss = pow(clamp(dot(V, -L) * 0.5 + 0.5, 0.0, 1.0), 2.2) * pow(crestFactor, 1.6);
        waterBody += uCrestColor * (sss * 0.58 + moonFacet * crestFactor * 0.32);

        // 2. Schlick Fresnel reflection of the starry night sky & horizon (with wet specular floor for top-down views)
        float NoV = max(dot(N, V), 0.0);
        float fresnel = 0.09 + 0.91 * pow(1.0 - NoV, 3.6);
        vec3 R = reflect(-V, N);
        vec3 skyRefl = mix(uHorizonColor, uSkyMidColor, clamp(R.y * 1.9, 0.0, 1.0));
        vec3 col = mix(waterBody, skyRefl, clamp(fresnel * 0.84, 0.0, 0.88));

        // 3. Glittering Silver-Blue Moonpath (wide wet lunar sheen + mid wave highlights + diamond glints)
        float NoH = max(dot(N, H), 0.0);
        float moonWide  = pow(NoH, 14.0) * 0.16;
        float moonBroad = pow(NoH, 36.0) * 0.36;
        float moonMid   = pow(NoH, 125.0) * 0.78;
        float moonGlint = pow(NoH, 420.0) * 2.75;
        col += uLightColor * (moonWide + moonBroad + moonMid + moonGlint);

        // 4. Subtle warm golden ship-lantern reflection shimmering on the dark water near the hull
        vec2 relHull = (xz - uHullCenter) / max(uHullRadii, vec2(1.0));
        float hullMetric = length(relHull);
        float lanternGlow = exp(-max(hullMetric - 0.95, 0.0) * 1.65) * (0.55 + 0.45 * sin(hC * 6.0 + uTime * 2.6));
        col += vec3(1.0, 0.58, 0.18) * lanternGlow * 0.16 * (0.4 + fresnel * 0.8);

        // 5. Realistic Ship Hull Waterline Wake, Bow Spray & Steep-Crest Ocean Whitecaps
        float wakeNoise = vnoise(xz * 0.85 - vec2(0.0, uTime * 1.55)) * 0.55 +
                          vnoise(xz * 2.10 - vec2(0.0, uTime * 2.35)) * 0.45;
        // Frothy collar hugging the galleon's wooden hull (hullMetric ~ 1.0..1.34) + trailing V-wake aft (+Z)
        float hullRing = smoothstep(1.42, 1.02, hullMetric) * smoothstep(0.84, 1.00, hullMetric);
        float bowV = smoothstep(0.55, 0.0, abs(abs(xz.x - uHullCenter.x) - max(0.0, (xz.y - (uHullCenter.y - uHullRadii.y)) * 0.28)))
                     * smoothstep(uHullCenter.y - uHullRadii.y - 2.0, uHullCenter.y + uHullRadii.y + 14.0, xz.y)
                     * exp(-max(0.0, hullMetric - 1.0) * 0.85);
        float hullWake = clamp((hullRing * 1.15 + bowV * 0.45) * (0.48 + wakeNoise * 0.85), 0.0, 1.0);

        // Sparse organic whitecap lace on the steepest open-sea wave ridges
        float whitecap = smoothstep(0.66, 0.92, crestFactor * 0.72 + wakeNoise * 0.42) * 0.42;
        float totalFoam = clamp(max(hullWake, whitecap), 0.0, 0.92);
        col = mix(col, uFoamColor, totalFoam);

        // 6. Seamless radial horizon fog blend so the ocean melts invisibly into the night sky
        float fogMix = smoothstep(64.0, 112.0, distOrigin);
        col = mix(col, uFogColor, fogMix);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

// ============================================================
// 3. SHARED PIRATE MATERIAL PALETTE & LIGHTING RIG
// ============================================================

export function createMaterialLibrary() {
  const turfTex = createTurfTexture('#4eb865', '#3ea356');
  const fastTurfTex = createTurfTexture('#78de87', '#63cb74');
  const shipGreenTex = createShipCanvasTurfTexture();
  const shipFastTex = createShipRumSlickTexture();
  const shipRopeTrap = createShipRopeTrapTextures();
  const sand = createSandTextures();
  const wallWood = createWallTexture();
  const deckWood = createDeckTexture();
  const darkOakWood = createRichWoodTextures({
    size: 512,
    seed: 519,
    planks: 5,
    vertical: false,
    hasJoints: true,
    hasPegs: true,
    baseRGB: [106, 63, 36],
    darkGrainRGB: [48, 25, 12],
    highlightRGB: [144, 90, 53],
    ringStrength: 0.62,
  });
  const hullDarkWood = createRichWoodTextures({
    size: 512,
    seed: 613,
    planks: 7,
    vertical: true,
    hasJoints: true,
    hasPegs: true,
    baseRGB: [68, 43, 28],
    darkGrainRGB: [27, 15, 9],
    highlightRGB: [100, 66, 43],
    ringStrength: 0.66,
  });
  const hullMidWood = createRichWoodTextures({
    size: 512,
    seed: 647,
    planks: 7,
    vertical: true,
    hasJoints: true,
    hasPegs: true,
    baseRGB: [102, 66, 41],
    darkGrainRGB: [46, 26, 14],
    highlightRGB: [142, 96, 60],
    ringStrength: 0.62,
  });
  const mahoganyWood = createRichWoodTextures({
    size: 512,
    seed: 701,
    planks: 6,
    vertical: true,
    hasJoints: false,
    hasPegs: false,
    baseRGB: [98, 46, 28],
    darkGrainRGB: [44, 17, 10],
    highlightRGB: [140, 70, 42],
    seamAlpha: 0.58,
    ringStrength: 0.64,
  });
  const walnutWood = createRichWoodTextures({
    size: 512,
    seed: 739,
    planks: 6,
    vertical: true,
    hasJoints: false,
    hasPegs: false,
    baseRGB: [72, 39, 24],
    darkGrainRGB: [30, 14, 8],
    highlightRGB: [108, 62, 38],
    seamAlpha: 0.62,
    ringStrength: 0.66,
  });
  const parlorOakTex = createRichWoodTextures({
    size: 512,
    seed: 811,
    planks: 7,
    vertical: false,
    hasJoints: true,
    hasPegs: true,
    baseRGB: [98, 58, 34],
    darkGrainRGB: [44, 22, 11],
    highlightRGB: [138, 86, 50],
    seamAlpha: 0.82,
    ringStrength: 0.68,
  });
  parlorOakTex.map.repeat.set(22, 22);
  parlorOakTex.bumpMap.repeat.set(22, 22);

  // World-space UV variants (~1 tile per 3.8 world units) for Three.js ExtrudeGeometry hulls & clock cases
  const hullDarkExtTex = cloneWoodTexWithRepeat(hullDarkWood, 0.26, 0.26);
  const hullMidExtTex = cloneWoodTexWithRepeat(hullMidWood, 0.26, 0.26);
  const mahoganyExtTex = cloneWoodTexWithRepeat(mahoganyWood, 0.26, 0.26);
  const walnutExtTex = cloneWoodTexWithRepeat(walnutWood, 0.26, 0.26);
  const deckExtTex = cloneWoodTexWithRepeat(deckWood, 0.28, 0.28);
  const boostTex = createBoostTexture();
  const ballTex = createGolfBallTextures();
  const shadowTex = createSoftShadowTexture();
  const jollyRogerTex = createJollyRogerTexture();
  const shortcutFlagTex = createShortcutFlagTexture();

  return {
    turfTex,
    fastTurfTex,
    shipGreenTex,
    shipFastTex,
    boostTex,
    shadowTex,
    jollyRogerTex,
    shortcutFlagTex,
    green: new THREE.MeshStandardMaterial({
      map: turfTex,
      roughness: 0.78,
      metalness: 0.02,
    }),
    shipGreen: new THREE.MeshStandardMaterial({
      map: shipGreenTex,
      roughness: 0.74,
      metalness: 0.04,
    }),
    fastGreen: new THREE.MeshStandardMaterial({
      map: fastTurfTex,
      roughness: 0.34,
      metalness: 0.06,
    }),
    shipFast: new THREE.MeshStandardMaterial({
      map: shipFastTex,
      roughness: 0.18,
      metalness: 0.22,
    }),
    roughBorder: new THREE.MeshStandardMaterial({
      color: '#2e884b',
      roughness: 0.86,
      metalness: 0.0,
    }),
    sand: new THREE.MeshStandardMaterial({
      map: sand.map,
      bumpMap: sand.bumpMap,
      bumpScale: 0.06,
      roughness: 0.94,
      metalness: 0.0,
    }),
    shipSand: new THREE.MeshStandardMaterial({
      map: shipRopeTrap.map,
      bumpMap: shipRopeTrap.bumpMap,
      bumpScale: 0.08,
      roughness: 0.92,
      metalness: 0.04,
    }),
    wall: new THREE.MeshStandardMaterial({
      map: wallWood.map,
      bumpMap: wallWood.bumpMap,
      bumpScale: 0.055,
      roughness: 0.64,
      metalness: 0.05,
    }),
    wallCap: new THREE.MeshStandardMaterial({
      color: '#d9b97e',
      roughness: 0.44,
      metalness: 0.14,
    }),
    wood: new THREE.MeshStandardMaterial({
      map: deckWood.map,
      bumpMap: deckWood.bumpMap,
      bumpScale: 0.06,
      roughness: 0.7,
      metalness: 0.04,
    }),
    deckWoodExtrude: new THREE.MeshStandardMaterial({
      map: deckExtTex.map,
      bumpMap: deckExtTex.bumpMap,
      bumpScale: 0.065,
      roughness: 0.74,
      metalness: 0.04,
    }),
    darkWood: new THREE.MeshStandardMaterial({
      map: darkOakWood.map,
      bumpMap: darkOakWood.bumpMap,
      bumpScale: 0.065,
      roughness: 0.74,
      metalness: 0.06,
    }),
    hullDark: new THREE.MeshStandardMaterial({
      map: hullDarkWood.map,
      bumpMap: hullDarkWood.bumpMap,
      bumpScale: 0.075,
      roughness: 0.8,
      metalness: 0.06,
    }),
    hullDarkExtrude: new THREE.MeshStandardMaterial({
      map: hullDarkExtTex.map,
      bumpMap: hullDarkExtTex.bumpMap,
      bumpScale: 0.08,
      roughness: 0.8,
      metalness: 0.06,
    }),
    hullMid: new THREE.MeshStandardMaterial({
      map: hullMidWood.map,
      bumpMap: hullMidWood.bumpMap,
      bumpScale: 0.075,
      roughness: 0.76,
      metalness: 0.06,
    }),
    hullMidExtrude: new THREE.MeshStandardMaterial({
      map: hullMidExtTex.map,
      bumpMap: hullMidExtTex.bumpMap,
      bumpScale: 0.08,
      roughness: 0.76,
      metalness: 0.06,
    }),
    mahogany: new THREE.MeshStandardMaterial({
      map: mahoganyWood.map,
      bumpMap: mahoganyWood.bumpMap,
      bumpScale: 0.06,
      roughness: 0.58,
      metalness: 0.1,
    }),
    mahoganyExtrude: new THREE.MeshStandardMaterial({
      map: mahoganyExtTex.map,
      bumpMap: mahoganyExtTex.bumpMap,
      bumpScale: 0.065,
      roughness: 0.58,
      metalness: 0.1,
    }),
    walnutDark: new THREE.MeshStandardMaterial({
      map: walnutWood.map,
      bumpMap: walnutWood.bumpMap,
      bumpScale: 0.065,
      roughness: 0.68,
      metalness: 0.08,
    }),
    walnutDarkExtrude: new THREE.MeshStandardMaterial({
      map: walnutExtTex.map,
      bumpMap: walnutExtTex.bumpMap,
      bumpScale: 0.07,
      roughness: 0.68,
      metalness: 0.08,
    }),
    parlorOakFloor: new THREE.MeshStandardMaterial({
      map: parlorOakTex.map,
      bumpMap: parlorOakTex.bumpMap,
      bumpScale: 0.085,
      roughness: 0.72,
      metalness: 0.06,
    }),
    iron: new THREE.MeshStandardMaterial({
      color: '#2f343a',
      roughness: 0.46,
      metalness: 0.68,
    }),
    gold: new THREE.MeshStandardMaterial({
      color: '#ffd147',
      emissive: '#d48906',
      emissiveIntensity: 0.18,
      roughness: 0.26,
      metalness: 0.72,
    }),
    islandSoil: new THREE.MeshStandardMaterial({
      color: '#d2a871',
      roughness: 0.88,
      flatShading: true,
    }),
    islandRock: new THREE.MeshStandardMaterial({
      color: '#6e635d',
      roughness: 0.92,
      flatShading: true,
    }),
    boost: new THREE.MeshStandardMaterial({
      map: boostTex,
      emissive: new THREE.Color('#0f8074'),
      emissiveIntensity: 0.4,
      roughness: 0.28,
    }),
    bumperBase: new THREE.MeshStandardMaterial({
      color: '#b83227',
      emissive: new THREE.Color('#801810'),
      emissiveIntensity: 0.18,
      roughness: 0.44,
      metalness: 0.14,
    }),
    bumperRing: new THREE.MeshStandardMaterial({
      color: '#ffd55a',
      emissive: new THREE.Color('#e09112'),
      emissiveIntensity: 0.26,
      roughness: 0.28,
      metalness: 0.58,
    }),
    movingGate: new THREE.MeshStandardMaterial({
      map: darkOakWood.map,
      bumpMap: darkOakWood.bumpMap,
      bumpScale: 0.06,
      roughness: 0.58,
      metalness: 0.12,
    }),
    cupInner: new THREE.MeshStandardMaterial({
      color: '#14191d',
      roughness: 0.92,
      side: THREE.DoubleSide,
    }),
    cupRim: new THREE.MeshStandardMaterial({
      color: '#f2c96b',
      roughness: 0.26,
      metalness: 0.68,
    }),
    ball: new THREE.MeshStandardMaterial({
      map: ballTex.map,
      normalMap: ballTex.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughness: 0.22,
      metalness: 0.06,
      clearcoat: 0.4,
    }),
    curveBall: new THREE.MeshStandardMaterial({
      map: createCurveBallTexture(),
      normalMap: ballTex.normalMap,
      normalScale: new THREE.Vector2(0.65, 0.65),
      emissive: new THREE.Color('#7b2cbf'),
      emissiveIntensity: 0.36,
      roughness: 0.18,
      metalness: 0.28,
    }),
    cannonBall: new THREE.MeshStandardMaterial({
      color: '#25292e',
      emissive: new THREE.Color('#3b1408'),
      emissiveIntensity: 0.22,
      roughness: 0.42,
      metalness: 0.82,
    }),
    pirateBall: new THREE.MeshStandardMaterial({
      map: createPirateBallTexture(),
      normalMap: ballTex.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      emissive: new THREE.Color('#991b1b'),
      emissiveIntensity: 0.34,
      roughness: 0.22,
      metalness: 0.35,
    }),
    magicBall: new THREE.MeshStandardMaterial({
      map: createMagicBallTexture(),
      normalMap: ballTex.normalMap,
      normalScale: new THREE.Vector2(0.55, 0.55),
      emissive: new THREE.Color('#10b981'),
      emissiveIntensity: 0.42,
      roughness: 0.15,
      metalness: 0.38,
    }),
    wingBall: new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f0f9ff'),
      normalMap: ballTex.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      emissive: new THREE.Color('#38bdf8'),
      emissiveIntensity: 0.38,
      roughness: 0.14,
      metalness: 0.3,
    }),
    lightBall: new THREE.MeshStandardMaterial({
      map: createLightBallTexture(),
      normalMap: ballTex.normalMap,
      normalScale: new THREE.Vector2(0.45, 0.45),
      emissive: new THREE.Color('#fbbf24'),
      emissiveIntensity: 0.88,
      roughness: 0.12,
      metalness: 0.45,
    }),
    conveyor: new THREE.MeshStandardMaterial({
      map: createConveyorTexture(),
      roughness: 0.52,
      metalness: 0.48,
    }),
    steampunkWall: new THREE.MeshStandardMaterial({
      map: createSteampunkWallTexture(),
      roughness: 0.42,
      metalness: 0.65,
    }),
    steampunkGreen: new THREE.MeshStandardMaterial({
      map: createSteampunkTurfTexture(),
      roughness: 0.72,
      metalness: 0.16,
    }),
    steampunkFast: new THREE.MeshStandardMaterial({
      map: createSteampunkFastTexture(),
      roughness: 0.34,
      metalness: 0.72,
    }),
    steampunkSand: new THREE.MeshStandardMaterial({
      map: createSteampunkSlagTexture(),
      roughness: 0.92,
      metalness: 0.22,
    }),
    steampunkWallCap: new THREE.MeshStandardMaterial({
      color: '#e5b154',
      roughness: 0.28,
      metalness: 0.78,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: '#d4a246',
      roughness: 0.28,
      metalness: 0.82,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: '#b8683a',
      roughness: 0.34,
      metalness: 0.76,
    }),
    castIron: new THREE.MeshStandardMaterial({
      color: '#2e333a',
      roughness: 0.56,
      metalness: 0.72,
    }),
    steampunkFlagTex: createSteampunkFlagTexture(),
    water: createWaterMaterial(),
    moonlitOcean: createMoonlitOceanMaterial(),
  };
}

/** Radiant golden-lantern filigree texture for the invisible-wall-revealing Light Ball */
export function createLightBallTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#fffbeb');
  grad.addColorStop(0.45, '#fde047');
  grad.addColorStop(0.85, '#f59e0b');
  grad.addColorStop(1, '#fef3c7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Brass lantern filigree bands
  ctx.strokeStyle = 'rgba(146, 64, 14, 0.72)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, size * 0.5);
  ctx.lineTo(size, size * 0.5);
  ctx.stroke();

  for (let i = 0; i < 4; i++) {
    const x = (i + 0.5) * (size / 4);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }

  // Radiant solar star pips
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 8; i++) {
    const x = (i + 0.5) * (size / 8);
    ctx.beginPath();
    ctx.arc(x, size * 0.28, 7, 0, Math.PI * 2);
    ctx.arc(x, size * 0.72, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}


/** Ribbed iron-slat conveyor belt with glowing amber chevrons */
export function createConveyorTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#242930';
  ctx.fillRect(0, 0, size, size);

  // Dark steel slats
  for (let y = 0; y < size; y += 32) {
    ctx.fillStyle = '#323842';
    ctx.fillRect(0, y + 3, size, 24);
    ctx.fillStyle = '#171b20';
    ctx.fillRect(0, y, size, 4);
    // Brass side rivets
    ctx.fillStyle = '#d4a246';
    ctx.fillRect(10, y + 11, 8, 8);
    ctx.fillRect(size - 18, y + 11, 8, 8);
  }

  // Glowing amber directional chevrons pointing toward -Z (top of canvas)
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let y = 44; y < size; y += 64) {
    ctx.beginPath();
    ctx.moveTo(size * 0.24, y + 20);
    ctx.lineTo(size * 0.5, y - 6);
    ctx.lineTo(size * 0.76, y + 20);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}


/** Victorian patinated verdigris-emerald baize inlaid with riveted brass horological plates & etched gear arcs */
export function createSteampunkTurfTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Deep Victorian emerald-verdigris baize base
  ctx.fillStyle = '#1b644e';
  ctx.fillRect(0, 0, size, size);

  // Tile into 4x4 horological movement baize panels with subtle bevel & brass inlay borders
  const cells = 4;
  const cw = size / cells;
  for (let gx = 0; gx < cells; gx++) {
    for (let gy = 0; gy < cells; gy++) {
      const x0 = gx * cw;
      const y0 = gy * cw;
      ctx.fillStyle = (gx + gy) % 2 === 0 ? '#1f6d55' : '#185945';
      ctx.fillRect(x0 + 3, y0 + 3, cw - 6, cw - 6);

      // Subtle warm brass inlay hairline around each panel
      ctx.strokeStyle = 'rgba(218, 168, 76, 0.34)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x0 + 4, y0 + 4, cw - 8, cw - 8);

      // Dark recessed iron seam groove
      ctx.strokeStyle = 'rgba(12, 32, 24, 0.55)';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x0 + 1, y0 + 1, cw - 2, cw - 2);

      // Brass corner rivets at panel junctions
      for (const [rx, ry] of [
        [x0 + 9, y0 + 9],
        [x0 + cw - 9, y0 + 9],
        [x0 + 9, y0 + cw - 9],
        [x0 + cw - 9, y0 + cw - 9],
      ]) {
        ctx.fillStyle = 'rgba(229, 177, 84, 0.55)';
        ctx.beginPath();
        ctx.arc(rx, ry, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Faint engraved golden horological calibration ring & degree tick marks in the center of 2x2 quadrants
  for (const [cx, cy] of [
    [128, 128],
    [384, 384],
  ]) {
    ctx.strokeStyle = 'rgba(235, 188, 94, 0.18)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.stroke();

    for (let t = 0; t < 12; t++) {
      const a = (t / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * 58, cy + Math.sin(a) * 58);
      ctx.lineTo(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76);
      ctx.stroke();
    }
  }

  // Fine woven baize felt grain
  const rng = createRng(733);
  for (let i = 0; i < 4200; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(180, 240, 215, 0.055)' : 'rgba(8, 28, 22, 0.075)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Burnished brushed-brass & copper riveted speed-runner plate for Steampunk 'fast' lanes */
export function createSteampunkFastTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, '#9a5b2c');
  grad.addColorStop(0.18, '#cf9b42');
  grad.addColorStop(0.5, '#e4b558');
  grad.addColorStop(0.82, '#cf9b42');
  grad.addColorStop(1, '#9a5b2c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Machined longitudinal brass speed grooves
  for (let x = 24; x < size - 16; x += 16) {
    ctx.fillStyle = 'rgba(255, 245, 200, 0.16)';
    ctx.fillRect(x, 0, 2, size);
    ctx.fillStyle = 'rgba(55, 32, 12, 0.22)';
    ctx.fillRect(x + 2, 0, 2, size);
  }

  // Transverse riveted boiler seams & copper rivets
  for (let y = 0; y < size; y += 64) {
    ctx.fillStyle = 'rgba(48, 26, 10, 0.42)';
    ctx.fillRect(0, y, size, 3);
    for (let rx = 14; rx < size; rx += 28) {
      ctx.fillStyle = '#f8d07a';
      ctx.beginPath();
      ctx.arc(rx, y + 10, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Coarse coal-cinder & brass-filings foundry grit texture for Steampunk 'sand' traps */
export function createSteampunkSlagTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#2d2420';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(819);
  for (let i = 0; i < 3600; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = rng();
    ctx.fillStyle =
      r > 0.86
        ? 'rgba(228, 168, 72, 0.55)'
        : r > 0.45
        ? 'rgba(72, 56, 48, 0.65)'
        : 'rgba(22, 16, 14, 0.75)';
    ctx.fillRect(x, y, 3, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Riveted copper & brass steampunk boiler-plate wall texture */
export function createSteampunkWallTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#7c4a2d';
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, 'rgba(255,215,150,0.18)');
  grad.addColorStop(0.5, 'rgba(0,0,0,0)');
  grad.addColorStop(1, 'rgba(20,10,5,0.28)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Panel seams
  ctx.strokeStyle = '#3d2112';
  ctx.lineWidth = 5;
  ctx.strokeRect(4, 4, size - 8, size - 8);
  ctx.beginPath();
  ctx.moveTo(size * 0.5, 0);
  ctx.lineTo(size * 0.5, size);
  ctx.stroke();

  // Brass rivets
  ctx.fillStyle = '#e5b154';
  const rivetXs = [18, size * 0.5 - 18, size * 0.5 + 18, size - 18];
  const rivetYs = [22, size * 0.5, size - 22];
  for (const rx of rivetXs) {
    for (const ry of rivetYs) {
      ctx.beginPath();
      ctx.arc(rx, ry, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}


/** Steampunk brass-gear pennant flag texture */
export function createSteampunkFlagTexture() {
  const w = 256;
  const h = 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 0, w, h);

  // Gold border trim
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  // Brass gear emblem in center
  const cx = w * 0.48;
  const cy = h * 0.5;
  ctx.fillStyle = '#fbbf24';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.save();
    ctx.translate(cx + Math.cos(a) * 34, cy + Math.sin(a) * 34);
    ctx.rotate(a);
    ctx.fillRect(-7, -9, 14, 18);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(cx, cy, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(cx, cy, 13, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


/** High-resolution ornate Victorian Grand Clock Face dial texture with Roman numerals */
export function createClockFaceDialTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const cx = size * 0.5;
  const cy = size * 0.5;
  const R = size * 0.485;

  // Deep clockwork emerald-slate enamel center so white & glowing balls pop with high contrast
  const bgGrad = ctx.createRadialGradient(cx, cy, R * 0.04, cx, cy, R);
  bgGrad.addColorStop(0, '#2a4d42');
  bgGrad.addColorStop(0.54, '#1b3830');
  bgGrad.addColorStop(0.72, '#132822');
  bgGrad.addColorStop(0.73, '#f3e3be');
  bgGrad.addColorStop(0.92, '#dfca96');
  bgGrad.addColorStop(0.94, '#b8862b');
  bgGrad.addColorStop(1.0, '#784e16');
  ctx.fillStyle = bgGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();

  // Subtle sunburst guilloche rays inside enamel face
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 24; i++) {
    ctx.rotate((Math.PI * 2) / 24);
    ctx.beginPath();
    ctx.moveTo(R * 0.12, 0);
    ctx.lineTo(R * 0.71, 0);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(245, 200, 90, 0.14)' : 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = i % 2 === 0 ? 4 : 2;
    ctx.stroke();
  }
  ctx.restore();

  // Ornate concentric brass inlay rings
  const rings = [
    { r: R * 0.94, w: 12, col: '#d4a246' },
    { r: R * 0.725, w: 10, col: '#b8862b' },
    { r: R * 0.685, w: 4, col: 'rgba(251, 191, 36, 0.55)' },
    { r: R * 0.46, w: 5, col: 'rgba(212, 162, 70, 0.35)' },
    { r: R * 0.22, w: 6, col: 'rgba(251, 191, 36, 0.48)' },
  ];
  for (const rg of rings) {
    ctx.beginPath();
    ctx.arc(cx, cy, rg.r, 0, Math.PI * 2);
    ctx.strokeStyle = rg.col;
    ctx.lineWidth = rg.w;
    ctx.stroke();
  }

  // 60 precision minute ticks around the chapter ring
  for (let m = 0; m < 60; m++) {
    const ang = (m / 60) * Math.PI * 2 - Math.PI / 2;
    const isHour = m % 5 === 0;
    const r0 = isHour ? R * 0.89 : R * 0.905;
    const r1 = R * 0.935;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
    ctx.strokeStyle = isHour ? '#2c1c0c' : 'rgba(44, 28, 12, 0.55)';
    ctx.lineWidth = isHour ? 7 : 3;
    ctx.stroke();
  }

  // Bold Victorian Roman Numerals (XII at top = North = -Z)
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let h = 0; h < 12; h++) {
    const ang = (h / 12) * Math.PI * 2 - Math.PI / 2;
    const nr = R * 0.815;
    const nx = cx + Math.cos(ang) * nr;
    const ny = cy + Math.sin(ang) * nr;
    ctx.save();
    ctx.translate(nx, ny);
    ctx.rotate(ang + Math.PI / 2);
    ctx.font = h % 3 === 0 ? 'bold 58px Georgia, serif' : 'bold 46px Georgia, serif';
    ctx.fillStyle = h % 3 === 0 ? '#1b140d' : '#3a2815';
    ctx.fillText(numerals[h], 0, 2);
    ctx.restore();
  }

  // Decorative inner compass/gear ticks at cardinal hours (12, 3, 6, 9)
  for (let c = 0; c < 4; c++) {
    const ang = (c / 4) * Math.PI * 2 - Math.PI / 2;
    const gx = cx + Math.cos(ang) * R * 0.62;
    const gy = cy + Math.sin(ang) * R * 0.62;
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(gx, gy, 11, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}


/** Iridescent emerald-gold celestial texture for the weather-defying Magic Ball */
export function createMagicBallTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#059669');
  grad.addColorStop(0.5, '#14b8a6');
  grad.addColorStop(1, '#f59e0b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Shimmering golden arcane ribbons & star flecks
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 243, 176, 0.78)' : 'rgba(167, 243, 208, 0.65)';
    ctx.lineWidth = i % 2 === 0 ? 10 : 6;
    ctx.beginPath();
    ctx.moveTo(0, i * 44);
    ctx.bezierCurveTo(size * 0.35, i * 44 + 28, size * 0.65, i * 44 - 24, size, i * 44 + 14);
    ctx.stroke();
  }

  const rng = createRng(888);
  ctx.fillStyle = '#fffbeb';
  for (let s = 0; s < 36; s++) {
    const sx = rng() * size;
    const sy = rng() * size;
    const r = 1.8 + rng() * 2.6;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}


/** Swirling arcane violet/cyan vortex texture for the Curve Ball */
/** Obsidian & crimson pirate golf ball with golden skull-and-crossbones trim */
export function createPirateBallTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#2a0b12');
  grad.addColorStop(0.35, '#190c14');
  grad.addColorStop(0.5, '#7f1d1d');
  grad.addColorStop(0.65, '#190c14');
  grad.addColorStop(1, '#2a0b12');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(0, 96, 512, 7);
  ctx.fillRect(0, 153, 512, 7);

  for (const cx of [128, 384]) {
    const cy = 128;
    ctx.save();
    ctx.translate(cx, cy);

    ctx.strokeStyle = '#fde68a';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-26, -16);
    ctx.lineTo(26, 18);
    ctx.moveTo(26, -16);
    ctx.lineTo(-26, 18);
    ctx.stroke();

    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.arc(0, -4, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-8, 6, 16, 10);

    ctx.fillStyle = '#190c14';
    ctx.beginPath();
    ctx.arc(-5.5, -5, 3.6, 0, Math.PI * 2);
    ctx.arc(5.5, -5, 3.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillRect(-1.5, 0, 3, 4);
    ctx.fillRect(-5, 11, 2, 5);
    ctx.fillRect(-1, 11, 2, 5);
    ctx.fillRect(3, 11, 2, 5);

    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


export function createCurveBallTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#5a189a');
  grad.addColorStop(0.5, '#7b2cbf');
  grad.addColorStop(1, '#3a0ca3');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  for (let i = -2; i < 8; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(76, 201, 240, 0.85)' : 'rgba(255, 224, 102, 0.55)';
    ctx.lineWidth = i % 2 === 0 ? 18 : 8;
    ctx.beginPath();
    ctx.moveTo(i * 48 - 40, 0);
    ctx.bezierCurveTo(i * 48 + 30, size * 0.33, i * 48 - 20, size * 0.66, i * 48 + 56, size);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}


/** Golden tropical Caribbean diorama 3-point + hemisphere lighting rig */
export function setupLighting(scene) {
  const hemi = new THREE.HemisphereLight('#d6f3ff', '#5c7c48', 0.98);
  hemi.position.set(0, 30, 0);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight('#fff0cf', 1.82);
  sun.position.set(17, 26, 15);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 92;
  const d = 30;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);

  const rim = new THREE.DirectionalLight('#7fd8ff', 0.58);
  rim.position.set(-18, 13, -16);
  scene.add(rim);

  return { hemi, sun, rim, baseSunIntensity: 1.82, baseHemiIntensity: 0.98 };
}

/** Atmospheric presets across the 18-hole time-of-day & storm voyage */
export const ATMOSPHERE_PRESETS = {
  morning: {
    skyTop: '#165a96',
    skyMid: '#4eb7dc',
    skyHorizon: '#ffe0a8',
    skyBottom: '#8cd3dc',
    sunDir: [0.58, 0.52, -0.62],
    sunColor: '#ffe8b3',
    sunGlow: 1.0,
    moonMode: 0,
    stars: 0.0,
    fogColor: '#b2e0e8',
    hemiSky: '#d6f3ff',
    hemiGround: '#5c7c48',
    hemiInt: 0.98,
    sunLightColor: '#fff0cf',
    sunInt: 1.82,
    sunPos: [17, 26, 15],
    rimColor: '#7fd8ff',
    rimInt: 0.58,
    cloudColor: '#fffaf0',
    cloudEmissive: '#ffe9c8',
    cloudEmissiveInt: 0.24,
    waterDeep: '#0c6e8c',
    waterShallow: '#2ad8c6',
    waterFoam: '#eafffc',
    exposure: 1.08,
    moonlitBall: false,
  },
  afternoon: {
    skyTop: '#144c8a',
    skyMid: '#43a5d6',
    skyHorizon: '#ffd596',
    skyBottom: '#7ec7d8',
    sunDir: [0.68, 0.44, -0.58],
    sunColor: '#ffdc99',
    sunGlow: 1.05,
    moonMode: 0,
    stars: 0.0,
    fogColor: '#a8d8e6',
    hemiSky: '#d4eeff',
    hemiGround: '#567545',
    hemiInt: 0.94,
    sunLightColor: '#ffe7ba',
    sunInt: 1.86,
    sunPos: [20, 23, 14],
    rimColor: '#78d2ff',
    rimInt: 0.56,
    cloudColor: '#fff5e4',
    cloudEmissive: '#ffdca8',
    cloudEmissiveInt: 0.22,
    waterDeep: '#0a6585',
    waterShallow: '#24cfbe',
    waterFoam: '#e8fffb',
    exposure: 1.07,
    moonlitBall: false,
  },
  sunset: {
    skyTop: '#2c1e54',
    skyMid: '#b84a62',
    skyHorizon: '#ff9652',
    skyBottom: '#7a4562',
    sunDir: [-0.62, 0.16, -0.76],
    sunColor: '#ff9d42',
    sunGlow: 1.25,
    moonMode: 0,
    stars: 0.22,
    fogColor: '#d98a6c',
    hemiSky: '#ffc299',
    hemiGround: '#4a3538',
    hemiInt: 0.86,
    sunLightColor: '#ff9e5e',
    sunInt: 1.72,
    sunPos: [-20, 14, -18],
    rimColor: '#9b72ff',
    rimInt: 0.65,
    cloudColor: '#ffd4b8',
    cloudEmissive: '#ff7b47',
    cloudEmissiveInt: 0.34,
    waterDeep: '#1b3b5c',
    waterShallow: '#cc6d5e',
    waterFoam: '#ffe5c8',
    exposure: 1.04,
    moonlitBall: false,
  },
  overcast: {
    skyTop: '#1c2b38',
    skyMid: '#3d5668',
    skyHorizon: '#708a99',
    skyBottom: '#435866',
    sunDir: [0.35, 0.65, -0.5],
    sunColor: '#c4d8e6',
    sunGlow: 0.32,
    moonMode: 0,
    stars: 0.0,
    fogColor: '#667e8c',
    hemiSky: '#9db6c7',
    hemiGround: '#32423a',
    hemiInt: 0.82,
    sunLightColor: '#d6e5f0',
    sunInt: 1.12,
    sunPos: [12, 26, 12],
    rimColor: '#6aa4c4',
    rimInt: 0.55,
    cloudColor: '#778a96',
    cloudEmissive: '#354857',
    cloudEmissiveInt: 0.22,
    waterDeep: '#0b384d',
    waterShallow: '#1f7082',
    waterFoam: '#cde5eb',
    exposure: 0.98,
    moonlitBall: false,
  },
  moonlit: {
    skyTop: '#030818',
    skyMid: '#0c1d3e',
    skyHorizon: '#1c3863',
    skyBottom: '#061124',
    sunDir: [-0.38, 0.26, -0.89],
    sunColor: '#e0f0ff',
    sunGlow: 1.32,
    moonMode: 1,
    stars: 1.0,
    fogColor: '#0c1e38',
    hemiSky: '#86bbf2',
    hemiGround: '#182636',
    hemiInt: 0.76,
    sunLightColor: '#beddff',
    sunInt: 1.34,
    sunPos: [-17, 23, -18],
    rimColor: '#48cae4',
    rimInt: 0.88,
    cloudColor: '#2d4463',
    cloudEmissive: '#132847',
    cloudEmissiveInt: 0.32,
    waterDeep: '#031729',
    waterShallow: '#128294',
    waterFoam: '#bae6fd',
    exposure: 1.04,
    moonlitBall: true,
  },
  moonlit_aloft: {
    skyTop: '#020614',
    skyMid: '#091a3a',
    skyHorizon: '#17345e',
    skyBottom: '#040d1e',
    sunDir: [-0.36, 0.095, -0.928],
    sunColor: '#e8f4ff',
    sunGlow: 1.48,
    moonMode: 1,
    stars: 1.0,
    fogColor: '#0a1c36',
    hemiSky: '#8ec5ff',
    hemiGround: '#162438',
    hemiInt: 0.74,
    sunLightColor: '#c6e2ff',
    sunInt: 1.48,
    sunPos: [-18, 23, -19],
    rimColor: '#38bdf8',
    rimInt: 0.96,
    cloudColor: '#263c5c',
    cloudEmissive: '#102442',
    cloudEmissiveInt: 0.34,
    waterDeep: '#021022',
    waterShallow: '#0e4f73',
    waterFoam: '#dbeafe',
    exposure: 1.05,
    moonlitBall: true,
  },
  moonlit_cabin: {
    skyTop: '#020613',
    skyMid: '#0b1833',
    skyHorizon: '#192e52',
    skyBottom: '#050b17',
    sunDir: [-0.38, 0.26, -0.89],
    sunColor: '#dbeafe',
    sunGlow: 1.25,
    moonMode: 1,
    stars: 0.95,
    fogColor: '#0b182e',
    hemiSky: '#8ebcf2',
    hemiGround: '#241714',
    hemiInt: 0.75,
    sunLightColor: '#ffd99e',
    sunInt: 1.38,
    sunPos: [-14, 20, -14],
    rimColor: '#60a5fa',
    rimInt: 0.88,
    cloudColor: '#24354f',
    cloudEmissive: '#111f36',
    cloudEmissiveInt: 0.24,
    waterDeep: '#031324',
    waterShallow: '#135375',
    waterFoam: '#bae6fd',
    exposure: 1.05,
    moonlitBall: true,
  },
  tempest: {
    skyTop: '#030712',
    skyMid: '#0d1a30',
    skyHorizon: '#1f344f',
    skyBottom: '#081221',
    sunDir: [-0.40, 0.30, -0.86],
    sunColor: '#c7e0ff',
    sunGlow: 0.96,
    moonMode: 1,
    stars: 0.52,
    fogColor: '#101f33',
    hemiSky: '#78a2cf',
    hemiGround: '#162230',
    hemiInt: 0.74,
    sunLightColor: '#b0d0fa',
    sunInt: 1.22,
    sunPos: [-16, 22, -17],
    rimColor: '#4cc9f0',
    rimInt: 0.86,
    cloudColor: '#243347',
    cloudEmissive: '#111f33',
    cloudEmissiveInt: 0.28,
    waterDeep: '#031524',
    waterShallow: '#0e7482',
    waterFoam: '#a5f3fc',
    exposure: 1.03,
    moonlitBall: true,
  },
  brass_dusk: {
    skyTop: '#2b1d2e',
    skyMid: '#7c4338',
    skyHorizon: '#e59a54',
    skyBottom: '#2d2324',
    sunDir: [-0.5, 0.25, -0.75],
    sunColor: '#ffbe6b',
    sunGlow: 1.05,
    moonMode: 0,
    stars: 0.15,
    fogColor: '#8d5742',
    hemiSky: '#ffd9a8',
    hemiGround: '#3d2b24',
    hemiInt: 0.92,
    sunLightColor: '#ffcf86',
    sunInt: 1.95,
    sunPos: [-12, 16, -10],
    rimColor: '#60a5fa',
    rimInt: 0.45,
    cloudColor: '#f5cfa0',
    cloudEmissive: '#78350f',
    cloudEmissiveInt: 0.22,
    waterDeep: '#1a2b34',
    waterShallow: '#2f5662',
    waterFoam: '#fcd34d',
    exposure: 1.06,
    moonlitBall: false,
  },
  gaslight: {
    skyTop: '#111827',
    skyMid: '#282c3d',
    skyHorizon: '#925d36',
    skyBottom: '#151922',
    sunDir: [0.4, 0.3, -0.8],
    sunColor: '#fbbf24',
    sunGlow: 0.6,
    moonMode: 0.65,
    stars: 0.55,
    fogColor: '#362d33',
    hemiSky: '#fde68a',
    hemiGround: '#1f242e',
    hemiInt: 0.78,
    sunLightColor: '#fcd34d',
    sunInt: 1.45,
    sunPos: [10, 17, 8],
    rimColor: '#38bdf8',
    rimInt: 0.55,
    cloudColor: '#6b6570',
    cloudEmissive: '#78350f',
    cloudEmissiveInt: 0.18,
    waterDeep: '#0f1d28',
    waterShallow: '#1e3c4c',
    waterFoam: '#fde68a',
    exposure: 1.04,
    moonlitBall: true,
  },
  foundry: {
    skyTop: '#241418',
    skyMid: '#642c24',
    skyHorizon: '#d97736',
    skyBottom: '#221512',
    sunDir: [0.35, 0.22, -0.85],
    sunColor: '#fb923c',
    sunGlow: 1.15,
    moonMode: 0,
    stars: 0.08,
    fogColor: '#6e3a2c',
    hemiSky: '#fed7aa',
    hemiGround: '#361f18',
    hemiInt: 0.88,
    sunLightColor: '#fdba74',
    sunInt: 1.85,
    sunPos: [11, 15, -9],
    rimColor: '#fbbf24',
    rimInt: 0.52,
    cloudColor: '#c28b70',
    cloudEmissive: '#9a3412',
    cloudEmissiveInt: 0.28,
    waterDeep: '#1d242b',
    waterShallow: '#374852',
    waterFoam: '#fdba74',
    exposure: 1.06,
    moonlitBall: false,
  },
  clockwork_night: {
    skyTop: '#090e1c',
    skyMid: '#18243c',
    skyHorizon: '#3c4a66',
    skyBottom: '#0b101a',
    sunDir: [-0.35, 0.45, -0.78],
    sunColor: '#c7d2fe',
    sunGlow: 0.45,
    moonMode: 1,
    stars: 0.92,
    fogColor: '#1b263b',
    hemiSky: '#a5b4fc',
    hemiGround: '#1a202c',
    hemiInt: 0.72,
    sunLightColor: '#fde68a',
    sunInt: 1.32,
    sunPos: [-9, 19, 10],
    rimColor: '#38bdf8',
    rimInt: 0.65,
    cloudColor: '#435069',
    cloudEmissive: '#1e293b',
    cloudEmissiveInt: 0.16,
    waterDeep: '#0a1626',
    waterShallow: '#16354d',
    waterFoam: '#7dd3fc',
    exposure: 1.05,
    moonlitBall: true,
  },
  aether_dawn: {
    skyTop: '#1b3147',
    skyMid: '#4f7a8a',
    skyHorizon: '#e8b67d',
    skyBottom: '#1c2b33',
    sunDir: [0.55, 0.28, -0.72],
    sunColor: '#fde68a',
    sunGlow: 0.95,
    moonMode: 0,
    stars: 0.12,
    fogColor: '#7a8a8e',
    hemiSky: '#e0f2fe',
    hemiGround: '#334155',
    hemiInt: 0.96,
    sunLightColor: '#fef08a',
    sunInt: 1.9,
    sunPos: [13, 18, -8],
    rimColor: '#38bdf8',
    rimInt: 0.42,
    cloudColor: '#f1f5f9',
    cloudEmissive: '#b45309',
    cloudEmissiveInt: 0.12,
    waterDeep: '#123040',
    waterShallow: '#225e6e',
    waterFoam: '#bae6fd',
    exposure: 1.06,
    moonlitBall: false,
  },
  cabin_warm: {
    skyTop: '#160d18',
    skyMid: '#3a1d28',
    skyHorizon: '#b46238',
    skyBottom: '#1c1210',
    sunDir: [-0.48, 0.28, -0.82],
    sunColor: '#ffbe6b',
    sunGlow: 0.75,
    moonMode: 0.4,
    stars: 0.35,
    fogColor: '#3d241c',
    hemiSky: '#ffe0b2',
    hemiGround: '#2b1912',
    hemiInt: 0.88,
    sunLightColor: '#ffd28e',
    sunInt: 1.56,
    sunPos: [-12, 18, 12],
    rimColor: '#fb923c',
    rimInt: 0.58,
    cloudColor: '#8c5a48',
    cloudEmissive: '#7c2d12',
    cloudEmissiveInt: 0.22,
    waterDeep: '#0f1f2c',
    waterShallow: '#295366',
    waterFoam: '#fde68a',
    exposure: 1.06,
    moonlitBall: true,
  },
  bilge_glow: {
    skyTop: '#030811',
    skyMid: '#091a26',
    skyHorizon: '#113a42',
    skyBottom: '#040d14',
    sunDir: [-0.36, 0.52, -0.76],
    sunColor: '#99f6e4',
    sunGlow: 0.48,
    moonMode: 1,
    stars: 0.55,
    fogColor: '#0b222c',
    hemiSky: '#67e8f9',
    hemiGround: '#111d24',
    hemiInt: 0.78,
    sunLightColor: '#a5f3fc',
    sunInt: 1.18,
    sunPos: [-12, 22, -12],
    rimColor: '#2dd4bf',
    rimInt: 0.92,
    cloudColor: '#1d3640',
    cloudEmissive: '#0d4a4d',
    cloudEmissiveInt: 0.3,
    waterDeep: '#031720',
    waterShallow: '#0d9488',
    waterFoam: '#99f6e4',
    exposure: 1.04,
    moonlitBall: true,
  },
};

/** Apply time-of-day, wet sheen, moonlight, and water mood to the active scene */
export function applyAtmosphere(scene, renderer, lighting, skyDome, clouds, mats, weather) {
  const key = weather?.timeOfDay || 'morning';
  const p = ATMOSPHERE_PRESETS[key] || ATMOSPHERE_PRESETS.morning;
  const rain = weather?.rain || 0;

  // 1. Sky Dome Uniforms
  const su = skyDome.material.uniforms;
  su.uTopColor.value.set(p.skyTop);
  su.uMidColor.value.set(p.skyMid);
  su.uHorizonColor.value.set(p.skyHorizon);
  su.uBottomColor.value.set(p.skyBottom);
  su.uSunDir.value.set(p.sunDir[0], p.sunDir[1], p.sunDir[2]).normalize();
  su.uSunColor.value.set(p.sunColor);
  su.uSunGlow.value = p.sunGlow;
  su.uMoonMode.value = p.moonMode;
  su.uStarIntensity.value = p.stars;
  su.uFlash.value = 0;

  // 2. Fog & Renderer Exposure
  scene.fog.color.set(p.fogColor);
  scene.fog.near = rain > 0.4 ? 38 : 52;
  scene.fog.far = rain > 0.4 ? 115 : 145;
  renderer.toneMappingExposure = p.exposure;

  // 3. Lights
  lighting.hemi.color.set(p.hemiSky);
  lighting.hemi.groundColor.set(p.hemiGround);
  lighting.hemi.intensity = p.hemiInt;
  lighting.baseHemiIntensity = p.hemiInt;

  lighting.sun.color.set(p.sunLightColor);
  lighting.sun.intensity = p.sunInt;
  lighting.baseSunIntensity = p.sunInt;
  lighting.sun.position.set(p.sunPos[0], p.sunPos[1], p.sunPos[2]);

  lighting.rim.color.set(p.rimColor);
  lighting.rim.intensity = p.rimInt;

  // 4. Clouds
  if (clouds.userData.mat) {
    clouds.userData.mat.color.set(p.cloudColor);
    clouds.userData.mat.emissive.set(p.cloudEmissive);
    clouds.userData.mat.emissiveIntensity = p.cloudEmissiveInt;
  }

  // 5. Lagoon & Open-Ocean Water Palettes + Specular Moonlight Direction
  const wu = mats.water.uniforms;
  wu.uDeepColor.value.set(p.waterDeep);
  wu.uShallowColor.value.set(p.waterShallow);
  wu.uFoamColor.value.set(p.waterFoam);
  if (wu.uLightDir) {
    wu.uLightDir.value.set(p.sunDir[0], Math.max(0.18, p.sunDir[1]), p.sunDir[2]).normalize();
    wu.uLightColor.value.set(p.sunColor);
    wu.uSkyColor.value.set(p.skyHorizon);
  }
  if (mats.moonlitOcean) {
    const ou = mats.moonlitOcean.uniforms;
    ou.uDeepColor.value.set(p.moonMode > 0.5 ? '#020916' : p.waterDeep);
    ou.uCrestColor.value.set(p.moonMode > 0.5 ? '#0e3c61' : p.waterShallow);
    ou.uFoamColor.value.set(p.waterFoam);
    ou.uHorizonColor.value.set(p.skyHorizon);
    ou.uSkyMidColor.value.set(p.skyMid);
    ou.uFogColor.value.set(p.fogColor);
    ou.uLightDir.value.set(p.sunDir[0], Math.max(0.2, p.sunDir[1]), p.sunDir[2]).normalize();
    ou.uLightColor.value.set(p.sunColor);
  }

  // 6. Wet Slippery Glossy Sheen on Rainy Holes
  const wet = Math.min(1, rain);
  mats.green.roughness = 0.78 - wet * 0.52;
  mats.green.metalness = 0.02 + wet * 0.14;
  if (mats.shipGreen) {
    mats.shipGreen.roughness = 0.74 - wet * 0.48;
    mats.shipGreen.metalness = 0.04 + wet * 0.14;
  }
  mats.fastGreen.roughness = 0.34 - wet * 0.18;
  if (mats.shipFast) {
    mats.shipFast.roughness = 0.18 - wet * 0.08;
  }
  mats.wood.roughness = 0.70 - wet * 0.42;
  mats.wood.metalness = 0.04 + wet * 0.12;

  // 7. Subtle moonlit rim glow on standard white ball so it pops crisply at night
  if (p.moonlitBall) {
    mats.ball.emissive.set('#46688a');
    mats.ball.emissiveIntensity = 0.32;
  } else {
    mats.ball.emissive.set('#000000');
    mats.ball.emissiveIntensity = 0;
  }
}

// ============================================================
// 4. PROCEDURAL STYLIZED 3D PIRATE SCENERY PROPS
// ============================================================

/** Tropical swaying curved coconut palm tree */
export function createPalmTree(scale = 1, variant = 0) {
  const group = new THREE.Group();
  const rng = createRng(variant * 73 + 19);

  const trunkMat = new THREE.MeshStandardMaterial({ color: '#9c6e44', roughness: 0.86, flatShading: true });
  const trunkDarkMat = new THREE.MeshStandardMaterial({ color: '#7f5532', roughness: 0.88, flatShading: true });
  const frondPalettes = ['#3da854', '#2e9552', '#52b85b'];
  const frondMat = new THREE.MeshStandardMaterial({
    color: frondPalettes[variant % frondPalettes.length],
    roughness: 0.68,
    flatShading: true,
    side: THREE.DoubleSide,
  });

  // Curved segmented trunk
  const segments = 6;
  const leanAngle = rng() * Math.PI * 2;
  const leanAmt = 0.09 + rng() * 0.09;
  let curX = 0;
  let curY = 0;
  let curZ = 0;

  for (let i = 0; i < segments; i++) {
    const rBot = 0.16 - i * 0.015;
    const rTop = 0.145 - i * 0.015;
    const segH = 0.42;
    const seg = new THREE.Mesh(
      new THREE.CylinderGeometry(rTop, rBot, segH + 0.04, 7),
      i % 2 === 0 ? trunkMat : trunkDarkMat
    );
    const curve = Math.pow((i + 0.5) / segments, 1.35) * leanAmt * 5.2;
    const nx = Math.cos(leanAngle) * curve;
    const nz = Math.sin(leanAngle) * curve;
    seg.position.set(nx, curY + segH * 0.5, nz);
    seg.rotation.z = -Math.cos(leanAngle) * (i * 0.065);
    seg.rotation.x = Math.sin(leanAngle) * (i * 0.065);
    seg.castShadow = true;
    seg.receiveShadow = true;
    group.add(seg);
    curX = nx;
    curY += segH * 0.94;
    curZ = nz;
  }

  // Crown group at top of trunk
  const crown = new THREE.Group();
  crown.position.set(curX, curY + 0.06, curZ);

  // Cluster of coconuts
  const cocoMat = new THREE.MeshStandardMaterial({ color: '#5c3820', roughness: 0.82, flatShading: true });
  for (let c = 0; c < 3; c++) {
    const a = (c / 3) * Math.PI * 2 + variant;
    const coco = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), cocoMat);
    coco.position.set(Math.cos(a) * 0.13, -0.06, Math.sin(a) * 0.13);
    coco.castShadow = true;
    crown.add(coco);
  }

  // Radiating drooping palm fronds
  const frondCount = 6 + (variant % 2);
  for (let f = 0; f < frondCount; f++) {
    const frondGroup = new THREE.Group();
    frondGroup.rotation.y = (f / frondCount) * Math.PI * 2 + rng() * 0.25;

    // Two-piece bent leaf frond
    const innerLeaf = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.88, 4), frondMat);
    innerLeaf.rotation.z = -Math.PI * 0.42;
    innerLeaf.scale.set(0.32, 1, 1.0);
    innerLeaf.position.set(0.42, 0.12, 0);
    innerLeaf.castShadow = true;
    frondGroup.add(innerLeaf);

    const tipLeaf = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.72, 4), frondMat);
    tipLeaf.rotation.z = -Math.PI * 0.72;
    tipLeaf.scale.set(0.28, 1, 0.95);
    tipLeaf.position.set(0.98, -0.08, 0);
    tipLeaf.castShadow = true;
    frondGroup.add(tipLeaf);

    crown.add(frondGroup);
  }

  group.add(crown);
  group.scale.setScalar(scale);
  return group;
}

/** Backwards-compatible alias that now spawns lush pirate palm trees */
export function createStylizedTree(scale = 1, variant = 0) {
  return createPalmTree(scale, variant);
}

/** Tropical island fern bush with vibrant hibiscus blossoms */
export function createStylizedBush(scale = 1, seed = 1) {
  const rng = createRng(seed);
  const group = new THREE.Group();
  const greens = ['#339b4e', '#4ab85d', '#247f45'];
  for (let i = 0; i < 3; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: greens[i % greens.length],
      roughness: 0.78,
      flatShading: true,
    });
    const r = 0.28 + rng() * 0.14;
    const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat);
    mesh.position.set((rng() - 0.5) * 0.36, r * 0.75, (rng() - 0.5) * 0.36);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // Tropical hibiscus flowers (coral red, mango gold, orchid pink)
  const flowerColors = ['#ff595e', '#ffd166', '#ff85a1'];
  for (let i = 0; i < 3; i++) {
    const fMat = new THREE.MeshStandardMaterial({
      color: flowerColors[Math.floor(rng() * flowerColors.length)],
      roughness: 0.48,
      emissive: '#ffffff',
      emissiveIntensity: 0.1,
    });
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), fMat);
    dot.position.set((rng() - 0.5) * 0.42, 0.3 + rng() * 0.16, (rng() - 0.5) * 0.42);
    group.add(dot);
  }

  group.scale.setScalar(scale);
  return group;
}

/** Faceted coastal limestone/volcanic rock */
export function createStylizedRock(scale = 1, seed = 1) {
  const rng = createRng(seed);
  const geo = new THREE.DodecahedronGeometry(0.42, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const sx = 0.85 + rng() * 0.35;
    const sy = 0.6 + rng() * 0.32;
    const sz = 0.85 + rng() * 0.35;
    pos.setXYZ(i, pos.getX(i) * sx, pos.getY(i) * sy, pos.getZ(i) * sz);
  }
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    color: rng() > 0.5 ? '#8f8780' : '#7a726c',
    roughness: 0.88,
    flatShading: true,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.scale.setScalar(scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Overflowing Pirate Treasure Chest brimming with gleaming gold doubloons */
export function createTreasureChest(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const woodMat = getSharedPropWoodMat();
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#ffd447',
    emissive: '#c97e00',
    emissiveIntensity: 0.24,
    roughness: 0.25,
    metalness: 0.78,
  });
  const rubyMat = new THREE.MeshStandardMaterial({
    color: '#e63946',
    emissive: '#a01120',
    emissiveIntensity: 0.25,
    roughness: 0.2,
    metalness: 0.3,
  });

  // Chest base box
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.5, 0.58), woodMat);
  base.position.y = 0.25;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Brass corner bands & lockplate
  for (const sx of [-0.38, 0.38]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.62), goldMat);
    band.position.set(sx, 0.26, 0);
    group.add(band);
  }
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.08), goldMat);
  lock.position.set(0, 0.34, 0.3);
  group.add(lock);

  // Mound of gleaming gold coins inside
  const coinMound = new THREE.Mesh(new THREE.SphereGeometry(0.36, 10, 8), goldMat);
  coinMound.scale.set(1.15, 0.52, 0.72);
  coinMound.position.set(0, 0.48, 0);
  group.add(coinMound);

  // A couple sparkling gems on the hoard
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), rubyMat);
  gem.position.set(0.14, 0.64, 0.04);
  group.add(gem);

  // Cracked-open domed lid tilted backward
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 0.5, -0.28);
  lidGroup.rotation.x = -0.62;
  const lid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.29, 0.29, 0.92, 10, 1, false, 0, Math.PI),
    woodMat
  );
  lid.rotation.z = Math.PI / 2;
  lid.rotation.y = Math.PI;
  lid.position.set(0, 0, 0.28);
  lid.castShadow = true;
  lidGroup.add(lid);

  const lidBottom = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.05, 0.58), woodMat);
  lidBottom.position.set(0, 0, 0.28);
  lidGroup.add(lidBottom);

  for (const sx of [-0.38, 0.38]) {
    const lBand = new THREE.Mesh(new THREE.TorusGeometry(0.295, 0.035, 6, 12, Math.PI), goldMat);
    lBand.rotation.y = Math.PI / 2;
    lBand.position.set(sx, 0, 0.28);
    lidGroup.add(lBand);
  }
  group.add(lidGroup);

  group.rotation.y = rotY;
  group.scale.setScalar(scale);
  return group;
}

/**
 * Interactive Playable Mystery Loot Chest placed on the fairway.
 * All chests look identical from the outside (no floating reveal above it!)
 * so players cannot tell whether it holds a special ball or is an empty decoy until struck.
 */
export function createLootChest(itemType = 'curve', rotY = 0) {
  const group = new THREE.Group();
  const isEmpty = itemType === 'empty';

  const woodMat = getSharedPropWoodMat();
  const darkInsideMat = new THREE.MeshStandardMaterial({ color: '#24140a', roughness: 0.92 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#ffd859',
    emissive: '#d48906',
    emissiveIntensity: 0.34,
    roughness: 0.22,
    metalness: 0.82,
  });
  // Unified mystery amber-gold clasp gem (never spoils what's inside!)
  const gemMat = new THREE.MeshStandardMaterial({
    color: '#ffe066',
    emissive: '#f59f00',
    emissiveIntensity: 0.85,
    roughness: 0.16,
    metalness: 0.35,
  });

  const chestBody = new THREE.Group();
  chestBody.rotation.y = rotY;
  group.add(chestBody);

  // Chest base
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.42, 0.5), woodMat);
  base.position.y = 0.21;
  base.castShadow = true;
  base.receiveShadow = true;
  chestBody.add(base);

  // Gleaming gold trim bands & mystery lockplate
  for (const sx of [-0.31, 0.31]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.44, 0.54), goldMat);
    band.position.set(sx, 0.22, 0);
    chestBody.add(band);
  }
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.17, 0.08), goldMat);
  lock.position.set(0, 0.32, 0.26);
  chestBody.add(lock);

  const claspGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), gemMat);
  claspGem.position.set(0, 0.32, 0.31);
  chestBody.add(claspGem);

  // Interior: empty dark hollow for decoys, or gleaming gold coin mound for real loot!
  if (isEmpty) {
    const hollow = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.04, 0.38), darkInsideMat);
    hollow.position.set(0, 0.415, 0);
    chestBody.add(hollow);
  } else {
    const coinMound = new THREE.Mesh(new THREE.SphereGeometry(0.29, 10, 8), goldMat);
    coinMound.scale.set(1.12, 0.46, 0.7);
    coinMound.position.set(0, 0.4, 0);
    chestBody.add(coinMound);
  }

  // Hinged domed lid (starts closed at rotation.x = 0, opens to -1.18)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.42, -0.25);

  const lid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.25, 0.76, 12, 1, false, 0, Math.PI),
    woodMat
  );
  lid.rotation.z = Math.PI / 2;
  lid.rotation.y = Math.PI;
  lid.position.set(0, 0, 0.25);
  lid.castShadow = true;
  lidPivot.add(lid);

  const lidFloor = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.5), woodMat);
  lidFloor.position.set(0, 0, 0.25);
  lidPivot.add(lidFloor);

  for (const sx of [-0.31, 0.31]) {
    const lBand = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.032, 6, 12, Math.PI), goldMat);
    lBand.rotation.y = Math.PI / 2;
    lBand.position.set(sx, 0, 0.25);
    lidPivot.add(lBand);
  }
  chestBody.add(lidPivot);

  // Unified golden pulsing ground beacon ring (no spoiler colors!)
  const ringMat = new THREE.MeshBasicMaterial({
    color: '#ffd166',
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beaconRing = new THREE.Mesh(new THREE.RingGeometry(0.52, 0.66, 30), ringMat);
  beaconRing.rotation.x = -Math.PI / 2;
  beaconRing.position.y = 0.02;
  group.add(beaconRing);

  let opened = false;
  let removed = false;
  let lidAngle = 0;
  let openElapsed = 0;
  let dropping = false;
  let dropElapsed = 0;

  group.userData.setHidden = (hidden) => {
    group.visible = !hidden;
  };

  group.userData.dropIn = () => {
    if (removed) return;
    group.visible = true;
    dropping = true;
    dropElapsed = 0;
    chestBody.position.y = 6.2;
    beaconRing.visible = false;
  };

  const removeFromScene = () => {
    if (removed) return;
    removed = true;
    group.visible = false;
  };

  group.userData.setOpened = (isOpen, instant = false) => {
    opened = isOpen;
    if (isOpen) {
      openElapsed = 0;
    }
    if (instant && isOpen) {
      removeFromScene();
    } else if (instant) {
      removed = false;
      dropping = false;
      openElapsed = 0;
      group.visible = true;
      chestBody.position.y = 0;
      chestBody.scale.set(1, 1, 1);
      lidAngle = 0;
      lidPivot.rotation.x = 0;
      beaconRing.visible = true;
    }
  };

  group.userData.update = (realTime, dt = 0.016) => {
    if (removed || !group.visible) return;

    if (dropping) {
      dropElapsed += dt;
      const fallDur = 0.42;
      const bounceDur = 0.22;
      if (dropElapsed < fallDur) {
        const u = dropElapsed / fallDur;
        chestBody.position.y = 6.2 * (1 - u * u);
        chestBody.scale.set(1 - u * 0.1, 1 + u * 0.18, 1 - u * 0.1);
      } else if (dropElapsed < fallDur + bounceDur) {
        const u = (dropElapsed - fallDur) / bounceDur;
        const squash = Math.sin(u * Math.PI);
        chestBody.position.y = 0;
        chestBody.scale.set(1 + squash * 0.22, 1 - squash * 0.2, 1 + squash * 0.22);
      } else {
        dropping = false;
        chestBody.position.y = 0;
        chestBody.scale.set(1, 1, 1);
        beaconRing.visible = !opened;
      }
      return;
    }

    const targetLid = opened ? -1.18 : 0;
    lidAngle += (targetLid - lidAngle) * 0.16;
    lidPivot.rotation.x = lidAngle;

    if (!opened) {
      const pulse = 1 + Math.sin(realTime * 4.2) * 0.09;
      beaconRing.scale.setScalar(pulse);
      ringMat.opacity = 0.45 + Math.sin(realTime * 4.2) * 0.28;
      chestBody.scale.set(
        1 + Math.sin(realTime * 3.2) * 0.025,
        1 - Math.sin(realTime * 3.2) * 0.025,
        1 + Math.sin(realTime * 3.2) * 0.025
      );
    } else {
      beaconRing.visible = false;
      openElapsed += dt;
      // Hold briefly so the lid-open & loot/empty reveal are visible, then shrink out and remove
      const holdDuration = 0.55;
      const vanishDuration = 0.28;
      if (openElapsed < holdDuration) {
        chestBody.scale.set(1, 1, 1);
      } else {
        const u = Math.min(1, (openElapsed - holdDuration) / vanishDuration);
        const s = Math.max(0.001, 1 - u * u);
        chestBody.scale.setScalar(s);
        chestBody.position.y = u * 0.22;
        if (u >= 1) {
          removeFromScene();
        }
      }
    }
  };

  return group;
}

/** Pirate Deck Cannon on wooden carriage with stacked iron cannonballs */
export function createPirateCannon(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: '#2b3036', roughness: 0.42, metalness: 0.72 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#e6b84c', roughness: 0.3, metalness: 0.7 });
  const woodMat = getSharedPropWoodMat();

  // Wooden wheeled carriage
  const carriage = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.28, 0.84), woodMat);
  carriage.position.set(0, 0.24, 0);
  carriage.castShadow = true;
  carriage.receiveShadow = true;
  group.add(carriage);

  const wheelGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  for (const [wx, wz] of [[-0.3, -0.26], [0.3, -0.26], [-0.3, 0.26], [0.3, 0.26]]) {
    const wheel = new THREE.Mesh(wheelGeo, woodMat);
    wheel.position.set(wx, 0.16, wz);
    wheel.castShadow = true;
    group.add(wheel);
  }

  // Tapered iron cannon barrel tilted slightly upward
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.22, 1.32, 14), ironMat);
  barrel.rotation.x = Math.PI / 2 - 0.18;
  barrel.position.set(0, 0.54, 0.08);
  barrel.castShadow = true;
  group.add(barrel);

  // Brass muzzle ring & rear knob
  const muzzle = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.035, 8, 16), brassMat);
  muzzle.position.set(0, 0.65, 0.72);
  group.add(muzzle);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), ironMat);
  knob.position.set(0, 0.42, -0.62);
  group.add(knob);

  // Pyramid of 4 iron cannonballs next to carriage
  const cbGeo = new THREE.SphereGeometry(0.11, 10, 10);
  for (const [bx, by, bz] of [[0.56, 0.11, 0.12], [0.78, 0.11, 0.12], [0.67, 0.11, -0.07], [0.67, 0.28, 0.05]]) {
    const cb = new THREE.Mesh(cbGeo, ironMat);
    cb.position.set(bx, by, bz);
    cb.castShadow = true;
    group.add(cb);
  }

  group.rotation.y = rotY;
  group.scale.setScalar(scale);
  return group;
}

/** Cluster of iron-banded Rum Barrels */
export function createBarrelCluster(scale = 1, seed = 1) {
  const rng = createRng(seed * 41);
  const group = new THREE.Group();
  const staveMat = new THREE.MeshStandardMaterial({ color: '#875029', roughness: 0.76 });
  const hoopMat = new THREE.MeshStandardMaterial({ color: '#33373d', roughness: 0.48, metalness: 0.65 });

  const makeBarrel = () => {
    const b = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.68, 12), staveMat);
    body.scale.set(1.08, 1, 1.08);
    body.position.y = 0.34;
    body.castShadow = true;
    body.receiveShadow = true;
    b.add(body);
    for (const hy of [0.16, 0.52]) {
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.024, 6, 14), hoopMat);
      hoop.rotation.x = Math.PI / 2;
      hoop.position.y = hy;
      b.add(hoop);
    }
    return b;
  };

  const b1 = makeBarrel();
  b1.position.set(-0.2, 0, 0.12);
  group.add(b1);

  const b2 = makeBarrel();
  b2.position.set(0.28, 0, -0.08);
  b2.rotation.z = 0.06;
  group.add(b2);

  if (rng() > 0.35) {
    const b3 = makeBarrel();
    b3.rotation.z = Math.PI / 2;
    b3.rotation.y = rng() * Math.PI;
    b3.position.set(0.05, 0.26, 0.44);
    group.add(b3);
  }

  group.scale.setScalar(scale);
  return group;
}

/** Iconic Pirate Skull Rock formation */
export function createSkullRock(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: '#9c958c', roughness: 0.9, flatShading: true });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#1b1d20', roughness: 0.95 });

  const cranium = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 1), stoneMat);
  cranium.position.y = 0.66;
  cranium.scale.set(1.0, 1.08, 0.94);
  cranium.castShadow = true;
  cranium.receiveShadow = true;
  group.add(cranium);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.36, 0.52), stoneMat);
  jaw.position.set(0, 0.22, 0.18);
  jaw.castShadow = true;
  group.add(jaw);

  // Dark recessed eye sockets & nasal cavity
  for (const ex of [-0.22, 0.22]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), darkMat);
    eye.position.set(ex, 0.64, 0.54);
    eye.scale.set(1, 0.85, 0.55);
    group.add(eye);
  }
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.18, 4), darkMat);
  nose.position.set(0, 0.44, 0.6);
  group.add(nose);

  group.rotation.y = rotY;
  group.scale.setScalar(scale);
  return group;
}

/** Tilted Shipwreck Mast with crow's nest and billowing tattered sail */
export function createShipwreckMast(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const woodMat = getSharedPropWoodMat();
  const sailMat = new THREE.MeshStandardMaterial({
    color: '#f5ead6',
    roughness: 0.72,
    side: THREE.DoubleSide,
  });
  const stripeMat = new THREE.MeshStandardMaterial({
    color: '#c92a2a',
    roughness: 0.68,
    side: THREE.DoubleSide,
  });

  const mast = new THREE.Group();
  mast.rotation.z = 0.16;
  mast.rotation.x = -0.08;

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.15, 3.3, 8), woodMat);
  pole.position.y = 1.65;
  pole.castShadow = true;
  mast.add(pole);

  // Horizontal yardarm
  const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.9, 8), woodMat);
  yard.rotation.z = Math.PI / 2;
  yard.position.y = 2.1;
  yard.castShadow = true;
  mast.add(yard);

  // Billowing curved sail
  const sailGeo = new THREE.PlaneGeometry(1.65, 1.15, 8, 4);
  const pos = sailGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const bulge = Math.cos((x / 0.85) * 1.1) * Math.cos((y / 0.6) * 1.1) * 0.28;
    pos.setZ(i, bulge);
  }
  sailGeo.computeVertexNormals();
  const sail = new THREE.Mesh(sailGeo, sailMat);
  sail.position.set(0, 1.54, 0.08);
  sail.castShadow = true;
  mast.add(sail);

  // Red horizontal pirate stripe following the curved billowing sail
  const stripeGeo = new THREE.PlaneGeometry(1.66, 0.2, 8, 1);
  const sPos = stripeGeo.attributes.position;
  for (let i = 0; i < sPos.count; i++) {
    const x = sPos.getX(i);
    const bulge = Math.cos((x / 0.85) * 1.1) * 0.28 + 0.015;
    sPos.setZ(i, bulge);
  }
  stripeGeo.computeVertexNormals();
  const stripe = new THREE.Mesh(stripeGeo, stripeMat);
  stripe.position.set(0, 1.54, 0.08);
  mast.add(stripe);

  // Crow's nest bucket
  const nest = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.34, 8), woodMat);
  nest.position.y = 2.85;
  nest.castShadow = true;
  mast.add(nest);

  group.add(mast);
  group.rotation.y = rotY;
  group.scale.setScalar(scale);
  return group;
}

/** Flaming Pirate Brazier / Tiki Torch */
export function createPirateTorch(scale = 1) {
  const group = new THREE.Group();
  const woodMat = getSharedPropWoodMat();
  const ironMat = new THREE.MeshStandardMaterial({ color: '#2b3036', roughness: 0.45, metalness: 0.65 });
  const flameOuterMat = new THREE.MeshStandardMaterial({
    color: '#ff7b29',
    emissive: '#ff5500',
    emissiveIntensity: 0.9,
    roughness: 0.3,
  });
  const flameCoreMat = new THREE.MeshStandardMaterial({
    color: '#fff08a',
    emissive: '#ffd000',
    emissiveIntensity: 1.0,
    roughness: 0.2,
  });

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.25, 7), woodMat);
  post.position.y = 0.62;
  post.castShadow = true;
  group.add(post);

  const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.11, 0.24, 8), ironMat);
  basket.position.y = 1.28;
  group.add(basket);

  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 7), flameOuterMat);
  flame.position.y = 1.56;
  group.add(flame);

  const core = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.25, 6), flameCoreMat);
  core.position.y = 1.52;
  group.add(core);

  group.userData.flame = flame;
  group.userData.core = core;
  group.scale.setScalar(scale);
  return group;
}

/** Weathered Iron Ship Anchor */
export function createShipAnchor(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: '#3b4249', roughness: 0.52, metalness: 0.68 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#c49d68', roughness: 0.9 });

  const anchor = new THREE.Group();
  anchor.rotation.x = 0.35;

  const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.15, 8), ironMat);
  shank.position.y = 0.62;
  shank.castShadow = true;
  anchor.add(shank);

  const stock = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 0.1), ropeMat);
  stock.position.y = 1.02;
  anchor.add(stock);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.032, 6, 14), ironMat);
  ring.position.y = 1.26;
  anchor.add(ring);

  const flukeArc = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.055, 7, 14, Math.PI), ironMat);
  flukeArc.rotation.z = Math.PI;
  flukeArc.position.y = 0.42;
  flukeArc.castShadow = true;
  anchor.add(flukeArc);

  group.add(anchor);
  group.rotation.y = rotY;
  group.scale.setScalar(scale);
  return group;
}

/** Puffy tropical clouds orbiting gently around the floating pirate island diorama */
export function createFloatingClouds() {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: '#fffaf0',
    roughness: 0.9,
    emissive: '#ffe9c8',
    emissiveIntensity: 0.24,
    flatShading: true,
  });
  const rng = createRng(2026);
  const clouds = [];

  for (let i = 0; i < 10; i++) {
    const cloud = new THREE.Group();
    const puffs = 3 + Math.floor(rng() * 3);
    for (let p = 0; p < puffs; p++) {
      const r = 1.15 + rng() * 1.15;
      const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat);
      m.position.set((p - puffs / 2) * 1.25, (rng() - 0.5) * 0.4, (rng() - 0.5) * 0.7);
      m.scale.set(1.2, 0.65, 0.9);
      cloud.add(m);
    }
    const angle = (i / 10) * Math.PI * 2 + rng() * 0.4;
    const dist = 26 + rng() * 18;
    const y = -5 + rng() * 14;
    cloud.position.set(Math.cos(angle) * dist, y, Math.sin(angle) * dist);
    cloud.userData = { angle, dist, speed: 0.015 + rng() * 0.02, baseY: y, phase: rng() * Math.PI * 2 };
    group.add(cloud);
    clouds.push(cloud);
  }

  group.userData.mat = mat;
  group.userData.update = (t) => {
    for (const c of clouds) {
      const u = c.userData;
      const a = u.angle + t * u.speed;
      c.position.x = Math.cos(a) * u.dist;
      c.position.z = Math.sin(a) * u.dist;
      c.position.y = u.baseY + Math.sin(t * 0.6 + u.phase) * 0.45;
      c.rotation.y = -a;
    }
  };
  return group;
}

/** Animated waving Jolly Roger pirate pin flag that rises cleanly when ball approaches cup */
export function createHoleFlag(jollyRogerTex = null) {
  const group = new THREE.Group();

  // Weathered timber/brass mast pole
  const poleMat = new THREE.MeshStandardMaterial({ color: '#d8be8a', roughness: 0.36, metalness: 0.35 });
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 2.4, 10), poleMat);
  pole.position.y = 1.2;
  pole.castShadow = true;
  group.add(pole);

  // Gleaming gold doubloon finial ball
  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.078, 12, 12),
    new THREE.MeshStandardMaterial({ color: '#ffd147', roughness: 0.24, metalness: 0.72 })
  );
  finial.position.y = 2.44;
  group.add(finial);

  // Subdivided pennant geometry waving in the sea breeze
  const flagGeo = new THREE.PlaneGeometry(1.08, 0.6, 9, 2);
  flagGeo.translate(0.54, 0, 0);
  const pos = flagGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const taper = 1 - (x / 1.08) * 0.42;
    pos.setY(i, y * taper);
  }
  flagGeo.computeVertexNormals();
  const baseZ = new Float32Array(pos.count);

  const tex = jollyRogerTex || createJollyRogerTexture();
  const flagMat = new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.58,
    side: THREE.DoubleSide,
  });
  const flagPivot = new THREE.Group();
  flagPivot.position.set(0, 2.08, 0);
  const flagMesh = new THREE.Mesh(flagGeo, flagMat);
  flagMesh.position.set(0.02, 0, 0);
  flagMesh.castShadow = true;
  flagPivot.add(flagMesh);
  group.add(flagPivot);

  let lift = 0;
  let flagYaw = 0;
  group.userData.update = (t, ballDistToCup, wind = null) => {
    const mph = wind?.mph ?? 0;
    const waveFreq = 4.6 + mph * 0.55;
    const waveAmp = 0.065 + Math.min(0.14, mph * 0.0085);

    const p = flagGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const wave = Math.sin(t * waveFreq - x * 4.8) * waveAmp * (x / 1.08);
      p.setZ(i, baseZ[i] + wave);
    }
    p.needsUpdate = true;
    flagGeo.computeVertexNormals();

    // Orient pennant downwind so players can read wind directly from the flag!
    if (wind && mph > 0.5) {
      const targetYaw = Math.atan2(-wind.z, wind.x);
      let diff = targetYaw - flagYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      flagYaw += diff * 0.14;
      flagPivot.rotation.y = flagYaw;
    }

    const targetLift = ballDistToCup < 1.85 ? 1.55 : 0;
    lift += (targetLift - lift) * 0.12;
    group.position.y = lift;
    pole.scale.y = ballDistToCup < 1.3 ? 0.65 : 1.0;
  };

  return group;
}

/** Floating faceted collectible gem with subtle ground halo & pop-out collect animation */
export function createCourseGem(color = '#4cc9f0', phase = 0) {
  const group = new THREE.Group();

  const crystalGroup = new THREE.Group();
  crystalGroup.position.y = 0.36;

  // Faceted diamond/octahedron crystal body
  const crystalMat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.42,
    roughness: 0.14,
    metalness: 0.28,
    flatShading: true,
  });
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), crystalMat);
  crystal.scale.set(0.84, 1.32, 0.84);
  crystal.castShadow = true;
  crystalGroup.add(crystal);

  // Gleaming inner white-tinted highlight core
  const coreMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.55,
  });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), coreMat);
  core.scale.set(0.8, 1.25, 0.8);
  crystalGroup.add(core);

  group.add(crystalGroup);

  // Subtle glowing turf ring directly beneath the gem so players can read its exact lie
  const ringMat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity: 0.48,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.24, 22), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.015;
  group.add(ring);

  let collected = false;
  let collectAnim = 0;

  group.userData.collect = () => {
    if (collected) return;
    collected = true;
    collectAnim = 0;
  };

  group.userData.setCollected = (isCollected) => {
    collected = Boolean(isCollected);
    collectAnim = 0;
    group.visible = !collected;
    if (!collected) {
      crystalGroup.scale.setScalar(1);
      crystalGroup.position.y = 0.36;
      ringMat.opacity = 0.48;
      ring.scale.setScalar(1);
    }
  };

  group.userData.update = (t, dt = 0.016) => {
    if (!group.visible) return;
    if (collected) {
      collectAnim += dt;
      const u = Math.min(1, collectAnim / 0.24);
      const scale = u < 0.35 ? 1 + (u / 0.35) * 0.38 : Math.max(0.001, 1.38 * (1 - (u - 0.35) / 0.65));
      crystalGroup.scale.setScalar(scale);
      crystalGroup.position.y = 0.36 + u * 0.65;
      crystalGroup.rotation.y += dt * 14;
      ringMat.opacity = 0.48 * (1 - u);
      ring.scale.setScalar(1 + u * 0.9);
      if (u >= 1) {
        group.visible = false;
      }
      return;
    }

    crystalGroup.position.y = 0.36 + Math.sin(t * 2.8 + phase) * 0.08;
    crystalGroup.rotation.y = t * 1.9 + phase;
    crystalGroup.rotation.z = Math.sin(t * 1.6 + phase) * 0.1;
    const pulse = 0.92 + Math.sin(t * 3.4 + phase) * 0.12;
    ring.scale.setScalar(pulse);
    ringMat.opacity = 0.34 + Math.sin(t * 3.4 + phase) * 0.14;
  };

  return group;
}

/**
 * Cute circular chibi pirate deckhand who guards the cup starting at Hole 10.
 * Waddles toward the ball, flings it away if it catches it, and tips over & disappears if hit!
 */
export function createMiniPirate(variant = 0) {
  const group = new THREE.Group();
  const bodyPivot = new THREE.Group();
  group.add(bodyPivot);

  const coatColor = variant % 2 === 0 ? '#c92a2a' : '#1d4ed8';
  const bandanaColor = variant % 2 === 0 ? '#e03131' : '#7c3aed';

  const skinMat = new THREE.MeshStandardMaterial({ color: '#ffddb8', roughness: 0.65 });
  const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.72 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.78 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#ffd43b',
    metalness: 0.65,
    roughness: 0.28,
  });
  const bandanaMat = new THREE.MeshStandardMaterial({ color: bandanaColor, roughness: 0.7 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.6 });

  // Soft ground shadow disc so the pirate's exact footprint is easy to read
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.32, 18),
    new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.28, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.014;
  group.add(shadow);

  // Pulsing ground warning ring shown during the grab wind-up telegraph
  const warnRingMat = new THREE.MeshBasicMaterial({
    color: '#ffd43b',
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

  // Stubby waddling boots
  const footGeo = new THREE.SphereGeometry(0.1, 10, 8);
  footGeo.scale(1.0, 0.65, 1.35);
  const leftFoot = new THREE.Mesh(footGeo, darkMat);
  leftFoot.position.set(-0.12, 0.07, 0.04);
  leftFoot.castShadow = true;
  bodyPivot.add(leftFoot);

  const rightFoot = new THREE.Mesh(footGeo, darkMat);
  rightFoot.position.set(0.12, 0.07, 0.04);
  rightFoot.castShadow = true;
  bodyPivot.add(rightFoot);

  // Cute round circular pirate body
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 14), coatMat);
  torso.position.y = 0.34;
  torso.scale.set(1.04, 0.96, 1.0);
  torso.castShadow = true;
  bodyPivot.add(torso);

  // Pirate belt & gleaming gold buckle around the round belly
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.036, 8, 20), darkMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.28;
  bodyPivot.add(belt);

  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.09, 0.05), goldMat);
  buckle.position.set(0, 0.28, 0.28);
  bodyPivot.add(buckle);

  // Chubby round head tucked right onto the body for an adorable circular silhouette
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), skinMat);
  head.position.set(0, 0.61, 0.02);
  head.castShadow = true;
  bodyPivot.add(head);

  // Cute right eye + left pirate eyepatch
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), darkMat);
  eye.position.set(0.075, 0.63, 0.195);
  bodyPivot.add(eye);

  const patch = new THREE.Mesh(new THREE.CircleGeometry(0.052, 10), darkMat);
  patch.position.set(-0.075, 0.63, 0.222);
  bodyPivot.add(patch);

  // Little curved beard/mustache smile
  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), darkMat);
  beard.scale.set(1.15, 0.55, 0.65);
  beard.position.set(0, 0.52, 0.17);
  bodyPivot.add(beard);

  // Bandana wrap + mini tricorn pirate hat with gold trim & tiny skull dot
  const bandana = new THREE.Mesh(
    new THREE.SphereGeometry(0.222, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.48),
    bandanaMat
  );
  bandana.position.set(0, 0.63, 0.02);
  bodyPivot.add(bandana);

  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.31, 0.055, 3), darkMat);
  hatBrim.position.set(0, 0.78, 0.01);
  hatBrim.rotation.y = Math.PI;
  hatBrim.castShadow = true;
  bodyPivot.add(hatBrim);

  const hatCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.14, 10), darkMat);
  hatCrown.position.set(0, 0.85, 0.01);
  hatCrown.castShadow = true;
  bodyPivot.add(hatCrown);

  const skullDot = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), whiteMat);
  skullDot.position.set(0, 0.85, 0.16);
  bodyPivot.add(skullDot);

  // Stubby little waving arms
  const armGeo = new THREE.SphereGeometry(0.085, 10, 8);
  armGeo.scale(0.85, 1.25, 0.85);
  const leftArm = new THREE.Mesh(armGeo, coatMat);
  leftArm.position.set(-0.3, 0.38, 0.04);
  leftArm.castShadow = true;
  bodyPivot.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, coatMat);
  rightArm.position.set(0.3, 0.38, 0.04);
  rightArm.castShadow = true;
  bodyPivot.add(rightArm);

  let knockedElapsed = 0;
  let removed = false;

  group.userData.sync = (state, realTime, dt = 0.016) => {
    if (removed) return;

    if (state.state === 'knocked') {
      warnRing.visible = false;
      knockedElapsed += dt;
      // Comedic tip-over backwards + brief pause, then shrink out and remove from scene
      const fallU = Math.min(1, knockedElapsed / 0.24);
      bodyPivot.rotation.x = -fallU * (Math.PI * 0.52);
      bodyPivot.rotation.z = fallU * 0.35;
      bodyPivot.position.y = Math.sin(fallU * Math.PI) * 0.28;
      if (knockedElapsed > 0.34) {
        const vanishU = Math.min(1, (knockedElapsed - 0.34) / 0.26);
        const s = Math.max(0.001, 1 - vanishU * vanishU);
        group.scale.setScalar(s);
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
    const waddleFreq = state.chasing ? 11.5 : 6.5;
    const waddle = moving ? Math.sin(realTime * waddleFreq + variant * 1.7) : 0;

    const windup = state.grabWindup || 0;
    if (state.throwAnim > 0) {
      warnRing.visible = false;
      const fling = Math.sin((state.throwAnim / 0.55) * Math.PI);
      bodyPivot.position.y = fling * 0.22;
      bodyPivot.rotation.z = 0;
      bodyPivot.rotation.x = -fling * 0.28;
      leftArm.position.y = 0.38 + fling * 0.22;
      rightArm.position.y = 0.38 + fling * 0.22;
    } else if (windup > 0) {
      const frac = Math.min(1, windup / (state.grabWindupMax || 0.62));
      warnRing.visible = true;
      warnRing.scale.setScalar(0.85 + frac * 0.55 + Math.sin(realTime * 28) * 0.06);
      warnRingMat.color.set(frac > 0.5 ? '#ff3b30' : '#ffd43b');
      warnRingMat.opacity = 0.65 + 0.3 * Math.abs(Math.sin(realTime * 22));
      bodyPivot.position.y = -0.05 * frac;
      bodyPivot.rotation.x = -0.26 * frac;
      bodyPivot.rotation.z = Math.sin(realTime * 42) * 0.14;
      leftFoot.position.z = 0.04;
      rightFoot.position.z = 0.04;
      leftArm.position.y = 0.38 + 0.24 * frac;
      rightArm.position.y = 0.38 + 0.24 * frac;
    } else {
      warnRing.visible = false;
      bodyPivot.position.y = Math.abs(waddle) * 0.065;
      bodyPivot.rotation.z = waddle * 0.14;
      bodyPivot.rotation.x = state.chasing ? 0.12 : 0;
      leftFoot.position.z = 0.04 + waddle * 0.08;
      rightFoot.position.z = 0.04 - waddle * 0.08;
      leftArm.position.y = 0.38 + (state.chasing ? 0.08 + waddle * 0.06 : waddle * 0.04);
      rightArm.position.y = 0.38 + (state.chasing ? 0.08 - waddle * 0.06 : -waddle * 0.04);
    }
  };

  return group;
}

// ============================================================
// 5. STEAMPUNK ALLEY 3D SCENERY PROPS
// ============================================================

/** Victorian wrought-iron street gaslamp with glowing amber lantern */
export function createGasLamp(scale = 1) {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: '#262b33', roughness: 0.55, metalness: 0.78 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.85 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#fef08a',
    emissive: '#f59e0b',
    emissiveIntensity: 1.4,
    roughness: 0.15,
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 0.35, 8), ironMat);
  base.position.y = 0.175;
  base.castShadow = true;
  group.add(base);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 2.3, 8), ironMat);
  pole.position.y = 1.45;
  pole.castShadow = true;
  group.add(pole);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.14, 8), brassMat);
  collar.position.y = 2.55;
  group.add(collar);

  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.42, 6), glassMat);
  lantern.position.y = 2.82;
  group.add(lantern);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.26, 6), brassMat);
  cap.position.y = 3.16;
  cap.castShadow = true;
  group.add(cap);

  group.scale.setScalar(scale);
  group.userData.update = (t) => {
    glassMat.emissiveIntensity = 1.25 + Math.sin(t * 7.5 + scale * 4) * 0.18;
  };
  return group;
}

/** Brick & cast-iron foundry smokestack with rising translucent steam puffs */
export function createSmokestack(scale = 1) {
  const group = new THREE.Group();
  const brickMat = new THREE.MeshStandardMaterial({ color: '#6b3a2e', roughness: 0.86, flatShading: true });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#2b3038', roughness: 0.55, metalness: 0.75 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.3, metalness: 0.82 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.85, 1.15), brickMat);
  base.position.y = 0.42;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.44, 3.2, 10), brickMat);
  stack.position.y = 2.35;
  stack.castShadow = true;
  group.add(stack);

  for (const ry of [1.5, 2.7, 3.6]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.36 - (ry - 1.5) * 0.03, 0.045, 6, 12), brassMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = ry;
    group.add(band);
  }

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.3, 0.22, 10), ironMat);
  rim.position.y = 3.98;
  group.add(rim);

  // Drifting steam puffs
  const puffs = [];
  const puffMat = new THREE.MeshStandardMaterial({
    color: '#f1f5f9',
    transparent: true,
    opacity: 0.45,
    roughness: 1,
    depthWrite: false,
  });
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.26, 0), puffMat.clone());
    p.position.y = 4.2 + i * 0.55;
    group.add(p);
    puffs.push({ mesh: p, offset: i * 0.25 });
  }

  group.scale.setScalar(scale);
  group.userData.update = (t) => {
    for (const p of puffs) {
      const cycle = (t * 0.45 + p.offset) % 1;
      p.mesh.position.y = 4.1 + cycle * 2.2;
      p.mesh.position.x = Math.sin(t * 1.4 + p.offset * 6) * 0.25 * cycle;
      p.mesh.scale.setScalar(0.6 + cycle * 1.4);
      p.mesh.material.opacity = (1 - cycle) * 0.42;
    }
  };
  return group;
}

/** Pressurized copper & brass horizontal steam boiler with glowing furnace grate */
export function createSteamBoiler(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const copperMat = new THREE.MeshStandardMaterial({ color: '#b8683a', roughness: 0.34, metalness: 0.76 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#e5b154', roughness: 0.26, metalness: 0.86 });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#262b33', roughness: 0.6, metalness: 0.72 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: '#fb923c',
    emissive: '#ea580c',
    emissiveIntensity: 1.3,
    roughness: 0.2,
  });

  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.45, 12), copperMat);
  tank.rotation.z = Math.PI / 2;
  tank.position.y = 0.85;
  tank.castShadow = true;
  group.add(tank);

  for (const sx of [-0.45, 0, 0.45]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.04, 6, 14), brassMat);
    hoop.rotation.y = Math.PI / 2;
    hoop.position.set(sx, 0.85, 0);
    group.add(hoop);
  }

  for (const sx of [-0.45, 0.45]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.5, 0.82), ironMat);
    leg.position.set(sx, 0.25, 0);
    leg.castShadow = true;
    group.add(leg);
  }

  const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.08, 12), brassMat);
  gauge.rotation.x = Math.PI / 2;
  gauge.position.set(0, 1.05, 0.56);
  group.add(gauge);

  const firebox = new THREE.Mesh(new THREE.CircleGeometry(0.24, 10), glowMat);
  firebox.position.set(0.73, 0.85, 0);
  firebox.rotation.y = Math.PI / 2;
  group.add(firebox);

  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.7, 8), brassMat);
  pipe.position.set(-0.2, 1.65, 0);
  group.add(pipe);

  group.rotation.y = rotY;
  group.scale.setScalar(scale);
  return group;
}

/** Giant decorative spinning brass clockwork cogwheel */
export function createGiantClockGear(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const brassMat = new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.84 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#3b2f24', roughness: 0.55, metalness: 0.7 });

  const wheel = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.14, 8, 20), brassMat);
  rim.castShadow = true;
  wheel.add(rim);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.24, 12), darkMat);
  hub.rotation.x = Math.PI / 2;
  wheel.add(hub);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.82, 0.1), brassMat);
    spoke.rotation.z = a;
    wheel.add(spoke);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.24, 0.18), brassMat);
    tooth.position.set(Math.cos(a) * 1.12, Math.sin(a) * 1.12, 0);
    tooth.rotation.z = a;
    wheel.add(tooth);
  }

  wheel.position.y = 1.05;
  group.add(wheel);
  group.rotation.y = rotY;
  group.scale.setScalar(scale);
  group.userData.update = (t) => {
    wheel.rotation.z = t * 0.55;
  };
  return group;
}

/** Overhead copper steam-pipe arch spanning the fairway */
export function createCopperPipeArch(scale = 1) {
  const group = new THREE.Group();
  const copperMat = new THREE.MeshStandardMaterial({ color: '#b8683a', roughness: 0.34, metalness: 0.78 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#e5b154', roughness: 0.26, metalness: 0.86 });

  const arch = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.16, 8, 20, Math.PI), copperMat);
  arch.position.y = 0.9;
  arch.castShadow = true;
  group.add(arch);

  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 1.0, 10), copperMat);
    post.position.set(side * 2.45, 0.5, 0);
    post.castShadow = true;
    group.add(post);

    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.12, 10), brassMat);
    flange.position.set(side * 2.45, 0.92, 0);
    group.add(flange);
  }

  const keystone = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.28, 10), brassMat);
  keystone.rotation.z = Math.PI / 2;
  keystone.position.set(0, 3.35, 0);
  group.add(keystone);

  group.scale.setScalar(scale);
  return group;
}

/** Victorian Steampunk Clocktower with glowing dial & spinning hands */
export function createClockTower(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: '#3b4252', roughness: 0.8, flatShading: true });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#d4a246', roughness: 0.28, metalness: 0.84 });
  const faceMat = new THREE.MeshStandardMaterial({
    color: '#fef3c7',
    emissive: '#f59e0b',
    emissiveIntensity: 0.55,
    roughness: 0.25,
  });
  const handMat = new THREE.MeshStandardMaterial({ color: '#111827', roughness: 0.4, metalness: 0.7 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, 3.4, 1.35), stoneMat);
  body.position.y = 1.7;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.12, 1.35, 4), brassMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 4.05;
  roof.castShadow = true;
  group.add(roof);

  const dial = new THREE.Mesh(new THREE.CircleGeometry(0.48, 16), faceMat);
  dial.position.set(0, 2.55, 0.69);
  group.add(dial);

  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 18), brassMat);
  bezel.position.set(0, 2.55, 0.69);
  group.add(bezel);

  const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.04), handMat);
  minHand.position.set(0, 2.55, 0.71);
  group.add(minHand);

  const hrHand = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.04), handMat);
  hrHand.position.set(0, 2.55, 0.72);
  group.add(hrHand);

  group.rotation.y = rotY;
  group.scale.setScalar(scale);
  group.userData.update = (t) => {
    minHand.rotation.z = -t * 0.9;
    hrHand.rotation.z = -t * 0.15;
  };
  return group;
}
