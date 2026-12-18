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

// Shared live lighting uniforms for translucent woven cloth (sails, flags & pennants)
export const CLOTH_SHADER_UNIFORMS = {
  uClothLightDir: { value: new THREE.Vector3(-0.36, 0.32, -0.88).normalize() },
  uClothLightColor: { value: new THREE.Color('#e2f1ff') },
  uClothSkyColor: { value: new THREE.Color('#183661') },
  uClothFlash: { value: 0.0 },
};

/**
 * Create a physically shaded woven cloth material (MeshPhysicalMaterial + subsurface backlight transmission)
 * Keeps full Three.js shadow casting/receiving, fog, bump relief, sheen, and ship-lantern point lights.
 */
export function createClothMaterial({
  map = null,
  bumpMap = null,
  bumpScale = 0.036,
  color = '#ffffff',
  roughness = 0.66,
  metalness = 0.03,
  sheen = 0.52,
  sheenRoughness = 0.68,
  sheenColor = '#fff6e5',
  translucency = 0.44,
  alphaTest = 0,
} = {}) {
  const mat = new THREE.MeshPhysicalMaterial({
    map,
    bumpMap,
    bumpScale,
    color,
    roughness,
    metalness,
    sheen,
    sheenRoughness,
    sheenColor: new THREE.Color(sheenColor),
    side: THREE.DoubleSide,
    alphaTest,
  });

  const uTranslucency = { value: translucency };
  mat.userData.uTranslucency = uTranslucency;
  mat.userData.baseRoughness = roughness;

  mat.customProgramCacheKey = () => 'realistic-woven-cloth-v1';
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uClothLightDir = CLOTH_SHADER_UNIFORMS.uClothLightDir;
    shader.uniforms.uClothLightColor = CLOTH_SHADER_UNIFORMS.uClothLightColor;
    shader.uniforms.uClothSkyColor = CLOTH_SHADER_UNIFORMS.uClothSkyColor;
    shader.uniforms.uClothFlash = CLOTH_SHADER_UNIFORMS.uClothFlash;
    shader.uniforms.uClothTranslucency = uTranslucency;

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        /* glsl */ `
        #include <common>
        uniform vec3 uClothLightDir;
        uniform vec3 uClothLightColor;
        uniform vec3 uClothSkyColor;
        uniform float uClothFlash;
        uniform float uClothTranslucency;
        `
      )
      .replace(
        '#include <opaque_fragment>',
        /* glsl */ `
        // Thin woven fabric subsurface backlight transmission & grazing sea-sky fiber scatter
        vec3 clothLightView = normalize((viewMatrix * vec4(normalize(uClothLightDir), 0.0)).xyz);
        vec3 clothViewDir = normalize(vViewPosition);
        float backAlign = clamp(dot(clothViewDir, -clothLightView) * 0.58 + 0.42, 0.0, 1.0);
        float thinWrap = 0.38 + 0.62 * (1.0 - abs(dot(normal, clothLightView)) * 0.45);
        float sssCloth = pow(backAlign, 2.1) * thinWrap;
        float grazeFiber = pow(1.0 - clamp(abs(dot(normal, clothViewDir)), 0.0, 1.0), 2.8);

        vec3 flashTint = mix(uClothLightColor, vec3(0.82, 0.92, 1.0), clamp(uClothFlash, 0.0, 1.0));
        float flashBoost = 1.0 + uClothFlash * 1.35;
        vec3 transmitted = diffuseColor.rgb * flashTint * (sssCloth * 0.62 + grazeFiber * 0.24) * uClothTranslucency * flashBoost;
        vec3 skyRim = diffuseColor.rgb * uClothSkyColor * grazeFiber * 0.18 * uClothTranslucency;
        outgoingLight += transmitted + skyRim;

        #include <opaque_fragment>
        `
      );
  };

  return mat;
}

let _sharedFlagBumpTex = null;
/** Crisp woven wool-bunting & heavy linen cross-hatch bump map shared by flags & pennants */
export function createFlagClothBumpTexture() {
  if (_sharedFlagBumpTex) return _sharedFlagBumpTex;
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const rng = createRng(4177);

  for (let y = 0; y < size; y++) {
    const v = (y / size) * Math.PI * 2;
    for (let x = 0; x < size; x++) {
      const u = (x / size) * Math.PI * 2;
      // Orthogonal warp & weft thread interlock + soft diagonal cloth fold micro-ripples
      const warp = Math.sin(x * 1.57) * 26;
      const weft = Math.sin(y * 1.57) * 26;
      const twill = Math.sin((x + y) * 0.78) * 12;
      const crease =
        Math.sin(u * 3.0 + v * 2.0 + Math.sin(v * 3.0) * 0.7) * 18 +
        Math.cos(u * 5.0 - v * 4.0) * 10;
      const slub = (rng() - 0.5) * 16;
      const val = Math.max(0, Math.min(255, Math.round(128 + warp + weft + twill + crease + slub)));
      const idx = (y * size + x) * 4;
      img.data[idx] = val;
      img.data[idx + 1] = val;
      img.data[idx + 2] = val;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  _sharedFlagBumpTex = tex;
  return tex;
}

/** Paint fine woven fabric grain, reinforced canvas hoist sleeve, brass grommets & stitched hem onto a flag canvas */
function paintFlagFabricDetails(ctx, w, h, {
  headerWidth = 24,
  headerColor = '#d8cbb0',
  stitchColor = 'rgba(255, 236, 179, 0.52)',
  hemInset = 8,
  seed = 701,
} = {}) {
  const rng = createRng(seed);

  // 1. Woven warp & weft linen thread texture across entire banner
  for (let y = 0; y < h; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255, 252, 240, 0.04)' : 'rgba(0, 0, 0, 0.055)';
    ctx.fillRect(0, y, w, 1.5);
  }
  for (let x = 0; x < w; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(255, 250, 235, 0.03)' : 'rgba(0, 0, 0, 0.04)';
    ctx.fillRect(x, 0, 1.5, h);
  }
  // Subtle salt-spray & weathered fabric mottling toward the fly end
  const flyWear = ctx.createLinearGradient(0, 0, w, 0);
  flyWear.addColorStop(0, 'rgba(0, 0, 0, 0.14)');
  flyWear.addColorStop(0.12, 'rgba(255, 255, 255, 0.03)');
  flyWear.addColorStop(0.75, 'rgba(0, 0, 0, 0.02)');
  flyWear.addColorStop(1, 'rgba(0, 0, 0, 0.22)');
  ctx.fillStyle = flyWear;
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 1800; i++) {
    const px = rng() * w;
    const py = rng() * h;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,248,225,0.045)' : 'rgba(0,0,0,0.065)';
    ctx.fillRect(px, py, 2, 2);
  }

  // 2. Double-stitched perimeter hem thread lines
  ctx.save();
  ctx.strokeStyle = stitchColor;
  ctx.lineWidth = 1.6;
  ctx.setLineDash([6, 5]);
  ctx.strokeRect(hemInset, hemInset, w - hemInset * 2, h - hemInset * 2);
  ctx.setLineDash([]);
  ctx.restore();

  // 3. Heavy reinforced sailcloth hoist header sleeve along left edge (x = 0..headerWidth)
  const hGrad = ctx.createLinearGradient(0, 0, headerWidth, 0);
  hGrad.addColorStop(0, '#afa084');
  hGrad.addColorStop(0.45, headerColor);
  hGrad.addColorStop(0.88, '#c2b293');
  hGrad.addColorStop(1, '#7c6e56');
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, headerWidth, h);

  // Hoist seam double-stitching
  ctx.save();
  ctx.strokeStyle = 'rgba(52, 38, 22, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(headerWidth - 4, 4);
  ctx.lineTo(headerWidth - 4, h - 4);
  ctx.moveTo(headerWidth - 8, 4);
  ctx.lineTo(headerWidth - 8, h - 4);
  ctx.stroke();
  ctx.restore();

  // 4. Upper & lower metallic brass grommet eyelets punched into hoist header
  for (const gy of [24, h - 24]) {
    const gx = headerWidth * 0.5;
    ctx.fillStyle = 'rgba(15, 18, 22, 0.45)';
    ctx.beginPath();
    ctx.arc(gx + 1, gy + 1.5, 8.5, 0, Math.PI * 2);
    ctx.fill();

    const ringGrad = ctx.createLinearGradient(gx - 8, gy - 8, gx + 8, gy + 8);
    ringGrad.addColorStop(0, '#fef08a');
    ringGrad.addColorStop(0.45, '#d97706');
    ringGrad.addColorStop(1, '#78350f');
    ctx.fillStyle = ringGrad;
    ctx.beginPath();
    ctx.arc(gx, gy, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#14171c';
    ctx.beginPath();
    ctx.arc(gx, gy, 4.1, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * High-resolution weathered nautical flax sailcloth diffuse & bump textures.
 * Includes vertical stitched cloth panels, double reef-bands with brass cringles,
 * corner reinforcement tabling patches, bolt-rope hems, and optional pirate crimson band.
 */
const _sailclothCache = new Map();
export function createSailclothTextures({ crimsonStripe = false } = {}) {
  const cacheKey = crimsonStripe ? 'pirate' : 'plain';
  if (_sailclothCache.has(cacheKey)) return _sailclothCache.get(cacheKey);

  const size = 512;
  const diff = document.createElement('canvas');
  diff.width = size;
  diff.height = size;
  const ctx = diff.getContext('2d');

  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;
  const bCtx = bump.getContext('2d');

  const rng = createRng(crimsonStripe ? 8821 : 6421);

  // Base warm unbleached flax canvas gradient (sun-bleached aloft, salt-weathered near foot)
  const baseGrad = ctx.createLinearGradient(0, 0, 0, size);
  baseGrad.addColorStop(0, '#f4ead2');
  baseGrad.addColorStop(0.48, '#ede0c2');
  baseGrad.addColorStop(0.85, '#e2d0ad');
  baseGrad.addColorStop(1, '#d3be97');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // 8 vertical tailored sailcloth panels ("cloths") with subtle tonal variation & puckered seam shading
  const panels = 8;
  const pw = size / panels;
  for (let i = 0; i < panels; i++) {
    const x0 = i * pw;
    const toneShift = (i % 2 === 0 ? 1 : -1) * 0.025 + (rng() - 0.5) * 0.02;
    if (toneShift > 0) {
      ctx.fillStyle = `rgba(255, 250, 236, ${toneShift.toFixed(3)})`;
    } else {
      ctx.fillStyle = `rgba(74, 52, 28, ${(-toneShift).toFixed(3)})`;
    }
    ctx.fillRect(x0, 0, pw, size);

    // Subtle pillowed cloth tension gradient between stitched vertical seams
    const pGrad = ctx.createLinearGradient(x0, 0, x0 + pw, 0);
    pGrad.addColorStop(0, 'rgba(68, 48, 26, 0.14)');
    pGrad.addColorStop(0.14, 'rgba(255, 252, 242, 0.05)');
    pGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
    pGrad.addColorStop(0.86, 'rgba(255, 252, 242, 0.04)');
    pGrad.addColorStop(1, 'rgba(68, 48, 26, 0.16)');
    ctx.fillStyle = pGrad;
    ctx.fillRect(x0, 0, pw, size);

    const bpGrad = bCtx.createLinearGradient(x0, 0, x0 + pw, 0);
    bpGrad.addColorStop(0, 'rgba(30, 30, 30, 0.38)');
    bpGrad.addColorStop(0.15, 'rgba(225, 225, 225, 0.18)');
    bpGrad.addColorStop(0.85, 'rgba(225, 225, 225, 0.18)');
    bpGrad.addColorStop(1, 'rgba(30, 30, 30, 0.38)');
    bCtx.fillStyle = bpGrad;
    bCtx.fillRect(x0, 0, pw, size);
  }

  // Optional iconic weathered Pirate Galleon crimson broad-band & subtle crossed-compass emblem
  if (crimsonStripe) {
    ctx.save();
    const bandY = size * 0.37;
    const bandH = size * 0.23;
    const cGrad = ctx.createLinearGradient(0, bandY, 0, bandY + bandH);
    cGrad.addColorStop(0, '#8f1d1d');
    cGrad.addColorStop(0.5, '#b22424');
    cGrad.addColorStop(1, '#7f1919');
    ctx.globalAlpha = 0.84;
    ctx.fillStyle = cGrad;
    ctx.fillRect(10, bandY, size - 20, bandH);

    // Thin flanking charcoal-gold pirate pin-stripes above & below crimson band
    ctx.fillStyle = '#29221e';
    ctx.fillRect(10, bandY - 12, size - 20, 6);
    ctx.fillRect(10, bandY + bandH + 6, size - 20, 6);
    ctx.restore();
  }

  // Reinforced triangular corner clew/earring patches & perimeter bolt-rope tabling hem
  ctx.fillStyle = 'rgba(182, 156, 116, 0.34)';
  bCtx.fillStyle = 'rgba(215, 215, 215, 0.25)';
  const patch = 74;
  for (const [cx, cy, dx, dy] of [
    [0, 0, 1, 1],
    [size, 0, -1, 1],
    [0, size, 1, -1],
    [size, size, -1, -1],
  ]) {
    for (const target of [ctx, bCtx]) {
      target.beginPath();
      target.moveTo(cx, cy);
      target.lineTo(cx + dx * patch, cy);
      target.lineTo(cx, cy + dy * patch);
      target.closePath();
      target.fill();
    }
  }

  // Horizontal reef-band reinforcement strips with stitched edges & brass reef-cringle grommets
  for (const ry of [size * 0.24, size * 0.68]) {
    ctx.fillStyle = 'rgba(196, 173, 134, 0.36)';
    ctx.fillRect(8, ry - 11, size - 16, 22);
    bCtx.fillStyle = 'rgba(210, 210, 210, 0.26)';
    bCtx.fillRect(8, ry - 11, size - 16, 22);

    ctx.strokeStyle = 'rgba(84, 60, 34, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(10, ry - 9, size - 20, 18);
    ctx.setLineDash([]);

    for (let i = 1; i < panels; i++) {
      const gx = i * pw;
      ctx.strokeStyle = 'rgba(168, 121, 52, 0.72)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(gx, ry, 4.2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(38, 28, 18, 0.65)';
      ctx.beginPath();
      ctx.arc(gx, ry, 2.0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Vertical double-stitched panel seams
  for (let i = 1; i < panels; i++) {
    const sx = i * pw;
    ctx.strokeStyle = 'rgba(72, 50, 26, 0.46)';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx, size);
    ctx.stroke();

    bCtx.strokeStyle = 'rgba(42, 42, 42, 0.65)';
    bCtx.lineWidth = 2.5;
    bCtx.beginPath();
    bCtx.moveTo(sx, 0);
    bCtx.lineTo(sx, size);
    bCtx.stroke();

    ctx.save();
    ctx.strokeStyle = 'rgba(110, 82, 46, 0.44)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([6, 5]);
    ctx.beginPath();
    ctx.moveTo(sx - 3.5, 0);
    ctx.lineTo(sx - 3.5, size);
    ctx.moveTo(sx + 3.5, 0);
    ctx.lineTo(sx + 3.5, size);
    ctx.stroke();
    ctx.restore();
  }

  // Braided hemp bolt-rope border around all 4 edges
  ctx.strokeStyle = '#b08952';
  ctx.lineWidth = 12;
  ctx.strokeRect(4, 4, size - 8, size - 8);
  ctx.strokeStyle = 'rgba(66, 42, 18, 0.48)';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, size - 20, size - 20);

  bCtx.strokeStyle = '#dcdcdc';
  bCtx.lineWidth = 12;
  bCtx.strokeRect(4, 4, size - 8, size - 8);

  // Fine woven flax warp-and-weft cross-hatch threads & organic sea-weathering flecks
  for (let y = 0; y < size; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255, 252, 240, 0.045)' : 'rgba(52, 36, 18, 0.045)';
    ctx.fillRect(0, y, size, 1.6);
    bCtx.fillStyle = y % 8 === 0 ? 'rgba(235, 235, 235, 0.13)' : 'rgba(40, 40, 40, 0.13)';
    bCtx.fillRect(0, y, size, 1.6);
  }
  for (let x = 0; x < size; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(255, 250, 235, 0.035)' : 'rgba(52, 36, 18, 0.035)';
    ctx.fillRect(x, 0, 1.6, size);
    bCtx.fillStyle = x % 8 === 0 ? 'rgba(235, 235, 235, 0.11)' : 'rgba(40, 40, 40, 0.11)';
    bCtx.fillRect(x, 0, 1.6, size);
  }
  for (let i = 0; i < 4200; i++) {
    const px = rng() * size;
    const py = rng() * size;
    const light = rng() > 0.52;
    ctx.fillStyle = light ? 'rgba(255, 249, 232, 0.06)' : 'rgba(72, 52, 28, 0.065)';
    ctx.fillRect(px, py, 2.2, 2.2);
  }

  const map = new THREE.CanvasTexture(diff);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bump);
  bumpMap.anisotropy = 4;

  const pair = { map, bumpMap };
  _sailclothCache.set(cacheKey, pair);
  return pair;
}

const _sharedSailMatCache = new Map();
/** Shared cached physically-lit woven sailcloth material */
export function getSharedSailclothMaterial(crimsonStripe = false) {
  const key = crimsonStripe ? 'pirate' : 'plain';
  if (_sharedSailMatCache.has(key)) return _sharedSailMatCache.get(key);
  const tex = createSailclothTextures({ crimsonStripe });
  const mat = createClothMaterial({
    map: tex.map,
    bumpMap: tex.bumpMap,
    bumpScale: 0.042,
    roughness: 0.68,
    sheen: 0.56,
    sheenColor: '#fff5df',
    translucency: 0.48,
  });
  _sharedSailMatCache.set(key, mat);
  return mat;
}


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

/** Golden Captain's Shortcut Pennant texture (ornate star compass + embroidered royal brocade) */
export function createShortcutFlagTexture() {
  const w = 512;
  const h = 300;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#7c2d12');
  bg.addColorStop(0.45, '#b45309');
  bg.addColorStop(0.8, '#92400e');
  bg.addColorStop(1, '#451a03');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Rich crimson & burnished-gold border bands
  ctx.fillStyle = '#fde047';
  ctx.fillRect(0, 0, w, 18);
  ctx.fillRect(0, h - 18, w, 18);
  ctx.fillStyle = '#7f1d1d';
  ctx.fillRect(0, 18, w, 8);
  ctx.fillRect(0, h - 26, w, 8);

  // Subtle gold compass ring halo
  const cx = w * 0.45;
  const cy = h * 0.5;
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 66, 0, Math.PI * 2);
  ctx.stroke();

  // Dimensional two-tone 8-point golden nautical compass star
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(28, 10, 2, 0.42)';
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const r = i % 2 === 0 ? 88 : 32;
    const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
    const px = Math.cos(a) * r + 4;
    const py = Math.sin(a) * r + 5;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  for (let p = 0; p < 8; p++) {
    const a0 = (p / 8) * Math.PI * 2 - Math.PI / 2;
    const aL = a0 - Math.PI / 8;
    const aR = a0 + Math.PI / 8;
    const outerR = p % 2 === 0 ? 88 : 64;
    const innerR = 30;

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(aL) * innerR, Math.sin(aL) * innerR);
    ctx.lineTo(Math.cos(a0) * outerR, Math.sin(a0) * outerR);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a0) * outerR, Math.sin(a0) * outerR);
    ctx.lineTo(Math.cos(aR) * innerR, Math.sin(aR) * innerR);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fef9c3';
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  paintFlagFabricDetails(ctx, w, h, {
    headerWidth: 34,
    headerColor: '#e5d3b0',
    stitchColor: 'rgba(254, 240, 138, 0.58)',
    hemInset: 12,
    seed: 719,
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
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


/** Jolly Roger pirate pennant woven wool-bunting canvas texture */
export function createJollyRogerTexture() {
  const w = 512;
  const h = 288;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Deep weathered charcoal-black wool bunting with subtle vignette
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#1e2229');
  bg.addColorStop(0.5, '#15181e');
  bg.addColorStop(1, '#101217');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Rich pirate crimson & doubloon-gold stitched border stripes
  ctx.fillStyle = '#b91c1c';
  ctx.fillRect(0, 0, w, 26);
  ctx.fillRect(0, h - 26, w, 26);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(0, 26, w, 6);
  ctx.fillRect(0, h - 32, w, 6);

  // Dimensional skull & crossed femur bones centered toward hoist side of pennant taper
  const cx = w * 0.40;
  const cy = h * 0.5;
  ctx.save();
  ctx.translate(cx, cy);

  // Subtle fabric drop-shadow under emblem
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 4;

  // Crossed femur bones with ivory shading
  for (const ang of [-0.46, 0.46]) {
    ctx.save();
    ctx.rotate(ang);
    const boneGrad = ctx.createLinearGradient(0, -10, 0, 10);
    boneGrad.addColorStop(0, '#fcfaf2');
    boneGrad.addColorStop(0.65, '#ece4d0');
    boneGrad.addColorStop(1, '#c8bca2');
    ctx.strokeStyle = boneGrad;
    ctx.lineWidth = 17;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-78, 0);
    ctx.lineTo(78, 0);
    ctx.stroke();

    ctx.fillStyle = boneGrad;
    for (const sx of [-78, 78]) {
      ctx.beginPath();
      ctx.arc(sx, -10, 10.5, 0, Math.PI * 2);
      ctx.arc(sx, 10, 10.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Sculpted ivory skull cranium + cheekbones + jaw
  const skullGrad = ctx.createRadialGradient(-10, -24, 6, 0, -6, 56);
  skullGrad.addColorStop(0, '#fffdf7');
  skullGrad.addColorStop(0.62, '#efe7d4');
  skullGrad.addColorStop(1, '#c7baa0');
  ctx.fillStyle = skullGrad;
  ctx.beginPath();
  ctx.arc(0, -14, 44, Math.PI * 0.92, Math.PI * 2.08);
  ctx.quadraticCurveTo(45, 10, 26, 20);
  ctx.lineTo(23, 43);
  ctx.quadraticCurveTo(0, 49, -23, 43);
  ctx.lineTo(-26, 20);
  ctx.quadraticCurveTo(-45, 10, -42, -4);
  ctx.closePath();
  ctx.fill();

  ctx.shadowColor = 'transparent';

  // Brow ridge & temple contour shading
  ctx.strokeStyle = 'rgba(72, 60, 44, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, -14, 38, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  // Menacing angled pirate eye sockets & hollow nasal cavity
  ctx.fillStyle = '#14171d';
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(side * 16.5, -11);
    ctx.rotate(side * 0.16);
    ctx.beginPath();
    ctx.ellipse(0, 0, 11.5, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.moveTo(0, 1);
  ctx.lineTo(-7.5, 17);
  ctx.lineTo(0, 14.5);
  ctx.lineTo(7.5, 17);
  ctx.closePath();
  ctx.fill();

  // Grinning teeth separations & jawline shadow
  ctx.strokeStyle = '#181b22';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-21, 29);
  ctx.quadraticCurveTo(0, 33, 21, 29);
  ctx.stroke();
  for (const tx of [-13, -4.5, 4.5, 13]) {
    ctx.beginPath();
    ctx.moveTo(tx, 23);
    ctx.lineTo(tx, 43);
    ctx.stroke();
  }
  ctx.restore();

  paintFlagFabricDetails(ctx, w, h, {
    headerWidth: 34,
    headerColor: '#d6c7a9',
    stitchColor: 'rgba(255, 218, 125, 0.52)',
    hemInset: 10,
    seed: 907,
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Crimson-and-charcoal Pirate Galleon masthead streamer & stern ensign cloth texture */
export function createPiratePennantTexture() {
  const w = 512;
  const h = 192;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, w, 0);
  bg.addColorStop(0, '#8f1919');
  bg.addColorStop(0.45, '#b91c1c');
  bg.addColorStop(1, '#5c1010');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Central charcoal pirate band with gold piping
  ctx.fillStyle = '#171a21';
  ctx.fillRect(0, h * 0.25, w, h * 0.5);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(0, h * 0.23, w, 5);
  ctx.fillRect(0, h * 0.75 - 3, w, 5);

  // Small golden doubloon star/cross emblem near hoist
  const cx = w * 0.24;
  const cy = h * 0.5;
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? 34 : 13;
    const a = (i / 8) * Math.PI * 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  paintFlagFabricDetails(ctx, w, h, {
    headerWidth: 26,
    headerColor: '#d0c0a0',
    stitchColor: 'rgba(253, 224, 71, 0.48)',
    hemInset: 8,
    seed: 1231,
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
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

/** Churning molten magma & cooling basalt crust shader for Realm III lava hazards & Earth Core */
export function createLavaMaterial() {
  return new THREE.ShaderMaterial({
    transparent: false,
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vSwell;
      void main() {
        vUv = uv;
        vec3 pos = position;
        vec4 wp0 = modelMatrix * vec4(pos, 1.0);
        float swell =
          sin(wp0.x * 0.95 + wp0.z * 0.65 + uTime * 1.15) * 0.032 +
          cos(wp0.x * 0.62 - wp0.z * 1.12 + uTime * 0.88) * 0.024;
        pos.z += swell;
        vSwell = swell;
        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying float vSwell;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.21);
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

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.52;
        mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
        for (int i = 0; i < 4; i++) {
          v += a * valueNoise(p);
          p = rot * p * 2.05;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 p = vWorldPos.xz * 0.52;
        float t = uTime * 0.24;
        vec2 warp = vec2(fbm(p + vec2(t, -t * 0.7)), fbm(p + vec2(-t * 0.8, t * 1.1) + 5.2));
        float n1 = fbm(p + warp * 1.65 + vec2(t * 0.5, 0.0));
        float n2 = fbm(p * 1.9 - warp * 1.25 - vec2(0.0, t * 0.6));
        float heat = clamp(n1 * 0.65 + n2 * 0.45 + vSwell * 2.8, 0.0, 1.0);

        // Dark cooling basalt crust islands floating over glowing orange-yellow magma fissures
        float crust = smoothstep(0.56, 0.72, heat);
        float core = smoothstep(0.32, 0.56, heat);
        float whiteHot = smoothstep(0.20, 0.34, heat);

        vec3 basalt = vec3(0.11, 0.05, 0.04);
        vec3 crimson = vec3(0.76, 0.14, 0.02);
        vec3 molten = vec3(1.0, 0.44, 0.04);
        vec3 incandescent = vec3(1.0, 0.90, 0.42);

        vec3 col = mix(crimson, molten, 1.0 - core);
        col = mix(col, incandescent, 1.0 - whiteHot);
        col = mix(col, basalt, crust * 0.88);

        // Bright molten rim glow along edges of lava pools
        float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
        float rimGlow = smoothstep(0.12, 0.01, edge);
        col = mix(col, molten * 1.15, rimGlow * 0.45);

        gl_FragColor = vec4(col, 1.0);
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
    baseRGB: [58, 31, 18],
    darkGrainRGB: [22, 10, 5],
    highlightRGB: [92, 52, 30],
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
  const piratePennantTex = createPiratePennantTexture();
  const flagBumpTex = createFlagClothBumpTexture();
  const sailcloth = getSharedSailclothMaterial(false);
  const pirateSailcloth = getSharedSailclothMaterial(true);

  return {
    turfTex,
    fastTurfTex,
    shipGreenTex,
    shipFastTex,
    boostTex,
    shadowTex,
    jollyRogerTex,
    shortcutFlagTex,
    piratePennantTex,
    flagBumpTex,
    sailcloth,
    pirateSailcloth,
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
      roughness: 0.50,
      metalness: 0.08,
    }),
    mahoganyExtrude: new THREE.MeshStandardMaterial({
      map: mahoganyExtTex.map,
      bumpMap: mahoganyExtTex.bumpMap,
      bumpScale: 0.065,
      roughness: 0.50,
      metalness: 0.08,
    }),
    walnutDark: new THREE.MeshStandardMaterial({
      map: walnutWood.map,
      bumpMap: walnutWood.bumpMap,
      bumpScale: 0.065,
      roughness: 0.54,
      metalness: 0.08,
    }),
    walnutDarkExtrude: new THREE.MeshStandardMaterial({
      map: walnutExtTex.map,
      bumpMap: walnutExtTex.bumpMap,
      bumpScale: 0.07,
      roughness: 0.54,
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
      color: '#f0c75e',
      emissive: '#9c6410',
      emissiveIntensity: 0.14,
      roughness: 0.18,
      metalness: 0.92,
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
      roughness: 0.48,
      metalness: 0.24,
    }),
    steampunkGreen: new THREE.MeshStandardMaterial({
      map: createSteampunkTurfTexture(),
      roughness: 0.80,
      metalness: 0.06,
    }),
    steampunkFast: new THREE.MeshStandardMaterial({
      map: createSteampunkFastTexture(),
      roughness: 0.24,
      metalness: 0.68,
    }),
    steampunkSand: new THREE.MeshStandardMaterial({
      map: createSteampunkSlagTexture(),
      roughness: 0.92,
      metalness: 0.22,
    }),
    steampunkWallCap: new THREE.MeshStandardMaterial({
      color: '#e8c05e',
      roughness: 0.20,
      metalness: 0.90,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: '#dcb04c',
      roughness: 0.22,
      metalness: 0.88,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: '#b86332',
      roughness: 0.24,
      metalness: 0.86,
    }),
    castIron: new THREE.MeshStandardMaterial({
      color: '#2e333a',
      roughness: 0.56,
      metalness: 0.72,
    }),
    steampunkFlagTex: createSteampunkFlagTexture(),
    mountainFlagTex: createMountainFlagTexture(),
    snowGreen: new THREE.MeshStandardMaterial({
      map: createSnowTurfTexture(),
      roughness: 0.72,
      metalness: 0.04,
    }),
    snowFast: new THREE.MeshStandardMaterial({
      map: createGlacierIceTexture(),
      roughness: 0.14,
      metalness: 0.25,
    }),
    snowSand: new THREE.MeshStandardMaterial({
      map: createDeepSnowTexture(),
      roughness: 0.95,
      metalness: 0.0,
    }),
    snowWall: new THREE.MeshStandardMaterial({
      map: createAlpineStoneWallTexture(),
      roughness: 0.78,
      metalness: 0.08,
    }),
    snowWallCap: new THREE.MeshStandardMaterial({
      color: '#f1f5f9',
      roughness: 0.65,
      metalness: 0.04,
    }),
    dungeonGreen: new THREE.MeshStandardMaterial({
      map: createDungeonFlagstoneTexture(),
      roughness: 0.76,
      metalness: 0.08,
    }),
    dungeonFast: new THREE.MeshStandardMaterial({
      map: createDungeonSlateTexture(),
      roughness: 0.24,
      metalness: 0.32,
    }),
    dungeonSand: new THREE.MeshStandardMaterial({
      map: createDungeonAshTexture(),
      roughness: 0.94,
      metalness: 0.05,
    }),
    dungeonWall: new THREE.MeshStandardMaterial({
      map: createDungeonAshlarWallTexture(),
      roughness: 0.82,
      metalness: 0.06,
    }),
    dungeonWallCap: new THREE.MeshStandardMaterial({
      color: '#475569',
      roughness: 0.62,
      metalness: 0.18,
    }),
    coreGreen: new THREE.MeshStandardMaterial({
      map: createCoreBasaltFloorTexture(),
      emissive: new THREE.Color('#7c2d12'),
      emissiveIntensity: 0.22,
      roughness: 0.68,
      metalness: 0.14,
    }),
    coreFast: new THREE.MeshStandardMaterial({
      map: createObsidianFastTexture(),
      roughness: 0.14,
      metalness: 0.55,
    }),
    coreSand: new THREE.MeshStandardMaterial({
      map: createVolcanicCinderTexture(),
      emissive: new THREE.Color('#431407'),
      emissiveIntensity: 0.28,
      roughness: 0.92,
      metalness: 0.12,
    }),
    coreWall: new THREE.MeshStandardMaterial({
      map: createCoreBasaltWallTexture(),
      emissive: new THREE.Color('#9a3412'),
      emissiveIntensity: 0.26,
      roughness: 0.74,
      metalness: 0.16,
    }),
    coreWallCap: new THREE.MeshStandardMaterial({
      color: '#292524',
      roughness: 0.38,
      metalness: 0.45,
    }),
    water: createWaterMaterial(),
    lava: createLavaMaterial(),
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


/** Deep billiard-emerald checkered velvet baize inlaid with recessed dark-emerald grout seams */
export function createSteampunkTurfTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Deep billiard emerald-green base
  ctx.fillStyle = '#186038';
  ctx.fillRect(0, 0, size, size);

  // Tile into 4x4 square emerald billiard felt tiles with crisp dark-emerald grout seams
  const cells = 4;
  const cw = size / cells;
  for (let gx = 0; gx < cells; gx++) {
    for (let gy = 0; gy < cells; gy++) {
      const x0 = gx * cw;
      const y0 = gy * cw;
      ctx.fillStyle = (gx + gy) % 2 === 0 ? '#1e6e42' : '#186038';
      ctx.fillRect(x0 + 3, y0 + 3, cw - 6, cw - 6);

      // Subtle bevel highlight inside top & left edge of each tile
      ctx.strokeStyle = 'rgba(134, 239, 172, 0.10)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x0 + 4.5, y0 + 4.5, cw - 9, cw - 9);

      // Crisp recessed dark-emerald grout seam
      ctx.strokeStyle = '#0b2e1b';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(x0 + 1.5, y0 + 1.5, cw - 3, cw - 3);
    }
  }

  // Fine velvet baize felt grain
  const rng = createRng(733);
  for (let i = 0; i < 4400; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(167, 243, 208, 0.045)' : 'rgba(6, 24, 14, 0.075)';
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Warm polished inlaid champagne-brass & light-gold plank runner for Steampunk 'fast' lanes */
export function createSteampunkFastTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, '#ba8938');
  grad.addColorStop(0.22, '#d6ab56');
  grad.addColorStop(0.5, '#ebd08c');
  grad.addColorStop(0.78, '#d6ab56');
  grad.addColorStop(1, '#ba8938');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Clean longitudinal inlaid brass plank seams
  const plankCount = 4;
  const pw = size / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const px = p * pw;
    ctx.fillStyle = 'rgba(255, 248, 220, 0.14)';
    ctx.fillRect(px + 2, 0, 2, size);
    ctx.fillStyle = 'rgba(72, 46, 14, 0.34)';
    ctx.fillRect(px, 0, 2, size);
  }

  // Subtle transverse inlay lines
  for (let y = 0; y < size; y += 64) {
    ctx.fillStyle = 'rgba(72, 46, 14, 0.24)';
    ctx.fillRect(0, y, size, 2);
    ctx.fillStyle = 'rgba(255, 248, 220, 0.16)';
    ctx.fillRect(0, y + 2, size, 1.5);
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

/** Deep oiled dark-walnut & aged-bronze baseboard paneling texture for Steampunk rails */
export function createSteampunkWallTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#382012';
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, 'rgba(232, 192, 94, 0.16)');
  grad.addColorStop(0.25, 'rgba(0, 0, 0, 0)');
  grad.addColorStop(0.75, 'rgba(0, 0, 0, 0.12)');
  grad.addColorStop(1, 'rgba(18, 8, 4, 0.42)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle horizontal walnut wood grain lines
  const rng = createRng(907);
  for (let y = 0; y < size; y += 4) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(22, 10, 5, 0.24)' : 'rgba(96, 54, 28, 0.18)';
    ctx.fillRect(0, y, size, 2);
  }

  // Fine brass trim inset lines along top & bottom edges
  ctx.fillStyle = 'rgba(220, 176, 76, 0.48)';
  ctx.fillRect(0, 10, size, 4);
  ctx.fillRect(0, size - 14, size, 4);

  // Clean panel vertical seam
  ctx.strokeStyle = '#1b0d06';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(size * 0.5, 0);
  ctx.lineTo(size * 0.5, size);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}


/** Crisp alpine snow-dusted emerald turf texture for Snow Peak holes */
export function createSnowTurfTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#cbe6ea';
  ctx.fillRect(0, 0, size, size);

  const cells = 4;
  const cw = size / cells;
  for (let gx = 0; gx < cells; gx++) {
    for (let gy = 0; gy < cells; gy++) {
      ctx.fillStyle = (gx + gy) % 2 === 0 ? '#d8eef2' : '#bddce2';
      ctx.fillRect(gx * cw + 2, gy * cw + 2, cw - 4, cw - 4);
      ctx.strokeStyle = 'rgba(148, 197, 214, 0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(gx * cw + 2, gy * cw + 2, cw - 4, cw - 4);
    }
  }

  const rng = createRng(1301);
  for (let i = 0; i < 3600; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.fillStyle = rng() > 0.4 ? 'rgba(255, 255, 255, 0.55)' : 'rgba(94, 152, 168, 0.16)';
    ctx.fillRect(x, y, 2.5, 2.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Gleaming blue glacier ice texture for Mountain 'fast' lanes */
export function createGlacierIceTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#7dd3fc');
  grad.addColorStop(0.5, '#bae6fd');
  grad.addColorStop(1, '#60a5fa');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.lineWidth = 3;
  for (let i = -size; i < size * 2; i += 48) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 80, size);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Deep powdery snowdrift texture for Mountain 'sand' traps */
export function createDeepSnowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(1307);
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255, 255, 255, 0.85)' : 'rgba(148, 163, 184, 0.35)';
    ctx.fillRect(rng() * size, rng() * size, 3, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Frosted alpine granite wall texture */
export function createAlpineStoneWallTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#64748b';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(1319);
  for (let row = 0; row < 4; row++) {
    const y = row * 64;
    const offset = (row % 2) * 32;
    for (let col = -1; col < 5; col++) {
      const x = col * 64 + offset;
      ctx.fillStyle = rng() > 0.5 ? '#75879e' : '#58677d';
      ctx.fillRect(x + 2, y + 2, 60, 60);
    }
  }
  // Snow frosting at the top edge
  const snowGrad = ctx.createLinearGradient(0, 0, 0, 56);
  snowGrad.addColorStop(0, 'rgba(241, 245, 249, 0.92)');
  snowGrad.addColorStop(1, 'rgba(241, 245, 249, 0)');
  ctx.fillStyle = snowGrad;
  ctx.fillRect(0, 0, size, 56);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Firelit dungeon flagstone floor texture */
export function createDungeonFlagstoneTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1c1917';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(1409);
  const cells = 4;
  const cw = size / cells;
  for (let gy = 0; gy < cells; gy++) {
    const off = (gy % 2) * (cw * 0.5);
    for (let gx = -1; gx <= cells; gx++) {
      const x = gx * cw + off;
      const y = gy * cw;
      const tone = 62 + Math.floor(rng() * 22);
      ctx.fillStyle = `rgb(${tone + 6}, ${tone + 2}, ${tone - 2})`;
      ctx.fillRect(x + 4, y + 4, cw - 8, cw - 8);
      ctx.strokeStyle = 'rgba(255, 224, 178, 0.09)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 6, y + 6, cw - 12, cw - 12);
    }
  }
  for (let i = 0; i < 3500; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255, 240, 210, 0.05)' : 'rgba(0, 0, 0, 0.14)';
    ctx.fillRect(rng() * size, rng() * size, 2.5, 2.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Polished dungeon slate fast lane */
export function createDungeonSlateTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, 0);
  grad.addColorStop(0, '#334155');
  grad.addColorStop(0.5, '#64748b');
  grad.addColorStop(1, '#334155');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(248, 250, 252, 0.16)';
  ctx.lineWidth = 2;
  for (let y = 0; y < size; y += 64) {
    ctx.strokeRect(4, y + 4, size - 8, 56);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Dungeon rubble & gravel trap texture */
export function createDungeonAshTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#3f3833';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(1427);
  for (let i = 0; i < 2800; i++) {
    const r = rng();
    ctx.fillStyle = r > 0.7 ? '#78716c' : r > 0.3 ? '#57534e' : '#292524';
    ctx.fillRect(rng() * size, rng() * size, 3, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Chiseled ashlar stone dungeon wall texture */
export function createDungeonAshlarWallTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1c1917';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(1439);
  for (let row = 0; row < 4; row++) {
    const y = row * 64;
    const off = (row % 2) * 40;
    for (let col = -1; col < 5; col++) {
      const x = col * 80 + off;
      const v = 56 + Math.floor(rng() * 24);
      ctx.fillStyle = `rgb(${v + 4}, ${v}, ${v - 4})`;
      ctx.fillRect(x + 3, y + 3, 74, 58);
      ctx.strokeStyle = 'rgba(255, 224, 178, 0.1)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 5, y + 5, 70, 54);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Volcanic basalt tiles with glowing magma mortar seams for Center of the Earth */
export function createCoreBasaltFloorTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#ea580c';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(1511);
  const cells = 4;
  const cw = size / cells;
  for (let gx = 0; gx < cells; gx++) {
    for (let gy = 0; gy < cells; gy++) {
      const x = gx * cw;
      const y = gy * cw;
      ctx.fillStyle = (gx + gy) % 2 === 0 ? '#2b2423' : '#241e1d';
      ctx.fillRect(x + 3, y + 3, cw - 6, cw - 6);
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.25)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 4, y + 4, cw - 8, cw - 8);
    }
  }
  for (let i = 0; i < 2800; i++) {
    ctx.fillStyle = rng() > 0.88 ? 'rgba(249, 115, 22, 0.22)' : 'rgba(12, 10, 9, 0.25)';
    ctx.fillRect(rng() * size, rng() * size, 2.5, 2.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Glossy purple-black obsidian fast lane */
export function createObsidianFastTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#1e1b2e');
  grad.addColorStop(0.5, '#3b2d54');
  grad.addColorStop(1, '#1e1b2e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(251, 146, 60, 0.28)';
  ctx.lineWidth = 2;
  for (let y = 0; y < size; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y + 32);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Glowing volcanic cinder trap texture */
export function createVolcanicCinderTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#2c1914';
  ctx.fillRect(0, 0, size, size);

  const rng = createRng(1531);
  for (let i = 0; i < 2800; i++) {
    const r = rng();
    ctx.fillStyle = r > 0.88 ? '#fb923c' : r > 0.5 ? '#57281a' : '#1c100d';
    ctx.fillRect(rng() * size, rng() * size, 3, 3);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Jagged basalt wall with ember fissure veins */
export function createCoreBasaltWallTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1c1615';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = '#f97316';
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 44, 0);
    ctx.lineTo(i * 44 + 18, 90);
    ctx.lineTo(i * 44 - 8, 175);
    ctx.lineTo(i * 44 + 14, size);
    ctx.stroke();
  }
  const rng = createRng(1549);
  for (let i = 0; i < 2000; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(56, 44, 40, 0.5)' : 'rgba(14, 10, 10, 0.55)';
    ctx.fillRect(rng() * size, rng() * size, 4, 4);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Frostpeak Depths banner flag texture (alpine snow mountain & volcanic flame emblem) */
export function createMountainFlagTexture() {
  const w = 512;
  const h = 300;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(0.55, '#1e293b');
  bg.addColorStop(1, '#3b1510');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#f97316';
  ctx.fillRect(0, 14, w, 6);
  ctx.fillRect(0, h - 20, w, 6);

  // Mountain peak silhouette with snow cap & ember core triangle
  const cx = w * 0.44;
  const cy = h * 0.56;
  ctx.fillStyle = '#64748b';
  ctx.beginPath();
  ctx.moveTo(cx - 72, cy + 52);
  ctx.lineTo(cx, cy - 68);
  ctx.lineTo(cx + 72, cy + 52);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(cx - 28, cy - 22);
  ctx.lineTo(cx, cy - 68);
  ctx.lineTo(cx + 28, cy - 22);
  ctx.lineTo(cx + 10, cy - 10);
  ctx.lineTo(cx, cy - 24);
  ctx.lineTo(cx - 12, cy - 10);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fb923c';
  ctx.beginPath();
  ctx.moveTo(cx - 22, cy + 52);
  ctx.lineTo(cx, cy + 6);
  ctx.lineTo(cx + 22, cy + 52);
  ctx.closePath();
  ctx.fill();

  paintFlagFabricDetails(ctx, w, h, {
    headerWidth: 34,
    headerColor: '#334155',
    stitchColor: 'rgba(251, 146, 60, 0.52)',
    hemInset: 11,
    seed: 2029,
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Steampunk Victorian charcoal-obsidian & gold-gear pennant flag texture */
export function createSteampunkFlagTexture() {
  const w = 512;
  const h = 300;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#161310');
  bg.addColorStop(0.55, '#1d1813');
  bg.addColorStop(1, '#221c16');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Crisp gold pinstripe borders
  ctx.fillStyle = '#dcb04c';
  ctx.fillRect(0, 14, w, 6);
  ctx.fillRect(0, h - 20, w, 6);
  ctx.fillStyle = '#a87c28';
  ctx.fillRect(0, 24, w, 2);
  ctx.fillRect(0, h - 26, w, 2);

  // Dimensional brass clockwork gear & inner escapement spokes
  const cx = w * 0.44;
  const cy = h * 0.5;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 9;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 4;

  const gearGrad = ctx.createLinearGradient(-64, -64, 64, 64);
  gearGrad.addColorStop(0, '#fde68a');
  gearGrad.addColorStop(0.45, '#e8c05e');
  gearGrad.addColorStop(1, '#9c6410');
  ctx.fillStyle = gearGrad;

  const teeth = 12;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.fillRect(-10, -76, 20, 22);
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 60, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#191511';
  ctx.beginPath();
  ctx.arc(0, 0, 42, 0, Math.PI * 2);
  ctx.fill();

  // 4 clockwork wheel spokes + copper hub
  ctx.strokeStyle = '#e8c05e';
  ctx.lineWidth = 8;
  for (let s = 0; s < 4; s++) {
    const a = (s / 4) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * -42, Math.sin(a) * -42);
    ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42);
    ctx.stroke();
  }
  ctx.fillStyle = '#c88d32';
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fef3c7';
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  paintFlagFabricDetails(ctx, w, h, {
    headerWidth: 34,
    headerColor: '#6d502e',
    stitchColor: 'rgba(232, 192, 94, 0.52)',
    hemInset: 11,
    seed: 2003,
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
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
    skyTop: '#140a06',
    skyMid: '#241209',
    skyHorizon: '#4a2814',
    skyBottom: '#140a06',
    sunDir: [-0.45, 0.35, -0.82],
    sunColor: '#ffe0a3',
    sunGlow: 0.72,
    moonMode: 0,
    stars: 0.0,
    fogColor: '#241209',
    hemiSky: '#ffe0a3',
    hemiGround: '#241209',
    hemiInt: 0.88,
    sunLightColor: '#ffe0a3',
    sunInt: 1.92,
    sunPos: [-10, 18, -10],
    rimColor: '#f5a638',
    rimInt: 0.62,
    cloudColor: '#6b4228',
    cloudEmissive: '#3d1f0d',
    cloudEmissiveInt: 0.16,
    waterDeep: '#12181c',
    waterShallow: '#213a36',
    waterFoam: '#fcd34d',
    exposure: 1.10,
    moonlitBall: false,
  },
  gaslight: {
    skyTop: '#120905',
    skyMid: '#211108',
    skyHorizon: '#462512',
    skyBottom: '#120905',
    sunDir: [0.38, 0.36, -0.84],
    sunColor: '#ffd994',
    sunGlow: 0.68,
    moonMode: 0,
    stars: 0.0,
    fogColor: '#221109',
    hemiSky: '#ffd994',
    hemiGround: '#221108',
    hemiInt: 0.82,
    sunLightColor: '#ffe2ad',
    sunInt: 1.75,
    sunPos: [10, 17, 6],
    rimColor: '#f5a638',
    rimInt: 0.58,
    cloudColor: '#5c3924',
    cloudEmissive: '#381c0c',
    cloudEmissiveInt: 0.14,
    waterDeep: '#10171b',
    waterShallow: '#1f3634',
    waterFoam: '#fde68a',
    exposure: 1.09,
    moonlitBall: false,
  },
  foundry: {
    skyTop: '#180b06',
    skyMid: '#2d150a',
    skyHorizon: '#592e15',
    skyBottom: '#160a05',
    sunDir: [0.35, 0.32, -0.88],
    sunColor: '#ffd28a',
    sunGlow: 0.85,
    moonMode: 0,
    stars: 0.0,
    fogColor: '#2c150a',
    hemiSky: '#ffd99e',
    hemiGround: '#29140a',
    hemiInt: 0.90,
    sunLightColor: '#ffda99',
    sunInt: 1.98,
    sunPos: [11, 16, -9],
    rimColor: '#fb923c',
    rimInt: 0.66,
    cloudColor: '#7a4427',
    cloudEmissive: '#54240d',
    cloudEmissiveInt: 0.20,
    waterDeep: '#14191c',
    waterShallow: '#293e38',
    waterFoam: '#fdba74',
    exposure: 1.11,
    moonlitBall: false,
  },
  clockwork_night: {
    skyTop: '#100805',
    skyMid: '#1c0e07',
    skyHorizon: '#3c2010',
    skyBottom: '#100805',
    sunDir: [-0.35, 0.42, -0.82],
    sunColor: '#ffe0a3',
    sunGlow: 0.58,
    moonMode: 0.25,
    stars: 0.18,
    fogColor: '#1d0f08',
    hemiSky: '#ffd89a',
    hemiGround: '#1e0f07',
    hemiInt: 0.78,
    sunLightColor: '#ffe0a3',
    sunInt: 1.68,
    sunPos: [-9, 19, 8],
    rimColor: '#f5a638',
    rimInt: 0.64,
    cloudColor: '#4b2d1b',
    cloudEmissive: '#291408',
    cloudEmissiveInt: 0.15,
    waterDeep: '#0f161a',
    waterShallow: '#1b3330',
    waterFoam: '#fde68a',
    exposure: 1.08,
    moonlitBall: false,
  },
  aether_dawn: {
    skyTop: '#180d07',
    skyMid: '#2e180c',
    skyHorizon: '#5e361c',
    skyBottom: '#180c06',
    sunDir: [0.52, 0.34, -0.78],
    sunColor: '#ffe8b8',
    sunGlow: 0.88,
    moonMode: 0,
    stars: 0.0,
    fogColor: '#2e180c',
    hemiSky: '#ffe8bd',
    hemiGround: '#29150b',
    hemiInt: 0.96,
    sunLightColor: '#ffe6b3',
    sunInt: 2.02,
    sunPos: [12, 18, -8],
    rimColor: '#f5b041',
    rimInt: 0.58,
    cloudColor: '#8f5d38',
    cloudEmissive: '#592e14',
    cloudEmissiveInt: 0.18,
    waterDeep: '#121d20',
    waterShallow: '#22453d',
    waterFoam: '#fef08a',
    exposure: 1.12,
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
  alpine_summit: {
    skyTop: '#0369a1',
    skyMid: '#38bdf8',
    skyHorizon: '#e0f2fe',
    skyBottom: '#bae6fd',
    sunDir: [0.55, 0.62, -0.56],
    sunColor: '#fffbeb',
    sunGlow: 1.0,
    moonMode: 0,
    stars: 0,
    fogColor: '#bae6fd',
    hemiSky: '#e0f2fe',
    hemiGround: '#475569',
    hemiInt: 0.96,
    sunLightColor: '#fff7ed',
    sunInt: 2.15,
    sunPos: [16, 28, -14],
    rimColor: '#7dd3fc',
    rimInt: 0.65,
    cloudColor: '#ffffff',
    cloudEmissive: '#e0f2fe',
    cloudEmissiveInt: 0.25,
    waterDeep: '#0c4a6e',
    waterShallow: '#38bdf8',
    waterFoam: '#f8fafc',
    exposure: 1.08,
    moonlitBall: false,
  },
  alpine_blizzard: {
    skyTop: '#0f172a',
    skyMid: '#334155',
    skyHorizon: '#94a3b8',
    skyBottom: '#475569',
    sunDir: [-0.4, 0.45, -0.78],
    sunColor: '#e2e8f0',
    sunGlow: 0.42,
    moonMode: 0,
    stars: 0,
    fogColor: '#64748b',
    hemiSky: '#cbd5e1',
    hemiGround: '#334155',
    hemiInt: 0.88,
    sunLightColor: '#e2e8f0',
    sunInt: 1.45,
    sunPos: [-14, 24, 10],
    rimColor: '#38bdf8',
    rimInt: 0.72,
    cloudColor: '#94a3b8',
    cloudEmissive: '#475569',
    cloudEmissiveInt: 0.2,
    waterDeep: '#0f2942',
    waterShallow: '#0284c7',
    waterFoam: '#e2e8f0',
    exposure: 1.02,
    moonlitBall: false,
  },
  ice_cavern: {
    skyTop: '#061121',
    skyMid: '#0d2038',
    skyHorizon: '#1a365d',
    skyBottom: '#071324',
    sunDir: [-0.35, 0.45, -0.8],
    sunColor: '#93c5fd',
    sunGlow: 0.35,
    moonMode: 0.25,
    stars: 0,
    fogColor: '#0e223d',
    hemiSky: '#7dd3fc',
    hemiGround: '#291a14',
    hemiInt: 0.56,
    sunLightColor: '#bae6fd',
    sunInt: 0.78,
    sunPos: [-10, 20, 8],
    rimColor: '#fb923c',
    rimInt: 0.65,
    cloudColor: '#1e3a5f',
    cloudEmissive: '#0c1929',
    cloudEmissiveInt: 0.15,
    waterDeep: '#082f49',
    waterShallow: '#0ea5e9',
    waterFoam: '#e0f2fe',
    exposure: 1.06,
    moonlitBall: false,
    firelitBall: true,
  },
  dungeon_firelight: {
    skyTop: '#080504',
    skyMid: '#140b07',
    skyHorizon: '#2a150b',
    skyBottom: '#080504',
    sunDir: [0.35, 0.45, -0.82],
    sunColor: '#ffb366',
    sunGlow: 0.45,
    moonMode: 0,
    stars: 0,
    fogColor: '#180c07',
    hemiSky: '#ffbe7a',
    hemiGround: '#2b1408',
    hemiInt: 0.48,
    sunLightColor: '#ffba73',
    sunInt: 0.66,
    sunPos: [8, 18, 8],
    rimColor: '#fb923c',
    rimInt: 0.75,
    cloudColor: '#3b1f10',
    cloudEmissive: '#1c0c04',
    cloudEmissiveInt: 0.15,
    waterDeep: '#091a24',
    waterShallow: '#164e63',
    waterFoam: '#fed7aa',
    exposure: 1.08,
    moonlitBall: false,
    firelitBall: true,
  },
  obsidian_crypt: {
    skyTop: '#0d0403',
    skyMid: '#240b05',
    skyHorizon: '#4d1709',
    skyBottom: '#140603',
    sunDir: [-0.35, 0.35, -0.86],
    sunColor: '#ff9248',
    sunGlow: 0.65,
    moonMode: 0,
    stars: 0,
    fogColor: '#260c05',
    hemiSky: '#fdba74',
    hemiGround: '#b43403',
    hemiInt: 0.56,
    sunLightColor: '#ffad66',
    sunInt: 0.76,
    sunPos: [-10, 17, 6],
    rimColor: '#f97316',
    rimInt: 0.85,
    cloudColor: '#4a1b0d',
    cloudEmissive: '#7c2d12',
    cloudEmissiveInt: 0.2,
    waterDeep: '#1a0a05',
    waterShallow: '#7c2d12',
    waterFoam: '#fdba74',
    exposure: 1.08,
    moonlitBall: false,
    firelitBall: true,
  },
  magma_core: {
    skyTop: '#160302',
    skyMid: '#450a03',
    skyHorizon: '#9a2408',
    skyBottom: '#2b0702',
    sunDir: [0.3, 0.38, -0.88],
    sunColor: '#ff8c38',
    sunGlow: 1.15,
    moonMode: 0,
    stars: 0,
    fogColor: '#450e04',
    hemiSky: '#ffba7a',
    hemiGround: '#ff4500',
    hemiInt: 0.80,
    sunLightColor: '#ffd199',
    sunInt: 1.12,
    sunPos: [10, 18, 6],
    rimColor: '#ff5500',
    rimInt: 0.98,
    cloudColor: '#7c2d12',
    cloudEmissive: '#ea580c',
    cloudEmissiveInt: 0.35,
    waterDeep: '#2b0903',
    waterShallow: '#ea580c',
    waterFoam: '#fef08a',
    exposure: 1.10,
    moonlitBall: false,
    firelitBall: true,
  },
};

/** Firelit Dungeon & Molten Core PMREM environment map for metallic keys, locks & obsidian */
export function createDungeonEnvMap(renderer) {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.0, '#0a0709');
  bg.addColorStop(0.32, '#1f1210');
  bg.addColorStop(0.50, '#9a3412');
  bg.addColorStop(0.58, '#ea580c');
  bg.addColorStop(0.75, '#3b1508');
  bg.addColorStop(1.0, '#160805');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const hotspots = [
    [w * 0.20, h * 0.44, 52, 'rgba(255, 237, 213, 0.9)', 'rgba(251, 146, 60, 0.48)'],
    [w * 0.50, h * 0.42, 60, 'rgba(255, 243, 199, 0.92)', 'rgba(249, 115, 22, 0.52)'],
    [w * 0.80, h * 0.44, 52, 'rgba(255, 237, 213, 0.9)', 'rgba(251, 146, 60, 0.48)'],
  ];
  for (const [hx, hy, hr, inner, mid] of hotspots) {
    const g = ctx.createRadialGradient(hx, hy, 2, hx, hy, hr);
    g.addColorStop(0, inner);
    g.addColorStop(0.45, mid);
    g.addColorStop(1, 'rgba(154, 52, 18, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0, Math.PI * 2);
    ctx.fill();
  }

  const equirectTex = new THREE.CanvasTexture(canvas);
  equirectTex.mapping = THREE.EquirectangularReflectionMapping;
  equirectTex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envTex = pmrem.fromEquirectangular(equirectTex).texture;
  equirectTex.dispose();
  pmrem.dispose();
  return envTex;
}

/** Warm Steampunk PMREM environment map for rich metallic brass & copper reflections */
export function createSteampunkEnvMap(renderer) {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Vertical studio interior gradient: dark walnut ceiling -> warm copper/amber horizon -> dark walnut floor
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0.0, '#160b06');
  bg.addColorStop(0.28, '#241209');
  bg.addColorStop(0.46, '#7a3e1d');
  bg.addColorStop(0.52, '#c97b32');
  bg.addColorStop(0.60, '#6a3316');
  bg.addColorStop(0.76, '#241209');
  bg.addColorStop(1.0, '#160b06');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Warm tungsten lantern specular hotspots for bright metallic highlights
  const hotspots = [
    [w * 0.22, h * 0.40, 48, 'rgba(255, 243, 204, 0.92)', 'rgba(255, 190, 85, 0.45)'],
    [w * 0.50, h * 0.34, 58, 'rgba(255, 243, 204, 0.95)', 'rgba(255, 190, 85, 0.50)'],
    [w * 0.78, h * 0.40, 48, 'rgba(255, 243, 204, 0.92)', 'rgba(255, 190, 85, 0.45)'],
    [w * 0.35, h * 0.52, 36, 'rgba(255, 190, 85, 0.75)', 'rgba(201, 123, 50, 0.25)'],
    [w * 0.65, h * 0.52, 36, 'rgba(255, 190, 85, 0.75)', 'rgba(201, 123, 50, 0.25)'],
  ];
  for (const [hx, hy, hr, inner, mid] of hotspots) {
    const g = ctx.createRadialGradient(hx, hy, 2, hx, hy, hr);
    g.addColorStop(0, inner);
    g.addColorStop(0.45, mid);
    g.addColorStop(1, 'rgba(122, 62, 29, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(hx, hy, hr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Two subtle pale ice-blue vertical reflection strips representing boiler sight-gauges
  for (const sx of [w * 0.12, w * 0.88]) {
    const sg = ctx.createLinearGradient(sx - 10, 0, sx + 10, 0);
    sg.addColorStop(0, 'rgba(140, 211, 255, 0)');
    sg.addColorStop(0.5, 'rgba(140, 211, 255, 0.65)');
    sg.addColorStop(1, 'rgba(140, 211, 255, 0)');
    ctx.fillStyle = sg;
    ctx.fillRect(sx - 10, h * 0.36, 20, h * 0.26);
  }

  const equirectTex = new THREE.CanvasTexture(canvas);
  equirectTex.mapping = THREE.EquirectangularReflectionMapping;
  equirectTex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envTex = pmrem.fromEquirectangular(equirectTex).texture;
  equirectTex.dispose();
  pmrem.dispose();
  return envTex;
}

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

  // 5b. Sync Woven Sailcloth & Flag Subsurface Backlight Uniforms with Water & Moon/Sun Direction
  CLOTH_SHADER_UNIFORMS.uClothLightDir.value
    .set(p.sunDir[0], Math.max(0.18, p.sunDir[1]), p.sunDir[2])
    .normalize();
  CLOTH_SHADER_UNIFORMS.uClothLightColor.value.set(p.sunColor);
  CLOTH_SHADER_UNIFORMS.uClothSkyColor.value.set(p.skyHorizon);
  CLOTH_SHADER_UNIFORMS.uClothFlash.value = 0;

  // Dampen cloth roughness slightly in rain so wet canvas catches realistic sea-spray speculars
  const wetCloth = Math.min(1, rain);
  for (const cm of [mats.sailcloth, mats.pirateSailcloth]) {
    if (cm) {
      cm.roughness = (cm.userData.baseRoughness ?? 0.68) - wetCloth * 0.22;
    }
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

  // 7. Subtle moonlit or firelit rim glow on standard white ball so it pops crisply in dark caves
  if (p.moonlitBall) {
    mats.ball.emissive.set('#46688a');
    mats.ball.emissiveIntensity = 0.32;
  } else if (p.firelitBall) {
    mats.ball.emissive.set('#ff9e5e');
    mats.ball.emissiveIntensity = 0.22;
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

/**
 * Shared inextensible aerodynamic cloth solver for flags, swallowtail streamers & ship ensigns.
 * Integrates row-by-row arc-length conservation from the mast hoist (ix = 0) to the fly (ix = segX)
 * so gravity catenary drape in calm air and multi-octave vortex waves in strong wind never stretch like rubber.
 */
function createBannerClothSimulator({
  width = 1.14,
  height = 0.62,
  segX = 20,
  segY = 8,
  taperAmount = 0.36,
  swallowtail = 0.0,
  calmSag = 0.42,
  texture = null,
  translucency = 0.48,
  phase = 0,
} = {}) {
  const geo = new THREE.PlaneGeometry(width, height, segX, segY);
  geo.translate(width * 0.5, 0, 0);

  const pos = geo.attributes.position;
  const cols = segX + 1;
  const rows = segY + 1;
  const restX = new Float32Array(pos.count);
  const restY = new Float32Array(pos.count);
  const vSignedArr = new Float32Array(pos.count);

  for (let iy = 0; iy < rows; iy++) {
    for (let ix = 0; ix < cols; ix++) {
      const idx = iy * cols + ix;
      const u = ix / segX;
      const rawY = pos.getY(idx);
      const vSigned = THREE.MathUtils.clamp(rawY / Math.max(1e-4, height * 0.5), -1, 1);
      vSignedArr[idx] = vSigned;

      const taper = 1 - Math.pow(u, 1.12) * taperAmount;
      // Optional forked pirate swallowtail indentation near the fly tip
      const forkProfile = Math.max(0, 1 - Math.abs(vSigned) * 1.08);
      const indent = swallowtail > 0 ? swallowtail * width * Math.pow(u, 2.4) * forkProfile : 0;

      const rx = u * width - indent;
      const ry = rawY * taper;
      restX[idx] = rx;
      restY[idx] = ry;
      pos.setXYZ(idx, rx, ry, 0);
    }
  }
  geo.computeVertexNormals();

  const mat = createClothMaterial({
    map: texture || createJollyRogerTexture(),
    bumpMap: createFlagClothBumpTexture(),
    bumpScale: 0.032,
    roughness: 0.63,
    sheen: 0.58,
    sheenColor: '#fff5e0',
    translucency,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  let smoothMph = 0;
  let initialized = false;

  const updateCloth = (t, mphInput = 0, extraHeadwayMph = 0) => {
    const targetMph = Math.max(0, mphInput) + extraHeadwayMph;
    if (!initialized) {
      smoothMph = targetMph;
      initialized = true;
    } else {
      smoothMph += (targetMph - smoothMph) * 0.08;
    }

    // Organic multi-frequency sea-breeze gust envelope
    const gust =
      0.86 +
      0.14 * Math.sin(t * 0.92 + phase) +
      0.09 * Math.sin(t * 2.17 + phase * 1.7) +
      0.05 * Math.cos(t * 3.61 + phase * 0.6);
    const effMph = smoothMph * gust;
    const windFactor = THREE.MathUtils.clamp(effMph / 8.5, 0, 1.15);
    const normWind = Math.min(1, windFactor);

    const freq1 = 2.25 + effMph * 0.58;
    const freq2 = 3.85 + effMph * 0.92;
    const freq3 = 7.4 + effMph * 1.48;

    const amp1 = 0.044 + Math.min(0.14, effMph * 0.0115);
    const amp2 = 0.016 + Math.min(0.052, effMph * 0.0046);
    const ampWhip = 0.006 + Math.min(0.044, effMph * 0.0042);
    const gustLift = Math.sin(t * 1.35 + phase * 1.3) * 0.024 * normWind;
    const camberSign = Math.sin(t * 0.62 + phase) >= 0 ? 1 : -1;

    const p = geo.attributes.position;
    for (let iy = 0; iy < rows; iy++) {
      const rowOffset = iy * cols;
      const vSigned = vSignedArr[rowOffset];
      // Lower hem lags slightly behind taut upper hem -> creates realistic diagonal fabric folds!
      const diagLag = (1 - vSigned) * (0.68 - 0.26 * normWind);

      let prevX = 0;
      let prevY = restY[rowOffset];
      let prevZ = (1 - vSigned * vSigned) * 0.011 * normWind;
      p.setXYZ(rowOffset, prevX, prevY, prevZ);

      for (let ix = 1; ix < cols; ix++) {
        const idx = rowOffset + ix;
        const u = ix / segX;

        // Calm gravity catenary sag smoothly lifts horizontal as wind pressure builds
        const droopAmt = calmSag * (1 - normWind * 0.88);
        const sagY = -height * droopAmt * Math.pow(u, 1.26) * (1.04 - 0.14 * vSigned);
        // Subtle vertical accordion gathering of lower cloth folds when hanging slack
        const slackPleat =
          (1 - normWind) *
          height *
          0.085 *
          u *
          (0.5 - 0.5 * vSigned) *
          (0.6 + 0.4 * Math.sin(u * 6.5 - t * 1.6 + phase));
        const y = restY[idx] + sagY + slackPleat + gustLift * Math.pow(u, 1.35) * width;

        const w1 = Math.sin(t * freq1 - u * 5.2 - diagLag + phase) * amp1 * Math.pow(u, 1.24);
        const w2 =
          Math.sin(t * freq2 - u * 9.4 + vSigned * 1.25 + phase * 1.4) *
          amp2 *
          Math.pow(u, 1.62);
        const whip =
          Math.sin(t * freq3 - u * 15.2 - vSigned * 0.85) * ampWhip * Math.pow(u, 2.55);
        const belly =
          (1 - vSigned * vSigned * 0.5) *
          Math.sin(u * Math.PI) *
          (0.012 + 0.026 * normWind) *
          camberSign;
        const z = (w1 + w2 + whip + belly) * width;

        // Preserve cloth arc-length relative to rest segment so drooping/waving pulls the fly tip inward realistically
        const segRestX = Math.max(1e-4, restX[idx] - restX[idx - 1]);
        const dRestY = restY[idx] - restY[idx - 1];
        const dyDeflect = (y - prevY) - dRestY;
        const dzDeflect = z - prevZ;
        const sqRemain =
          segRestX * segRestX - dyDeflect * dyDeflect * 0.86 - dzDeflect * dzDeflect * 0.92;
        const dx = Math.sqrt(Math.max(segRestX * segRestX * 0.24, sqRemain));

        const x = prevX + dx;
        p.setXYZ(idx, x, y, z);
        prevX = x;
        prevY = y;
        prevZ = z;
      }
    }

    p.needsUpdate = true;
    geo.computeVertexNormals();
    return { effMph, normWind };
  };

  return { mesh, geo, mat, updateCloth };
}

/**
 * Build a realistic square-rigged billowing galleon canvas sail hung from a yardarm,
 * with scalloped concave foot, hemp roband ties, reef-point knittles, clew sheet ropes,
 * and live wind + ocean-swell cloth animation.
 */
export function createRiggedSail({
  width = 6.0,
  height = 2.8,
  segX = 18,
  segY = 10,
  maxBelly = 0.68,
  footArch = 0.16,
  leechFlare = 0.05,
  crimsonStripe = true,
  hasReefPoints = true,
  hasSheetRopes = true,
  sailMaterial = null,
  ropeMaterial = null,
  phase = 0,
} = {}) {
  const group = new THREE.Group();
  const mat = sailMaterial || getSharedSailclothMaterial(crimsonStripe);
  const rMat =
    ropeMaterial ||
    new THREE.MeshStandardMaterial({ color: '#c49a62', roughness: 0.88, metalness: 0.02 });

  // Build subdivided cloth grid with top edge (iy = 0) at y = 0 along the yardarm
  const sGeo = new THREE.PlaneGeometry(width, height, segX, segY);
  sGeo.translate(0, -height * 0.5, 0);

  const pos = sGeo.attributes.position;
  const cols = segX + 1;
  const rows = segY + 1;
  const baseX = new Float32Array(pos.count);
  const baseY = new Float32Array(pos.count);
  const uSignedArr = new Float32Array(pos.count);
  const vNormArr = new Float32Array(pos.count);

  for (let iy = 0; iy < rows; iy++) {
    for (let ix = 0; ix < cols; ix++) {
      const idx = iy * cols + ix;
      const u01 = ix / segX;
      const uSigned = u01 * 2 - 1; // -1..+1
      const rawY = pos.getY(idx); // 0 at top head -> -height at bottom foot
      const vNorm = THREE.MathUtils.clamp(-rawY / Math.max(1e-4, height), 0, 1);

      // Classic tall-ship square-sail cut: waisted concave leeches flaring slightly to clew corners + arched concave foot
      const leechCurve = 1 + vNorm * leechFlare - Math.sin(vNorm * Math.PI) * 0.045;
      const footScallop = Math.sin(u01 * Math.PI) * height * footArch * Math.pow(vNorm, 1.45);

      const bx = uSigned * (width * 0.5) * leechCurve;
      const by = -vNorm * height + footScallop;

      baseX[idx] = bx;
      baseY[idx] = by;
      uSignedArr[idx] = uSigned;
      vNormArr[idx] = vNorm;
      pos.setXYZ(idx, bx, by, 0);
    }
  }

  const sailMesh = new THREE.Mesh(sGeo, mat);
  sailMesh.castShadow = true;
  sailMesh.receiveShadow = true;
  group.add(sailMesh);

  // Braided hemp roband lashing loops tying the sail's head bolt-rope onto the wooden yardarm above
  const robandCount = Math.max(5, Math.min(11, Math.round(width * 1.15)));
  const robandGeo = new THREE.TorusGeometry(Math.max(0.06, Math.min(0.13, width * 0.013)), 0.018, 5, 10);
  for (let r = 0; r < robandCount; r++) {
    const frac = robandCount > 1 ? r / (robandCount - 1) : 0.5;
    const rx = (frac - 0.5) * width * 0.94;
    const ring = new THREE.Mesh(robandGeo, rMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(rx, 0.045, 0.01);
    group.add(ring);
  }

  // Optional hanging reef-point knittle cords along the upper reef-band (vNorm ~ 0.25)
  const reefKnittles = [];
  if (hasReefPoints) {
    const knittleCount = Math.max(4, Math.min(8, Math.round(width * 0.85)));
    const knittleLen = Math.max(0.18, Math.min(0.38, height * 0.12));
    const knittleGeo = new THREE.CylinderGeometry(0.012, 0.01, knittleLen, 4);
    knittleGeo.translate(0, -knittleLen * 0.5, 0);
    for (let k = 0; k < knittleCount; k++) {
      const uSigned = ((k + 0.5) / knittleCount) * 2 - 1;
      const kn = new THREE.Mesh(knittleGeo, rMat);
      group.add(kn);
      reefKnittles.push({ mesh: kn, uSigned, phaseOff: k * 0.9 });
    }
  }

  // Optional taut clew sheet & tack ropes pulling the two lower sail corners aft/downward
  let sheetLineGeo = null;
  if (hasSheetRopes) {
    const sheetPts = new Float32Array(4 * 3);
    sheetLineGeo = new THREE.BufferGeometry();
    sheetLineGeo.setAttribute('position', new THREE.BufferAttribute(sheetPts, 3));
    const sheetLineMat = new THREE.LineBasicMaterial({
      color: '#bfa06d',
      transparent: true,
      opacity: 0.78,
    });
    const sheetLines = new THREE.LineSegments(sheetLineGeo, sheetLineMat);
    sheetLines.frustumCulled = false;
    group.add(sheetLines);
  }

  const clewLeftIdx = (rows - 1) * cols;
  const clewRightIdx = (rows - 1) * cols + (cols - 1);
  let smoothCrossX = 0;
  let smoothMph = 4;

  const evalBellyAt = (uSigned, vNorm, t, bellyDepth, leeShift, flutterAmp) => {
    // Head edge (vNorm === 0) is pinned tightly to the yardarm spar; belly inflates smoothly toward -Z
    const vertProfile = Math.sin(vNorm * Math.PI * 0.84) * (1 - 0.14 * vNorm);
    const asymU = THREE.MathUtils.clamp(uSigned - leeShift * vNorm, -1.25, 1.25);
    const horizProfile = Math.max(0, 1 - asymU * asymU * 0.52);
    const mainBelly = vertProfile * horizProfile * bellyDepth;

    // Traveling wind ripples across canvas + higher-frequency luffing along outer leeches & arched foot
    const ripple =
      Math.sin(t * 2.55 - vNorm * 4.8 - uSigned * 2.1 + phase) *
      flutterAmp *
      Math.pow(vNorm, 0.85);
    const leechMask = Math.pow(Math.abs(uSigned), 2.1) * Math.sin(vNorm * Math.PI * 0.92);
    const footMask = Math.pow(vNorm, 2.0) * (0.45 + 0.55 * Math.abs(uSigned));
    const leechFlutter =
      Math.sin(t * 5.8 - vNorm * 10.5 + uSigned * 3.4 + phase * 1.7) *
      flutterAmp *
      0.72 *
      (leechMask + footMask * 0.65);

    return -(mainBelly + ripple + leechFlutter);
  };

  const update = (t = 0, wind = null, swellRoll = 0) => {
    const mph = wind?.mph ?? 0;
    const targetMph = Math.max(2.5, mph); // Galleon forward headway maintains steady base sail fill
    smoothMph += (targetMph - smoothMph) * 0.06;
    const targetCross = wind && mph > 0.5 ? wind.x : 0;
    smoothCrossX += (targetCross - smoothCrossX) * 0.05;

    const gust =
      0.88 +
      0.12 * Math.sin(t * 1.12 + phase) +
      0.08 * Math.cos(t * 2.04 + phase * 1.5);
    const windBoost = 0.82 + Math.min(0.42, smoothMph * 0.032);
    const swellBreath = 1 + Math.sin(t * 0.95 + phase * 0.8) * 0.07 + Math.abs(swellRoll) * 1.4;
    const bellyDepth = maxBelly * windBoost * gust * swellBreath;
    const leeShift = smoothCrossX * 0.22 + swellRoll * 1.1;
    const flutterAmp = (0.028 + Math.min(0.065, smoothMph * 0.0042)) * (0.7 + 0.3 * gust);

    const p = sGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const vNorm = vNormArr[i];
      if (vNorm <= 1e-4) {
        p.setXYZ(i, baseX[i], baseY[i], 0);
        continue;
      }
      const uSigned = uSignedArr[i];
      const z = evalBellyAt(uSigned, vNorm, t, bellyDepth, leeShift, flutterAmp);
      // Inextensible vertical arc-length lift as the canvas belly inflates forward
      const liftY = (z * z * 0.21) / Math.max(0.75, height) * vNorm;
      const swayX = (smoothCrossX * 0.06 + swellRoll * 0.45) * height * Math.pow(vNorm, 1.35);
      p.setXYZ(i, baseX[i] + swayX, baseY[i] + liftY, z);
    }
    p.needsUpdate = true;
    sGeo.computeVertexNormals();

    // Sync hanging reef-point knittles onto the front of the billowing upper reef band
    if (reefKnittles.length > 0) {
      const vReef = 0.25;
      for (const rk of reefKnittles) {
        const z = evalBellyAt(rk.uSigned, vReef, t, bellyDepth, leeShift, flutterAmp);
        const liftY = (z * z * 0.21) / Math.max(0.75, height) * vReef;
        const swayX = (smoothCrossX * 0.06 + swellRoll * 0.45) * height * Math.pow(vReef, 1.35);
        rk.mesh.position.set(
          rk.uSigned * (width * 0.48) + swayX,
          -vReef * height + liftY,
          z - 0.025
        );
        rk.mesh.rotation.x = -0.22 + Math.sin(t * 3.4 + rk.phaseOff + phase) * 0.14;
        rk.mesh.rotation.z = smoothCrossX * 0.18 + Math.cos(t * 2.7 + rk.phaseOff) * 0.08;
      }
    }

    // Update taut clew sheet ropes from animated lower sail corners back to mast/bulwark anchor points
    if (sheetLineGeo) {
      const sp = sheetLineGeo.attributes.position;
      const lx = p.getX(clewLeftIdx);
      const ly = p.getY(clewLeftIdx);
      const lz = p.getZ(clewLeftIdx);
      const rx = p.getX(clewRightIdx);
      const ry = p.getY(clewRightIdx);
      const rz = p.getZ(clewRightIdx);

      sp.setXYZ(0, lx, ly, lz);
      sp.setXYZ(1, -width * 0.44, -height * 1.24, Math.min(0.45, width * 0.16));
      sp.setXYZ(2, rx, ry, rz);
      sp.setXYZ(3, width * 0.44, -height * 1.24, Math.min(0.45, width * 0.16));
      sp.needsUpdate = true;
    }
  };

  // Initialize rested wind-filled pose right away
  update(0, null, 0);

  group.userData.update = update;
  return { group, mesh: sailMesh, update };
}

/**
 * Build a triangular fore-and-aft bowsprit jib / forestay headsail that catches crosswinds
 * and ocean gusts over the galleon's prow!
 */
export function createJibSail({
  topPoint = new THREE.Vector3(0, 7.2, -10.5),
  tackPoint = new THREE.Vector3(0, 3.2, -23.2),
  clewPoint = new THREE.Vector3(0, 3.4, -13.0),
  segU = 12,
  segV = 10,
  maxBelly = 0.55,
  sailMaterial = null,
  ropeMaterial = null,
  phase = 0,
} = {}) {
  const group = new THREE.Group();
  const mat = sailMaterial || getSharedSailclothMaterial(false);
  const rMat =
    ropeMaterial ||
    new THREE.MeshStandardMaterial({ color: '#c49a62', roughness: 0.88 });

  // Forestay cable running from foremast down to bowsprit tack
  const stayLen = topPoint.distanceTo(tackPoint);
  const stayMid = topPoint.clone().lerp(tackPoint, 0.5);
  const stay = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, stayLen, 5), rMat);
  stay.position.copy(stayMid);
  stay.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    tackPoint.clone().sub(topPoint).normalize()
  );
  group.add(stay);

  // Parametric triangular cloth grid: v in [0..1] along forestay (top -> tack), u in [0..1] toward clew
  const cols = segU + 1;
  const rows = segV + 1;
  const vertCount = cols * rows;
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const basePos = new Float32Array(vertCount * 3);
  const freeWeight = new Float32Array(vertCount);
  const indices = [];

  for (let iv = 0; iv < rows; iv++) {
    const v = iv / segV; // 0 at top -> 1 at luff base
    const luffPt = new THREE.Vector3().lerpVectors(topPoint, tackPoint, v);
    // Slight concave roach hollow along the free leech & foot
    for (let iu = 0; iu < cols; iu++) {
      const u = iu / segU; // 0 on pinned forestay luff -> 1 at clew corner
      const idx = iv * cols + iu;

      // Bilinear blend collapsing smoothly at topPoint (v=0) and spanning luffPt -> clewPoint
      const edgeTarget = new THREE.Vector3().lerpVectors(topPoint, clewPoint, Math.pow(v, 0.92));
      // When v approaches 1, bottom foot runs from tackPoint (u=0) to clewPoint (u=1)
      const pt = new THREE.Vector3().lerpVectors(luffPt, edgeTarget, u);
      // Concave foot/leech arch
      pt.y += Math.sin(u * Math.PI) * v * 0.22;

      basePos[idx * 3] = pt.x;
      basePos[idx * 3 + 1] = pt.y;
      basePos[idx * 3 + 2] = pt.z;

      positions[idx * 3] = pt.x;
      positions[idx * 3 + 1] = pt.y;
      positions[idx * 3 + 2] = pt.z;

      uvs[idx * 2] = u * v;
      uvs[idx * 2 + 1] = 1 - v;

      // Pinned along luff (u = 0) and head peak (v = 0), billowing toward middle belly & fluttering at leech
      freeWeight[idx] = Math.sin(v * Math.PI * 0.92) * Math.sin(u * Math.PI * 0.78);
    }
  }

  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * cols + iu;
      const b = a + 1;
      const c = a + cols;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const jibMesh = new THREE.Mesh(geo, mat);
  jibMesh.castShadow = true;
  group.add(jibMesh);

  let smoothSide = 1;
  const update = (t = 0, wind = null, swellRoll = 0) => {
    const mph = wind?.mph ?? 0;
    const targetSide = wind && mph > 0.5 && Math.abs(wind.x) > 0.08 ? Math.sign(wind.x) : 1;
    smoothSide += (targetSide - smoothSide) * 0.04;

    const gust = 0.86 + 0.14 * Math.sin(t * 1.35 + phase) + 0.08 * Math.cos(t * 2.4 + phase);
    const amp = maxBelly * (0.85 + Math.min(0.45, mph * 0.035)) * gust;

    const p = geo.attributes.position;
    for (let iv = 0; iv < rows; iv++) {
      const v = iv / segV;
      for (let iu = 0; iu < cols; iu++) {
        const u = iu / segU;
        const idx = iv * cols + iu;
        const w = freeWeight[idx];
        const flutter =
          Math.sin(t * 4.8 - u * 6.4 - v * 4.2 + phase) *
          0.048 *
          Math.pow(u, 1.5) *
          Math.sin(v * Math.PI);
        const lat = (w * amp + flutter + swellRoll * 0.65 * u * v) * smoothSide;
        p.setXYZ(
          idx,
          basePos[idx * 3] + lat,
          basePos[idx * 3 + 1] + Math.abs(lat) * 0.06,
          basePos[idx * 3 + 2] - Math.abs(lat) * 0.14
        );
      }
    }
    p.needsUpdate = true;
    geo.computeVertexNormals();
  };

  update(0, null, 0);
  group.userData.update = update;
  return { group, mesh: jibMesh, update };
}

/**
 * Forked swallowtail Pirate Masthead Pennant / Stern Ensign that streams in the apparent sea-breeze!
 */
export function createShipMastPennant({
  length = 2.35,
  height = 0.42,
  texture = null,
  headwayMph = 4.5,
  phase = 0,
} = {}) {
  const group = new THREE.Group();
  const sim = createBannerClothSimulator({
    width: length,
    height,
    segX: 18,
    segY: 6,
    taperAmount: 0.46,
    swallowtail: 0.22,
    calmSag: 0.26,
    texture: texture || createPiratePennantTexture(),
    translucency: 0.52,
    phase,
  });
  group.add(sim.mesh);

  // Default streaming aft (+Z) as the pirate galleon cuts forward (-Z) through the moonlit swells
  let yaw = -Math.PI * 0.5;
  let initialized = false;

  const update = (t = 0, wind = null) => {
    // Combine true wind vector with ship's forward headway apparent breeze (+Z)
    const hwZ = headwayMph * 0.55;
    const wx = (wind?.mph > 0.2 ? wind.x * wind.mph : 0) + Math.sin(t * 0.55 + phase) * 0.45;
    const wz = (wind?.mph > 0.2 ? wind.z * wind.mph : 0) + hwZ;
    const appMph = Math.hypot(wx, wz);

    sim.updateCloth(t, appMph, 0);

    if (appMph > 0.2) {
      const targetYaw = Math.atan2(-wz, wx);
      if (!initialized) {
        yaw = targetYaw;
        initialized = true;
      } else {
        let diff = targetYaw - yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        yaw += diff * 0.08;
      }
    }
    group.rotation.y = yaw + Math.sin(t * 2.1 + phase) * 0.04;
  };

  update(0, null);
  group.userData.update = update;
  return group;
}

/** Tilted Shipwreck Mast with crow's nest, billowing rigged pirate sail, and tattered masthead streamer */
export function createShipwreckMast(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const woodMat = getSharedPropWoodMat();
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#c49a62', roughness: 0.88 });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#333840', roughness: 0.5, metalness: 0.65 });

  const mast = new THREE.Group();
  mast.rotation.z = 0.16;
  mast.rotation.x = -0.08;

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.155, 3.45, 10), woodMat);
  pole.position.y = 1.72;
  pole.castShadow = true;
  mast.add(pole);

  // Rope woolding bands on mast trunk
  for (const wy of [0.75, 1.45, 2.35]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.125 - wy * 0.014, 0.022, 5, 12), ropeMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = wy;
    mast.add(band);
  }

  // Tapered horizontal yardarm spar
  const yardL = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.064, 1.02, 8), woodMat);
  yardL.rotation.z = Math.PI / 2;
  yardL.position.set(-0.51, 2.14, 0.06);
  yardL.castShadow = true;
  const yardR = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.064, 1.02, 8), woodMat);
  yardR.rotation.z = -Math.PI / 2;
  yardR.position.set(0.51, 2.14, 0.06);
  yardR.castShadow = true;
  mast.add(yardL, yardR);

  // Animated woven pirate sailcloth with scalloped foot, reef knittles & clew ropes
  const riggedSail = createRiggedSail({
    width: 1.72,
    height: 1.22,
    segX: 14,
    segY: 8,
    maxBelly: 0.34,
    footArch: 0.18,
    crimsonStripe: true,
    hasReefPoints: true,
    hasSheetRopes: true,
    ropeMaterial: ropeMat,
    phase: rotY * 2.1 + 0.7,
  });
  // Invert Z orientation so sail billows outward (+Z) from the yardarm on shipwreck props
  riggedSail.group.rotation.y = Math.PI;
  riggedSail.group.position.set(0, 2.11, 0.08);
  mast.add(riggedSail.group);

  // Crow's nest bucket with iron hoop
  const nest = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.21, 0.36, 10), woodMat);
  nest.position.y = 2.92;
  nest.castShadow = true;
  mast.add(nest);

  const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.024, 6, 14), ironMat);
  hoop.rotation.x = Math.PI / 2;
  hoop.position.y = 3.05;
  mast.add(hoop);

  // Fluttering swallowtail pirate streamer at the masthead peak
  const streamer = createShipMastPennant({
    length: 0.92,
    height: 0.22,
    headwayMph: 2.6,
    phase: rotY + 1.4,
  });
  streamer.position.set(0, 3.38, 0);
  mast.add(streamer);

  group.add(mast);
  group.rotation.y = rotY;
  group.scale.setScalar(scale);

  group.userData.update = (t, wind = null) => {
    riggedSail.update(t, wind, 0);
    streamer.userData.update?.(t, wind);
  };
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

/** Animated realistic woven pirate/steampunk pin flag with halyard rigging, gravity drape & downwind aerodynamics */
export function createHoleFlag(jollyRogerTex = null, isSteampunk = false) {
  const group = new THREE.Group();

  const poleAssembly = new THREE.Group();
  group.add(poleAssembly);

  const poleMat = isSteampunk
    ? new THREE.MeshStandardMaterial({
        color: '#dcb04c',
        roughness: 0.22,
        metalness: 0.88,
      })
    : new THREE.MeshStandardMaterial({
        color: '#d9bf8c',
        roughness: 0.38,
        metalness: 0.32,
      });
  const brassMat = new THREE.MeshStandardMaterial({
    color: isSteampunk ? '#e8c05e' : '#ffd147',
    roughness: isSteampunk ? 0.20 : 0.25,
    metalness: isSteampunk ? 0.90 : 0.76,
  });
  const ropeMat = new THREE.MeshStandardMaterial({
    color: '#e5d3b0',
    roughness: 0.86,
    metalness: 0.02,
  });

  // Tapered timber/brass pin mast
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.04, 2.42, 12), poleMat);
  pole.position.y = 1.21;
  pole.castShadow = true;
  poleAssembly.add(pole);

  // Lower brass cup-centering ferrule collar & mid-pole halyard cleat
  const ferrule = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.054, 0.14, 12), brassMat);
  ferrule.position.y = 0.12;
  poleAssembly.add(ferrule);

  const cleat = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.12, 0.085), brassMat);
  cleat.position.set(0, 0.82, 0.032);
  poleAssembly.add(cleat);

  // Gleaming gold doubloon finial ball & truck collar atop the mast
  const truck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.036, 0.055, 12), brassMat);
  truck.position.y = 2.41;
  poleAssembly.add(truck);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.076, 14, 14), brassMat);
  finial.position.y = 2.47;
  finial.castShadow = true;
  poleAssembly.add(finial);

  // Rotating weathercock flag pivot with taut halyard cord & twin brass hoist rings
  const flagPivot = new THREE.Group();
  flagPivot.position.set(0, 2.06, 0);
  poleAssembly.add(flagPivot);

  const halyard = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.56, 5), ropeMat);
  halyard.position.set(0.036, -0.44, 0);
  flagPivot.add(halyard);

  for (const ry of [0.27, -0.27]) {
    const hoistRing = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.009, 6, 14), brassMat);
    hoistRing.rotation.x = Math.PI / 2;
    hoistRing.position.set(0.006, ry, 0);
    flagPivot.add(hoistRing);
  }

  const tex = jollyRogerTex || createJollyRogerTexture();
  const clothSim = createBannerClothSimulator({
    width: 1.14,
    height: 0.62,
    segX: 20,
    segY: 8,
    taperAmount: 0.36,
    swallowtail: 0.0,
    calmSag: 0.42,
    texture: tex,
    translucency: 0.48,
    phase: 0.35,
  });
  clothSim.mesh.position.set(0.034, 0, 0);
  flagPivot.add(clothSim.mesh);

  let lift = 0;
  let flagYaw = 0;
  let yawInitialized = false;

  group.userData.update = (t, ballDistToCup, wind = null) => {
    const mph = wind?.mph ?? 0;
    const { normWind } = clothSim.updateCloth(t, mph, 0);

    // Orient pennant downwind so players can read live wind directly from the flag, with natural gust oscillation
    if (wind && mph > 0.35) {
      const targetYaw = Math.atan2(-wind.z, wind.x);
      if (!yawInitialized) {
        flagYaw = targetYaw;
        yawInitialized = true;
      } else {
        let diff = targetYaw - flagYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        flagYaw += diff * 0.11;
      }
      const gustYaw =
        (Math.sin(t * 2.35) * 0.042 + Math.cos(t * 3.9) * 0.022) * (0.35 + 0.65 * normWind);
      flagPivot.rotation.y = flagYaw + gustYaw;

      // Subtle aerodynamic downwind mast flex in strong breezes/squalls
      const bend = normWind * 0.034;
      poleAssembly.rotation.z = -Math.cos(flagYaw) * bend;
      poleAssembly.rotation.x = Math.sin(flagYaw) * bend;
    } else {
      // Gentle sea-air drift when calm (0 mph) while keeping natural gravity drape unmistakable
      flagPivot.rotation.y = flagYaw + Math.sin(t * 0.75) * 0.08;
      poleAssembly.rotation.z *= 0.9;
      poleAssembly.rotation.x *= 0.9;
    }

    // Smoothly lift the entire pin assembly cleanly clear of the cup when the ball approaches
    const targetLift = ballDistToCup < 1.9 ? 1.62 : 0;
    lift += (targetLift - lift) * 0.14;
    group.position.y = lift;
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

/** Victorian wrought-iron street gaslamp with glowing warm-amber trapezoid lantern */
export function createGasLamp(scale = 1) {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: '#17181c', roughness: 0.45, metalness: 0.65 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#e8c05e', roughness: 0.20, metalness: 0.90 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: '#fff2bd',
    emissive: '#ffaa2b',
    emissiveIntensity: 1.75,
    roughness: 0.14,
  });
  const haloMat = new THREE.MeshBasicMaterial({
    color: '#ffbe55',
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.26, 0.38, 12), ironMat);
  base.position.y = 0.19;
  base.castShadow = true;
  group.add(base);

  const baseCollar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 8, 16), brassMat);
  baseCollar.rotation.x = Math.PI / 2;
  baseCollar.position.y = 0.37;
  group.add(baseCollar);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.092, 2.25, 12), ironMat);
  pole.position.y = 1.48;
  pole.castShadow = true;
  group.add(pole);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.10, 0.13, 10), brassMat);
  collar.position.y = 2.58;
  group.add(collar);

  // Warm-amber glowing trapezoid lantern glass
  const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.14, 0.42, 4), glassMat);
  lantern.rotation.y = Math.PI / 4;
  lantern.position.y = 2.85;
  group.add(lantern);

  // 4 slim black corner mullions framing the glowing lantern panes
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const mullion = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.44, 6), ironMat);
    mullion.position.set(Math.cos(a) * 0.19, 2.85, Math.sin(a) * 0.19);
    mullion.rotation.z = Math.cos(a) * -0.20;
    mullion.rotation.x = Math.sin(a) * 0.20;
    group.add(mullion);
  }

  // Subtle warm additive halo around lantern
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), haloMat);
  halo.position.y = 2.85;
  group.add(halo);

  // Peaked brass-trimmed roof cap
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.26, 4), ironMat);
  cap.rotation.y = Math.PI / 4;
  cap.position.y = 3.19;
  cap.castShadow = true;
  group.add(cap);

  const capFinial = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), brassMat);
  capFinial.position.y = 3.34;
  group.add(capFinial);

  group.scale.setScalar(scale);
  group.userData.update = (t) => {
    const flicker = Math.sin(t * 7.5 + scale * 4) * 0.16;
    glassMat.emissiveIntensity = 1.75 + flicker;
    haloMat.opacity = 0.20 + flicker * 0.08;
  };
  return group;
}

/** Burnished copper & dark-iron vertical pipe column banded with brass collar rings & rising steam puffs */
export function createSmokestack(scale = 1) {
  const group = new THREE.Group();
  const copperMat = new THREE.MeshStandardMaterial({ color: '#b86332', roughness: 0.22, metalness: 0.88 });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#26211e', roughness: 0.48, metalness: 0.65 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#e8c05e', roughness: 0.18, metalness: 0.92 });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 0.62, 16), ironMat);
  base.position.y = 0.31;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 3.4, 16), copperMat);
  stack.position.y = 2.3;
  stack.castShadow = true;
  group.add(stack);

  for (const ry of [0.68, 1.55, 2.55, 3.55]) {
    const r = 0.41 - (ry - 0.68) * 0.032;
    const band = new THREE.Mesh(new THREE.TorusGeometry(r, 0.052, 10, 20), brassMat);
    band.rotation.x = Math.PI / 2;
    band.position.y = ry;
    group.add(band);
  }

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.29, 0.22, 16), brassMat);
  rim.position.y = 4.02;
  group.add(rim);

  // Drifting steam puffs
  const puffs = [];
  const puffMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    transparent: true,
    opacity: 0.38,
    roughness: 1,
    depthWrite: false,
  });
  for (let i = 0; i < 4; i++) {
    const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), puffMat.clone());
    p.position.y = 4.2 + i * 0.55;
    group.add(p);
    puffs.push({ mesh: p, offset: i * 0.25 });
  }

  group.scale.setScalar(scale);
  group.userData.update = (t) => {
    for (const p of puffs) {
      const cycle = (t * 0.45 + p.offset) % 1;
      p.mesh.position.y = 4.15 + cycle * 2.2;
      p.mesh.position.x = Math.sin(t * 1.4 + p.offset * 6) * 0.22 * cycle;
      p.mesh.scale.setScalar(0.6 + cycle * 1.35);
      p.mesh.material.opacity = (1 - cycle) * 0.38;
    }
  };
  return group;
}

/** Pressurized dark-walnut & copper horizontal steam boiler barrel with glowing amber furnace headlight */
export function createSteamBoiler(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const barrelMat = new THREE.MeshStandardMaterial({ color: '#4d2817', roughness: 0.44, metalness: 0.28 });
  const copperMat = new THREE.MeshStandardMaterial({ color: '#b86332', roughness: 0.22, metalness: 0.88 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#e8c05e', roughness: 0.18, metalness: 0.92 });
  const ironMat = new THREE.MeshStandardMaterial({ color: '#1f1c1a', roughness: 0.52, metalness: 0.72 });
  const glowMat = new THREE.MeshStandardMaterial({
    color: '#fff0b3',
    emissive: '#ff9f1c',
    emissiveIntensity: 1.65,
    roughness: 0.15,
  });

  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.45, 18), barrelMat);
  tank.rotation.z = Math.PI / 2;
  tank.position.y = 0.85;
  tank.castShadow = true;
  group.add(tank);

  for (const sx of [-0.54, 0, 0.54]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.044, 10, 22), brassMat);
    hoop.rotation.y = Math.PI / 2;
    hoop.position.set(sx, 0.85, 0);
    group.add(hoop);
  }

  for (const sx of [-0.45, 0.45]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.48, 0.82), ironMat);
    leg.position.set(sx, 0.24, 0);
    leg.castShadow = true;
    group.add(leg);
  }

  // Side brass flywheel / gauge cap
  const gauge = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.10, 16), brassMat);
  gauge.rotation.x = Math.PI / 2;
  gauge.position.set(0, 0.85, 0.56);
  group.add(gauge);

  // Glowing circular warm-amber furnace headlight framed by a brass bezel
  const fireboxBezel = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.042, 10, 20), brassMat);
  fireboxBezel.rotation.y = Math.PI / 2;
  fireboxBezel.position.set(0.73, 0.85, 0);
  group.add(fireboxBezel);

  const firebox = new THREE.Mesh(new THREE.CircleGeometry(0.25, 16), glowMat);
  firebox.position.set(0.74, 0.85, 0);
  firebox.rotation.y = Math.PI / 2;
  group.add(firebox);

  // Vertical brass & copper smokestack chimney
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 0.78, 12), copperMat);
  pipe.position.set(-0.22, 1.68, 0);
  pipe.castShadow = true;
  group.add(pipe);

  const pipeCap = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.028, 8, 16), brassMat);
  pipeCap.rotation.x = Math.PI / 2;
  pipeCap.position.set(-0.22, 2.06, 0);
  group.add(pipeCap);

  group.rotation.y = rotY;
  group.scale.setScalar(scale);
  return group;
}

/** Giant decorative spinning gleaming brass clockwork cogwheel */
export function createGiantClockGear(scale = 1, rotY = 0) {
  const group = new THREE.Group();
  const brassMat = new THREE.MeshStandardMaterial({ color: '#e8c05e', roughness: 0.20, metalness: 0.90 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: '#8f5926', roughness: 0.34, metalness: 0.80 });

  const wheel = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.14, 12, 32), brassMat);
  rim.castShadow = true;
  wheel.add(rim);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.24, 16), bronzeMat);
  hub.rotation.x = Math.PI / 2;
  wheel.add(hub);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.82, 0.1), brassMat);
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

/** Overhead burnished copper steam-pipe arch with gleaming gold-brass collars spanning the fairway */
export function createCopperPipeArch(scale = 1) {
  const group = new THREE.Group();
  const copperMat = new THREE.MeshStandardMaterial({ color: '#b35e2e', roughness: 0.22, metalness: 0.88 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#e8c05e', roughness: 0.18, metalness: 0.92 });

  const arch = new THREE.Mesh(new THREE.TorusGeometry(2.45, 0.16, 16, 36, Math.PI), copperMat);
  arch.position.y = 0.9;
  arch.castShadow = true;
  group.add(arch);

  for (const side of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.20, 1.0, 14), copperMat);
    post.position.set(side * 2.45, 0.5, 0);
    post.castShadow = true;
    group.add(post);

    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.14, 16), brassMat);
    flange.position.set(side * 2.45, 0.92, 0);
    group.add(flange);

    const baseCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.14, 16), brassMat);
    baseCollar.position.set(side * 2.45, 0.07, 0);
    group.add(baseCollar);
  }

  const keystone = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.30, 16), brassMat);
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
