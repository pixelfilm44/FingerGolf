import * as THREE from 'three';
import { COURSES, TOTAL_PAR } from './courses.js';
import {
  createMaterialLibrary,
  createSkyDome,
  createFloatingClouds,
  setupLighting,
  applyAtmosphere,
} from './proceduralArt.js';
import { buildCourseDiorama } from './courseBuilder.js';
import { GolfPhysics, BALL_RADIUS, queryGround } from './physics.js';
import { SwipeController } from './swipeController.js';
import { ProceduralAudio } from './audio.js';
import { ParticleSystem } from './particles.js';
import { WeatherSystem } from './weather.js';

/**
 * Finger Golf — Main Application & 3D Game Loop
 */

const STORAGE_KEY = 'finger_golf_pirate_18_v1';

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        bestRound: null,
        bestHoles: {},
        maxUnlockedHoleIdx: 0,
        ...parsed,
      };
    }
  } catch {
    // ignore
  }
  return { bestRound: null, bestHoles: {}, maxUnlockedHoleIdx: 0 };
}

function writeSave(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

function formatVsPar(diff) {
  if (diff === 0) return 'E';
  return diff > 0 ? `+${diff}` : `${diff}`;
}

function verdictText(strokes, par) {
  if (strokes === 1) return 'HOLE IN ONE!';
  const diff = strokes - par;
  if (diff <= -3) return 'ALBATROSS!';
  if (diff === -2) return 'EAGLE!';
  if (diff === -1) return 'BIRDIE!';
  if (diff === 0) return 'PAR';
  if (diff === 1) return 'BOGEY';
  if (diff === 2) return 'DOUBLE BOGEY';
  return `+${diff} FINISH`;
}

// ============================================================
// DOM ELEMENTS
// ============================================================
const canvas = document.getElementById('game-canvas');
const hud = document.getElementById('hud');
const slowMoVignette = document.getElementById('slowmo-vignette');
const lightningFlashEl = document.getElementById('lightning-flash');
const weatherPill = document.getElementById('weather-pill');
const wpIcon = document.getElementById('wp-icon');
const wpLabel = document.getElementById('wp-label');
const wpTags = document.getElementById('wp-tags');
const wpWindBox = document.getElementById('wp-wind-box');
const windArrowEl = document.getElementById('wind-arrow');
const wpWindMph = document.getElementById('wp-wind-mph');
const hudHoleNum = document.getElementById('hud-hole-num');
const hudHoleName = document.getElementById('hud-hole-name');
const hudPar = document.getElementById('hud-par');
const hudParBadge = document.getElementById('hud-par-badge');
const hudTotal = document.getElementById('hud-total');
const hudStrokePill = document.getElementById('hud-stroke-pill');
const hudStrokes = document.getElementById('hud-strokes');

const toastEl = document.getElementById('toast');
const powerMeter = document.getElementById('power-meter');
const powerTier = document.getElementById('power-tier');
const powerPct = document.getElementById('power-pct');
const powerFill = document.getElementById('power-fill');
const bottomHint = document.getElementById('bottom-hint');
const hintText = document.getElementById('hint-text');

const titleScreen = document.getElementById('title-screen');
const btnContinue = document.getElementById('btn-continue');
const btnPlay = document.getElementById('btn-play');
const bestScoreBanner = document.getElementById('best-score-banner');
const holeCompleteScreen = document.getElementById('hole-complete');
const holeCompleteCard = document.getElementById('hole-complete-card');
const completeKicker = document.getElementById('complete-kicker');
const completeVerdict = document.getElementById('complete-verdict');
const completeSubcopy = document.getElementById('complete-subcopy');
const completeStrokes = document.getElementById('complete-strokes');
const completePar = document.getElementById('complete-par');
const completeTotal = document.getElementById('complete-total');
const btnNextHole = document.getElementById('btn-next-hole');
const btnReplayHole = document.getElementById('btn-replay-hole');
const btnShareHole = document.getElementById('btn-share-hole');

const holesModal = document.getElementById('holes-modal');
const holeGrid = document.getElementById('hole-grid');
const scPar = document.getElementById('sc-par');
const scTotal = document.getElementById('sc-total');

const roundCompleteScreen = document.getElementById('round-complete');
const roundTitle = document.getElementById('round-title');
const roundStrokes = document.getElementById('round-strokes');
const roundVsPar = document.getElementById('round-vspar');
const roundBest = document.getElementById('round-best');
const roundBreakdown = document.getElementById('round-breakdown');

const iconSoundOn = document.getElementById('icon-sound-on');
const iconSoundOff = document.getElementById('icon-sound-off');

const curveDock = document.getElementById('curve-dock');
const curveControls = document.getElementById('curve-controls');
const curveSlider = document.getElementById('curve-slider');
const curveReadout = document.getElementById('curve-readout');
const btnSpinLeft = document.getElementById('btn-spin-left');
const btnSpinRight = document.getElementById('btn-spin-right');

const ballInventory = document.getElementById('ball-inventory');
const ballInventoryDrawer = document.getElementById('ball-inventory-drawer');
const btnBallInventory = document.getElementById('btn-ball-inventory');
const btnCloseInventory = document.getElementById('btn-close-inventory');
const invToggleOrb = document.getElementById('inv-toggle-orb');
const invToggleLabel = document.getElementById('inv-toggle-label');
const invToggleSub = document.getElementById('inv-toggle-sub');
const invCountBadge = document.getElementById('inv-count-badge');
const invEmptyState = document.getElementById('inv-empty-state');

const btnBallCurve = document.getElementById('btn-ball-curve');
const statusBallCurve = document.getElementById('status-ball-curve');
const btnBallCannon = document.getElementById('btn-ball-cannon');
const statusBallCannon = document.getElementById('status-ball-cannon');
const btnBallMagic = document.getElementById('btn-ball-magic');
const statusBallMagic = document.getElementById('status-ball-magic');
const btnBallWing = document.getElementById('btn-ball-wing');
const statusBallWing = document.getElementById('status-ball-wing');

const parOrDieModal = document.getElementById('par-or-die-modal');
const btnParOrDieOk = document.getElementById('btn-par-or-die-ok');
const instructionsModal = document.getElementById('instructions-modal');
const btnInstructionsOk = document.getElementById('btn-instructions-ok');
const btnDownloadApp = document.getElementById('btn-download-app');
const downloadModal = document.getElementById('download-modal');
const downloadModalKicker = document.getElementById('download-modal-kicker');
const downloadModalTitle = document.getElementById('download-modal-title');
const downloadStepsEl = document.getElementById('download-steps');
const btnDownloadInstall = document.getElementById('btn-download-install');
const btnDownloadClose = document.getElementById('btn-download-close');
let deferredInstallPrompt = null;
const unlockModal = document.getElementById('unlock-modal');
const pauseModal = document.getElementById('pause-modal');
const unlockOrb = document.getElementById('unlock-orb');
const unlockTitle = document.getElementById('unlock-title');
const unlockSummary = document.getElementById('unlock-summary');
const btnUnlockEquip = document.getElementById('btn-unlock-equip');
const btnUnlockSave = document.getElementById('btn-unlock-save');

// ============================================================
// THREE.JS SCENE, RENDERER & SHARED PROCEDURAL ART
// ============================================================
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  powerPreference: 'high-performance',
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#b2e0e8', 52, 145);

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 240);
const lighting = setupLighting(scene);

const skyDome = createSkyDome();
scene.add(skyDome);

const clouds = createFloatingClouds();
scene.add(clouds);

const mats = createMaterialLibrary();
const particles = new ParticleSystem(scene);
const audio = new ProceduralAudio();

// Golf ball mesh with procedural dimple normal map + contact blob shadow
const ballMesh = new THREE.Mesh(new THREE.SphereGeometry(BALL_RADIUS, 32, 24), mats.ball);
ballMesh.castShadow = true;
ballMesh.receiveShadow = true;
scene.add(ballMesh);

// 3D Lit Fuse attachment for the Cannon Ball (stays upright above the iron ball)
const cannonFuseGroup = new THREE.Group();
const fuseCord = new THREE.Mesh(
  new THREE.CylinderGeometry(0.024, 0.03, 0.17, 7),
  new THREE.MeshStandardMaterial({ color: '#c49d68', roughness: 0.9 })
);
fuseCord.position.set(0.02, BALL_RADIUS + 0.06, 0);
fuseCord.rotation.z = -0.28;
cannonFuseGroup.add(fuseCord);

const fuseSpark = new THREE.Mesh(
  new THREE.OctahedronGeometry(0.068, 0),
  new THREE.MeshBasicMaterial({ color: '#ff922b' })
);
fuseSpark.position.set(0.055, BALL_RADIUS + 0.16, 0);
cannonFuseGroup.add(fuseSpark);

const fuseSparkCore = new THREE.Mesh(
  new THREE.OctahedronGeometry(0.038, 0),
  new THREE.MeshBasicMaterial({ color: '#fff3b0' })
);
fuseSparkCore.position.copy(fuseSpark.position);
cannonFuseGroup.add(fuseSparkCore);
cannonFuseGroup.visible = false;
scene.add(cannonFuseGroup);

// Orbiting arcane vortex ring for the Curve Ball
const curveAuraMat = new THREE.MeshBasicMaterial({
  color: '#4cc9f0',
  transparent: true,
  opacity: 0.85,
});
const curveAuraMesh = new THREE.Mesh(
  new THREE.TorusGeometry(BALL_RADIUS * 1.48, 0.024, 8, 28),
  curveAuraMat
);
curveAuraMesh.visible = false;
scene.add(curveAuraMesh);

// Twin counter-rotating emerald & gold arcane rings for the Magic Ball
const magicAuraGroup = new THREE.Group();
const magicRingA = new THREE.Mesh(
  new THREE.TorusGeometry(BALL_RADIUS * 1.52, 0.022, 8, 28),
  new THREE.MeshBasicMaterial({ color: '#34d399', transparent: true, opacity: 0.88 })
);
const magicRingB = new THREE.Mesh(
  new THREE.TorusGeometry(BALL_RADIUS * 1.32, 0.018, 8, 24),
  new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.85 })
);
magicRingB.rotation.x = Math.PI * 0.5;
magicAuraGroup.add(magicRingA, magicRingB);
magicAuraGroup.visible = false;
scene.add(magicAuraGroup);

// Fluttering 3D wings for the Wing Ball
const wingBallGroup = new THREE.Group();
const wingMat = new THREE.MeshStandardMaterial({
  color: '#f8fafc',
  emissive: '#7dd3fc',
  emissiveIntensity: 0.45,
  roughness: 0.25,
  side: THREE.DoubleSide,
});
const wingShape = new THREE.Shape();
wingShape.moveTo(0, 0);
wingShape.quadraticCurveTo(0.14, 0.16, 0.3, 0.1);
wingShape.quadraticCurveTo(0.24, -0.02, 0.12, -0.06);
wingShape.closePath();
const wingGeo = new THREE.ShapeGeometry(wingShape);
const leftWingPivot = new THREE.Group();
leftWingPivot.position.set(-BALL_RADIUS * 0.85, 0.03, 0);
const leftWingMesh = new THREE.Mesh(wingGeo, wingMat);
leftWingMesh.scale.x = -1;
leftWingPivot.add(leftWingMesh);
wingBallGroup.add(leftWingPivot);
const rightWingPivot = new THREE.Group();
rightWingPivot.position.set(BALL_RADIUS * 0.85, 0.03, 0);
const rightWingMesh = new THREE.Mesh(wingGeo, wingMat);
rightWingPivot.add(rightWingMesh);
wingBallGroup.add(rightWingPivot);
wingBallGroup.visible = false;
scene.add(wingBallGroup);

// Elemental Zelda puzzle ball auras (Fire Ball from Braziers & Electrified Ball from Storm Crater)
const fireAuraMesh = new THREE.Mesh(
  new THREE.TorusGeometry(BALL_RADIUS * 1.44, 0.032, 8, 24),
  new THREE.MeshBasicMaterial({ color: '#ff7b29', transparent: true, opacity: 0.9 })
);
fireAuraMesh.visible = false;
scene.add(fireAuraMesh);

const electricAuraMesh = new THREE.Mesh(
  new THREE.TorusGeometry(BALL_RADIUS * 1.46, 0.028, 8, 24),
  new THREE.MeshBasicMaterial({ color: '#74c0fc', transparent: true, opacity: 0.92 })
);
electricAuraMesh.visible = false;
scene.add(electricAuraMesh);

const blobShadow = new THREE.Mesh(
  new THREE.PlaneGeometry(BALL_RADIUS * 2.7, BALL_RADIUS * 2.7),
  new THREE.MeshBasicMaterial({
    map: mats.shadowTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  })
);
blobShadow.rotation.x = -Math.PI / 2;
scene.add(blobShadow);

// Subtle ball flight ribbon showing recent trajectory
const BALL_TRAIL_LEN = 26;
const ballTrailPts = [];
const ballTrailGeo = new THREE.BufferGeometry();
const ballTrailPos = new Float32Array(BALL_TRAIL_LEN * 3);
ballTrailGeo.setAttribute('position', new THREE.BufferAttribute(ballTrailPos, 3));
const ballTrailMat = new THREE.LineBasicMaterial({
  color: '#fff6cc',
  transparent: true,
  opacity: 0.65,
});
const ballTrailLine = new THREE.Line(ballTrailGeo, ballTrailMat);
ballTrailLine.frustumCulled = false;
scene.add(ballTrailLine);

// ============================================================
// GAME STATE & CAMERA RIG
// ============================================================
let saveData = loadSave();
let mode = 'title'; // 'title' | 'playing' | 'holeComplete' | 'roundComplete'
let currentHoleIdx = 0;
let currentCourse = COURSES[0];
let currentDiorama = null;
let strokesThisHole = 0;
let roundScores = new Array(COURSES.length).fill(null);

let hasStartedPlaying = false;
let toastTimer = null;
let spinParticleAcc = 0;
let sandParticleAcc = 0;
let cannonSmokeAcc = 0;
let magicParticleAcc = 0;
let elementParticleAcc = 0;
let shakeIntensity = 0;

// Special Pirate Balls Inventory (per-voyage, each lasts for 1 full hole once fired!)
let specialBalls = {
  curve: 'locked',  // 'locked' | 'ready' | 'active' | 'used'
  cannon: 'locked', // 'locked' | 'ready' | 'active' | 'used'
  magic: 'locked',  // 'locked' | 'ready' | 'active' | 'used'
  wing: 'locked',   // 'locked' | 'ready' | 'active' | 'used'
};
let openedChestsByHole = {}; // holeId -> Set<number>
let armedBall = null;        // null | 'curve' | 'cannon' | 'magic'
let isInventoryOpen = false;
let pendingUnlockModal = null; // null | 'curve' | 'cannon' | 'magic'
let isUnlockModalOpen = false;
let isParOrDieOpen = false;
let isInstructionsOpen = false;
let isPaused = false;
let deferHoleCompleteForUnlock = false;
let activeUnlockItem = null;
const LIGHTNING_INTRO_DURATION = 4.6;
const LIGHTNING_INTRO_RETURN_TIME = 1.15;
let lightningRestartPending = false;
let lightningRestartTimer = null;
let lightningIntroTimer = 0;
let lightningIntroReturning = false;
let fallenObstacleIndices = new Set();

// Smooth damped spherical camera rig
const camState = {
  yaw: 0.25,
  pitch: 0.72,
  distance: 14,
  targetYaw: 0.25,
  targetPitch: 0.72,
  targetDistance: 14,
  targetLook: new THREE.Vector3(),
  currentLook: new THREE.Vector3(),
};

function portraitDistanceScale() {
  const aspect = window.innerWidth / Math.max(1, window.innerHeight);
  return aspect < 0.85 ? 1 + (0.85 - aspect) * 0.95 : 1.0;
}

function resetCameraToHole(course, instant = false) {
  const scale = portraitDistanceScale();
  camState.targetYaw = course.camera.yaw;
  camState.targetPitch = course.camera.pitch;
  camState.targetDistance = course.camera.distance * scale;
  camState.targetLook.set(
    course.camera.target[0],
    course.camera.target[1],
    course.camera.target[2]
  );
  if (instant) {
    camState.yaw = camState.targetYaw;
    camState.pitch = camState.targetPitch;
    camState.distance = camState.targetDistance;
    camState.currentLook.copy(camState.targetLook);
  }
}

function showToast(text, duration = 1500, variant = 'danger') {
  toastEl.textContent = text;
  toastEl.classList.toggle('toast-info', variant === 'info');
  toastEl.classList.toggle('toast-gold', variant === 'gold');
  toastEl.classList.toggle('toast-lightning', variant === 'lightning');
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), duration);
}

function updateBottomHint() {
  if (mode !== 'playing' || isPaused || isParOrDieOpen || isInstructionsOpen || swipe.isAiming) {
    bottomHint.classList.add('hidden');
    return;
  }
  if (lightningIntroTimer > 0) {
    hintText.textContent = 'Tap anywhere to skip';
    bottomHint.classList.remove('hidden');
    return;
  }
  if (!hasStartedPlaying) {
    hintText.textContent = 'Pull back to shoot • 2 fingers to pan & zoom';
    bottomHint.classList.remove('hidden');
    return;
  }
  bottomHint.classList.add('hidden');
}

function skipLightningIntro() {
  if (lightningIntroTimer <= 0) return;
  weatherSys.completeIntroStrikeImmediately();
  lightningIntroTimer = 0;
  lightningIntroReturning = true;
  resetCameraToHole(currentCourse, false);
  updateBottomHint();
  updateSpecialHud();
  // Enable aiming on the next frame so the skip tap itself doesn't start a shot
  requestAnimationFrame(() => {
    if (
      mode === 'playing' &&
      !isPaused &&
      !isParOrDieOpen &&
      !isInstructionsOpen &&
      !isUnlockModalOpen &&
      !lightningRestartPending &&
      lightningIntroTimer <= 0 &&
      holesModal.classList.contains('hidden')
    ) {
      swipe.enabled = true;
    }
  });
}

function updateWeatherHud() {
  const w = currentCourse?.weather;
  const hasWeatherEffect =
    Boolean(w) &&
    (w.rain > 0 || w.wind?.mph > 0 || w.lightning || w.lightningSpot || w.sheltered);
  if (mode !== 'playing' || !hasWeatherEffect) {
    weatherPill.classList.add('hidden');
    return;
  }
  weatherPill.classList.remove('hidden');
  weatherPill.classList.toggle('is-storm', Boolean(w.lightning || w.lightningSpot));
  weatherPill.classList.toggle('is-rain', !w.lightning && !w.lightningSpot && w.rain > 0);
  weatherPill.classList.toggle(
    'is-moonlit',
    w.timeOfDay === 'moonlit' || w.timeOfDay === 'tempest'
  );

  wpIcon.textContent = w.icon || '☀️';
  wpLabel.textContent = w.label || 'Sunlit Cove';

  const tags = [];
  if (w.sheltered) {
    tags.push('FALLING DEBRIS');
  } else {
    if (w.rain > 0) tags.push('SLIPPERY');
    if (w.lightningSpot) tags.push('⚡ STRIKE ZONE');
    else if (w.lightning) tags.push('STORM');
  }
  wpTags.textContent = tags.join(' · ');
  wpTags.classList.toggle('hidden', tags.length === 0);
  wpTags.classList.toggle('danger', Boolean(w.lightningSpot || w.sheltered));
  wpTags.classList.toggle('warn', !w.lightningSpot && !w.sheltered && (w.rain > 0 || w.lightning));

  const mph = w.wind?.mph || 0;
  wpWindBox.classList.toggle('hidden', mph <= 0);
  if (mph > 0) {
    wpWindMph.textContent = `${mph} MPH`;
    windArrowEl.style.opacity = '1';
  }
}

function syncWindCompassToCamera() {
  const wind = physics?.windOverride || currentCourse?.weather?.wind;
  if (!wind || !wind.mph) return;
  // Camera looks from (+sin(yaw), +cos(yaw)) toward origin -> forward = (-sin, -cos), right = (cos, -sin)
  const sinY = Math.sin(camState.yaw);
  const cosY = Math.cos(camState.yaw);
  const fx = -sinY;
  const fz = -cosY;
  const rx = cosY;
  const rz = -sinY;
  const screenX = wind.x * rx + wind.z * rz;
  const screenUp = wind.x * fx + wind.z * fz;
  const deg = (Math.atan2(screenX, screenUp) * 180) / Math.PI;
  windArrowEl.style.transform = `rotate(${deg.toFixed(1)}deg)`;
}

const weatherSys = new WeatherSystem(scene, {
  onRainDrop(pos) {
    particles.emitRainRipple(pos);
  },
  onCraterSpark(pos) {
    particles.emitSpinSparkle(pos, -1);
  },
  onDistantThunder() {
    if (mode === 'playing') {
      audio.playThunder(false);
    }
  },
  onIntroLightningStrike(pos) {
    particles.emitLightningStrike(pos, false);
    if (mode === 'playing') {
      audio.playThunder(true);
      shakeIntensity = 0.34;
    }
  },
  onLightningBallZap(pos) {
    particles.emitLightningStrike(pos, true);
    if (mode === 'playing' && physics.state !== 'sunk' && !lightningRestartPending) {
      lightningRestartPending = true;
      swipe.cancelAim();
      swipe.enabled = false;
      audio.playLightningZap();
      shakeIntensity = 0.44;
      ballTrailPts.length = 0;
      clearTimeout(lightningRestartTimer);
      lightningRestartTimer = setTimeout(() => {
        lightningRestartPending = false;
        if (mode === 'playing') {
          loadHole(currentHoleIdx, false);
          swipe.enabled = true;
        }
      }, 1150);
    }
  },
});

// ============================================================
// SPECIAL PIRATE BALLS (CURVE, CANNON & MAGIC BALLS)
// ============================================================
function getOpenedChestsForHole(holeId) {
  if (!openedChestsByHole[holeId]) {
    openedChestsByHole[holeId] = new Set();
  }
  return openedChestsByHole[holeId];
}

function resetVoyageLoot() {
  specialBalls = { curve: 'locked', cannon: 'locked', magic: 'locked', wing: 'locked' };
  openedChestsByHole = {};
  armedBall = null;
  isInventoryOpen = false;
  pendingUnlockModal = null;
  isUnlockModalOpen = false;
  deferHoleCompleteForUnlock = false;
  activeUnlockItem = null;
  swipe.ballMode = 'standard';
  swipe.curveSpinNormalized = 0.6;
  curveSlider.value = '60';
  updateCurveReadout();
  unlockModal.classList.add('hidden');
  updateSpecialHud();
}

function updateCurveReadout() {
  const val = Number(curveSlider.value);
  const absVal = Math.abs(val);
  const isExtreme = absVal >= 80;
  swipe.curveSpinNormalized = val / 100;
  curveControls.classList.toggle('extreme-hook', isExtreme && val < 0);
  curveControls.classList.toggle('extreme-slice', isExtreme && val > 0);
  if (val === 0) {
    curveReadout.textContent = 'STRAIGHT · 0%';
    curveReadout.style.color = '#e2e8f0';
  } else if (val < 0) {
    curveReadout.textContent = isExtreme ? `⚡ MAX HOOK ${absVal}%` : `↺ HOOK ${absVal}%`;
    curveReadout.style.color = isExtreme ? '#72efdd' : '#4cc9f0';
  } else {
    curveReadout.textContent = isExtreme ? `MAX SLICE ${val}% ⚡` : `SLICE ↻ ${val}%`;
    curveReadout.style.color = isExtreme ? '#f0abfc' : '#e0aaff';
  }
}

function isSpecialBallAvailable(type) {
  return specialBalls[type] === 'ready' || specialBalls[type] === 'active';
}

function consumeActiveSpecialBalls() {
  for (const key of ['curve', 'cannon', 'magic', 'wing']) {
    if (specialBalls[key] === 'active') {
      specialBalls[key] = 'used';
      if (armedBall === key) {
        armedBall = null;
        swipe.ballMode = 'standard';
      }
    }
  }
}

function armSpecialBall(type, { silent = false } = {}) {
  if (type !== null && !isSpecialBallAvailable(type)) return;
  armedBall = type;
  isInventoryOpen = false;
  swipe.ballMode = armedBall || 'standard';

  if (armedBall === 'curve') {
    if (Math.abs(Number(curveSlider.value)) < 10) {
      curveSlider.value = '60';
    }
    updateCurveReadout();
  }

  if (!silent) {
    audio.playBallEquip(armedBall || 'standard');
  }
  updateSpecialHud();
  updateBottomHint();
}

function updateSpecialHud() {
  const showInventory =
    mode === 'playing' &&
    !isPaused &&
    !isParOrDieOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    !swipe.isAiming;
  ballInventory.classList.toggle('hidden', !showInventory);
  if (!showInventory) {
    isInventoryOpen = false;
  }
  ballInventoryDrawer.classList.toggle('hidden', !showInventory || !isInventoryOpen);

  // Count available special balls for badge
  const readyCount = Object.values(specialBalls).filter((s) => s === 'ready' || s === 'active').length;
  invCountBadge.textContent = String(readyCount);
  invCountBadge.classList.toggle('hidden', readyCount === 0);

  // Style the bottom-left inventory toggle button to reflect armed ball
  btnBallInventory.classList.toggle('armed-curve', armedBall === 'curve');
  btnBallInventory.classList.toggle('armed-cannon', armedBall === 'cannon');
  btnBallInventory.classList.toggle('armed-magic', armedBall === 'magic');
  btnBallInventory.classList.toggle('armed-wing', armedBall === 'wing');

  const armedSub = armedBall && specialBalls[armedBall] === 'active' ? 'THIS HOLE' : 'ARMED';
  if (armedBall === 'curve') {
    invToggleOrb.className = 'sp-orb sp-orb-curve';
    invToggleLabel.textContent = 'CURVE';
    invToggleSub.textContent = armedSub;
  } else if (armedBall === 'cannon') {
    invToggleOrb.className = 'sp-orb sp-orb-cannon';
    invToggleLabel.textContent = 'CANNON';
    invToggleSub.textContent = armedSub;
  } else if (armedBall === 'magic') {
    invToggleOrb.className = 'sp-orb sp-orb-magic';
    invToggleLabel.textContent = 'MAGIC';
    invToggleSub.textContent = armedSub;
  } else if (armedBall === 'wing') {
    invToggleOrb.className = 'sp-orb sp-orb-wing';
    invToggleLabel.textContent = 'WING';
    invToggleSub.textContent = armedSub;
  } else {
    invToggleOrb.className = 'sp-orb sp-orb-bag';
    invToggleLabel.textContent = 'BALLS';
    invToggleSub.textContent = readyCount > 0 ? `${readyCount} READY` : 'INVENTORY';
  }

  // Sync each ball row inside the drawer (hide undiscovered balls; show empty state if none found yet)
  const rows = [
    { key: 'curve', btn: btnBallCurve, badge: statusBallCurve },
    { key: 'cannon', btn: btnBallCannon, badge: statusBallCannon },
    { key: 'magic', btn: btnBallMagic, badge: statusBallMagic },
    { key: 'wing', btn: btnBallWing, badge: statusBallWing },
  ];
  let unlockedCount = 0;
  for (const { key, btn, badge } of rows) {
    const st = specialBalls[key];
    const isLocked = st === 'locked';
    const isUsed = st === 'used';
    const isActive = st === 'active';
    const isAvailable = st === 'ready' || isActive;
    const isArmed = armedBall === key && isAvailable;

    btn.classList.toggle('hidden', isLocked);
    if (!isLocked) unlockedCount++;

    btn.classList.toggle('used', isUsed);
    btn.classList.toggle('ready', isAvailable && !isArmed);
    btn.classList.toggle('armed', isArmed);
    btn.disabled = !isAvailable;
    badge.textContent = isUsed ? 'USED' : isArmed ? (isActive ? 'THIS HOLE' : 'ARMED') : isActive ? 'THIS HOLE' : '1 HOLE';
  }
  invEmptyState.classList.toggle('hidden', unlockedCount > 0);

  const showCurveSlider =
    showInventory && !isInventoryOpen && armedBall === 'curve' && physics.state === 'ready';
  curveDock.classList.toggle('hidden', !showCurveSlider);
}

function showUnlockModal(itemType, fromHoleSunk = false) {
  isUnlockModalOpen = true;
  isInventoryOpen = false;
  activeUnlockItem = itemType;
  swipe.cancelAim();
  swipe.enabled = false;

  unlockOrb.className = `unlock-orb ${itemType}`;
  if (itemType === 'curve') {
    unlockTitle.textContent = 'CURVE BALL';
    unlockSummary.textContent =
      'Slide the Hook / Slice bar to bend your shot around corners, bumpers, and hazards.';
  } else if (itemType === 'magic') {
    unlockTitle.textContent = 'MAGIC BALL';
    unlockSummary.textContent =
      'Defies wind, rain, and lightning while auto-triggering nearby braziers, switches, and seals.';
  } else if (itemType === 'wing') {
    unlockTitle.textContent = 'WING BALL';
    unlockSummary.textContent =
      'Flies over water and gaps without falling in — and still drops cleanly into the cup.';
  } else {
    unlockTitle.textContent = 'CANNON BALL';
    unlockSummary.textContent =
      'Blasts straight through bumpers, cracked walls, windmills, gates, anchors, and sand.';
  }

  if (fromHoleSunk) {
    btnUnlockEquip.textContent = 'CONTINUE';
    btnUnlockSave.classList.add('hidden');
  } else {
    btnUnlockEquip.textContent = 'EQUIP';
    btnUnlockSave.classList.remove('hidden');
  }

  updateSpecialHud();
  unlockModal.classList.remove('hidden');
}

function closeUnlockModal(equipNow) {
  const item = activeUnlockItem;
  isUnlockModalOpen = false;
  activeUnlockItem = null;
  unlockModal.classList.add('hidden');

  if (deferHoleCompleteForUnlock) {
    deferHoleCompleteForUnlock = false;
    showHoleComplete();
    return;
  }

  if (mode === 'playing') {
    swipe.enabled = true;
    if (equipNow && item && specialBalls[item] === 'ready') {
      armSpecialBall(item);
    } else {
      updateSpecialHud();
    }
  }
}

function flushPendingUnlockModal() {
  if (pendingUnlockModal && mode === 'playing') {
    const unlocked = pendingUnlockModal;
    pendingUnlockModal = null;
    showUnlockModal(unlocked, false);
    return true;
  }
  return false;
}

function dropNextHauntedObstacle() {
  const list = currentCourse?.fallingObstacles;
  if (!list || list.length === 0) return;

  // Pick the next unfallen wreckage piece that is safely away from the ball's current lie
  let chosenIdx = -1;
  for (let i = 0; i < list.length; i++) {
    if (fallenObstacleIndices.has(i)) continue;
    const obs = list[i];
    const cx = obs.kind === 'beam' ? (obs.x1 + obs.x2) * 0.5 : obs.x;
    const cz = obs.kind === 'beam' ? (obs.z1 + obs.z2) * 0.5 : obs.z;
    const safeDist = obs.kind === 'beam' ? 1.8 : 1.45;
    if (Math.hypot(physics.pos.x - cx, physics.pos.z - cz) >= safeDist) {
      chosenIdx = i;
      break;
    }
  }
  if (chosenIdx === -1) return;

  fallenObstacleIndices.add(chosenIdx);
  const obs = list[chosenIdx];
  const impactX = obs.kind === 'beam' ? (obs.x1 + obs.x2) * 0.5 : obs.x;
  const impactZ = obs.kind === 'beam' ? (obs.z1 + obs.z2) * 0.5 : obs.z;
  const impactPos = new THREE.Vector3(impactX, (obs.y ?? 0) + 0.25, impactZ);

  currentDiorama?.dropFallingObstacle(chosenIdx, () => {
    physics.activateFallingObstacle(chosenIdx);
    audio.playWreckageCrash();
    particles.emitWreckageCrash(impactPos);
    shakeIntensity = Math.max(shakeIntensity, 0.24);
  });
}

// ============================================================
// PHYSICS & SWIPE CONTROLLER WIRING
// ============================================================
const physics = new GolfPhysics({
  onWallHit(impactSpeed, bouncy, pos) {
    audio.playWallBounce(impactSpeed, bouncy);
    if (impactSpeed > 4.5) {
      shakeIntensity = Math.min(0.18, impactSpeed * 0.012);
    }
    if (bouncy) {
      particles.emitBumper(pos);
    }
  },
  onBumperHit(index, strength01, pos) {
    currentDiorama?.pulseBumper(index);
    audio.playBumper(strength01);
    particles.emitBumper(pos);
    shakeIntensity = Math.min(0.24, 0.08 + strength01 * 0.14);
  },
  onChestHit(chestIdx, chest, pos) {
    getOpenedChestsForHole(currentCourse.id).add(chestIdx);
    currentDiorama?.openChest(chestIdx);
    particles.emitTreasureOpen(pos, chest.item);

    if (chest.item === 'empty') {
      audio.playEmptyChest();
      return;
    }

    audio.playTreasureOpen();
    shakeIntensity = 0.16;

    if (specialBalls[chest.item] === 'locked') {
      specialBalls[chest.item] = 'ready';
      pendingUnlockModal = chest.item;
    }
    updateSpecialHud();
    saveRoundProgress(currentHoleIdx);
  },
  onChestDropped(chestIdx, ch) {
    currentDiorama?.dropChest(chestIdx);
    audio.playZeldaSecret();
    particles.emitPuzzleBurst(new THREE.Vector3(ch.x, (ch.y ?? 0) + 0.35, ch.z), '#fde047');
    shakeIntensity = Math.max(shakeIntensity, 0.16);
  },
  onGemCollect(gemIdx, gem, pos, count, total) {
    currentDiorama?.collectGem(gemIdx);
    particles.emitGemCollect(pos, gem.color);
    audio.playGemCollect(count, total);
  },
  onCupRevealed(cupPos) {
    currentDiorama?.revealCup();
    particles.emitCupReveal(cupPos);
    audio.playCupReveal();
    audio.playZeldaSecret();
    shakeIntensity = Math.max(shakeIntensity, 0.22);
  },
  onPuzzleNode(index, node, pos, info) {
    currentDiorama?.puzzleVis?.activateNode(index, info);
    if (info.type === 'floorSwitch') {
      audio.playSwitchClick();
      particles.emitPuzzleBurst(pos, '#fde047');
    } else if (info.type === 'fuseKeg') {
      audio.playCannonSmash();
      particles.emitCannonSmash(pos);
      shakeIntensity = Math.max(shakeIntensity, 0.34);
    } else if (info.type === 'brazier') {
      audio.playBrazierLight();
      particles.emitPuzzleBurst(pos, '#ff922b');
    } else if (info.type === 'eyeSwitch') {
      audio.playSwitchClick();
      particles.emitPuzzleBurst(pos, '#34d399');
    } else if (info.type === 'windVane') {
      audio.playWindShift();
      particles.emitPuzzleBurst(pos, '#38bdf8');
      if (info.newWind) {
        weatherSys.setWindOverride(info.newWind);
        syncWindCompassToCamera();
      }
    } else if (info.type === 'stormConduit') {
      audio.playLightningZap();
      particles.emitLightningStrike(pos, false);
      shakeIntensity = Math.max(shakeIntensity, 0.28);
    } else if (info.type === 'cursedSeal') {
      audio.playSealBreak();
      particles.emitPuzzleBurst(pos, '#2dd4bf');
      shakeIntensity = Math.max(shakeIntensity, 0.2);
    }
  },
  onCrystalToggle(state, index, pos) {
    currentDiorama?.setCrystalState(state);
    audio.playCrystalToggle(state === 'red');
    particles.emitPuzzleBurst(pos, state === 'red' ? '#f43f5e' : '#38bdf8');
  },
  onBellRing(index, node, correct, progress, pos) {
    if (correct) {
      currentDiorama?.puzzleVis?.activateNode(index);
      audio.playBellNote(node.order);
      particles.emitPuzzleBurst(pos, '#fde047');
    } else {
      currentDiorama?.puzzleVis?.resetBells(node.group);
      audio.playBellWrong();
    }
  },
  onBallElement(element, pos) {
    if (element === 'fire') {
      audio.playBrazierLight();
      particles.emitFireTrail(pos);
    } else if (element === 'electric') {
      audio.playLightningCharge();
      particles.emitElectricTrail(pos);
    }
  },
  onPuzzleSolved(action, pos) {
    audio.playZeldaSecret();
    currentDiorama?.puzzleVis?.markSolved();
    if (action.openGateIds) {
      for (const id of action.openGateIds) {
        currentDiorama?.puzzleVis?.openGate(id);
      }
      if (action.wallShatter) {
        audio.playCannonSmash();
        particles.emitWallShatter(pos);
        shakeIntensity = Math.max(shakeIntensity, 0.36);
      } else {
        particles.emitPuzzleBurst(pos, '#fde047');
        shakeIntensity = Math.max(shakeIntensity, 0.18);
      }
    }
    if (action.freezeMoverIndices) {
      for (const idx of action.freezeMoverIndices) {
        const lockedAngle = physics.frozenMoverAngles.has(idx)
          ? physics.frozenMoverAngles.get(idx)
          : null;
        currentDiorama?.freezeMover(idx, lockedAngle);
      }
    }
    if (action.unsealCup) {
      currentDiorama?.puzzleVis?.unsealCup();
      const cup = currentCourse.cup;
      particles.emitCupReveal(new THREE.Vector3(cup.x, cup.y + 0.2, cup.z));
      shakeIntensity = Math.max(shakeIntensity, 0.25);
    }
    if (action.clearLightning) {
      weatherSys.clearLightningCrater();
    }
  },
  onCannonSmash(kind, index, pos) {
    if (kind === 'bumper') {
      currentDiorama?.smashBumper(index);
    } else if (kind === 'falling') {
      currentDiorama?.smashFallingObstacle(index);
    } else {
      currentDiorama?.smashMover(index);
    }
    audio.playCannonSmash();
    particles.emitCannonSmash(pos);
    shakeIntensity = 0.34;
  },
  onGroundBounce(strength01, surfType, pos) {
    if (surfType === 'sand') {
      particles.emitSand(pos);
    }
    audio.playWallBounce(strength01 * 5.5, false);
  },
  onCupRim(strength01) {
    audio.playCupRim(strength01);
  },
  onSlowMoChange(active) {
    slowMoVignette.classList.toggle('hidden', !active);
    audio.setSlowMo(active);
  },
  onPirateKnocked(pirateIdx, pos) {
    audio.playPirateBonk();
    particles.emitBumper(pos);
    shakeIntensity = Math.max(shakeIntensity, 0.1);
  },
  onPirateThrow(pirateIdx, fromPos) {
    audio.playPirateThrow();
    particles.emitBumper(fromPos);
    swipe.cancelAim();
    ballTrailPts.length = 0;
    shakeIntensity = Math.max(shakeIntensity, 0.12);
  },
  onHazard(kind, pos) {
    audio.playSplash();
    if (kind === 'water') {
      particles.emitSplash(pos);
    }
  },
  onMechanismStuck(stuckPos, teePos) {
    audio.playMechanismReset();
    particles.emitReset(stuckPos);
    particles.emitReset(teePos);
    ballTrailPts.length = 0;
    swipe.cancelAim();
    if (!flushPendingUnlockModal()) {
      updateSpecialHud();
    }
  },
  onRecovered() {
    ballTrailPts.length = 0;
    if (!flushPendingUnlockModal()) {
      updateSpecialHud();
    }
  },
  onBallStopped(finishedBallType = 'standard') {
    ballTrailPts.length = 0;
    // Hole 17 Charged Crater: if the ball lands near or on the struck spot, lightning strikes it
    // (unless it was a Magic Ball, which defies all weather!)
    if (weatherSys.isBallInLightningZone(physics.pos) && mode === 'playing' && !lightningRestartPending) {
      if (finishedBallType === 'magic') {
        audio.playMagicShimmer();
        particles.emitTreasureOpen(physics.pos, 'magic');
      } else {
        weatherSys.strikeBall(physics.pos);
        return;
      }
    }
    // Hole 18 Haunted Ghost Galleon: after each stroke, another piece of wreckage falls!
    if (mode === 'playing' && currentCourse.fallingObstacles?.length > 0) {
      dropNextHauntedObstacle();
    }
    if (!flushPendingUnlockModal()) {
      updateSpecialHud();
    }
  },
  onHoleSunk() {
    const isHoleInOne = strokesThisHole === 1;
    const underPar = strokesThisHole < currentCourse.par;
    const overPar = strokesThisHole > currentCourse.par;
    audio.setSlowMo(false);
    slowMoVignette.classList.add('hidden');

    if (overPar) {
      audio.playBellWrong();
    } else {
      audio.playHoleSunk(isHoleInOne, underPar);
      particles.emitConfetti(
        new THREE.Vector3(currentCourse.cup.x, currentCourse.cup.y + 0.35, currentCourse.cup.z),
        isHoleInOne
      );

      // Record score, unlock next hole & save personal bests only when making par or better
      roundScores[currentHoleIdx] = strokesThisHole;
      const prevBest = saveData.bestHoles[currentCourse.id];
      if (!prevBest || strokesThisHole < prevBest) {
        saveData.bestHoles[currentCourse.id] = strokesThisHole;
      }
      const nextHoleIdx =
        currentHoleIdx < COURSES.length - 1 ? currentHoleIdx + 1 : currentHoleIdx;
      unlockHoleThrough(nextHoleIdx);
      writeSave(saveData);
      saveRoundProgress(nextHoleIdx);
    }
    updateHud();

    setTimeout(() => {
      if (mode !== 'playing') return;
      if (pendingUnlockModal) {
        const unlocked = pendingUnlockModal;
        pendingUnlockModal = null;
        deferHoleCompleteForUnlock = true;
        showUnlockModal(unlocked, true);
      } else {
        showHoleComplete();
      }
    }, 950);
  },
});

const swipe = new SwipeController(canvas, camera, scene, {
  onSwingStart() {
    audio.unlock();
    if (isInventoryOpen) {
      isInventoryOpen = false;
      updateSpecialHud();
    }
  },
  onPowerTick() {
    audio.vibrate(6);
  },
  onAimUpdate({ active, cancelled, power01, mph, spinY = 0, ballMode = 'standard' }) {
    if (!active) {
      powerMeter.classList.add('hidden');
      updateBottomHint();
      updateSpecialHud();
      return;
    }
    bottomHint.classList.add('hidden');
    ballInventory.classList.add('hidden');
    curveDock.classList.add('hidden');
    powerMeter.classList.remove('hidden');
    if (cancelled) {
      powerTier.textContent = 'PULL BACK · RELEASE TO CANCEL';
      powerTier.style.color = '#cbd5e1';
      powerPct.textContent = '0%';
      powerFill.style.width = '0%';
      return;
    }
    const pct = Math.round(power01 * 100);
    let tier = 'SOFT PUTT';
    let color = '#63e6be';
    if (ballMode === 'cannon') {
      tier = 'CANNON BLAST';
      color = '#ff6b35';
    } else if (ballMode === 'magic') {
      tier = '✨ MAGIC SHOT';
      color = '#34d399';
    } else if (ballMode === 'wing') {
      tier = '🪽 WING SHOT';
      color = '#7dd3fc';
    } else if (ballMode === 'curve') {
      const isExtreme = Math.abs(spinY) >= 5.5;
      tier =
        spinY < -0.1
          ? isExtreme
            ? '⚡ EXTREME HOOK'
            : '↺ HOOK CURVE'
          : spinY > 0.1
            ? isExtreme
              ? '⚡ EXTREME SLICE'
              : '↻ SLICE CURVE'
            : 'CURVE BALL';
      color = spinY < -0.1 ? (isExtreme ? '#72efdd' : '#4cc9f0') : isExtreme ? '#f0abfc' : '#c77dff';
    } else if (power01 > 0.8) {
      tier = 'MAX POWER!';
      color = '#ff7b54';
    } else if (power01 > 0.5) {
      tier = 'CRISP DRIVE';
      color = '#ffd43b';
    } else if (power01 > 0.25) {
      tier = 'SMOOTH APPROACH';
      color = '#a9e34b';
    }
    powerTier.textContent = `${tier} · ${mph} MPH`;
    powerTier.style.color = color;
    powerPct.textContent = `${pct}%`;
    powerFill.style.width = `${pct}%`;
  },
  onOrbit(dYaw, dPitch) {
    camState.targetYaw -= dYaw;
    camState.targetPitch = THREE.MathUtils.clamp(camState.targetPitch + dPitch, 0.28, 1.38);
  },
  onZoom(delta) {
    camState.targetDistance = THREE.MathUtils.clamp(camState.targetDistance + delta, 6.5, 28);
  },
  onStrike({ vx, vz, speed, power01, spinY, hopVy, ballType = 'standard' }) {
    if (mode !== 'playing') return;
    if (!physics.strike(vx, vz, spinY, hopVy, strokesThisHole + 1, ballType)) return;

    strokesThisHole += 1;
    hasStartedPlaying = true;
    swipe.showTutorialGhost = false;

    // Persist special ball for the rest of this hole until the player sinks it
    if (ballType === 'curve' || ballType === 'cannon' || ballType === 'magic' || ballType === 'wing') {
      specialBalls[ballType] = 'active';
      isInventoryOpen = false;
    }

    updateHud();
    saveRoundProgress(currentHoleIdx);
    updateSpecialHud();
    updateBottomHint();

    const hasSpin = Math.abs(spinY) > 0.25;
    if (ballType === 'cannon') {
      audio.playCannonStrike(power01);
      particles.emitCannonSmash(physics.pos);
      shakeIntensity = Math.min(0.28, 0.14 + power01 * 0.14);
      ballTrailMat.color.set('#ff6b35');
    } else if (ballType === 'magic') {
      audio.playStrike(power01, false);
      audio.playMagicShimmer();
      particles.emitTreasureOpen(physics.pos, 'magic');
      shakeIntensity = Math.min(0.16, power01 * 0.12);
      ballTrailMat.color.set('#34d399');
    } else if (ballType === 'wing') {
      audio.playStrike(power01, false);
      audio.playMagicShimmer();
      particles.emitSpinSparkle(physics.pos, -1);
      shakeIntensity = Math.min(0.14, power01 * 0.1);
      ballTrailMat.color.set('#7dd3fc');
    } else {
      audio.playStrike(power01, hasSpin);
      particles.emitStrike(physics.pos, power01, hasSpin);
      shakeIntensity = Math.min(0.16, power01 * 0.14);
      ballTrailMat.color.set(
        ballType === 'curve'
          ? spinY < -0.1
            ? '#4cc9f0'
            : '#d094ff'
          : power01 > 0.65
          ? '#ff9f68'
          : '#fff7d6'
      );
    }

    ballTrailPts.length = 0;
  },
});

// ============================================================
// HOLE LOADING & UI FLOW
// ============================================================
function computeRunningVsPar() {
  let playedStrokes = 0;
  let playedPar = 0;
  for (let i = 0; i < COURSES.length; i++) {
    if (roundScores[i] !== null) {
      playedStrokes += roundScores[i];
      playedPar += COURSES[i].par;
    }
  }
  return { playedStrokes, playedPar, diff: playedStrokes - playedPar };
}

function getMaxUnlockedHoleIdx() {
  let maxIdx = Math.max(0, Math.min(COURSES.length - 1, Number(saveData.maxUnlockedHoleIdx) || 0));
  for (let i = 0; i < COURSES.length - 1; i++) {
    if (roundScores[i] !== null && roundScores[i] <= COURSES[i].par) {
      if (i + 1 > maxIdx) maxIdx = i + 1;
    }
  }
  return Math.max(0, Math.min(COURSES.length - 1, maxIdx));
}

function unlockHoleThrough(holeIdx) {
  const clamped = Math.max(0, Math.min(COURSES.length - 1, Number(holeIdx) || 0));
  const prev = Number(saveData.maxUnlockedHoleIdx) || 0;
  if (clamped > prev) {
    saveData.maxUnlockedHoleIdx = clamped;
    writeSave(saveData);
  }
}

function isHoleUnlocked(holeIdx) {
  return holeIdx >= 0 && holeIdx <= getMaxUnlockedHoleIdx();
}

function updateHud() {
  hudHoleNum.textContent = `${currentCourse.id}/${COURSES.length}`;
  hudHoleName.textContent = currentCourse.name;
  hudPar.textContent = currentCourse.par;
  hudParBadge.textContent = currentCourse.par;
  hudStrokes.textContent = strokesThisHole;
  hudStrokePill.classList.toggle('over-par', strokesThisHole > currentCourse.par);
  const { diff } = computeRunningVsPar();
  hudTotal.textContent = formatVsPar(diff);
}

function serializeOpenedChests() {
  const out = {};
  for (const [holeId, set] of Object.entries(openedChestsByHole)) {
    if (set && set.size > 0) {
      out[holeId] = Array.from(set);
    }
  }
  return out;
}

function saveRoundProgress(holeIdxOverride = null) {
  const allPlayed = roundScores.every((s) => s !== null);
  if (allPlayed) {
    saveData.inProgress = null;
    writeSave(saveData);
    updateTitleButtons();
    return;
  }
  const holeIdx = holeIdxOverride !== null ? holeIdxOverride : currentHoleIdx;
  const anyPlayed = roundScores.some((s) => s !== null);
  const anyChests = Object.values(openedChestsByHole).some((s) => s && s.size > 0);
  if (!anyPlayed && holeIdx === 0 && !anyChests && strokesThisHole === 0) {
    return;
  }
  const movingToAnotherHole = holeIdxOverride !== null && holeIdxOverride !== currentHoleIdx;
  const savedSpecialBalls = { ...specialBalls };
  let savedArmedBall = armedBall;
  if (movingToAnotherHole) {
    for (const key of ['curve', 'cannon', 'magic', 'wing']) {
      if (savedSpecialBalls[key] === 'active') {
        savedSpecialBalls[key] = 'used';
        if (savedArmedBall === key) {
          savedArmedBall = null;
        }
      }
    }
  }
  saveData.inProgress = {
    currentHoleIdx: Math.max(0, Math.min(COURSES.length - 1, holeIdx)),
    roundScores: [...roundScores],
    specialBalls: savedSpecialBalls,
    armedBall: savedArmedBall,
    openedChestsByHole: serializeOpenedChests(),
    hasStartedPlaying,
  };
  writeSave(saveData);
  updateTitleButtons();
}

function clearRoundProgress() {
  saveData.inProgress = null;
  writeSave(saveData);
  updateTitleButtons();
}

function restoreRoundProgress() {
  const p = saveData.inProgress;
  if (!p || !Array.isArray(p.roundScores) || p.roundScores.length !== COURSES.length) {
    return false;
  }
  roundScores = p.roundScores.map((s) => (typeof s === 'number' ? s : null));
  specialBalls = {
    curve: p.specialBalls?.curve || 'locked',
    cannon: p.specialBalls?.cannon || 'locked',
    magic: p.specialBalls?.magic || 'locked',
    wing: p.specialBalls?.wing || 'locked',
  };
  openedChestsByHole = {};
  if (p.openedChestsByHole && typeof p.openedChestsByHole === 'object') {
    for (const [k, arr] of Object.entries(p.openedChestsByHole)) {
      if (Array.isArray(arr)) {
        openedChestsByHole[k] = new Set(arr);
      }
    }
  }
  armedBall = p.armedBall && isSpecialBallAvailable(p.armedBall) ? p.armedBall : null;
  swipe.ballMode = armedBall || 'standard';
  hasStartedPlaying = Boolean(p.hasStartedPlaying);
  const savedIdx = Math.max(0, Math.min(COURSES.length - 1, Number(p.currentHoleIdx) || 0));
  currentHoleIdx = Math.min(savedIdx, getMaxUnlockedHoleIdx());
  return true;
}

function updateTitleButtons() {
  const p = saveData.inProgress;
  if (p && Array.isArray(p.roundScores)) {
    const holeNum = Math.max(1, Math.min(COURSES.length, (Number(p.currentHoleIdx) || 0) + 1));
    btnContinue.textContent = `CONTINUE · HOLE ${holeNum}`;
    btnContinue.classList.remove('hidden');
    btnPlay.textContent = 'NEW ROUND';
    btnPlay.className = 'secondary-btn';
  } else {
    btnContinue.classList.add('hidden');
    btnPlay.textContent = 'PLAY 18 HOLES';
    btnPlay.className = 'primary-btn';
  }
}

function updateBestBanner() {
  if (saveData.bestRound !== null) {
    const diff = saveData.bestRound - TOTAL_PAR;
    bestScoreBanner.textContent = `Personal Best 18-Hole Voyage: ${saveData.bestRound} (${formatVsPar(diff)})`;
    bestScoreBanner.classList.remove('hidden');
  } else {
    bestScoreBanner.classList.add('hidden');
  }
}

function loadHole(index, instantCam = false) {
  if (index !== currentHoleIdx) {
    consumeActiveSpecialBalls();
  }
  currentHoleIdx = index;
  currentCourse = COURSES[index];
  strokesThisHole = 0;
  pendingUnlockModal = null;
  deferHoleCompleteForUnlock = false;
  lightningRestartPending = false;
  lightningIntroTimer = 0;
  lightningIntroReturning = false;
  fallenObstacleIndices = new Set();
  clearTimeout(lightningRestartTimer);
  swipe.cancelAim();

  // Apply hole's time-of-day, lighting, wet turf sheen, clouds, water & 3D weather FX
  applyAtmosphere(scene, renderer, lighting, skyDome, clouds, mats, currentCourse.weather);
  weatherSys.loadCourse(currentCourse);
  audio.setWeatherAmbience(currentCourse.weather?.rain || 0, currentCourse.weather?.wind?.mph || 0);

  // Swap 3D diorama
  if (currentDiorama) {
    scene.remove(currentDiorama.root);
  }
  particles.clear();
  const openedChests = getOpenedChestsForHole(currentCourse.id);
  currentDiorama = buildCourseDiorama(currentCourse, mats, openedChests);
  scene.add(currentDiorama.root);

  physics.loadCourse(currentCourse, openedChests);
  ballTrailPts.length = 0;
  resetCameraToHole(currentCourse, instantCam);

  // Hole 17 Cinematic Lightning Intro: pan around the course to clearly frame the lightning strike spot, hold on crater, then glide back to tee!
  if (mode === 'playing' && currentCourse.weather?.lightningSpot) {
    camState.currentLook.set(currentCourse.tee.x, currentCourse.tee.y + 0.2, currentCourse.tee.z);
    camState.targetLook.copy(camState.currentLook);
    camState.yaw = currentCourse.camera.yaw;
    camState.targetYaw = currentCourse.camera.yaw;
    camState.pitch = 0.58;
    camState.targetPitch = 0.58;
    camState.distance = 15.5 * portraitDistanceScale();
    camState.targetDistance = camState.distance;
    lightningIntroTimer = LIGHTNING_INTRO_DURATION;
    lightningIntroReturning = false;
    swipe.enabled = false;
    audio.playLightningCharge();
  }

  swipe.showTutorialGhost = !hasStartedPlaying && index === 0;
  updateHud();
  updateSpecialHud();
  updateWeatherHud();
  updateBottomHint();
}

function openParOrDieModal() {
  isParOrDieOpen = true;
  swipe.cancelAim();
  swipe.enabled = false;
  parOrDieModal.classList.remove('hidden');
  updateSpecialHud();
  updateBottomHint();
}

function closeParOrDieModal() {
  if (!isParOrDieOpen) return;
  isParOrDieOpen = false;
  parOrDieModal.classList.add('hidden');
  if (!saveData.hasSeenInstructions) {
    openInstructionsModal();
    return;
  }
  if (
    mode === 'playing' &&
    !isPaused &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    !lightningRestartPending &&
    lightningIntroTimer <= 0 &&
    holesModal.classList.contains('hidden')
  ) {
    swipe.enabled = true;
  }
  updateSpecialHud();
  updateBottomHint();
}

function openInstructionsModal() {
  isInstructionsOpen = true;
  swipe.cancelAim();
  swipe.enabled = false;
  instructionsModal.classList.remove('hidden');
  updateSpecialHud();
  updateBottomHint();
}

function closeInstructionsModal() {
  if (!isInstructionsOpen) return;
  isInstructionsOpen = false;
  saveData.hasSeenInstructions = true;
  writeSave(saveData);
  instructionsModal.classList.add('hidden');
  downloadModal.classList.add('hidden');
  if (
    mode === 'playing' &&
    !isPaused &&
    !isParOrDieOpen &&
    !isUnlockModalOpen &&
    !lightningRestartPending &&
    lightningIntroTimer <= 0 &&
    holesModal.classList.contains('hidden')
  ) {
    swipe.enabled = true;
  }
  updateSpecialHud();
  updateBottomHint();
}

function startPlaying(holeIndex = 0, { showParOrDie = false, allowLocked = false } = {}) {
  const safeHoleIndex = allowLocked
    ? Math.max(0, Math.min(COURSES.length - 1, holeIndex))
    : Math.max(0, Math.min(getMaxUnlockedHoleIdx(), holeIndex));
  const fromTitle = mode === 'title';
  audio.unlock();
  audio.setMusicDucked(false);
  audio.startMusic();
  titleScreen.classList.add('hidden');
  pauseModal.classList.add('hidden');
  holeCompleteScreen.classList.add('hidden');
  holesModal.classList.add('hidden');
  roundCompleteScreen.classList.add('hidden');
  unlockModal.classList.add('hidden');
  parOrDieModal.classList.add('hidden');
  instructionsModal.classList.add('hidden');
  downloadModal.classList.add('hidden');
  isUnlockModalOpen = false;
  isParOrDieOpen = false;
  isInstructionsOpen = false;
  isPaused = false;
  hud.classList.remove('hidden');

  mode = 'playing';
  swipe.enabled = true;
  loadHole(safeHoleIndex, false);
  saveRoundProgress(safeHoleIndex);

  if (showParOrDie || fromTitle) {
    openParOrDieModal();
  } else if (!saveData.hasSeenInstructions) {
    openInstructionsModal();
  }
}

function openPauseModal() {
  if (mode !== 'playing' || isPaused || isParOrDieOpen || isInstructionsOpen) return;
  isPaused = true;
  swipe.cancelAim();
  swipe.enabled = false;
  audio.updateRolling(0, 'green');
  audio.setMusicDucked(true);
  pauseModal.classList.remove('hidden');
  updateSpecialHud();
  updateBottomHint();
}

function closePauseModal() {
  if (!isPaused) return;
  isPaused = false;
  audio.setMusicDucked(false);
  pauseModal.classList.add('hidden');
  if (
    mode === 'playing' &&
    !isParOrDieOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    lightningIntroTimer <= 0 &&
    holesModal.classList.contains('hidden')
  ) {
    swipe.enabled = true;
  }
  updateSpecialHud();
  updateBottomHint();
}

function returnToMainMenu() {
  saveRoundProgress(currentHoleIdx);
  isPaused = false;
  isParOrDieOpen = false;
  isInstructionsOpen = false;
  isUnlockModalOpen = false;
  pendingUnlockModal = null;
  deferHoleCompleteForUnlock = false;
  lightningRestartPending = false;
  lightningIntroTimer = 0;
  clearTimeout(lightningRestartTimer);
  mode = 'title';
  swipe.cancelAim();
  swipe.enabled = false;
  audio.updateRolling(0, 'green');
  audio.setWeatherAmbience(0, 0);
  audio.stopMusic();
  pauseModal.classList.add('hidden');
  hud.classList.add('hidden');
  holeCompleteScreen.classList.add('hidden');
  holesModal.classList.add('hidden');
  roundCompleteScreen.classList.add('hidden');
  unlockModal.classList.add('hidden');
  parOrDieModal.classList.add('hidden');
  instructionsModal.classList.add('hidden');
  downloadModal.classList.add('hidden');
  slowMoVignette.classList.add('hidden');
  titleScreen.classList.remove('hidden');
  updateSpecialHud();
  updateWeatherHud();
  updateBottomHint();
}

function showHoleComplete() {
  mode = 'holeComplete';
  swipe.enabled = false;
  audio.setMusicDucked(true);
  updateSpecialHud();
  updateWeatherHud();
  updateBottomHint();
  const isLast = currentHoleIdx === COURSES.length - 1;
  const allPlayed = roundScores.every((s) => s !== null);
  const overPar = strokesThisHole > currentCourse.par;

  holeCompleteCard.classList.toggle('is-over-par', overPar);
  completeStrokes.textContent = strokesThisHole;
  completePar.textContent = currentCourse.par;
  const { diff } = computeRunningVsPar();
  completeTotal.textContent = formatVsPar(diff);

  if (overPar) {
    completeKicker.textContent = `HOLE ${currentCourse.id} · PAR OR DIE`;
    completeVerdict.textContent = 'OVER PAR!';
    completeSubcopy.textContent = `You finished ${strokesThisHole - currentCourse.par} over par. Make Par (${currentCourse.par}) or better to advance!`;
    completeSubcopy.classList.remove('hidden');
    btnNextHole.classList.add('hidden');
    btnReplayHole.textContent = 'REPLAY HOLE ↺';
    btnReplayHole.className = 'primary-btn par-or-die-btn';
  } else {
    completeKicker.textContent = `HOLE ${currentCourse.id} COMPLETE`;
    completeVerdict.textContent = verdictText(strokesThisHole, currentCourse.par);
    completeSubcopy.classList.add('hidden');
    btnNextHole.classList.remove('hidden');
    btnNextHole.textContent = isLast && allPlayed ? 'VIEW SCORECARD →' : isLast ? 'FINISH ROUND →' : 'NEXT HOLE →';
    btnReplayHole.textContent = 'REPLAY';
    btnReplayHole.className = 'secondary-btn';
  }

  holeCompleteScreen.classList.remove('hidden');
}

function showRoundComplete() {
  mode = 'roundComplete';
  swipe.enabled = false;
  holeCompleteScreen.classList.add('hidden');
  updateSpecialHud();
  updateWeatherHud();
  updateBottomHint();

  const bestScores = COURSES.map((c, idx) => {
    const savedBest = saveData.bestHoles[c.id];
    const curScore = roundScores[idx];
    if (typeof savedBest === 'number' && typeof curScore === 'number') {
      return Math.min(savedBest, curScore);
    }
    if (typeof savedBest === 'number') return savedBest;
    if (typeof curScore === 'number') return curScore;
    return null;
  });

  let total = 0;
  let scoredPar = 0;
  for (let i = 0; i < COURSES.length; i++) {
    if (bestScores[i] !== null) {
      total += bestScores[i];
      scoredPar += COURSES[i].par;
    }
  }
  const diff = total - scoredPar;
  const allScored = bestScores.every((s) => s !== null);

  if (allScored && (saveData.bestRound === null || total < saveData.bestRound)) {
    saveData.bestRound = total;
    writeSave(saveData);
    updateBestBanner();
  }

  roundTitle.textContent = diff <= -4 ? 'PIRATE KING!' : diff <= 0 ? 'CAPTAIN UNDER PAR!' : 'VOYAGE COMPLETE!';
  roundStrokes.textContent = total;
  roundVsPar.textContent = formatVsPar(diff);
  roundBest.textContent = saveData.bestRound ?? total;

  roundBreakdown.innerHTML = COURSES.map((c, idx) => {
    const s = bestScores[idx];
    const sTxt = s === null ? '—' : `${s} (Par ${c.par})`;
    return `<div class="rb-item"><div>Hole ${c.id}</div><strong>${sTxt}</strong></div>`;
  }).join('');

  roundCompleteScreen.classList.remove('hidden');
}

function openHolesModal() {
  scPar.textContent = TOTAL_PAR;
  const { diff } = computeRunningVsPar();
  scTotal.textContent = formatVsPar(diff);
  const maxUnlocked = getMaxUnlockedHoleIdx();

  const renderTile = (c, idx) => {
    const unlocked = idx <= maxUnlocked;
    const curScore = roundScores[idx];
    const best = saveData.bestHoles[c.id];
    const scoreLine = !unlocked
      ? `Par <strong>${c.par}</strong>`
      : curScore !== null
      ? `Scored <strong>${curScore}</strong>`
      : best
      ? `Best <strong>${best}</strong> · Par ${c.par}`
      : `Par <strong>${c.par}</strong>`;
    const openedSet = getOpenedChestsForHole(c.id);
    const hasUnopenedChest =
      unlocked && c.chests && c.chests.some((_, ci) => !openedSet.has(ci));
    const extraTag = !unlocked
      ? `<span class="ht-lock">🔒 LOCKED</span>`
      : hasUnopenedChest
      ? `<span class="ht-loot">★ TREASURE CHEST</span>`
      : '';
    const wIcon = unlocked ? c.weather?.icon || '☀️' : '🔒';
    return `
      <button class="hole-tile ${idx === currentHoleIdx ? 'current' : ''} ${unlocked ? '' : 'locked'}" data-hole="${idx}" ${unlocked ? '' : 'disabled aria-disabled="true"'}>
        <span class="ht-num">HOLE ${c.id} · ${wIcon}</span>
        <span class="ht-name">${c.name}</span>
        <span class="ht-score">${scoreLine}</span>
        ${extraTag}
      </button>
    `;
  };

  holeGrid.innerHTML =
    `<div class="hole-section-label">FRONT 9 · BUCCANEER'S HARBOR</div>` +
    COURSES.slice(0, 9).map((c, i) => renderTile(c, i)).join('') +
    `<div class="hole-section-label">BACK 9 · SKULL REEF &amp; FORTRESS</div>` +
    COURSES.slice(9).map((c, i) => renderTile(c, i + 9)).join('');

  holeGrid.querySelectorAll('.hole-tile:not(.locked)').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.hole);
      if (!isHoleUnlocked(idx)) return;
      startPlaying(idx);
    });
  });

  swipe.cancelAim();
  swipe.enabled = false;
  holesModal.classList.remove('hidden');
}

// ============================================================
// BUTTON LISTENERS
// ============================================================
btnContinue.addEventListener('click', () => {
  const resumeIdx = saveData.inProgress?.currentHoleIdx ?? currentHoleIdx;
  startPlaying(resumeIdx);
});

btnPlay.addEventListener('click', () => {
  roundScores = new Array(COURSES.length).fill(null);
  resetVoyageLoot();
  clearRoundProgress();
  startPlaying(0);
});

document.getElementById('btn-title-holes').addEventListener('click', () => {
  audio.unlock();
  openHolesModal();
});

// Download / Install Web App button & platform-specific instructions modal
const isStandaloneApp =
  window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true;
if (isStandaloneApp && btnDownloadApp) {
  btnDownloadApp.classList.add('hidden');
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

function detectInstallPlatform() {
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (isIOS) return 'ios';
  if (/Android/i.test(ua)) return 'android';
  return 'other';
}

function openDownloadModal() {
  const platform = detectInstallPlatform();
  if (platform === 'ios') {
    downloadModalKicker.textContent = 'IOS · SAFARI';
    downloadModalTitle.textContent = 'SAVE TO HOME SCREEN';
    downloadStepsEl.innerHTML = [
      '<li><span>Tap the <strong>Share</strong> button (square with up arrow) at the bottom of Safari.</span></li>',
      '<li><span>Scroll down and tap <strong>Add to Home Screen</strong>.</span></li>',
      '<li><span>Tap <strong>Add</strong> in the top right to launch Golf Realms like an app.</span></li>',
    ].join('');
  } else if (platform === 'android') {
    downloadModalKicker.textContent = 'ANDROID · CHROME';
    downloadModalTitle.textContent = 'INSTALL APP';
    downloadStepsEl.innerHTML = [
      '<li><span>Tap the <strong>Menu</strong> icon (<strong>⋮</strong>) in the top-right corner of Chrome.</span></li>',
      '<li><span>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</span></li>',
      '<li><span>Tap <strong>Install</strong> to save Golf Realms to your home screen.</span></li>',
    ].join('');
  } else {
    downloadModalKicker.textContent = 'SAVE WEB APP';
    downloadModalTitle.textContent = 'INSTALL APP';
    downloadStepsEl.innerHTML = [
      '<li><span>Click the <strong>Install</strong> icon in your browser\'s address bar (or open the browser menu).</span></li>',
      '<li><span>Select <strong>Install Golf Realms</strong> or <strong>Add to Home Screen / Dock</strong>.</span></li>',
      '<li><span>Launch anytime in full-screen app mode.</span></li>',
    ].join('');
  }

  btnDownloadInstall.classList.toggle('hidden', !deferredInstallPrompt);
  downloadModal.classList.remove('hidden');
}

function closeDownloadModal() {
  downloadModal.classList.add('hidden');
}

btnDownloadApp?.addEventListener('click', () => {
  audio.unlock();
  audio.vibrate(6);
  openDownloadModal();
});

btnDownloadInstall?.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  try {
    const choice = await deferredInstallPrompt.userChoice;
    if (choice?.outcome === 'accepted') {
      btnDownloadApp?.classList.add('hidden');
      closeDownloadModal();
    }
  } catch {
    // Ignore dismissed prompt errors
  }
  deferredInstallPrompt = null;
  btnDownloadInstall.classList.add('hidden');
});

btnDownloadClose?.addEventListener('click', () => {
  audio.vibrate(6);
  closeDownloadModal();
});

downloadModal?.addEventListener('click', (e) => {
  if (e.target === downloadModal) {
    closeDownloadModal();
  }
});

document.getElementById('btn-holes').addEventListener('click', () => {
  openHolesModal();
});

document.getElementById('btn-close-holes').addEventListener('click', () => {
  holesModal.classList.add('hidden');
  if (mode === 'playing' && !isParOrDieOpen && !isInstructionsOpen && !isUnlockModalOpen && lightningIntroTimer <= 0) {
    swipe.enabled = true;
  }
});

document.getElementById('btn-reset-round').addEventListener('click', () => {
  roundScores = new Array(COURSES.length).fill(null);
  resetVoyageLoot();
  clearRoundProgress();
  startPlaying(0, { showParOrDie: true });
});

btnNextHole.addEventListener('click', () => {
  if (strokesThisHole > currentCourse.par) return;
  if (currentHoleIdx < COURSES.length - 1) {
    startPlaying(currentHoleIdx + 1);
  } else {
    consumeActiveSpecialBalls();
    showRoundComplete();
  }
});

btnReplayHole.addEventListener('click', () => {
  startPlaying(currentHoleIdx);
});

const GAME_SHARE_URL = 'https://pixelfilm44.github.io/FingerGolf/';

async function copyTextToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy copy
    }
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

btnShareHole?.addEventListener('click', async () => {
  audio.vibrate(6);
  const copied = await copyTextToClipboard(GAME_SHARE_URL);
  if (copied) {
    showToast('Game link copied!', 1800, 'info');
    const prevLabel = btnShareHole.textContent;
    btnShareHole.textContent = 'Link Copied!';
    setTimeout(() => {
      if (btnShareHole.textContent === 'Link Copied!') {
        btnShareHole.textContent = prevLabel;
      }
    }, 1800);
  }

  const platform = detectInstallPlatform();
  const isMobile = platform === 'ios' || platform === 'android';
  if (!isMobile) return;

  const shareText = `Try to beat my ${strokesThisHole} on Hole ${currentCourse.id} (${currentCourse.name}) in Golf Realms! ⛳`;
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Golf Realms',
        text: shareText,
        url: GAME_SHARE_URL,
      });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  // Fallback to native SMS/Messages app on mobile if Web Share API is unavailable
  const body = encodeURIComponent(`${shareText} ${GAME_SHARE_URL}`);
  window.location.href = platform === 'ios' ? `sms:?&body=${body}` : `sms:?body=${body}`;
});

document.getElementById('btn-play-again').addEventListener('click', () => {
  roundScores = new Array(COURSES.length).fill(null);
  resetVoyageLoot();
  clearRoundProgress();
  startPlaying(0, { showParOrDie: true });
});

// Special Ball Inventory Drawer & Unlock Modal Listeners
btnBallInventory.addEventListener('click', () => {
  if (mode !== 'playing' || isParOrDieOpen || isInstructionsOpen || isUnlockModalOpen) return;
  audio.unlock();
  isInventoryOpen = !isInventoryOpen;
  updateSpecialHud();
});

btnCloseInventory.addEventListener('click', () => {
  isInventoryOpen = false;
  updateSpecialHud();
});

btnBallCurve.addEventListener('click', () => {
  if (physics.state !== 'ready' || !isSpecialBallAvailable('curve')) return;
  armSpecialBall(armedBall === 'curve' ? null : 'curve');
});

btnBallCannon.addEventListener('click', () => {
  if (physics.state !== 'ready' || !isSpecialBallAvailable('cannon')) return;
  armSpecialBall(armedBall === 'cannon' ? null : 'cannon');
});

btnBallMagic.addEventListener('click', () => {
  if (physics.state !== 'ready' || !isSpecialBallAvailable('magic')) return;
  armSpecialBall(armedBall === 'magic' ? null : 'magic');
});

btnBallWing.addEventListener('click', () => {
  if (physics.state !== 'ready' || !isSpecialBallAvailable('wing')) return;
  armSpecialBall(armedBall === 'wing' ? null : 'wing');
});

curveSlider.addEventListener('input', () => {
  updateCurveReadout();
});

btnSpinLeft.addEventListener('click', () => {
  const cur = Number(curveSlider.value);
  curveSlider.value = String(Math.max(-100, cur > 0 ? -65 : cur - 25));
  updateCurveReadout();
  audio.vibrate(6);
});

btnSpinRight.addEventListener('click', () => {
  const cur = Number(curveSlider.value);
  curveSlider.value = String(Math.min(100, cur < 0 ? 65 : cur + 25));
  updateCurveReadout();
  audio.vibrate(6);
});

// Prevent touch/pointer drags on the inventory or curve slider from triggering slingshot on canvas
ballInventory.addEventListener('pointerdown', (e) => e.stopPropagation());
curveDock.addEventListener('pointerdown', (e) => e.stopPropagation());

btnParOrDieOk.addEventListener('click', () => {
  audio.vibrate(6);
  closeParOrDieModal();
});

btnInstructionsOk.addEventListener('click', () => {
  audio.vibrate(6);
  closeInstructionsModal();
});

btnUnlockEquip.addEventListener('click', () => {
  closeUnlockModal(true);
});

btnUnlockSave.addEventListener('click', () => {
  closeUnlockModal(false);
});

document.getElementById('btn-restart').addEventListener('click', () => {
  if (mode !== 'playing') return;
  audio.vibrate(8);
  loadHole(currentHoleIdx, false);
});

document.getElementById('btn-sound').addEventListener('click', () => {
  audio.setMuted(!audio.muted);
  if (!audio.muted) audio.vibrate(6);
  iconSoundOn.classList.toggle('hidden', audio.muted);
  iconSoundOff.classList.toggle('hidden', !audio.muted);
});

document.getElementById('btn-pause').addEventListener('click', () => {
  audio.vibrate(6);
  openPauseModal();
});

document.getElementById('btn-resume').addEventListener('click', () => {
  audio.vibrate(6);
  closePauseModal();
});

document.getElementById('btn-reset-ball').addEventListener('click', () => {
  if (mode !== 'playing') return;
  const res = physics.resetBallManually();
  if (res) {
    audio.playMechanismReset();
    particles.emitReset(res.fromPos);
    particles.emitReset(res.toPos);
    ballTrailPts.length = 0;
    swipe.cancelAim();
    showToast('Ball Reset');
  }
  closePauseModal();
});

document.getElementById('btn-main-menu').addEventListener('click', () => {
  returnToMainMenu();
});

// Tap anywhere on the canvas to skip the Hole 17 lightning intro pan
canvas.addEventListener('pointerdown', () => {
  if (
    lightningIntroTimer > 0 &&
    mode === 'playing' &&
    !isPaused &&
    !isParOrDieOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    holesModal.classList.contains('hidden')
  ) {
    skipLightningIntro();
  }
});

window.addEventListener('keydown', (e) => {
  if (downloadModal && !downloadModal.classList.contains('hidden') && e.key === 'Escape') {
    e.preventDefault();
    closeDownloadModal();
    return;
  }
  if (isParOrDieOpen && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    closeParOrDieModal();
    return;
  }
  if (isInstructionsOpen && (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ')) {
    e.preventDefault();
    closeInstructionsModal();
    return;
  }
  if (
    (e.key === ' ' || e.key === 'Enter') &&
    lightningIntroTimer > 0 &&
    mode === 'playing' &&
    !isPaused &&
    !isParOrDieOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    holesModal.classList.contains('hidden')
  ) {
    e.preventDefault();
    skipLightningIntro();
    return;
  }
  if (e.key === 'Escape' && mode === 'playing') {
    if (isPaused) {
      closePauseModal();
    } else if (!isParOrDieOpen && !isInstructionsOpen && !isUnlockModalOpen && holesModal.classList.contains('hidden')) {
      openPauseModal();
    }
  }
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================================
// MAIN RENDER & SIMULATION LOOP
// ============================================================
const hasSavedRound = restoreRoundProgress();
loadHole(hasSavedRound ? currentHoleIdx : 0, true);
updateBestBanner();
updateTitleButtons();

let prevTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const realDt = Math.min(0.05, (now - prevTime) / 1000);
  prevTime = now;
  const realTime = now / 1000;

  // 1. Physics & slow-mo update
  const timeScale =
    mode === 'playing' && !isPaused && !isParOrDieOpen && !isInstructionsOpen && !lightningRestartPending
      ? physics.update(realDt)
      : 1.0;

  // 2. Sync golf ball mesh, special ball skin/attachments, contact shadow & trail
  ballMesh.position.copy(physics.pos);
  ballMesh.quaternion.copy(physics.quat);
  ballMesh.visible = physics.state !== 'hazard' && !lightningRestartPending;

  const visualBallType =
    physics.state === 'moving' ? physics.activeBallType : armedBall || 'standard';
  const targetMat =
    visualBallType === 'curve'
      ? mats.curveBall
      : visualBallType === 'cannon'
      ? mats.cannonBall
      : visualBallType === 'magic'
      ? mats.magicBall
      : visualBallType === 'wing'
      ? mats.wingBall
      : mats.ball;
  if (ballMesh.material !== targetMat) {
    ballMesh.material = targetMat;
  }

  cannonFuseGroup.visible = ballMesh.visible && visualBallType === 'cannon';
  if (cannonFuseGroup.visible) {
    cannonFuseGroup.position.copy(physics.pos);
    const sparkFlicker = 0.8 + Math.sin(realTime * 28) * 0.28 + Math.cos(realTime * 41) * 0.16;
    fuseSpark.scale.setScalar(sparkFlicker);
    fuseSpark.rotation.y = realTime * 9;
    fuseSparkCore.scale.setScalar(sparkFlicker * 0.85);
  }

  curveAuraMesh.visible = ballMesh.visible && visualBallType === 'curve';
  if (curveAuraMesh.visible) {
    curveAuraMesh.position.copy(physics.pos);
    curveAuraMesh.rotation.x = Math.PI * 0.36 + Math.sin(realTime * 2.4) * 0.18;
    const spinIntensity =
      physics.state === 'moving'
        ? Math.min(1, Math.abs(physics.spinY) / 8.5)
        : Math.abs(swipe.curveSpinNormalized);
    curveAuraMesh.rotation.y += realDt * (2.6 + spinIntensity * 9.5);
    const isHook =
      physics.state === 'moving' ? physics.spinY < -0.05 : swipe.curveSpinNormalized < -0.05;
    curveAuraMat.color.set(isHook ? '#4cc9f0' : '#c77dff');
  }

  magicAuraGroup.visible = ballMesh.visible && visualBallType === 'magic';
  if (magicAuraGroup.visible) {
    magicAuraGroup.position.copy(physics.pos);
    magicRingA.rotation.x = Math.PI * 0.38 + Math.sin(realTime * 2.6) * 0.2;
    magicRingA.rotation.y = realTime * 2.8;
    magicRingB.rotation.y = -realTime * 3.6;
    magicRingB.rotation.z = realTime * 1.9;
  }

  wingBallGroup.visible = ballMesh.visible && visualBallType === 'wing';
  if (wingBallGroup.visible) {
    wingBallGroup.position.copy(physics.pos);
    const flapSpeed = physics.state === 'moving' ? 18 : 6.5;
    const flapAmp = physics.state === 'moving' ? 0.58 : 0.22;
    const flap = Math.sin(realTime * flapSpeed) * flapAmp;
    leftWingPivot.rotation.z = -flap;
    rightWingPivot.rotation.z = flap;
    if (physics.state === 'moving' && Math.hypot(physics.vel.x, physics.vel.z) > 0.2) {
      wingBallGroup.rotation.y = Math.atan2(physics.vel.x, physics.vel.z);
    } else {
      wingBallGroup.rotation.y = camState.yaw;
    }
  }

  fireAuraMesh.visible = ballMesh.visible && physics.ballElement === 'fire';
  if (fireAuraMesh.visible) {
    fireAuraMesh.position.copy(physics.pos);
    fireAuraMesh.rotation.x = Math.PI * 0.4 + Math.sin(realTime * 8) * 0.3;
    fireAuraMesh.rotation.y = realTime * 6.5;
  }

  electricAuraMesh.visible = ballMesh.visible && physics.ballElement === 'electric';
  if (electricAuraMesh.visible) {
    electricAuraMesh.position.copy(physics.pos);
    electricAuraMesh.rotation.x = Math.PI * 0.35 + Math.cos(realTime * 12) * 0.35;
    electricAuraMesh.rotation.y = -realTime * 8.0;
  }

  const g = queryGround(currentCourse, physics.pos.x, physics.pos.y - BALL_RADIUS, physics.pos.z, physics.openGates);
  if (g && g.surf.type !== 'water' && physics.state !== 'hazard' && physics.state !== 'sunk') {
    const heightAbove = Math.max(0, physics.pos.y - BALL_RADIUS - g.y);
    blobShadow.visible = true;
    blobShadow.position.set(physics.pos.x, g.y + 0.012, physics.pos.z);
    const s = Math.max(0.45, 1 - heightAbove * 0.25);
    blobShadow.scale.setScalar(s);
    blobShadow.material.opacity = Math.max(0.15, 0.72 - heightAbove * 0.22);
  } else {
    blobShadow.visible = false;
  }

  // Rolling audio & dynamic surface/spin particles
  audio.updateRolling(isPaused ? 0 : physics.rollSoundSpeed, physics.surfaceType);
  if (physics.state === 'moving') {
    ballTrailPts.push(physics.pos.clone());
    if (ballTrailPts.length > BALL_TRAIL_LEN) ballTrailPts.shift();

    if (Math.abs(physics.spinY) > 0.25) {
      spinParticleAcc += realDt * timeScale;
      if (spinParticleAcc > 0.035) {
        spinParticleAcc = 0;
        particles.emitSpinSparkle(physics.pos, Math.sign(physics.spinY));
      }
    }
    if (physics.activeBallType === 'cannon') {
      cannonSmokeAcc += realDt * timeScale;
      if (cannonSmokeAcc > 0.045) {
        cannonSmokeAcc = 0;
        particles.emitCannonSmoke(physics.pos);
      }
    }
    if (physics.activeBallType === 'magic') {
      magicParticleAcc += realDt * timeScale;
      if (magicParticleAcc > 0.04) {
        magicParticleAcc = 0;
        particles.emitMagicSparkle(physics.pos);
      }
    }
    if (physics.ballElement === 'fire' || physics.ballElement === 'electric') {
      elementParticleAcc += realDt * timeScale;
      if (elementParticleAcc > 0.035) {
        elementParticleAcc = 0;
        if (physics.ballElement === 'fire') {
          particles.emitFireTrail(physics.pos);
        } else {
          particles.emitElectricTrail(physics.pos);
        }
      }
    }
    if (physics.grounded && physics.surfaceType === 'sand' && physics.rollSoundSpeed > 0.8) {
      sandParticleAcc += realDt * timeScale;
      if (sandParticleAcc > 0.06) {
        sandParticleAcc = 0;
        particles.emitSand(physics.pos);
      }
    }
  } else if (physics.state === 'ready' && physics.ballElement === 'fire') {
    // Keep gentle embers flickering while stationary between fire strokes
    elementParticleAcc += realDt;
    if (elementParticleAcc > 0.09) {
      elementParticleAcc = 0;
      particles.emitFireTrail(physics.pos);
    }
  }

  // Update ball trail line geometry
  if (ballTrailPts.length >= 2) {
    ballTrailLine.visible = true;
    for (let i = 0; i < BALL_TRAIL_LEN; i++) {
      const pt = ballTrailPts[Math.min(i, ballTrailPts.length - 1)];
      ballTrailPos[i * 3] = pt.x;
      ballTrailPos[i * 3 + 1] = pt.y;
      ballTrailPos[i * 3 + 2] = pt.z;
    }
    ballTrailGeo.attributes.position.needsUpdate = true;
  } else {
    ballTrailLine.visible = false;
  }

  // 3. Animate diorama (water, boost chevrons, windmill/gates/turnstile, falling wreckage, flag), clouds & weather
  currentDiorama?.update(physics.courseTime, realTime, physics.pos, realDt);
  currentDiorama?.syncPirates(physics.pirates, realTime, realDt);
  clouds.userData.update(realTime);
  skyDome.material.uniforms.uTime.value = realTime;

  const weatherPlaying =
    mode === 'playing' &&
    !isPaused &&
    !isParOrDieOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    holesModal.classList.contains('hidden');
  weatherSys.update(realDt, realTime, { isPlaying: weatherPlaying });

  // Sync lightning flash to sky dome, lights, and screen overlay
  const flash = weatherSys.flashIntensity;
  skyDome.material.uniforms.uFlash.value = flash;
  lighting.sun.intensity = lighting.baseSunIntensity + flash * 2.4;
  lighting.hemi.intensity = lighting.baseHemiIntensity + flash * 1.3;
  lightningFlashEl.style.opacity = (flash * 0.42).toFixed(3);

  // Advance Hole 17 Cinematic Lightning Intro Cutscene
  if (
    lightningIntroTimer > 0 &&
    mode === 'playing' &&
    !isPaused &&
    !isParOrDieOpen &&
    !isInstructionsOpen &&
    holesModal.classList.contains('hidden')
  ) {
    lightningIntroTimer = Math.max(0, lightningIntroTimer - realDt);
    if (lightningIntroTimer <= LIGHTNING_INTRO_RETURN_TIME && !lightningIntroReturning) {
      lightningIntroReturning = true;
      resetCameraToHole(currentCourse, false);
    }
    if (lightningIntroTimer <= 0) {
      if (!isParOrDieOpen && !isInstructionsOpen && !isUnlockModalOpen && !lightningRestartPending) {
        swipe.enabled = true;
      }
      updateBottomHint();
      updateSpecialHud();
    }
  }

  particles.update(realDt * timeScale);
  swipe.update(
    realTime,
    physics.pos,
    physics.state === 'ready' && !lightningRestartPending && lightningIntroTimer <= 0,
    currentCourse.cup
  );
  syncWindCompassToCamera();

  // 4. Smooth Camera Controller (Title orbit, Lightning Intro Pan, Gameplay tracking, Slow-Mo cinematic zoom)
  if (mode === 'title') {
    camState.targetYaw = realTime * 0.22;
    camState.targetPitch = 0.62;
    camState.targetDistance = 14.5 * portraitDistanceScale();
    camState.targetLook.set(0, 0.2, 0);
  } else if (lightningIntroTimer > LIGHTNING_INTRO_RETURN_TIME && currentCourse.weather?.lightningSpot) {
    // Pan around the course flank to clearly frame the sky bolt & strike spot on the upper bastion!
    const spot = currentCourse.weather.lightningSpot;
    const elapsed = LIGHTNING_INTRO_DURATION - lightningIntroTimer;
    const panT = Math.min(1, elapsed / 1.7);
    const smoothPan = panT * panT * (3 - 2 * panT);
    const orbitT = Math.max(0, Math.min(1, (elapsed - 1.7) / (LIGHTNING_INTRO_DURATION - LIGHTNING_INTRO_RETURN_TIME - 1.7)));
    const startYaw = currentCourse.camera.yaw;
    const flankYaw = 1.18;
    const settleYaw = 0.52;

    camState.targetYaw =
      elapsed <= 1.7
        ? startYaw + (flankYaw - startYaw) * smoothPan
        : flankYaw + (settleYaw - flankYaw) * orbitT;
    camState.targetPitch = 0.58 + (0.40 - 0.58) * smoothPan;
    camState.targetDistance = (15.5 + (11.6 - 15.5) * smoothPan) * portraitDistanceScale();
    camState.targetLook.set(
      currentCourse.tee.x + (spot.x - currentCourse.tee.x) * smoothPan,
      currentCourse.tee.y + 0.2 + (spot.y + 0.85 - (currentCourse.tee.y + 0.2)) * smoothPan,
      currentCourse.tee.z + (spot.z - currentCourse.tee.z) * smoothPan
    );
  } else if (physics.isSlowMo) {
    // Dramatic low-angle zoom between ball and cup!
    camState.targetLook.set(
      (physics.pos.x + currentCourse.cup.x) * 0.5,
      currentCourse.cup.y + 0.15,
      (physics.pos.z + currentCourse.cup.z) * 0.5
    );
  } else if (physics.state === 'moving' || physics.state === 'thrown') {
    camState.targetLook.lerp(
      new THREE.Vector3(physics.pos.x, Math.max(0, physics.pos.y), physics.pos.z),
      Math.min(1, realDt * 4.5)
    );
  } else if (physics.state === 'ready') {
    // Frame ball + gentle lead toward the cup so sightline is crystal clear
    const leadX = physics.pos.x * 0.72 + currentCourse.cup.x * 0.28;
    const leadZ = physics.pos.z * 0.72 + currentCourse.cup.z * 0.28;
    camState.targetLook.lerp(
      new THREE.Vector3(leadX, Math.max(0, physics.pos.y) + 0.1, leadZ),
      Math.min(1, realDt * 3.5)
    );
  }

  const damp = 1 - Math.exp(-7.5 * realDt);
  camState.yaw += (camState.targetYaw - camState.yaw) * damp;
  const effPitch = physics.isSlowMo ? Math.min(camState.targetPitch, 0.48) : camState.targetPitch;
  const effDist = physics.isSlowMo ? Math.min(camState.targetDistance, 7.6) : camState.targetDistance;
  camState.pitch += (effPitch - camState.pitch) * damp;
  camState.distance += (effDist - camState.distance) * damp;
  camState.currentLook.lerp(camState.targetLook, damp);

  // Subtle camera impact shake
  let sx = 0;
  let sy = 0;
  if (shakeIntensity > 0.002) {
    sx = (Math.random() - 0.5) * shakeIntensity;
    sy = (Math.random() - 0.5) * shakeIntensity;
    shakeIntensity *= Math.exp(-14 * realDt);
  }

  const horiz = Math.cos(camState.pitch) * camState.distance;
  camera.position.set(
    camState.currentLook.x + Math.sin(camState.yaw) * horiz + sx,
    camState.currentLook.y + Math.sin(camState.pitch) * camState.distance + sy,
    camState.currentLook.z + Math.cos(camState.yaw) * horiz
  );
  camera.lookAt(camState.currentLook);

  renderer.render(scene, camera);
}

requestAnimationFrame(animate);

// Expose clean debug/test hook for verification
window.__fingerGolf = {
  getState: () => ({
    mode,
    totalHoles: COURSES.length,
    totalPar: TOTAL_PAR,
    holeId: currentCourse.id,
    holeName: currentCourse.name,
    par: currentCourse.par,
    strokes: strokesThisHole,
    ballState: physics.state,
    ballPos: { x: physics.pos.x, y: physics.pos.y, z: physics.pos.z },
    teePos: currentCourse.tee,
    cupPos: currentCourse.cup,
    cupRevealed: physics.cupRevealed,
    cupSealed: physics.cupSealed,
    ballElement: physics.ballElement,
    openGates: Array.from(physics.openGates),
    activatedNodes: Array.from(physics.activatedNodes),
    frozenMovers: Array.from(physics.frozenMovers),
    crystalState: physics.crystalState,
    bellProgress: physics.bellProgress,
    collectedGems: Array.from(physics.collectedGems),
    totalGems: currentCourse.gems?.length || 0,
    slowMo: physics.isSlowMo,
    specialBalls: { ...specialBalls },
    armedBall,
    activeBallType: physics.activeBallType,
    isUnlockModalOpen,
    destroyedBumpers: Array.from(physics.destroyedBumpers),
    destroyedMovers: Array.from(physics.destroyedMovers),
    weather: weatherSys.getState(),
    maxUnlockedHoleIdx: getMaxUnlockedHoleIdx(),
  }),
  loadHole: (idx) => startPlaying(idx, { allowLocked: true }),
  armBall: (type) => armSpecialBall(type),
  setCurveSpin: (val) => {
    curveSlider.value = String(val);
    updateCurveReadout();
  },
  strikeDirect: (vx, vz, spinY = null, ballType = null) => {
    if (mode !== 'playing') startPlaying(currentHoleIdx);
    const effType = ballType || armedBall || 'standard';
    const effSpin = spinY !== null ? spinY : effType === 'curve' ? swipe.getActiveSpinY() : 0;
    if (!physics.strike(vx, vz, effSpin, 0, strokesThisHole + 1, effType)) return;
    if (effType === 'curve' || effType === 'cannon' || effType === 'magic') {
      specialBalls[effType] = 'active';
      isInventoryOpen = false;
    }
    strokesThisHole += 1;
    updateHud();
    updateSpecialHud();
  },
};
