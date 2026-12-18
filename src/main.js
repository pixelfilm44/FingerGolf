import * as THREE from 'three';
import { REALMS, DUNGEON_KEY_DEFS, STEAMPUNK_ZONES } from './courses.js';
import {
  createMaterialLibrary,
  createSkyDome,
  createFloatingClouds,
  setupLighting,
  applyAtmosphere,
  createSteampunkEnvMap,
  createDungeonEnvMap,
  CLOTH_SHADER_UNIFORMS,
} from './proceduralArt.js';
import { buildCourseDiorama } from './courseBuilder.js';
import { GolfPhysics, BALL_RADIUS, queryGround, updateDualPhysics, evalShipSwell } from './physics.js';
import { SwipeController } from './swipeController.js';
import { ProceduralAudio } from './audio.js';
import { ParticleSystem } from './particles.js';
import { WeatherSystem } from './weather.js';
import { planPirateShot, getPirateTaunt, PIRATE_NAME } from './pirateAI.js';
import {
  initAnalytics,
  trackGameStarted,
  trackHoleStarted,
  trackHoleCompleted,
  trackHoleRestarted,
  trackRoundCompleted,
  trackGameShared,
  trackInstallPromptOpened,
  trackAppInstalled,
  getAnalyticsSessionStats,
} from './analytics.js';

/**
 * Finger Golf — Main Application & 3D Game Loop
 */

const REALM_PREF_KEY = 'finger_golf_active_realm_v1';
let activeRealmId = (() => {
  try {
    const saved = localStorage.getItem(REALM_PREF_KEY);
    return saved === 'steampunk' || saved === 'mountain' ? saved : 'pirate';
  } catch {
    return 'pirate';
  }
})();
let activeRealm = REALMS[activeRealmId];
let COURSES = activeRealm.courses;
let TOTAL_PAR = activeRealm.totalPar;
let STORAGE_KEY = activeRealm.storageKey;
const DEV_VS_UNLOCK = new URLSearchParams(window.location.search).get('vs') === '1';
const DEV_UNLOCK_ALL = new URLSearchParams(window.location.search).get('unlock') === '1';

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        bestRound: null,
        bestHoles: {},
        maxUnlockedHoleIdx: 0,
        vsUnlocked: false,
        pirateWarned: false,
        collectedKeys: [],
        unlockedDoors: [],
        ...parsed,
      };
    }
  } catch {
    // ignore
  }
  return {
    bestRound: null,
    bestHoles: {},
    maxUnlockedHoleIdx: 0,
    vsUnlocked: false,
    pirateWarned: false,
    collectedKeys: [],
    unlockedDoors: [],
  };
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
const appEl = document.getElementById('app');
const canvas = document.getElementById('game-canvas');
const hud = document.getElementById('hud');
const btnRestart = document.getElementById('btn-restart');
const slowMoVignette = document.getElementById('slowmo-vignette');
const turnVignette = document.getElementById('turn-vignette');
const lightningFlashEl = document.getElementById('lightning-flash');
const vsTurnBanner = document.getElementById('vs-turn-banner');
const vsTurnBannerTitle = document.getElementById('vs-turn-banner-title');
const vsTurnBannerSub = document.getElementById('vs-turn-banner-sub');
const hudHoleNum = document.getElementById('hud-hole-num');
const hudHoleName = document.getElementById('hud-hole-name');
const hudPar = document.getElementById('hud-par');
const hudParBadge = document.getElementById('hud-par-badge');
const hudTotal = document.getElementById('hud-total');
const hudStrokePill = document.getElementById('hud-stroke-pill');
const hudStrokes = document.getElementById('hud-strokes');
const hudVsPill = document.getElementById('hud-vs-pill');
const vsSidePlayer = document.getElementById('vs-side-player');
const vsSidePlayerLabel = document.getElementById('vs-side-player-label');
const vsSidePirate = document.getElementById('vs-side-pirate');
const vsPlayerHoleEl = document.getElementById('vs-player-hole');
const vsPlayerTotalEl = document.getElementById('vs-player-total');
const vsPirateHoleEl = document.getElementById('vs-pirate-hole');
const vsPirateTotalEl = document.getElementById('vs-pirate-total');
const vsTurnTagEl = document.getElementById('vs-turn-tag');

const toastEl = document.getElementById('toast');
const powerMeter = document.getElementById('power-meter');
const powerTier = document.getElementById('power-tier');
const powerPct = document.getElementById('power-pct');
const powerFill = document.getElementById('power-fill');
const bottomHint = document.getElementById('bottom-hint');
const hintText = document.getElementById('hint-text');

const titleScreen = document.getElementById('title-screen');
const btnContinue = document.getElementById('btn-continue');
const btnContinueLabel = document.getElementById('btn-continue-label');
const btnPlay = document.getElementById('btn-play');
const btnPlayLabel = document.getElementById('btn-play-label');
const btnLocalVs = document.getElementById('btn-local-vs');
const btnOtherOptions = document.getElementById('btn-other-options');
const otherOptionsDrawer = document.getElementById('other-options-drawer');
const btnNewRound = document.getElementById('btn-new-round');
const btnNewRoundIconLead = document.getElementById('btn-new-round-icon-lead');
let isOtherOptionsOpen = false;
const btnVsMode = document.getElementById('btn-vs-mode');
const vsModeBtnTitle = document.getElementById('vs-mode-btn-title');
const vsModeBtnSub = document.getElementById('vs-mode-btn-sub');
const bestScoreBanner = document.getElementById('best-score-banner');
const bestScoreText = document.getElementById('best-score-text');
const holeCompleteScreen = document.getElementById('hole-complete');
const holeCompleteCard = document.getElementById('hole-complete-card');
const completeKicker = document.getElementById('complete-kicker');
const completeVerdict = document.getElementById('complete-verdict');
const completeSubcopy = document.getElementById('complete-subcopy');
const completeSoloStats = document.getElementById('complete-solo-stats');
const completeVsStats = document.getElementById('complete-vs-stats');
const completeStrokes = document.getElementById('complete-strokes');
const completePar = document.getElementById('complete-par');
const completeTotal = document.getElementById('complete-total');
const completeVsPlayerLabel = document.getElementById('complete-vs-player-label');
const completeVsYou = document.getElementById('complete-vs-you');
const completeVsYouTot = document.getElementById('complete-vs-you-tot');
const completeVsPar = document.getElementById('complete-vs-par');
const completeVsCap = document.getElementById('complete-vs-cap');
const completeVsPirate = document.getElementById('complete-vs-pirate');
const completeVsPirateTot = document.getElementById('complete-vs-pirate-tot');
const btnNextHole = document.getElementById('btn-next-hole');
const btnReplayHole = document.getElementById('btn-replay-hole');
const btnShareHole = document.getElementById('btn-share-hole');

const holesModal = document.getElementById('holes-modal');
const holeGrid = document.getElementById('hole-grid');
const scPar = document.getElementById('sc-par');
const scTotal = document.getElementById('sc-total');

const roundCompleteScreen = document.getElementById('round-complete');
const roundKicker = document.getElementById('round-kicker');
const roundTitle = document.getElementById('round-title');
const vsUnlockBanner = document.getElementById('vs-unlock-banner');
const btnRoundVsMode = document.getElementById('btn-round-vs-mode');
const roundStat1Label = document.getElementById('round-stat-1-label');
const roundStat2Label = document.getElementById('round-stat-2-label');
const roundStat3Label = document.getElementById('round-stat-3-label');
const roundStrokes = document.getElementById('round-strokes');
const roundVsPar = document.getElementById('round-vspar');
const roundBest = document.getElementById('round-best');
const roundBreakdown = document.getElementById('round-breakdown');
const btnRoundMenu = document.getElementById('btn-round-menu');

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
const btnBallLight = document.getElementById('btn-ball-light');
const statusBallLight = document.getElementById('status-ball-light');

const titleEyebrow = document.getElementById('title-eyebrow');
const btnRealmPirate = document.getElementById('btn-realm-pirate');
const btnRealmSteampunk = document.getElementById('btn-realm-steampunk');
const btnRealmMountain = document.getElementById('btn-realm-mountain');
const hudKeysEl = document.getElementById('hud-keys');
const hudClockProgressEl = document.getElementById('hud-clock-progress');
const hudClockCountEl = document.getElementById('hud-clock-count');
const hudClockTimeEl = document.getElementById('hud-clock-time');
const hudClockHourEl = document.getElementById('hud-clock-hour');
const hudClockMinEl = document.getElementById('hud-clock-min');
const clockSchematicModal = document.getElementById('clock-schematic-modal');
const clockSchematicTitle = document.getElementById('clock-schematic-title');
const clockSchematicList = document.getElementById('clock-schematic-list');
const btnCloseClockSchematic = document.getElementById('btn-close-clock-schematic');
const vsModalSkull = document.getElementById('vs-modal-skull');
const vsModalKicker = document.getElementById('vs-modal-kicker');
const vsModeTitle = document.getElementById('vs-mode-title');
const vsModalRuleHit = document.getElementById('vs-modal-rule-hit');
const vsSideRivalLabel = document.getElementById('vs-side-rival-label');
const completeVsRivalLabel = document.getElementById('complete-vs-rival-label');
const holesModalKicker = document.getElementById('holes-modal-kicker');
const holesModalTitle = document.getElementById('holes-modal-title');
const btnResetRound = document.getElementById('btn-reset-round');
const vsUnlockCopy = document.getElementById('vs-unlock-copy');

const parOrDieModal = document.getElementById('par-or-die-modal');
const btnParOrDieOk = document.getElementById('btn-par-or-die-ok');
const vsModeModal = document.getElementById('vs-mode-modal');
const btnVsModeOk = document.getElementById('btn-vs-mode-ok');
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
let steampunkEnvMap = null;
let dungeonEnvMap = null;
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

// Radiant golden lantern aura & PointLight for the Light Ball (exposes invisible walls!)
const lightBallAuraGroup = new THREE.Group();
const lightBallHalo = new THREE.Mesh(
  new THREE.SphereGeometry(BALL_RADIUS * 1.65, 16, 12),
  new THREE.MeshBasicMaterial({
    color: '#fef08a',
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  })
);
const lightBallRing = new THREE.Mesh(
  new THREE.TorusGeometry(BALL_RADIUS * 1.48, 0.02, 8, 24),
  new THREE.MeshBasicMaterial({
    color: '#fbbf24',
    transparent: true,
    opacity: 0.85,
  })
);
lightBallRing.rotation.x = Math.PI / 2;
const lightBallPointLight = new THREE.PointLight('#fde047', 3.4, 14.0, 1.5);
lightBallAuraGroup.add(lightBallHalo, lightBallRing, lightBallPointLight);
lightBallAuraGroup.visible = false;
scene.add(lightBallAuraGroup);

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

// Captain Blackputt's 3D Pirate Ball, Beacon Ring, Shadow, Trail & Aim Telegraph (VS Mode)
const pirateBallMesh = new THREE.Mesh(
  new THREE.SphereGeometry(BALL_RADIUS, 28, 22),
  mats.pirateBall
);
pirateBallMesh.castShadow = true;
pirateBallMesh.receiveShadow = true;
pirateBallMesh.visible = false;
scene.add(pirateBallMesh);

const pirateBeaconMat = new THREE.MeshBasicMaterial({
  color: '#f87171',
  transparent: true,
  opacity: 0.72,
  side: THREE.DoubleSide,
});
const pirateBeaconRing = new THREE.Mesh(
  new THREE.RingGeometry(BALL_RADIUS * 1.18, BALL_RADIUS * 1.56, 28),
  pirateBeaconMat
);
pirateBeaconRing.rotation.x = -Math.PI / 2;
pirateBeaconRing.visible = false;
scene.add(pirateBeaconRing);

const playerBeaconMat = new THREE.MeshBasicMaterial({
  color: '#10b981',
  transparent: true,
  opacity: 0.78,
  side: THREE.DoubleSide,
});
const playerBeaconRing = new THREE.Mesh(
  new THREE.RingGeometry(BALL_RADIUS * 1.18, BALL_RADIUS * 1.56, 28),
  playerBeaconMat
);
playerBeaconRing.rotation.x = -Math.PI / 2;
playerBeaconRing.visible = false;
scene.add(playerBeaconRing);

const pirateBlobShadow = new THREE.Mesh(
  new THREE.PlaneGeometry(BALL_RADIUS * 3.1, BALL_RADIUS * 3.1),
  new THREE.MeshBasicMaterial({
    map: mats.shadowTex,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  })
);
pirateBlobShadow.rotation.x = -Math.PI / 2;
pirateBlobShadow.visible = false;
scene.add(pirateBlobShadow);

const pirateTrailPts = [];
const pirateTrailGeo = new THREE.BufferGeometry();
const pirateTrailPos = new Float32Array(BALL_TRAIL_LEN * 3);
pirateTrailGeo.setAttribute('position', new THREE.BufferAttribute(pirateTrailPos, 3));
const pirateTrailMat = new THREE.LineBasicMaterial({
  color: '#fb7185',
  transparent: true,
  opacity: 0.78,
});
const pirateTrailLine = new THREE.Line(pirateTrailGeo, pirateTrailMat);
pirateTrailLine.frustumCulled = false;
pirateTrailLine.visible = false;
scene.add(pirateTrailLine);

// Pirate Aim Telegraph (visible ~0.65s before Captain Blackputt strikes)
const pirateAimGroup = new THREE.Group();
pirateAimGroup.visible = false;
const pirateAimLineMat = new THREE.MeshBasicMaterial({
  color: '#fbbf24',
  transparent: true,
  opacity: 0.85,
});
const pirateAimLineMesh = new THREE.Mesh(
  new THREE.PlaneGeometry(0.11, 1.0),
  pirateAimLineMat
);
pirateAimLineMesh.rotation.x = -Math.PI / 2;
pirateAimLineMesh.position.y = 0.04;
pirateAimGroup.add(pirateAimLineMesh);

const pirateAimArrowMesh = new THREE.Mesh(
  new THREE.ConeGeometry(0.18, 0.42, 12),
  pirateAimLineMat
);
pirateAimArrowMesh.rotation.x = Math.PI / 2;
pirateAimArrowMesh.position.y = 0.08;
pirateAimGroup.add(pirateAimArrowMesh);
scene.add(pirateAimGroup);

// ============================================================
// GAME STATE & CAMERA RIG
// ============================================================
let saveData = loadSave();
let mode = 'title'; // 'title' | 'playing' | 'holeComplete' | 'roundComplete'
let gameMode = 'solo'; // 'solo' | 'vs'
let vsOpponent = 'ai'; // 'ai' | 'local'
let isVsModalOpen = false;
let vsTurn = 'player'; // 'player' | 'pirate'
let vsPhase = 'playerAim'; // 'playerAim' | 'shotInFlight' | 'pirateThink' | 'pirateTelegraph' | 'holeDone'
let vsPirateStrokesThisHole = 0;
let vsPlayerDone = false;
let vsPirateDone = false;
let vsPlayerScores = new Array(COURSES.length).fill(null);
let vsPirateScores = new Array(COURSES.length).fill(null);
let pirateSpecialBalls = {
  curve: 'locked',
  cannon: 'locked',
  magic: 'locked',
  wing: 'locked',
  light: 'locked',
};
let pirateArmedBall = null;
let turnBannerTimer = null;
let pirateOpenedChestsByHole = {};
let piratePlan = null;
let piratePhaseTimer = 0;
let vsBallHitThisShot = false;
let vsHoleCompleteTimeout = null;
let vsLastHoleWinner = 'player'; // honors for next hole tee-off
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
  light: 'locked',  // 'locked' | 'ready' | 'active' | 'used'
};
const BALL_DISPLAY_NAMES = {
  curve: 'Curve Ball',
  cannon: 'Cannon Ball',
  magic: 'Magic Ball',
  wing: 'Wing Ball',
  light: 'Light Ball',
};
let openedChestsByHole = {}; // holeId -> Set<number>
let collectedDungeonKeys = new Set(Array.isArray(saveData.collectedKeys) ? saveData.collectedKeys : []);
let unlockedDungeonDoors = new Set(Array.isArray(saveData.unlockedDoors) ? saveData.unlockedDoors : []);

let holeClockPartStarted = false;
let zoneOnlineToastTimer = null;
let clockFinalePan = null;

function getActiveClockParts() {
  if (!currentCourse || currentCourse.theme !== 'steampunk') return 0;
  const base = Math.max(0, (currentCourse.id || 1) - 1);
  return Math.min(18, base + (holeClockPartStarted ? 1 : 0));
}

function getClockTimeForParts(activeCount) {
  if (activeCount >= 18) return { hours: 12, mins: 0, label: '12:00' };
  if (activeCount === 17) return { hours: 11, mins: 59, label: '11:59' };
  const totalMins = Math.round(360 + (Math.max(0, Math.min(16, activeCount)) / 16) * 339);
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return { hours, mins, label: `${hours}:${String(mins).padStart(2, '0')}` };
}

function updateClockProgressHud(justActivated = false) {
  if (!hudClockProgressEl) return;
  if (activeRealmId !== 'steampunk') {
    hudClockProgressEl.classList.add('hidden');
    return;
  }
  hudClockProgressEl.classList.remove('hidden');
  const activeCount = getActiveClockParts();
  const timeInfo = getClockTimeForParts(activeCount);
  if (hudClockCountEl) hudClockCountEl.textContent = `${activeCount}/18`;
  if (hudClockTimeEl) hudClockTimeEl.textContent = timeInfo.label;

  if (hudClockHourEl) {
    const hourDeg = ((timeInfo.hours % 12) + timeInfo.mins / 60) * 30;
    hudClockHourEl.style.transform = `rotate(${hourDeg}deg)`;
  }
  if (hudClockMinEl) {
    const minDeg = timeInfo.mins * 6;
    hudClockMinEl.style.transform = `rotate(${minDeg}deg)`;
  }

  const currentZoneId = currentCourse?.grandfatherClock?.zone;
  hudClockProgressEl.querySelectorAll('.clock-arc').forEach((arc) => {
    const zIdx = Number(arc.dataset.zone);
    const zDef = STEAMPUNK_ZONES.find((z) => z.index === zIdx);
    const isLit = Boolean(zDef && activeCount >= zDef.milestoneHole);
    const isCurrent = Boolean(zDef && zDef.id === currentZoneId && !isLit);
    arc.classList.toggle('lit', isLit);
    arc.classList.toggle('active', isCurrent);
  });

  if (justActivated) {
    hudClockProgressEl.classList.remove('pulse-gold');
    void hudClockProgressEl.offsetWidth;
    hudClockProgressEl.classList.add('pulse-gold');
  }
}

function isClockSchematicOpen() {
  return Boolean(clockSchematicModal && !clockSchematicModal.classList.contains('hidden'));
}

function openClockSchematicModal() {
  if (!clockSchematicModal || activeRealmId !== 'steampunk') return;
  const activeCount = getActiveClockParts();
  const timeInfo = getClockTimeForParts(activeCount);
  if (clockSchematicTitle) {
    clockSchematicTitle.textContent = `The Grand Chronometer · ${activeCount}/18 Online · ${timeInfo.label}`;
  }
  if (clockSchematicList) {
    const courses = REALMS.steampunk.courses;
    const currentId = currentCourse?.id || 1;
    clockSchematicList.innerHTML = STEAMPUNK_ZONES.map((z) => {
      const zoneOnline = activeCount >= z.milestoneHole;
      const zoneCurrent = z.holes.includes(currentId) && !zoneOnline;
      const cardCls = zoneOnline ? 'zone-lit' : zoneCurrent ? 'zone-current' : '';
      const statusText = zoneOnline ? 'ONLINE' : zoneCurrent ? 'ACTIVE' : 'DORMANT';
      const rows = z.holes
        .map((hid) => {
          const c = courses.find((hc) => hc.id === hid);
          const partName = c?.grandfatherClock?.clockPart?.name || `Floor ${hid}`;
          const partOnline = activeCount >= hid;
          const partCurrent = hid === currentId && !partOnline;
          const rowCls = partOnline ? 'part-online' : partCurrent ? 'part-current' : '';
          const icon = partOnline ? '✅' : partCurrent ? '⚙️' : '🔒';
          return `<div class="clock-part-row ${rowCls}"><span>${hid}. ${partName}</span><span>${icon}</span></div>`;
        })
        .join('');
      return `
        <div class="clock-zone-card ${cardCls}">
          <div class="clock-zone-head">
            <span>Z${z.index} · ${z.name}</span>
            <span class="clock-zone-status">${statusText}</span>
          </div>
          ${rows}
        </div>
      `;
    }).join('');
  }
  swipe.cancelAim();
  swipe.enabled = false;
  holesModal?.classList.add('hidden');
  clockSchematicModal.classList.remove('hidden');
  syncPanningHudState();
}

function closeClockSchematicModal() {
  if (!clockSchematicModal) return;
  clockSchematicModal.classList.add('hidden');
  if (
    mode === 'playing' &&
    !isPaused &&
    !isParOrDieOpen &&
    !isVsModalOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    holesModal.classList.contains('hidden') &&
    lightningIntroTimer <= 0 &&
    isHumanTurn()
  ) {
    swipe.enabled = true;
  }
  syncPanningHudState();
}

function activateCurrentClockPart(opts = {}) {
  if (!currentCourse || currentCourse.theme !== 'steampunk' || holeClockPartStarted) return false;
  holeClockPartStarted = true;
  const count = getActiveClockParts();
  const part = currentCourse.grandfatherClock?.clockPart;
  currentDiorama?.setClockActivation?.(count, { justActivated: true });
  audio.setClockActivation(count);
  if (count >= 18) {
    audio.playClockGrandFinale();
  } else {
    audio.playClockPartStart(count);
  }
  updateClockProgressHud(true);

  if (!opts.silentToast) {
    if (count >= 18) {
      showToast('🕰️ 18/18 — THE GRAND CHRONOMETER IS ALIVE!', 3400, 'gold');
    } else if (part?.name) {
      showToast(`⚙️ ${part.name} Started! (${count}/18)`, 2500, 'gold');
    }
  }

  const milestoneZone = STEAMPUNK_ZONES.find((z) => z.milestoneHole === count && count < 18);
  if (milestoneZone) {
    clearTimeout(zoneOnlineToastTimer);
    zoneOnlineToastTimer = setTimeout(() => {
      if (mode !== 'playing' || currentCourse?.theme !== 'steampunk') return;
      audio.playClockZoneOnline(milestoneZone.index);
      if (!opts.suppressZoneToast) {
        showToast(milestoneZone.onlineMessage, 3200, 'gold');
      }
    }, 900);
  }
  return true;
}

function updateKeyRingHud() {
  if (!hudKeysEl) return;
  if (activeRealmId !== 'mountain' || collectedDungeonKeys.size === 0) {
    hudKeysEl.classList.add('hidden');
    hudKeysEl.innerHTML = '';
    return;
  }
  const chips = [];
  for (const keyId of collectedDungeonKeys) {
    const def = DUNGEON_KEY_DEFS?.[keyId];
    if (!def || def.crossHole === false) continue;
    chips.push(
      `<span class="key-chip" style="--key-color:${def.color}" title="${def.name} (Unlocks Hole ${def.usedOnHole})">🗝️ ${def.shortName}</span>`
    );
  }
  if (chips.length === 0) {
    hudKeysEl.classList.add('hidden');
    hudKeysEl.innerHTML = '';
    return;
  }
  hudKeysEl.innerHTML = chips.join('');
  hudKeysEl.classList.remove('hidden');
}

function syncDungeonProgressToSave() {
  saveData.collectedKeys = Array.from(collectedDungeonKeys);
  saveData.unlockedDoors = Array.from(unlockedDungeonDoors);
  writeSave(saveData);
}
let uncommittedHoleLoot = {
  holeId: null,
  chestIndices: new Set(),
  prevBallStates: {},
};
let uncommittedPirateHoleLoot = {
  holeId: null,
  chestIndices: new Set(),
  prevBallStates: {},
};
let lastLostLootItems = [];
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
const LIGHT_BALL_DURATION = 60.0;
let lightBallTimeRemaining = 0;
let lightBallFadeToastShown = false;
let pirateLightBallTimeRemaining = 0;
let pirateLightBallFadeToastShown = false;
let hasShownCannonSwitchWallMsg = false;
let lightningRestartPending = false;
let lightningRestartTimer = null;
let lightningIntroTimer = 0;
let lightningIntroReturning = false;
let holeIntroPan = null;
let isUserPanning = false;
let isHudHiddenForPan = false;
let fallenObstacleIndices = new Set();
let sinkChuteAnim = null;
let arrivalChuteAnim = null;
let pendingPlayerShortcut = false;
let pendingPirateShortcut = false;
let holeStartedOnShortcut = false;
let holeCompleteTimer = null;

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
  clockFinalePan = null;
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

function maybeWarnPirateThreat() {
  if (mode !== 'playing' || saveData.pirateWarned) return;
  saveData.pirateWarned = true;
  writeSave(saveData);
  const msg =
    currentCourse?.theme === 'steampunk'
      ? '⚙️ Quick! Shoot before the Wind-Up Tick-Bot grabs your ball!'
      : '🏴‍☠️ Quick! Shoot before the pirate grabs your ball!';
  showToast(msg, 3400, 'danger');
}

function isLocalVs() {
  return gameMode === 'vs' && vsOpponent === 'local';
}

function isHumanTurn() {
  if (gameMode !== 'vs') return true;
  if (vsPhase !== 'playerAim') return false;
  return vsTurn === 'player' || vsOpponent === 'local';
}

function getActiveHumanPhysics() {
  return isLocalVs() && vsTurn === 'pirate' ? piratePhysics : physics;
}

function getActiveSpecialBalls() {
  return isLocalVs() && vsTurn === 'pirate' ? pirateSpecialBalls : specialBalls;
}

function getActiveArmedBall() {
  return isLocalVs() && vsTurn === 'pirate' ? pirateArmedBall : armedBall;
}

function setActiveArmedBall(val) {
  if (isLocalVs() && vsTurn === 'pirate') {
    pirateArmedBall = val;
  } else {
    armedBall = val;
  }
}

function hideTurnBanner() {
  clearTimeout(turnBannerTimer);
  turnBannerTimer = null;
  vsTurnBanner?.classList.add('hidden');
}

function showTurnBanner(turn, customSub = null) {
  if (!vsTurnBanner || gameMode !== 'vs' || mode !== 'playing' || vsPhase === 'holeDone') return;
  if (isPaused || isVsModalOpen || isInstructionsOpen || isUnlockModalOpen) return;
  const isP1 = turn === 'player';
  vsTurnBanner.classList.remove('turn-p1', 'turn-p2', 'hidden');
  vsTurnBanner.classList.add(isP1 ? 'turn-p1' : 'turn-p2');
  // Restart pop-in animation cleanly
  vsTurnBanner.style.animation = 'none';
  void vsTurnBanner.offsetWidth;
  vsTurnBanner.style.animation = '';

  if (isLocalVs()) {
    if (vsTurnBannerTitle) {
      vsTurnBannerTitle.textContent = isP1 ? "PLAYER 1'S TURN" : "PLAYER 2'S TURN";
    }
    if (vsTurnBannerSub) {
      vsTurnBannerSub.textContent =
        customSub || (isP1 ? 'EMERALD BALL · PULL BACK TO SHOOT' : 'CRIMSON BALL · PULL BACK TO SHOOT');
    }
  } else {
    if (vsTurnBannerTitle) {
      vsTurnBannerTitle.textContent = isP1 ? 'YOUR TURN' : `${activeRealm.rivalName.toUpperCase()}'S TURN`;
    }
    if (vsTurnBannerSub) {
      vsTurnBannerSub.textContent =
        customSub || (isP1 ? 'PULL BACK TO SHOOT' : 'WATCH OUT FOR BROADSIDE SHOTS!');
    }
  }

  clearTimeout(turnBannerTimer);
  turnBannerTimer = setTimeout(() => {
    vsTurnBanner?.classList.add('hidden');
  }, isLocalVs() ? 2400 : 1600);
}

function updateTurnVignette() {
  if (!turnVignette) return;
  const show =
    isLocalVs() &&
    mode === 'playing' &&
    vsPhase !== 'holeDone' &&
    !isPaused &&
    !isVsModalOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen;
  turnVignette.classList.toggle('hidden', !show);
  turnVignette.classList.toggle('turn-p1', show && vsTurn === 'player');
  turnVignette.classList.toggle('turn-p2', show && vsTurn === 'pirate');
}

function updateBottomHint() {
  bottomHint.classList.remove('turn-p1', 'turn-p2');
  if (mode !== 'playing' || isPaused || isParOrDieOpen || isVsModalOpen || isInstructionsOpen || swipe.isAiming) {
    bottomHint.classList.add('hidden');
    return;
  }
  if (lightningIntroTimer > 0) {
    hintText.textContent = 'Tap anywhere to skip';
    bottomHint.classList.remove('hidden');
    return;
  }
  if (isLocalVs()) {
    if (vsPhase === 'holeDone') {
      bottomHint.classList.add('hidden');
      return;
    }
    if (vsTurn === 'player') {
      bottomHint.classList.add('turn-p1');
      hintText.textContent = "🟢 Player 1's Turn • Pull back to shoot!";
    } else {
      bottomHint.classList.add('turn-p2');
      hintText.textContent = "🔴 Player 2's Turn • Pull back to shoot!";
    }
    bottomHint.classList.remove('hidden');
    return;
  }
  if (gameMode === 'vs' && vsTurn === 'pirate') {
    hintText.textContent = `${activeRealm.rivalIcon} ${activeRealm.rivalName} is lining up a shot...`;
    bottomHint.classList.remove('hidden');
    return;
  }
  if (gameMode === 'vs') {
    hintText.textContent = `Your turn • Pull back to shoot or bump ${activeRealm.rivalShort}!`;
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
      holesModal.classList.contains('hidden') &&
      !isClockSchematicOpen()
    ) {
      swipe.enabled = true;
    }
  });
}

function syncPanningHudState() {
  const modalBlocking =
    isPaused ||
    isParOrDieOpen ||
    isVsModalOpen ||
    isInstructionsOpen ||
    isUnlockModalOpen ||
    !holesModal.classList.contains('hidden') ||
    isClockSchematicOpen();
  const isAutoPanning =
    mode === 'playing' &&
    !modalBlocking &&
    (Boolean(holeIntroPan) || Boolean(clockFinalePan) || lightningIntroTimer > 0);
  const shouldHide = mode === 'playing' && !modalBlocking && (isUserPanning || isAutoPanning);
  if (shouldHide === isHudHiddenForPan) return;
  isHudHiddenForPan = shouldHide;
  appEl?.classList.toggle('is-panning', shouldHide);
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
          loadHole(currentHoleIdx, false, { isReplay: true });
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

function getPirateOpenedChestsForHole(holeId) {
  if (!pirateOpenedChestsByHole[holeId]) {
    pirateOpenedChestsByHole[holeId] = new Set();
  }
  return pirateOpenedChestsByHole[holeId];
}

function consumePirateActiveSpecialBalls() {
  for (const key of ['curve', 'cannon', 'magic', 'wing', 'light']) {
    if (pirateSpecialBalls[key] === 'active') {
      pirateSpecialBalls[key] = 'used';
      if (pirateArmedBall === key) {
        pirateArmedBall = null;
        if (isLocalVs() && vsTurn === 'pirate') {
          swipe.ballMode = 'standard';
        }
      }
    }
  }
}

function resetPirateVoyageLoot() {
  pirateSpecialBalls = { curve: 'locked', cannon: 'locked', magic: 'locked', wing: 'locked', light: 'locked' };
  pirateArmedBall = null;
  pirateOpenedChestsByHole = {};
  uncommittedPirateHoleLoot = { holeId: null, chestIndices: new Set(), prevBallStates: {} };
  pirateLightBallTimeRemaining = 0;
  pirateLightBallFadeToastShown = false;
  pendingPirateShortcut = false;
}

function commitCurrentHoleLoot() {
  uncommittedHoleLoot = { holeId: null, chestIndices: new Set(), prevBallStates: {} };
  lastLostLootItems = [];
}

function revertCurrentHoleLoot() {
  if (
    uncommittedHoleLoot.chestIndices.size === 0 &&
    Object.keys(uncommittedHoleLoot.prevBallStates).length === 0
  ) {
    return [];
  }
  if (uncommittedHoleLoot.holeId !== null) {
    const holeSet = getOpenedChestsForHole(uncommittedHoleLoot.holeId);
    for (const idx of uncommittedHoleLoot.chestIndices) {
      holeSet.delete(idx);
    }
  }
  const lostItems = Object.keys(uncommittedHoleLoot.prevBallStates);
  for (const [item, prevStatus] of Object.entries(uncommittedHoleLoot.prevBallStates)) {
    specialBalls[item] = prevStatus;
  }
  if (armedBall && !isSpecialBallAvailable(armedBall)) {
    armedBall = null;
    swipe.ballMode = 'standard';
  }
  if (specialBalls.light !== 'active') {
    lightBallTimeRemaining = 0;
    lightBallFadeToastShown = false;
    if (!(isLocalVs() && vsTurn === 'pirate')) {
      currentDiorama?.setLightBallActive(0);
    }
  }
  if (pendingUnlockModal && !isSpecialBallAvailable(pendingUnlockModal)) {
    pendingUnlockModal = null;
  }
  if (isUnlockModalOpen && activeUnlockItem && !isSpecialBallAvailable(activeUnlockItem)) {
    isUnlockModalOpen = false;
    activeUnlockItem = null;
    deferHoleCompleteForUnlock = false;
    unlockModal.classList.add('hidden');
  }
  uncommittedHoleLoot = { holeId: null, chestIndices: new Set(), prevBallStates: {} };
  updateSpecialHud();
  return lostItems;
}

function commitPirateHoleLoot() {
  uncommittedPirateHoleLoot = { holeId: null, chestIndices: new Set(), prevBallStates: {} };
}

function revertPirateHoleLoot() {
  if (uncommittedPirateHoleLoot.holeId !== null) {
    const holeSet = getPirateOpenedChestsForHole(uncommittedPirateHoleLoot.holeId);
    for (const idx of uncommittedPirateHoleLoot.chestIndices) {
      holeSet.delete(idx);
    }
  }
  for (const [item, prevStatus] of Object.entries(uncommittedPirateHoleLoot.prevBallStates)) {
    pirateSpecialBalls[item] = prevStatus;
  }
  if (
    pirateArmedBall &&
    pirateSpecialBalls[pirateArmedBall] !== 'ready' &&
    pirateSpecialBalls[pirateArmedBall] !== 'active'
  ) {
    pirateArmedBall = null;
    if (isLocalVs() && vsTurn === 'pirate') {
      swipe.ballMode = 'standard';
    }
  }
  if (pirateSpecialBalls.light !== 'active') {
    pirateLightBallTimeRemaining = 0;
    pirateLightBallFadeToastShown = false;
    if (isLocalVs() && vsTurn === 'pirate') {
      currentDiorama?.setLightBallActive(0);
    }
  }
  uncommittedPirateHoleLoot = { holeId: null, chestIndices: new Set(), prevBallStates: {} };
  if (isLocalVs()) updateSpecialHud();
}

function isAllHolesBeaten() {
  return COURSES.every((c) => {
    const best = saveData.bestHoles?.[c.id];
    return typeof best === 'number' && best <= c.par;
  });
}

function isVsUnlocked() {
  return Boolean(DEV_VS_UNLOCK || saveData.vsUnlocked || saveData.bestRound !== null || isAllHolesBeaten());
}

function computeVsTotals() {
  let playerTotal = 0;
  let pirateTotal = 0;
  for (let i = 0; i < COURSES.length; i++) {
    if (typeof vsPlayerScores[i] === 'number') playerTotal += vsPlayerScores[i];
    if (typeof vsPirateScores[i] === 'number') pirateTotal += vsPirateScores[i];
  }
  return { playerTotal, pirateTotal };
}

function resetVoyageLoot() {
  specialBalls = { curve: 'locked', cannon: 'locked', magic: 'locked', wing: 'locked', light: 'locked' };
  openedChestsByHole = {};
  collectedDungeonKeys = new Set();
  unlockedDungeonDoors = new Set();
  saveData.collectedKeys = [];
  saveData.unlockedDoors = [];
  writeSave(saveData);
  updateKeyRingHud();
  uncommittedHoleLoot = { holeId: null, chestIndices: new Set(), prevBallStates: {} };
  lastLostLootItems = [];
  pendingPlayerShortcut = false;
  holeStartedOnShortcut = false;
  armedBall = null;
  isInventoryOpen = false;
  pendingUnlockModal = null;
  isUnlockModalOpen = false;
  deferHoleCompleteForUnlock = false;
  activeUnlockItem = null;
  lightBallTimeRemaining = 0;
  lightBallFadeToastShown = false;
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
  const bag = getActiveSpecialBalls();
  return bag[type] === 'ready' || bag[type] === 'active';
}

function consumeActiveSpecialBalls() {
  for (const key of ['curve', 'cannon', 'magic', 'wing', 'light']) {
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
  const activeBalls = getActiveSpecialBalls();
  setActiveArmedBall(type);
  isInventoryOpen = false;
  swipe.ballMode = type || 'standard';

  if (type === 'curve') {
    if (Math.abs(Number(curveSlider.value)) < 10) {
      curveSlider.value = '60';
    }
    updateCurveReadout();
  }

  if (type === 'light' && activeBalls.light === 'ready') {
    // Equipping the Light Ball immediately activates its 60-second glow for this hole
    activeBalls.light = 'active';
    if (isLocalVs() && vsTurn === 'pirate') {
      pirateLightBallTimeRemaining = LIGHT_BALL_DURATION;
      pirateLightBallFadeToastShown = false;
    } else {
      lightBallTimeRemaining = LIGHT_BALL_DURATION;
      lightBallFadeToastShown = false;
    }
  }

  if (!silent) {
    audio.playBallEquip(type || 'standard');
  }
  updateSpecialHud();
  updateBottomHint();
}

function updateSpecialHud() {
  const showInventory =
    mode === 'playing' &&
    !isPaused &&
    !isParOrDieOpen &&
    !isVsModalOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    !swipe.isAiming &&
    !(gameMode === 'vs' && vsOpponent === 'ai' && vsTurn === 'pirate');
  ballInventory.classList.toggle('hidden', !showInventory);
  if (!showInventory) {
    isInventoryOpen = false;
  }
  ballInventoryDrawer.classList.toggle('hidden', !showInventory || !isInventoryOpen);

  const activeBalls = getActiveSpecialBalls();
  const curArmed = getActiveArmedBall();

  // Count available special balls for badge
  const readyCount = Object.values(activeBalls).filter((s) => s === 'ready' || s === 'active').length;
  invCountBadge.textContent = String(readyCount);
  invCountBadge.classList.toggle('hidden', readyCount === 0);

  // Style the bottom-left inventory toggle button to reflect armed ball
  btnBallInventory.classList.toggle('armed-curve', curArmed === 'curve');
  btnBallInventory.classList.toggle('armed-cannon', curArmed === 'cannon');
  btnBallInventory.classList.toggle('armed-magic', curArmed === 'magic');
  btnBallInventory.classList.toggle('armed-wing', curArmed === 'wing');
  btnBallInventory.classList.toggle('armed-light', curArmed === 'light');

  const armedSub = curArmed && activeBalls[curArmed] === 'active' ? 'THIS HOLE' : 'ARMED';
  if (curArmed === 'curve') {
    invToggleOrb.className = 'sp-orb sp-orb-curve';
    invToggleLabel.textContent = 'CURVE';
    invToggleSub.textContent = armedSub;
  } else if (curArmed === 'cannon') {
    invToggleOrb.className = 'sp-orb sp-orb-cannon';
    invToggleLabel.textContent = 'CANNON';
    invToggleSub.textContent = armedSub;
  } else if (curArmed === 'magic') {
    invToggleOrb.className = 'sp-orb sp-orb-magic';
    invToggleLabel.textContent = 'MAGIC';
    invToggleSub.textContent = armedSub;
  } else if (curArmed === 'wing') {
    invToggleOrb.className = 'sp-orb sp-orb-wing';
    invToggleLabel.textContent = 'WING';
    invToggleSub.textContent = armedSub;
  } else if (curArmed === 'light') {
    invToggleOrb.className = 'sp-orb sp-orb-light';
    invToggleLabel.textContent = 'LIGHT';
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
    { key: 'light', btn: btnBallLight, badge: statusBallLight },
  ];
  let unlockedCount = 0;
  for (const { key, btn, badge } of rows) {
    const st = activeBalls[key];
    const isLocked = st === 'locked';
    const isUsed = st === 'used';
    const isActive = st === 'active';
    const isAvailable = st === 'ready' || isActive;
    const isArmed = curArmed === key && isAvailable;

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
    showInventory && !isInventoryOpen && curArmed === 'curve' && getActiveHumanPhysics().state === 'ready';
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
  } else if (itemType === 'light') {
    unlockTitle.textContent = 'LIGHT BALL';
    unlockSummary.textContent =
      'Illuminates all invisible aether walls across the entire hole as long as it is equipped!';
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
    swipe.enabled = isHumanTurn();
    const activeBalls = getActiveSpecialBalls();
    if (equipNow && item && activeBalls[item] === 'ready') {
      armSpecialBall(item);
    } else {
      updateSpecialHud();
    }
    updateTurnVignette();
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
    const holeChests = getOpenedChestsForHole(currentCourse.id);
    if (!holeChests.has(chestIdx)) {
      uncommittedHoleLoot.holeId = currentCourse.id;
      uncommittedHoleLoot.chestIndices.add(chestIdx);
      holeChests.add(chestIdx);
    }
    currentDiorama?.openChest(chestIdx);
    particles.emitTreasureOpen(pos, chest.item);

    if (chest.item === 'empty') {
      audio.playEmptyChest();
      return;
    }

    audio.playTreasureOpen();
    shakeIntensity = 0.16;

    if (specialBalls[chest.item] === 'locked' || specialBalls[chest.item] === 'used') {
      const prevStatus = specialBalls[chest.item];
      if (!(chest.item in uncommittedHoleLoot.prevBallStates)) {
        uncommittedHoleLoot.prevBallStates[chest.item] = prevStatus;
      }
      const wasLocked = prevStatus === 'locked';
      specialBalls[chest.item] = 'ready';
      if (wasLocked) {
        pendingUnlockModal = chest.item;
      } else if (chest.item === 'light') {
        showToast('🔦 Light Ball recharged! Equip it to expose invisible walls.', 2400, 'info');
      }
    } else if (chest.item === 'light' && specialBalls.light === 'active') {
      if (!('light' in uncommittedHoleLoot.prevBallStates)) {
        uncommittedHoleLoot.prevBallStates.light = 'used';
      }
      lightBallTimeRemaining = LIGHT_BALL_DURATION;
      lightBallFadeToastShown = false;
      showToast('🔦 Light Ball recharged for 60s!', 2200, 'gold');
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
      }
    } else if (info.type === 'stormConduit') {
      audio.playLightningZap();
      particles.emitLightningStrike(pos, false);
      shakeIntensity = Math.max(shakeIntensity, 0.28);
    } else if (info.type === 'cursedSeal') {
      audio.playSealBreak();
      particles.emitPuzzleBurst(pos, '#2dd4bf');
      shakeIntensity = Math.max(shakeIntensity, 0.2);
    } else if (info.type === 'underGear') {
      audio.playSwitchClick();
      audio.playHydraulicLift(info.count || 1);
      particles.emitPuzzleBurst(pos, '#fbbf24');
      shakeIntensity = Math.max(shakeIntensity, 0.16);
      if (info.count < info.total) {
        showToast(`⚙️ Gear ${info.count}/${info.total} Spinning! Roll under the other!`, 2300, 'info');
      }
    } else if (info.type === 'impactPad') {
      audio.playLidPop();
      particles.emitPuzzleBurst(pos, '#fde047');
      shakeIntensity = Math.max(shakeIntensity, 0.36);
    }
  },
  onCrystalToggle(state, index, pos) {
    currentDiorama?.setCrystalState(state);
    audio.playCrystalToggle(state === 'red');
    particles.emitPuzzleBurst(pos, state === 'red' ? '#f43f5e' : '#38bdf8');
  },
  onClockWheelTurn(index, node, pos, info) {
    currentDiorama?.puzzleVis?.turnClockWheel(index);
    currentDiorama?.setOpenGates(physics.openGates, physics.courseTime);
    for (const gid of node.toggleGateIds || []) {
      currentDiorama?.puzzleVis?.setGateOpen(gid, physics.openGates.has(gid));
    }
    audio.playSwitchClick();
    particles.emitPuzzleBurst(pos, node.color || '#f59e0b');
    shakeIntensity = Math.max(shakeIntensity, 0.16);
    const labelMap = {};
    for (const g of currentCourse.puzzleGates || []) {
      labelMap[g.id] = g.label || g.id;
    }
    for (const s of currentCourse.surfaces || []) {
      if (s.reversibleId) {
        labelMap[s.reversibleId] = s.label || 'Conveyor Belt';
      }
    }
    const parts = [];
    if (info.opened.length) parts.push(`Activated ${info.opened.map((id) => labelMap[id] || id).join(' & ')}`);
    if (info.closed.length) parts.push(`Closed ${info.closed.map((id) => labelMap[id] || id).join(' & ')}`);
    const wheelLabel = node.label || 'Clock Wheel';
    const allOpen = (currentCourse.puzzleGates || []).every((g) => physics.openGates.has(g.id));
    let activatedPartToast = false;
    if (
      currentCourse?.theme === 'steampunk' &&
      node.clockPartOnOpen &&
      (node.toggleGateIds || []).every((gid) => physics.openGates.has(gid))
    ) {
      activatedPartToast = activateCurrentClockPart({ silentToast: allOpen });
    }
    if (allOpen) {
      audio.playZeldaSecret();
      showToast(`⚙️ ${wheelLabel} Turned! All Clockwork Doors Open!`, 2600, 'info');
    } else if (!activatedPartToast && parts.length) {
      showToast(`⚙️ ${wheelLabel}: ${parts.join(' · ')}`, 2400, 'info');
    }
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
    if (action.message) {
      showToast(action.message, 2600, 'info');
    }
    if (action.openGateIds) {
      currentDiorama?.setOpenGates(physics.openGates, physics.courseTime);
      for (const id of action.openGateIds) {
        currentDiorama?.puzzleVis?.openGate(id, Boolean(action.wallShatter));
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
    if (
      currentCourse?.theme === 'steampunk' &&
      (action.clockPart || currentCourse.grandfatherClock?.clockPart?.trigger === 'puzzle')
    ) {
      activateCurrentClockPart({ silentToast: Boolean(action.message) });
    }
  },
  onLoopEnter(_loopIdx, _loop, pos) {
    audio.playHydraulicLift(0);
    particles.emitPuzzleBurst(pos, '#fbbf24');
  },
  onLoopApex(loopIdx, _loop, pos) {
    currentDiorama?.triggerLoopApex?.(loopIdx);
    particles.emitPuzzleBurst(pos, '#fde047');
    shakeIntensity = Math.max(shakeIntensity, 0.24);
    activateCurrentClockPart({ silentToast: true });
  },
  onLoopComplete(_loopIdx, _loop, pos) {
    audio.playHydraulicLift(2);
    particles.emitPuzzleBurst(pos, '#34d399');
  },
  onCannonSmash(kind, index, pos) {
    if (kind === 'bumper') {
      currentDiorama?.smashBumper(index);
    } else if (kind === 'falling') {
      currentDiorama?.smashFallingObstacle(index);
    } else if (kind === 'wall') {
      currentDiorama?.smashHiddenWall(index);
    } else {
      currentDiorama?.smashMover(index);
    }
    audio.playCannonSmash();
    particles.emitCannonSmash(pos);
    shakeIntensity = 0.34;
  },
  onCannonBlockedBySwitchWall(gate, pos) {
    particles.emitPuzzleBurst(pos, '#94a3b8');
    shakeIntensity = Math.max(shakeIntensity, 0.16);
    if (!hasShownCannonSwitchWallMsg) {
      hasShownCannonSwitchWallMsg = true;
      showToast("🛡️ Cannon Balls can't blast through metal switch walls!", 3000, 'info');
    }
  },
  onHiddenWallHit(wallIdx, pos) {
    if (gameMode !== 'vs' || vsTurn === 'player') {
      currentDiorama?.flashHiddenWall(wallIdx);
      if (physics.activeBallType !== 'light' && armedBall !== 'light') {
        showToast('✨ Invisible Wall! Equip the Light Ball to expose it!', 2200, 'info');
      }
    }
    particles.emitPuzzleBurst(pos, '#fde047');
  },
  onSteamVentHit(ventIdx, pos) {
    audio.playWindShift();
    particles.emitPuzzleBurst(pos, '#e2e8f0');
    shakeIntensity = Math.max(shakeIntensity, 0.14);
  },
  onTubeTransport(tubeIdx, inPos, outPos, color, tb = null) {
    ballTrailPts.length = 0;
    audio.playZeldaSecret();
    particles.emitPuzzleBurst(inPos, color || '#38bdf8');
    particles.emitPuzzleBurst(outPos, color || '#38bdf8');
    shakeIntensity = Math.max(shakeIntensity, 0.16);
    if (tb?.openGateIds) {
      currentDiorama?.setOpenGates(physics.openGates, physics.courseTime);
      for (const gid of tb.openGateIds) {
        currentDiorama?.puzzleVis?.openGate(gid, false);
      }
    }
    if (currentCourse?.theme === 'steampunk' && tb?.clockPart) {
      activateCurrentClockPart({ silentToast: Boolean(tb.label) });
    }
    if (tb?.label) {
      showToast(
        tb.hidden ? `🌀 Secret Tunnel: ${tb.label}!` : `💨 ${tb.label}!`,
        2300,
        tb.hidden ? 'gold' : 'info'
      );
    }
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
  onPirateThreat() {
    maybeWarnPirateThreat();
  },
  onPirateGrabStart() {
    audio.playPirateWarning();
    maybeWarnPirateThreat();
  },
  onPirateThrow(pirateIdx, fromPos) {
    audio.playPirateThrow();
    particles.emitBumper(fromPos);
    swipe.cancelAim();
    ballTrailPts.length = 0;
    shakeIntensity = Math.max(shakeIntensity, 0.12);
  },
  onHazard(kind, pos) {
    if (kind === 'lava') {
      audio.playLavaSplash();
      particles.emitLavaSplash(pos);
      shakeIntensity = Math.max(shakeIntensity, 0.22);
      showToast('🌋 Lava Hazard! +1', 1600, 'danger');
    } else if (kind === 'fireball') {
      audio.playFireballBlast();
      particles.emitFireballHit(pos);
      shakeIntensity = Math.max(shakeIntensity, 0.32);
      showToast('🔥 Scorched by a Fireball! +1', 1700, 'danger');
    } else {
      audio.playSplash();
      if (kind === 'water') {
        particles.emitSplash(pos);
      }
    }
  },
  onKeyCollect(keyDef, pos) {
    const meta = DUNGEON_KEY_DEFS?.[keyDef.id];
    if (!meta || meta.crossHole !== false) {
      collectedDungeonKeys.add(keyDef.id);
      syncDungeonProgressToSave();
      saveRoundProgress(currentHoleIdx);
      updateKeyRingHud();
    }
    currentDiorama?.puzzleVis?.collectKey?.(keyDef.id);
    audio.playKeyPickup();
    particles.emitKeyCollect(pos, keyDef.color || '#38bdf8');
    shakeIntensity = Math.max(shakeIntensity, 0.16);
    if (meta && meta.crossHole !== false) {
      showToast(`🗝️ Found ${meta.name}! Unlocks sealed door on Hole ${meta.usedOnHole}!`, 3000, 'gold');
    } else if (meta) {
      showToast(`🗝️ Found ${meta.name}!`, 2200, 'gold');
    } else {
      showToast('🗝️ Dungeon Key Collected!', 2200, 'gold');
    }
  },
  onHiddenDoorReveal(gate, pos) {
    currentDiorama?.setOpenGates?.(physics.openGates);
    currentDiorama?.puzzleVis?.openGate?.(gate.id, false);
    audio.playHiddenDoor();
    particles.emitDoorReveal(pos, gate.color || '#fde047');
    shakeIntensity = Math.max(shakeIntensity, 0.24);
    showToast('🚪 Secret Door Discovered!', 2300, 'gold');
  },
  onLockedDoorUnlock(gate, pos) {
    if (gate.crossHole) {
      unlockedDungeonDoors.add(gate.id);
      syncDungeonProgressToSave();
      saveRoundProgress(currentHoleIdx);
    }
    currentDiorama?.setOpenGates?.(physics.openGates);
    currentDiorama?.puzzleVis?.openGate?.(gate.id, false);
    audio.playDoorUnlock();
    audio.playZeldaSecret();
    particles.emitDoorReveal(pos, gate.color || '#38bdf8');
    shakeIntensity = Math.max(shakeIntensity, 0.22);
    const meta = DUNGEON_KEY_DEFS?.[gate.requiredKey];
    showToast(`🔓 Unlocked with the ${meta?.name || 'Dungeon Key'}!`, 2500, 'gold');
  },
  onLockedDoorBlocked(gate) {
    currentDiorama?.puzzleVis?.shakeLockedDoor?.(gate.id);
    audio.playDoorLocked();
    shakeIntensity = Math.max(shakeIntensity, 0.12);
    const meta = DUNGEON_KEY_DEFS?.[gate.requiredKey];
    if (meta && meta.crossHole !== false) {
      showToast(
        `🔒 Locked! Find the ${meta.name} on Hole ${meta.foundOnHole} (use Hole Select to explore).`,
        3200,
        'info'
      );
    } else if (meta) {
      showToast(`🔒 Locked! Find the ${meta.name} on this hole.`, 2400, 'info');
    } else {
      showToast('🔒 Locked Door! A Dungeon Key is required.', 2400, 'info');
    }
  },
  onFireballDeflect(idx, pos) {
    audio.playMagicShimmer();
    particles.emitMagicSparkle(pos);
    particles.emitPuzzleBurst(pos, '#34d399');
    showToast('✨ Magic Ball deflected the Fireball!', 1800, 'info');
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
    if (gameMode === 'vs') {
      checkVsBothSettled();
    }
  },
  onRecovered(info = {}) {
    ballTrailPts.length = 0;
    if (gameMode === 'vs' && info?.knockedToTee) {
      showToast(
        isLocalVs()
          ? '💥 Player 1 knocked off course — back to tee!'
          : `${activeRealm.rivalIcon} ${getPirateTaunt('pirateKnockedPlayerOOB', null, activeRealmId)}`,
        2300,
        'danger'
      );
    }
    if (!flushPendingUnlockModal()) {
      updateSpecialHud();
    }
    if (gameMode === 'vs') {
      checkVsBothSettled();
    }
  },
  onBallStopped(finishedBallType = 'standard', info = {}) {
    ballTrailPts.length = 0;
    // Hole 17 Charged Crater: if the ball lands near or on the struck spot, lightning strikes it
    // (unless it was a Magic Ball, which defies all weather!)
    if (
      gameMode === 'solo' &&
      weatherSys.isBallInLightningZone(physics.pos) &&
      mode === 'playing' &&
      !lightningRestartPending
    ) {
      if (finishedBallType === 'magic') {
        audio.playMagicShimmer();
        particles.emitTreasureOpen(physics.pos, 'magic');
      } else {
        weatherSys.strikeBall(physics.pos);
        return;
      }
    }
    // Hole 18 Haunted Ghost Galleon: after each stroke, another piece of wreckage falls!
    if (gameMode === 'solo' && mode === 'playing' && currentCourse.fallingObstacles?.length > 0) {
      dropNextHauntedObstacle();
    }
    if (!flushPendingUnlockModal()) {
      updateSpecialHud();
    }
    if (gameMode === 'vs') {
      checkVsBothSettled();
    }
  },
  onHoleSunk(info = {}) {
    const viaShortcut = Boolean(info?.viaShortcut);
    const activeCup =
      viaShortcut && currentCourse.shortcutCup ? currentCourse.shortcutCup : currentCourse.cup;

    if (gameMode === 'vs') {
      vsPlayerDone = true;
      audio.setSlowMo(false);
      slowMoVignette.classList.add('hidden');
      const isHoleInOne = strokesThisHole === 1;
      const underPar = strokesThisHole < currentCourse.par;
      const vsOverPar = strokesThisHole > currentCourse.par;
      if (vsOverPar) {
        const lost = revertCurrentHoleLoot();
        if (lost.length > 0) {
          const names = lost.map((k) => BALL_DISPLAY_NAMES[k] || k).join(' & ');
          showToast(`Over Par! Lost ${names} — hit Par next time to keep it!`, 2500, 'danger');
        }
      } else {
        commitCurrentHoleLoot();
      }
      audio.playHoleSunk(isHoleInOne, underPar);
      particles.emitConfetti(
        new THREE.Vector3(activeCup.x, (activeCup.y ?? 0) + 0.35, activeCup.z),
        isHoleInOne
      );
      if (viaShortcut) {
        pendingPlayerShortcut = true;
        showToast(
          currentCourse.grandfatherClock
            ? '🌟 OVERDRIVE LIFT! Bonus Forward Tee on Next Level!'
            : "🌟 CAPTAIN'S SHORTCUT! Bonus Forward Tee on Next Deck!",
          2500,
          'gold'
        );
      } else if (info?.wasKnocked) {
        showToast(
          isLocalVs()
            ? '🟢 Player 2 knocked Player 1 into the cup!'
            : `${activeRealm.rivalIcon} ${getPirateTaunt('pirateSunkPlayer', null, activeRealmId)}`,
          2400,
          'info'
        );
      } else if (isLocalVs()) {
        showToast(`🟢 Player 1 sunk it in ${strokesThisHole}!`, 2100, 'info');
      }
      const exitCurve = currentDiorama?.triggerCupChute({ viaShortcut, overPar: false });
      if (exitCurve) {
        sinkChuteAnim = {
          actor: 'player',
          curve: exitCurve,
          elapsed: 0,
          duration: 1.05,
          overPar: false,
          viaShortcut,
          lastRattleStep: -1,
          splashed: false,
        };
      }
      if (currentCourse?.theme === 'steampunk') {
        activateCurrentClockPart({ silentToast: viaShortcut || info?.wasKnocked });
      }
      updateHud();
      checkVsBothSettled();
      return;
    }

    const isHoleInOne = strokesThisHole === 1;
    const underPar = strokesThisHole < currentCourse.par;
    const overPar = strokesThisHole > currentCourse.par;
    audio.setSlowMo(false);
    slowMoVignette.classList.add('hidden');

    if (overPar) {
      pendingPlayerShortcut = false;
      lastLostLootItems = revertCurrentHoleLoot();
      saveRoundProgress(currentHoleIdx);
      const lostSuffix =
        lastLostLootItems.length > 0
          ? ` (${lastLostLootItems.map((k) => BALL_DISPLAY_NAMES[k] || k).join(' & ')} lost!)`
          : '';
      const scupperCurve = currentDiorama?.triggerCupChute({ viaShortcut: false, overPar: true });
      if (scupperCurve) {
        if (currentCourse.grandfatherClock) {
          audio.playSteamBlowoff();
          showToast(`♨️ Over Par! Blowoff valve ejected you!${lostSuffix}`, 2500, 'danger');
        } else {
          audio.playScupperSpit();
          showToast(`🏴‍☠️ Over Par! Diverter spat ye out the scupper!${lostSuffix}`, 2500, 'danger');
        }
        sinkChuteAnim = {
          actor: 'player',
          curve: scupperCurve,
          elapsed: 0,
          duration: 1.15,
          overPar: true,
          viaShortcut: false,
          lastRattleStep: -1,
          splashed: false,
        };
      } else {
        audio.playBellWrong();
        if (lostSuffix) {
          showToast(`Over Par!${lostSuffix}`, 2400, 'danger');
        }
      }
    } else {
      commitCurrentHoleLoot();
      pendingPlayerShortcut = viaShortcut;
      audio.playHoleSunk(isHoleInOne, underPar);
      particles.emitConfetti(
        new THREE.Vector3(activeCup.x, (activeCup.y ?? 0) + 0.35, activeCup.z),
        isHoleInOne
      );
      let grandClockFinale = false;
      if (currentCourse?.theme === 'steampunk') {
        const started = activateCurrentClockPart({ silentToast: viaShortcut });
        if (currentCourse.id === 18 && started) {
          grandClockFinale = true;
          particles.emitConfetti(new THREE.Vector3(0, 4.4, -12.2), true);
          particles.emitConfetti(new THREE.Vector3(0, 5.2, -23.7), true);
          clockFinalePan = {
            elapsed: 0,
            duration: 2.8,
            startYaw: camState.yaw,
            startPitch: camState.pitch,
            startDistance: camState.distance,
            startLook: camState.currentLook.clone(),
            endYaw: 0.12,
            endPitch: 0.42,
            endDistance: 14.8,
            endLook: new THREE.Vector3(0, 6.6, -22.2),
            firedT2: false,
            firedT3: false,
            firedT4: false,
          };
        }
      }
      if (viaShortcut) {
        showToast(
          currentCourse.grandfatherClock
            ? '🌟 OVERDRIVE LIFT! Bonus Forward Tee on Next Level!'
            : "🌟 CAPTAIN'S SHORTCUT! Bonus Forward Tee on Next Deck!",
          2600,
          'gold'
        );
      }
      const exitCurve = currentDiorama?.triggerCupChute({ viaShortcut, overPar: false });
      if (exitCurve) {
        sinkChuteAnim = {
          actor: 'player',
          curve: exitCurve,
          elapsed: 0,
          duration: 1.16,
          overPar: false,
          viaShortcut,
          lastRattleStep: -1,
          splashed: false,
        };
      }

      // Record score, unlock next hole & save personal bests only when making par or better
      roundScores[currentHoleIdx] = strokesThisHole;
      const prevBest = saveData.bestHoles[currentCourse.id];
      if (!prevBest || strokesThisHole < prevBest) {
        saveData.bestHoles[currentCourse.id] = strokesThisHole;
      }
      const nextHoleIdx =
        currentHoleIdx < COURSES.length - 1 ? currentHoleIdx + 1 : currentHoleIdx;
      unlockHoleThrough(nextHoleIdx);
      if (isAllHolesBeaten()) {
        saveData.vsUnlocked = true;
      }
      writeSave(saveData);
      saveRoundProgress(nextHoleIdx);
      updateTitleButtons();
    }
    updateHud();

    const modalDelay = currentCourse?.id === 18 && currentCourse?.theme === 'steampunk' && !overPar ? 3400 : sinkChuteAnim ? 1220 : 950;
    clearTimeout(holeCompleteTimer);
    holeCompleteTimer = setTimeout(() => {
      if (mode !== 'playing') return;
      if (pendingUnlockModal) {
        const unlocked = pendingUnlockModal;
        pendingUnlockModal = null;
        deferHoleCompleteForUnlock = true;
        showUnlockModal(unlocked, true);
      } else {
        showHoleComplete();
      }
    }, modalDelay);
  },
});

// ============================================================
// CAPTAIN BLACKPUTT PHYSICS & VS TURN MANAGER
// ============================================================
const piratePhysics = new GolfPhysics({
  onWallHit(impactSpeed, bouncy, pos) {
    audio.playWallBounce(impactSpeed, bouncy);
    if (bouncy) particles.emitBumper(pos);
  },
  onBumperHit(index, strength01, pos) {
    if (vsTurn === 'pirate') currentDiorama?.pulseBumper(index);
    audio.playBumper(strength01);
    particles.emitBumper(pos);
  },
  onChestHit(chestIdx, chest, pos) {
    const pirateChests = getPirateOpenedChestsForHole(currentCourse.id);
    if (!pirateChests.has(chestIdx)) {
      uncommittedPirateHoleLoot.holeId = currentCourse.id;
      uncommittedPirateHoleLoot.chestIndices.add(chestIdx);
      pirateChests.add(chestIdx);
    }
    if (vsTurn === 'pirate') currentDiorama?.openChest(chestIdx);
    particles.emitTreasureOpen(pos, chest.item);
    if (chest.item === 'empty') {
      audio.playEmptyChest();
      return;
    }
    audio.playTreasureOpen();
    if (pirateSpecialBalls[chest.item] === 'locked' || pirateSpecialBalls[chest.item] === 'used') {
      if (!(chest.item in uncommittedPirateHoleLoot.prevBallStates)) {
        uncommittedPirateHoleLoot.prevBallStates[chest.item] = pirateSpecialBalls[chest.item];
      }
      pirateSpecialBalls[chest.item] = 'ready';
      showToast(
        isLocalVs()
          ? `🔴 Player 2 found a ${chest.item.toUpperCase()} BALL!`
          : `${activeRealm.rivalIcon} ${activeRealm.rivalName} looted a ${chest.item.toUpperCase()} BALL!`,
        2000,
        'danger'
      );
    } else if (chest.item === 'light' && pirateSpecialBalls.light === 'active') {
      if (!('light' in uncommittedPirateHoleLoot.prevBallStates)) {
        uncommittedPirateHoleLoot.prevBallStates.light = 'used';
      }
      pirateLightBallTimeRemaining = LIGHT_BALL_DURATION;
      pirateLightBallFadeToastShown = false;
      if (isLocalVs()) {
        showToast('🔦 Player 2 Light Ball recharged for 60s!', 2200, 'gold');
      }
    }
    if (isLocalVs()) updateSpecialHud();
  },
  onChestDropped(chestIdx, ch) {
    if (vsTurn === 'pirate') currentDiorama?.dropChest(chestIdx);
    audio.playZeldaSecret();
    particles.emitPuzzleBurst(new THREE.Vector3(ch.x, (ch.y ?? 0) + 0.35, ch.z), '#fde047');
  },
  onGemCollect(gemIdx, gem, pos, count, total) {
    if (vsTurn === 'pirate') currentDiorama?.collectGem(gemIdx);
    particles.emitGemCollect(pos, gem.color);
    audio.playGemCollect(count, total);
  },
  onCupRevealed(cupPos) {
    if (vsTurn === 'pirate') currentDiorama?.revealCup();
    particles.emitCupReveal(cupPos);
    audio.playCupReveal();
  },
  onPuzzleNode(index, node, pos, info) {
    if (vsTurn === 'pirate') currentDiorama?.puzzleVis?.activateNode(index, info);
    if (info?.type === 'impactPad') {
      audio.playLidPop();
      shakeIntensity = Math.max(shakeIntensity, 0.28);
    } else {
      audio.playSwitchClick();
    }
    particles.emitPuzzleBurst(pos, '#fde047');
  },
  onCrystalToggle(state, index, pos) {
    if (vsTurn === 'pirate') currentDiorama?.setCrystalState(state);
    audio.playCrystalToggle(state === 'red');
    particles.emitPuzzleBurst(pos, state === 'red' ? '#f43f5e' : '#38bdf8');
  },
  onClockWheelTurn(index, node, pos) {
    if (vsTurn === 'pirate') {
      currentDiorama?.puzzleVis?.turnClockWheel(index);
      currentDiorama?.setOpenGates(piratePhysics.openGates, piratePhysics.courseTime);
      for (const gid of node.toggleGateIds || []) {
        currentDiorama?.puzzleVis?.setGateOpen(gid, piratePhysics.openGates.has(gid));
      }
      if (
        currentCourse?.theme === 'steampunk' &&
        node.clockPartOnOpen &&
        (node.toggleGateIds || []).every((gid) => piratePhysics.openGates.has(gid))
      ) {
        activateCurrentClockPart({ silentToast: true, suppressZoneToast: true });
      }
    }
    audio.playSwitchClick();
    particles.emitPuzzleBurst(pos, node.color || '#f59e0b');
  },
  onSteamVentHit(ventIdx, pos) {
    audio.playWindShift();
    particles.emitPuzzleBurst(pos, '#e2e8f0');
  },
  onTubeTransport(tubeIdx, inPos, outPos, color, tb = null) {
    pirateTrailPts.length = 0;
    audio.playZeldaSecret();
    particles.emitPuzzleBurst(inPos, color || '#38bdf8');
    particles.emitPuzzleBurst(outPos, color || '#38bdf8');
    if (vsTurn === 'pirate') {
      if (tb?.openGateIds) {
        currentDiorama?.setOpenGates(piratePhysics.openGates, piratePhysics.courseTime);
        for (const gid of tb.openGateIds) {
          currentDiorama?.puzzleVis?.openGate(gid, false);
        }
      }
      if (currentCourse?.theme === 'steampunk' && tb?.clockPart) {
        activateCurrentClockPart({ silentToast: true, suppressZoneToast: true });
      }
    }
  },
  onBellRing(index, node, correct, progress, pos) {
    if (correct) {
      if (vsTurn === 'pirate') currentDiorama?.puzzleVis?.activateNode(index);
      audio.playBellNote(node.order);
      particles.emitPuzzleBurst(pos, '#fde047');
    } else {
      if (vsTurn === 'pirate') currentDiorama?.puzzleVis?.resetBells(node.group);
      audio.playBellWrong();
    }
  },
  onPuzzleSolved(action, pos) {
    audio.playZeldaSecret();
    if (vsTurn === 'pirate') {
      currentDiorama?.puzzleVis?.markSolved();
      if (action.openGateIds) {
        currentDiorama?.setOpenGates(piratePhysics.openGates, piratePhysics.courseTime);
        for (const id of action.openGateIds) {
          currentDiorama?.puzzleVis?.openGate(id, Boolean(action.wallShatter));
        }
      }
      if (action.freezeMoverIndices) {
        for (const idx of action.freezeMoverIndices) {
          const lockedAngle = piratePhysics.frozenMoverAngles.has(idx)
            ? piratePhysics.frozenMoverAngles.get(idx)
            : null;
          currentDiorama?.freezeMover(idx, lockedAngle);
        }
      }
      if (action.unsealCup) currentDiorama?.puzzleVis?.unsealCup();
      if (
        currentCourse?.theme === 'steampunk' &&
        (action.clockPart || currentCourse.grandfatherClock?.clockPart?.trigger === 'puzzle')
      ) {
        activateCurrentClockPart({ silentToast: true });
      }
    }
    particles.emitPuzzleBurst(pos, '#fde047');
  },
  onLoopEnter(_loopIdx, _loop, pos) {
    audio.playHydraulicLift(0);
    particles.emitPuzzleBurst(pos, '#fbbf24');
  },
  onLoopApex(loopIdx, _loop, pos) {
    if (vsTurn === 'pirate') {
      currentDiorama?.triggerLoopApex?.(loopIdx);
      activateCurrentClockPart({ silentToast: true });
    }
    particles.emitPuzzleBurst(pos, '#fde047');
  },
  onLoopComplete(_loopIdx, _loop, pos) {
    audio.playHydraulicLift(2);
    particles.emitPuzzleBurst(pos, '#34d399');
  },
  onCannonSmash(kind, index, pos) {
    if (vsTurn === 'pirate') {
      if (kind === 'bumper') currentDiorama?.smashBumper(index);
      else if (kind === 'falling') currentDiorama?.smashFallingObstacle(index);
      else if (kind === 'wall') currentDiorama?.smashHiddenWall(index);
      else currentDiorama?.smashMover(index);
    }
    audio.playCannonSmash();
    particles.emitCannonSmash(pos);
    shakeIntensity = Math.max(shakeIntensity, 0.24);
  },
  onHiddenWallHit(wallIdx, pos) {
    if (vsTurn === 'pirate') currentDiorama?.flashHiddenWall(wallIdx);
    particles.emitPuzzleBurst(pos, '#fde047');
    if (
      isLocalVs() &&
      vsTurn === 'pirate' &&
      piratePhysics.activeBallType !== 'light' &&
      pirateArmedBall !== 'light'
    ) {
      showToast('✨ Invisible Wall! Equip the Light Ball to expose it!', 2200, 'info');
    }
  },
  onGroundBounce(strength01, surfType, pos) {
    if (surfType === 'sand') particles.emitSand(pos);
    audio.playWallBounce(strength01 * 5.0, false);
  },
  onCupRim(strength01) {
    audio.playCupRim(strength01);
  },
  onHazard(kind, pos) {
    if (kind === 'lava') {
      audio.playLavaSplash();
      particles.emitLavaSplash(pos);
    } else if (kind === 'fireball') {
      audio.playFireballBlast();
      particles.emitFireballHit(pos);
    } else {
      audio.playSplash();
      if (kind === 'water') particles.emitSplash(pos);
    }
  },
  onKeyCollect(keyDef, pos) {
    if (vsTurn === 'pirate') currentDiorama?.puzzleVis?.collectKey?.(keyDef.id);
    audio.playKeyPickup();
    particles.emitKeyCollect(pos, keyDef.color || '#38bdf8');
  },
  onHiddenDoorReveal(gate, pos) {
    if (vsTurn === 'pirate') {
      currentDiorama?.setOpenGates?.(piratePhysics.openGates);
      currentDiorama?.puzzleVis?.openGate?.(gate.id, false);
    }
    audio.playHiddenDoor();
    particles.emitDoorReveal(pos, gate.color || '#fde047');
  },
  onLockedDoorUnlock(gate, pos) {
    if (vsTurn === 'pirate') {
      currentDiorama?.setOpenGates?.(piratePhysics.openGates);
      currentDiorama?.puzzleVis?.openGate?.(gate.id, false);
    }
    audio.playDoorUnlock();
    particles.emitDoorReveal(pos, gate.color || '#38bdf8');
  },
  onLockedDoorBlocked(gate) {
    if (vsTurn === 'pirate') currentDiorama?.puzzleVis?.shakeLockedDoor?.(gate.id);
    audio.playDoorLocked();
  },
  onFireballDeflect(idx, pos) {
    audio.playMagicShimmer();
    particles.emitMagicSparkle(pos);
  },
  onMechanismStuck(stuckPos, teePos) {
    audio.playMechanismReset();
    particles.emitReset(stuckPos);
    particles.emitReset(teePos);
    pirateTrailPts.length = 0;
    checkVsBothSettled();
  },
  onRecovered(info = {}) {
    pirateTrailPts.length = 0;
    if (info?.knockedToTee) {
      showToast(
        isLocalVs()
          ? '💥 Player 2 knocked off course — back to tee!'
          : `💥 ${getPirateTaunt('playerKnockedPirateOOB', null, activeRealmId)}`,
        2300,
        'info'
      );
    }
    checkVsBothSettled();
  },
  onBallStopped() {
    pirateTrailPts.length = 0;
    checkVsBothSettled();
  },
  onHoleSunk(info = {}) {
    vsPirateDone = true;
    if (vsPirateStrokesThisHole > currentCourse.par) {
      revertPirateHoleLoot();
    } else {
      commitPirateHoleLoot();
    }
    const viaShortcut = Boolean(info?.viaShortcut);
    const activeCup =
      viaShortcut && currentCourse.shortcutCup ? currentCourse.shortcutCup : currentCourse.cup;
    audio.setSlowMo(false);
    slowMoVignette.classList.add('hidden');
    audio.playHoleSunk(vsPirateStrokesThisHole === 1, vsPirateStrokesThisHole < currentCourse.par);
    particles.emitConfetti(
      new THREE.Vector3(activeCup.x, (activeCup.y ?? 0) + 0.25, activeCup.z),
      false
    );
    if (viaShortcut) {
      pendingPirateShortcut = true;
      showToast(
        isLocalVs()
          ? '🔴 Player 2 took the Forward Shortcut!'
          : `${activeRealm.rivalIcon} ${PIRATE_NAME} took the Captain's Shortcut!`,
        2400,
        'danger'
      );
    } else if (info?.wasKnocked) {
      showToast(
        isLocalVs()
          ? '🔴 Player 1 knocked Player 2 into the cup!'
          : `${activeRealm.rivalIcon} ${getPirateTaunt('playerSunkPirate', null, activeRealmId)}`,
        2500,
        'danger'
      );
    } else if (isLocalVs()) {
      showToast(`🔴 Player 2 sunk it in ${vsPirateStrokesThisHole}!`, 2100, 'danger');
    } else if (vsPirateStrokesThisHole < currentCourse.par) {
      showToast(`${activeRealm.rivalIcon} ${getPirateTaunt('pirateBirdie', null, activeRealmId)}`, 2100, 'danger');
    }
    const exitCurve = currentDiorama?.triggerCupChute({ viaShortcut, overPar: false });
    if (exitCurve) {
      sinkChuteAnim = {
        actor: 'pirate',
        curve: exitCurve,
        elapsed: 0,
        duration: 1.05,
        overPar: false,
        viaShortcut,
        lastRattleStep: -1,
        splashed: false,
      };
    }
    updateHud();
    checkVsBothSettled();
  },
});

function onVsBallCollide({ pos, impactSpeed, cannonBoost, striker }) {
  audio.playBallClack(impactSpeed, cannonBoost);
  particles.emitBroadside(pos, cannonBoost);
  shakeIntensity = Math.max(shakeIntensity, cannonBoost ? 0.34 : 0.2);

  if (!vsBallHitThisShot) {
    vsBallHitThisShot = true;
    if (isLocalVs()) {
      if (striker === 'player') {
        const prefix = cannonBoost ? '💥 P1 CANNON BROADSIDE! ' : '💥 P1 BROADSIDE! ';
        showToast(`${prefix}Smashed Player 2's ball!`, 2200, 'info');
      } else {
        const prefix = cannonBoost ? '💥 P2 CANNON BROADSIDE! ' : '💥 P2 BROADSIDE! ';
        showToast(`${prefix}Smashed Player 1's ball!`, 2200, 'danger');
      }
    } else if (striker === 'player') {
      const prefix = cannonBoost ? '💥 CANNON BROADSIDE! ' : '💥 BROADSIDE! ';
      showToast(`${prefix}${getPirateTaunt('playerHitPirate', null, activeRealmId)}`, 2200, 'info');
    } else {
      const prefix = cannonBoost ? '💥 CANNON BROADSIDE! ' : '⚔️ BROADSIDE! ';
      showToast(`${prefix}${getPirateTaunt('pirateHitPlayer', null, activeRealmId)}`, 2200, 'danger');
    }
  }
}

function isBallActiveInFlight(p) {
  return p.state === 'moving' || p.state === 'hazard' || p.state === 'thrown';
}

function syncVsDioramaToActiveTurn() {
  if (gameMode !== 'vs' || !currentDiorama) return;
  const activePhys = vsTurn === 'pirate' ? piratePhysics : physics;
  currentDiorama.syncFromPhysics(activePhys);
  if (activePhys.windOverride) {
    weatherSys.setWindOverride(activePhys.windOverride);
  } else {
    weatherSys.setWindOverride(null);
  }
}

function checkVsBothSettled() {
  if (gameMode !== 'vs' || mode !== 'playing' || vsPhase === 'holeDone') return;
  if (isBallActiveInFlight(physics) || isBallActiveInFlight(piratePhysics)) return;

  const maxStrokes = currentCourse.par + 3;

  // Enforce +3 over par stroke cap for player
  if (!vsPlayerDone && strokesThisHole >= maxStrokes && physics.state !== 'sunk') {
    vsPlayerDone = true;
    physics.state = 'sunk';
    physics.isHiddenOnTee = true;
    const lost = revertCurrentHoleLoot();
    const lostMsg =
      lost.length > 0
        ? ` · Lost ${lost.map((k) => BALL_DISPLAY_NAMES[k] || k).join(' & ')}`
        : '';
    const p1Prefix = isLocalVs() ? 'Player 1 ' : '';
    showToast(`${p1Prefix}Stroke Cap (+3)! Capped at ${maxStrokes}${lostMsg}`, 2300, 'danger');
  }

  // Enforce +3 over par stroke cap for Player 2 / AI Rival
  if (!vsPirateDone && vsPirateStrokesThisHole >= maxStrokes && piratePhysics.state !== 'sunk') {
    vsPirateDone = true;
    piratePhysics.state = 'sunk';
    piratePhysics.isHiddenOnTee = true;
    revertPirateHoleLoot();
    showToast(
      isLocalVs()
        ? `Player 2 Stroke Cap (+3)! Capped at ${maxStrokes}`
        : `${activeRealm.rivalIcon} ${getPirateTaunt('pirateCap', null, activeRealmId)}`,
      2100,
      'info'
    );
  }

  // Both finished the hole!
  if (vsPlayerDone && vsPirateDone) {
    vsPhase = 'holeDone';
    hideTurnBanner();
    swipe.cancelAim();
    swipe.enabled = false;
    pirateAimGroup.visible = false;
    vsPlayerScores[currentHoleIdx] = strokesThisHole;
    vsPirateScores[currentHoleIdx] = vsPirateStrokesThisHole;
    if (strokesThisHole < vsPirateStrokesThisHole) {
      vsLastHoleWinner = 'player';
    } else if (vsPirateStrokesThisHole < strokesThisHole) {
      vsLastHoleWinner = 'pirate';
    }
    updateHud();
    updateBottomHint();

    clearTimeout(vsHoleCompleteTimeout);
    vsHoleCompleteTimeout = setTimeout(() => {
      if (mode !== 'playing' || gameMode !== 'vs') return;
      if (pendingUnlockModal) {
        const unlocked = pendingUnlockModal;
        pendingUnlockModal = null;
        deferHoleCompleteForUnlock = true;
        showUnlockModal(unlocked, true);
      } else {
        showHoleComplete();
      }
    }, 950);
    return;
  }

  // Decide next turn: alternate turns after each completed shot (unless one side is already done)
  const shotCompleted = vsPhase === 'shotInFlight';
  const prevTurn = vsTurn;
  let nextTurn = vsTurn;
  if (vsPlayerDone) {
    nextTurn = 'pirate';
  } else if (vsPirateDone) {
    nextTurn = 'player';
  } else if (shotCompleted) {
    nextTurn = vsTurn === 'player' ? 'pirate' : 'player';
  }

  vsTurn = nextTurn;
  vsBallHitThisShot = false;
  const turnChanged = shotCompleted && vsTurn !== prevTurn;

  if (vsTurn === 'player') {
    if (physics.isHiddenOnTee) {
      physics.isHiddenOnTee = false;
      const dTee = Math.hypot(physics.pos.x - piratePhysics.pos.x, physics.pos.z - piratePhysics.pos.z);
      if (!piratePhysics.isHiddenOnTee && dTee < BALL_RADIUS * 2.2) {
        physics.pos.x += BALL_RADIUS * 2.3;
      }
    }
    vsPhase = 'playerAim';
    pirateAimGroup.visible = false;
    swipe.ballMode = armedBall || 'standard';
    syncVsDioramaToActiveTurn();
    if (!isPaused && !isVsModalOpen && !isInstructionsOpen && !isUnlockModalOpen && holesModal.classList.contains('hidden') && !isClockSchematicOpen()) {
      swipe.enabled = true;
    }
  } else if (isLocalVs()) {
    if (piratePhysics.isHiddenOnTee) {
      piratePhysics.isHiddenOnTee = false;
      const dTee = Math.hypot(physics.pos.x - piratePhysics.pos.x, physics.pos.z - piratePhysics.pos.z);
      if (!physics.isHiddenOnTee && dTee < BALL_RADIUS * 2.2) {
        piratePhysics.pos.x += BALL_RADIUS * 2.3;
      }
    }
    vsPhase = 'playerAim';
    pirateAimGroup.visible = false;
    swipe.ballMode = pirateArmedBall || 'standard';
    syncVsDioramaToActiveTurn();
    if (!isPaused && !isVsModalOpen && !isInstructionsOpen && !isUnlockModalOpen && holesModal.classList.contains('hidden') && !isClockSchematicOpen()) {
      swipe.enabled = true;
    }
  } else {
    if (piratePhysics.isHiddenOnTee) {
      piratePhysics.isHiddenOnTee = false;
      const dTee = Math.hypot(physics.pos.x - piratePhysics.pos.x, physics.pos.z - piratePhysics.pos.z);
      if (!physics.isHiddenOnTee && dTee < BALL_RADIUS * 2.2) {
        piratePhysics.pos.x += BALL_RADIUS * 2.3;
      }
    }
    vsPhase = 'pirateThink';
    piratePhaseTimer = 0.48;
    piratePlan = null;
    swipe.cancelAim();
    swipe.enabled = false;
    syncVsDioramaToActiveTurn();
  }

  if (shotCompleted && (isLocalVs() || turnChanged)) {
    if (isLocalVs()) audio.playSwitchClick();
    showTurnBanner(vsTurn);
  }

  updateHud();
  updateKeyRingHud();
  updateSpecialHud();
  updateBottomHint();
}

function executePirateShot(plan) {
  if (!plan || mode !== 'playing' || gameMode !== 'vs') return;
  pirateAimGroup.visible = false;
  const ballType = plan.ballType || 'standard';
  if (!piratePhysics.strike(plan.vx, plan.vz, plan.spinY, plan.hopVy, vsPirateStrokesThisHole + 1, ballType)) {
    checkVsBothSettled();
    return;
  }
  vsPirateStrokesThisHole += 1;
  vsPhase = 'shotInFlight';
  vsBallHitThisShot = false;
  pirateTrailPts.length = 0;

  if (ballType === 'curve' || ballType === 'cannon' || ballType === 'magic' || ballType === 'wing') {
    if (pirateSpecialBalls[ballType] === 'ready') {
      showToast(`${activeRealm.rivalIcon} ${getPirateTaunt('pirateSpecial', ballType, activeRealmId)}`, 2000, 'danger');
    }
    pirateSpecialBalls[ballType] = 'active';
  }

  if (ballType === 'cannon') {
    audio.playCannonStrike(plan.power01);
    particles.emitCannonSmash(piratePhysics.pos);
    shakeIntensity = Math.max(shakeIntensity, 0.22);
    pirateTrailMat.color.set('#ff6b35');
  } else if (ballType === 'magic') {
    audio.playStrike(plan.power01, false);
    audio.playMagicShimmer();
    particles.emitTreasureOpen(piratePhysics.pos, 'magic');
    pirateTrailMat.color.set('#34d399');
  } else if (ballType === 'wing') {
    audio.playStrike(plan.power01, false);
    audio.playMagicShimmer();
    pirateTrailMat.color.set('#7dd3fc');
  } else {
    audio.playStrike(plan.power01, Math.abs(plan.spinY) > 0.25);
    particles.emitStrike(piratePhysics.pos, plan.power01, Math.abs(plan.spinY) > 0.25);
    pirateTrailMat.color.set('#fb7185');
  }

  updateHud();
}

const swipe = new SwipeController(canvas, camera, scene, {
  onSwingStart() {
    holeIntroPan = null;
    arrivalChuteAnim = null;
    hideTurnBanner();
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
    } else if (ballMode === 'light') {
      tier = '🔦 LIGHT SHOT';
      color = '#fde047';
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
  onPanChange(active) {
    isUserPanning = Boolean(active);
    if (isUserPanning && isInventoryOpen) {
      isInventoryOpen = false;
      updateSpecialHud();
    }
    syncPanningHudState();
  },
  onOrbit(dYaw, dPitch) {
    holeIntroPan = null;
    camState.targetYaw -= dYaw;
    camState.targetPitch = THREE.MathUtils.clamp(camState.targetPitch + dPitch, 0.28, 1.38);
  },
  onZoom(delta) {
    holeIntroPan = null;
    camState.targetDistance = THREE.MathUtils.clamp(camState.targetDistance + delta, 6.5, 36);
  },
  onStrike({ vx, vz, speed, power01, spinY, hopVy, ballType = 'standard' }) {
    if (mode !== 'playing') return;
    if (gameMode === 'vs' && !isHumanTurn()) return;
    holeIntroPan = null;
    hideTurnBanner();

    const isP2Human = isLocalVs() && vsTurn === 'pirate';
    if (isP2Human) {
      if (!piratePhysics.strike(vx, vz, spinY, hopVy, vsPirateStrokesThisHole + 1, ballType)) return;
      vsPirateStrokesThisHole += 1;
      hasStartedPlaying = true;
      swipe.showTutorialGhost = false;
      vsPhase = 'shotInFlight';
      vsBallHitThisShot = false;
      swipe.enabled = false;

      if (
        ballType === 'curve' ||
        ballType === 'cannon' ||
        ballType === 'magic' ||
        ballType === 'wing' ||
        ballType === 'light'
      ) {
        pirateSpecialBalls[ballType] = 'active';
        isInventoryOpen = false;
      }

      updateHud();
      updateSpecialHud();
      updateBottomHint();

      const hasSpin = Math.abs(spinY) > 0.25;
      if (ballType === 'cannon') {
        audio.playCannonStrike(power01);
        particles.emitCannonSmash(piratePhysics.pos);
        shakeIntensity = Math.min(0.28, 0.14 + power01 * 0.14);
        pirateTrailMat.color.set('#ff6b35');
      } else if (ballType === 'magic') {
        audio.playStrike(power01, false);
        audio.playMagicShimmer();
        particles.emitTreasureOpen(piratePhysics.pos, 'magic');
        shakeIntensity = Math.min(0.16, power01 * 0.12);
        pirateTrailMat.color.set('#34d399');
      } else if (ballType === 'wing') {
        audio.playStrike(power01, false);
        audio.playMagicShimmer();
        particles.emitSpinSparkle(piratePhysics.pos, -1);
        shakeIntensity = Math.min(0.14, power01 * 0.1);
        pirateTrailMat.color.set('#7dd3fc');
      } else {
        audio.playStrike(power01, hasSpin);
        particles.emitStrike(piratePhysics.pos, power01, hasSpin);
        shakeIntensity = Math.min(0.16, power01 * 0.14);
        pirateTrailMat.color.set(
          ballType === 'curve'
            ? spinY < -0.1
              ? '#4cc9f0'
              : '#d094ff'
            : '#fb7185'
        );
      }
      pirateTrailPts.length = 0;
      return;
    }

    const wasEarlyStrike = physics.state === 'moving';
    if (!physics.strike(vx, vz, spinY, hopVy, strokesThisHole + 1, ballType)) return;
    if (wasEarlyStrike && gameMode === 'solo' && currentCourse.fallingObstacles?.length > 0) {
      dropNextHauntedObstacle();
    }

    strokesThisHole += 1;
    hasStartedPlaying = true;
    swipe.showTutorialGhost = false;
    if (gameMode === 'vs') {
      vsPhase = 'shotInFlight';
      vsBallHitThisShot = false;
      swipe.enabled = false;
    }

    // Persist special ball for the rest of this hole until the player sinks it
    if (
      ballType === 'curve' ||
      ballType === 'cannon' ||
      ballType === 'magic' ||
      ballType === 'wing' ||
      ballType === 'light'
    ) {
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
  if (DEV_UNLOCK_ALL) return COURSES.length - 1;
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

  if (gameMode === 'vs') {
    hudStrokePill.classList.add('hidden');
    hudVsPill.classList.remove('hidden');
    const { playerTotal, pirateTotal } = computeVsTotals();
    const livePlayerTot = playerTotal + (vsPlayerScores[currentHoleIdx] === null ? strokesThisHole : 0);
    const livePirateTot = pirateTotal + (vsPirateScores[currentHoleIdx] === null ? vsPirateStrokesThisHole : 0);
    vsPlayerHoleEl.textContent = String(strokesThisHole);
    vsPirateHoleEl.textContent = String(vsPirateStrokesThisHole);
    vsPlayerTotalEl.textContent = `TOT ${livePlayerTot}`;
    vsPirateTotalEl.textContent = `TOT ${livePirateTot}`;
    vsSidePlayer.classList.toggle('active-turn', vsTurn === 'player' && vsPhase !== 'holeDone');
    vsSidePirate.classList.toggle('active-turn', vsTurn === 'pirate' && vsPhase !== 'holeDone');
    hudVsPill.classList.toggle('turn-p1', vsTurn === 'player' && vsPhase !== 'holeDone');
    hudVsPill.classList.toggle('turn-p2', vsTurn === 'pirate' && vsPhase !== 'holeDone');
    vsTurnTagEl.textContent =
      vsPhase === 'holeDone'
        ? 'HOLE DONE'
        : isLocalVs()
        ? vsTurn === 'player'
          ? 'P1 TURN'
          : 'P2 TURN'
        : vsTurn === 'player'
        ? 'YOUR TURN'
        : `${activeRealm.rivalShort} TURN`;
    hudTotal.textContent = `${livePlayerTot}-${livePirateTot}`;
    updateTurnVignette();
  } else {
    hudVsPill.classList.add('hidden');
    hudVsPill.classList.remove('turn-p1', 'turn-p2');
    hudStrokePill.classList.remove('hidden');
    hudStrokes.textContent = strokesThisHole;
    hudStrokePill.classList.toggle('over-par', strokesThisHole > currentCourse.par);
    const { diff } = computeRunningVsPar();
    hudTotal.textContent = formatVsPar(diff);
    updateTurnVignette();
  }
  updateClockProgressHud();
}

function serializeOpenedChests() {
  const out = {};
  for (const [holeId, set] of Object.entries(openedChestsByHole)) {
    if (!set || set.size === 0) continue;
    const filtered = Array.from(set).filter(
      (idx) =>
        !(
          String(uncommittedHoleLoot.holeId) === String(holeId) &&
          uncommittedHoleLoot.chestIndices.has(idx)
        )
    );
    if (filtered.length > 0) {
      out[holeId] = filtered;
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
  const serializedChests = serializeOpenedChests();
  const anyPlayed = roundScores.some((s) => s !== null);
  const anyChests = Object.keys(serializedChests).length > 0;
  if (!anyPlayed && holeIdx === 0 && !anyChests && strokesThisHole === 0) {
    return;
  }
  const movingToAnotherHole = holeIdxOverride !== null && holeIdxOverride !== currentHoleIdx;
  const savedSpecialBalls = { ...specialBalls };
  // Do not persist treasure balls looted on an in-progress hole until the player beats par!
  for (const [item, prevStatus] of Object.entries(uncommittedHoleLoot.prevBallStates)) {
    savedSpecialBalls[item] = prevStatus;
  }
  let savedArmedBall = armedBall;
  if (
    savedArmedBall &&
    savedSpecialBalls[savedArmedBall] !== 'ready' &&
    savedSpecialBalls[savedArmedBall] !== 'active'
  ) {
    savedArmedBall = null;
  }
  if (movingToAnotherHole) {
    for (const key of ['curve', 'cannon', 'magic', 'wing', 'light']) {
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
    openedChestsByHole: serializedChests,
    collectedKeys: Array.from(collectedDungeonKeys),
    unlockedDoors: Array.from(unlockedDungeonDoors),
    hasStartedPlaying,
    pendingPlayerShortcut,
  };
  writeSave(saveData);
  updateTitleButtons();
  updateClockProgressHud();
}

function clearRoundProgress() {
  saveData.inProgress = null;
  writeSave(saveData);
  updateTitleButtons();
  updateClockProgressHud();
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
    light: p.specialBalls?.light || 'locked',
  };
  openedChestsByHole = {};
  if (p.openedChestsByHole && typeof p.openedChestsByHole === 'object') {
    for (const [k, arr] of Object.entries(p.openedChestsByHole)) {
      if (Array.isArray(arr)) {
        openedChestsByHole[k] = new Set(arr);
      }
    }
  }
  if (Array.isArray(p.collectedKeys) && p.collectedKeys.length > 0) {
    collectedDungeonKeys = new Set(p.collectedKeys);
  } else if (Array.isArray(saveData.collectedKeys)) {
    collectedDungeonKeys = new Set(saveData.collectedKeys);
  }
  if (Array.isArray(p.unlockedDoors) && p.unlockedDoors.length > 0) {
    unlockedDungeonDoors = new Set(p.unlockedDoors);
  } else if (Array.isArray(saveData.unlockedDoors)) {
    unlockedDungeonDoors = new Set(saveData.unlockedDoors);
  }
  armedBall = p.armedBall && isSpecialBallAvailable(p.armedBall) ? p.armedBall : null;
  swipe.ballMode = armedBall || 'standard';
  hasStartedPlaying = Boolean(p.hasStartedPlaying);
  pendingPlayerShortcut = false;
  const savedIdx = Math.max(0, Math.min(COURSES.length - 1, Number(p.currentHoleIdx) || 0));
  currentHoleIdx = Math.min(savedIdx, getMaxUnlockedHoleIdx());
  return true;
}

function applyRealmUI() {
  const r = activeRealm;
  if (titleEyebrow) titleEyebrow.textContent = r.eyebrow;
  if (btnRealmPirate) {
    btnRealmPirate.classList.toggle('selected', activeRealmId === 'pirate');
    btnRealmPirate.setAttribute('aria-pressed', activeRealmId === 'pirate' ? 'true' : 'false');
  }
  if (btnRealmSteampunk) {
    btnRealmSteampunk.classList.toggle('selected', activeRealmId === 'steampunk');
    btnRealmSteampunk.setAttribute('aria-pressed', activeRealmId === 'steampunk' ? 'true' : 'false');
  }
  if (btnRealmMountain) {
    btnRealmMountain.classList.toggle('selected', activeRealmId === 'mountain');
    btnRealmMountain.setAttribute('aria-pressed', activeRealmId === 'mountain' ? 'true' : 'false');
  }
  if (vsModalSkull) vsModalSkull.textContent = `⚔️${r.rivalIcon}`;
  if (vsModalKicker) vsModalKicker.textContent = `VS MODE · ${r.rivalName.toUpperCase()}`;
  if (vsModeTitle) vsModeTitle.textContent = r.vsModalTitle;
  if (vsModalRuleHit) {
    vsModalRuleHit.innerHTML = `<strong>You can hit the opponent's ball!</strong> Smash ${r.rivalName} off the course to send him back to the tee — and watch out, he'll try the same! Knock him into the cup and it counts for him.`;
  }
  if (btnVsModeOk) btnVsModeOk.textContent = r.vsStartLabel;
  if (vsSideRivalLabel) vsSideRivalLabel.textContent = `${r.rivalIcon} ${r.rivalShort}`;
  if (completeVsRivalLabel) completeVsRivalLabel.textContent = `${r.rivalIcon} ${r.rivalShort}`;
  if (holesModalKicker) holesModalKicker.textContent = r.scorecardKicker;
  if (holesModalTitle) holesModalTitle.textContent = r.scorecardTitle;
  if (btnResetRound) btnResetRound.textContent = r.resetBtnLabel;
  if (vsUnlockCopy) {
    vsUnlockCopy.innerHTML = `You conquered all 18 holes! Challenge <strong>${r.rivalName}</strong> in a head-to-head duel where you can hit each other's balls.`;
  }
  if (btnNewRoundIconLead) {
    btnNewRoundIconLead.textContent =
      activeRealmId === 'steampunk'
        ? 'schedule'
        : activeRealmId === 'mountain'
        ? 'landscape'
        : 'sailing';
  }
  applyVsModeCopy();
}

function applyVsModeCopy() {
  const r = activeRealm;
  if (vsOpponent === 'local') {
    if (vsModalSkull) vsModalSkull.textContent = '⚔️👥';
    if (vsModalKicker) vsModalKicker.textContent = '2-PLAYER PASS & PLAY';
    if (vsModeTitle) vsModeTitle.textContent = '2P LOCAL VS';
    if (vsModalRuleHit) {
      vsModalRuleHit.innerHTML =
        "<strong>Pass &amp; Play on one device!</strong> <strong>Player 1 (Emerald)</strong> and <strong>Player 2 (Crimson)</strong> alternate shots — and you can smash each other's balls off the course back to the tee!";
    }
    if (btnVsModeOk) btnVsModeOk.textContent = 'START 2P MATCH';
    if (vsSidePlayerLabel) vsSidePlayerLabel.textContent = '🟢 P1';
    if (vsSideRivalLabel) vsSideRivalLabel.textContent = '🔴 P2';
    if (completeVsPlayerLabel) completeVsPlayerLabel.textContent = '🟢 P1';
    if (completeVsRivalLabel) completeVsRivalLabel.textContent = '🔴 P2';
  } else {
    if (vsModalSkull) vsModalSkull.textContent = `⚔️${r.rivalIcon}`;
    if (vsModalKicker) vsModalKicker.textContent = `VS MODE · ${r.rivalName.toUpperCase()}`;
    if (vsModeTitle) vsModeTitle.textContent = r.vsModalTitle;
    if (vsModalRuleHit) {
      vsModalRuleHit.innerHTML = `<strong>You can hit the opponent's ball!</strong> Smash ${r.rivalName} off the course to send him back to the tee — and watch out, he'll try the same! Knock him into the cup and it counts for him.`;
    }
    if (btnVsModeOk) btnVsModeOk.textContent = r.vsStartLabel;
    if (vsSidePlayerLabel) vsSidePlayerLabel.textContent = 'YOU';
    if (vsSideRivalLabel) vsSideRivalLabel.textContent = `${r.rivalIcon} ${r.rivalShort}`;
    if (completeVsPlayerLabel) completeVsPlayerLabel.textContent = 'YOU';
    if (completeVsRivalLabel) completeVsRivalLabel.textContent = `${r.rivalIcon} ${r.rivalShort}`;
  }
}

function selectRealm(realmId) {
  if (!REALMS[realmId] || realmId === activeRealmId) return;
  activeRealmId = realmId;
  activeRealm = REALMS[activeRealmId];
  COURSES = activeRealm.courses;
  TOTAL_PAR = activeRealm.totalPar;
  STORAGE_KEY = activeRealm.storageKey;
  try {
    localStorage.setItem(REALM_PREF_KEY, activeRealmId);
  } catch {
    // ignore
  }
  saveData = loadSave();
  roundScores = new Array(COURSES.length).fill(null);
  vsPlayerScores = new Array(COURSES.length).fill(null);
  vsPirateScores = new Array(COURSES.length).fill(null);
  resetVoyageLoot();
  resetPirateVoyageLoot();
  collectedDungeonKeys = new Set(Array.isArray(saveData.collectedKeys) ? saveData.collectedKeys : []);
  unlockedDungeonDoors = new Set(Array.isArray(saveData.unlockedDoors) ? saveData.unlockedDoors : []);
  const restored = restoreRoundProgress();
  currentHoleIdx = restored ? currentHoleIdx : 0;
  applyRealmUI();
  updateTitleButtons();
  updateBestBanner();
  updateKeyRingHud();
  loadHole(currentHoleIdx, true);
  audio.playRealmSelect(activeRealmId);
}

function updateTitleButtons() {
  const p = saveData.inProgress;
  if (p && Array.isArray(p.roundScores)) {
    const holeNum = Math.max(1, Math.min(COURSES.length, (Number(p.currentHoleIdx) || 0) + 1));
    if (btnContinueLabel) {
      btnContinueLabel.textContent = `CONTINUE · HOLE ${holeNum}`;
    } else {
      btnContinue.textContent = `CONTINUE · HOLE ${holeNum}`;
    }
    btnContinue.classList.remove('hidden');
    btnPlay.classList.add('hidden');
  } else {
    btnContinue.classList.add('hidden');
    if (btnPlayLabel) {
      btnPlayLabel.textContent = 'PLAY 18 HOLES';
    } else {
      btnPlay.textContent = 'PLAY 18 HOLES';
    }
    btnPlay.classList.remove('hidden');
  }

  if (btnVsMode) {
    const unlocked = isVsUnlocked();
    const rivalUpper = activeRealm.rivalName.toUpperCase();
    btnVsMode.classList.toggle('locked', !unlocked);
    btnVsMode.setAttribute('aria-disabled', unlocked ? 'false' : 'true');
    if (unlocked) {
      vsModeBtnTitle.textContent = `⚔️ VS ${rivalUpper}`;
      vsModeBtnSub.textContent = '18-hole duel · Hit each other’s balls!';
    } else {
      vsModeBtnTitle.textContent = `🔒 VS ${rivalUpper}`;
      vsModeBtnSub.textContent = 'Beat all 18 holes to unlock';
    }
  }
}

function updateBestBanner() {
  if (saveData.bestRound !== null) {
    const diff = saveData.bestRound - TOTAL_PAR;
    const label = `Personal Best (${activeRealm.name}): ${saveData.bestRound} (${formatVsPar(diff)})`;
    if (bestScoreText) {
      bestScoreText.textContent = label;
    } else {
      bestScoreBanner.textContent = label;
    }
    bestScoreBanner.classList.remove('hidden');
  } else {
    bestScoreBanner.classList.add('hidden');
  }
}

function loadHole(index, instantCam = false, { isReplay = false, fromChute = false } = {}) {
  // Revoke any uncommitted treasure balls from an unfinished / abandoned / failed hole attempt!
  if (
    uncommittedHoleLoot.chestIndices.size > 0 ||
    Object.keys(uncommittedHoleLoot.prevBallStates).length > 0
  ) {
    revertCurrentHoleLoot();
  }
  if (
    uncommittedPirateHoleLoot.chestIndices.size > 0 ||
    Object.keys(uncommittedPirateHoleLoot.prevBallStates).length > 0
  ) {
    revertPirateHoleLoot();
  }
  lastLostLootItems = [];
  if (index !== currentHoleIdx) {
    consumeActiveSpecialBalls();
    if (gameMode === 'vs') {
      consumePirateActiveSpecialBalls();
    }
  }
  currentHoleIdx = index;
  currentCourse = COURSES[index];
  strokesThisHole = 0;
  vsPirateStrokesThisHole = 0;
  vsPlayerDone = false;
  vsPirateDone = false;
  vsBallHitThisShot = false;
  piratePlan = null;
  piratePhaseTimer = 0;
  clearTimeout(vsHoleCompleteTimeout);
  clearTimeout(holeCompleteTimer);
  clearTimeout(zoneOnlineToastTimer);
  sinkChuteAnim = null;
  arrivalChuteAnim = null;
  clockFinalePan = null;
  clockSchematicModal?.classList.add('hidden');
  pendingUnlockModal = null;
  deferHoleCompleteForUnlock = false;
  lightBallTimeRemaining = 0;
  lightBallFadeToastShown = false;
  pirateLightBallTimeRemaining = 0;
  pirateLightBallFadeToastShown = false;
  lightningRestartPending = false;
  lightningIntroTimer = 0;
  lightningIntroReturning = false;
  holeIntroPan = null;
  fallenObstacleIndices = new Set();
  clearTimeout(lightningRestartTimer);
  swipe.cancelAim();
  pirateAimGroup.visible = false;

  // Apply hole's time-of-day, lighting, wet turf sheen, clouds, water & 3D weather FX
  applyAtmosphere(scene, renderer, lighting, skyDome, clouds, mats, currentCourse.weather);
  if (currentCourse.theme === 'steampunk') {
    if (!steampunkEnvMap) {
      steampunkEnvMap = createSteampunkEnvMap(renderer);
    }
    scene.environment = steampunkEnvMap;
    scene.environmentIntensity = 0.85;
  } else if (currentCourse.theme === 'mountain' && currentCourse.mountainDungeon?.zone !== 'snowPeak') {
    if (!dungeonEnvMap) {
      dungeonEnvMap = createDungeonEnvMap(renderer);
    }
    scene.environment = dungeonEnvMap;
    scene.environmentIntensity = 0.72;
  } else {
    scene.environment = null;
  }
  clouds.visible =
    (currentCourse.theme !== 'steampunk' || currentCourse.grandfatherClock?.zone === 'belfryCrown') &&
    (currentCourse.theme !== 'mountain' || currentCourse.mountainDungeon?.zone === 'snowPeak');
  weatherSys.loadCourse(currentCourse);
  audio.setMusicTheme(
    currentCourse.theme === 'steampunk'
      ? 'steampunk'
      : currentCourse.theme === 'mountain'
      ? 'mountain'
      : 'pirate',
    currentCourse.grandfatherClock?.zone || currentCourse.mountainDungeon?.zone || null
  );
  audio.setWeatherAmbience(currentCourse.weather?.rain || 0, currentCourse.weather?.wind?.mph || 0);

  // Swap 3D diorama
  if (currentDiorama) {
    scene.remove(currentDiorama.root);
  }
  particles.clear();
  const openedChests = getOpenedChestsForHole(currentCourse.id);
  currentDiorama = buildCourseDiorama(currentCourse, mats, openedChests, collectedDungeonKeys);
  scene.add(currentDiorama.root);
  holeClockPartStarted = false;
  const initialClockParts = getActiveClockParts();
  currentDiorama.setClockActivation?.(initialClockParts);
  audio.setClockActivation(initialClockParts);
  updateClockProgressHud();

  const usePlayerShortcut =
    Boolean((fromChute && pendingPlayerShortcut) || (isReplay && holeStartedOnShortcut)) &&
    Boolean(currentCourse.shortcutTee);
  holeStartedOnShortcut = usePlayerShortcut;
  if (!isReplay) {
    pendingPlayerShortcut = false;
  }

  physics.loadCourse(currentCourse, openedChests, {
    useShortcutTee: usePlayerShortcut,
    ownedKeys: collectedDungeonKeys,
    unlockedDoors: unlockedDungeonDoors,
  });
  ballTrailPts.length = 0;
  pirateTrailPts.length = 0;

  if (gameMode === 'vs') {
    const pirateChests = getPirateOpenedChestsForHole(currentCourse.id);
    const usePirateShortcut = Boolean(fromChute && pendingPirateShortcut && currentCourse.shortcutTee);
    pendingPirateShortcut = false;
    piratePhysics.loadCourse(currentCourse, pirateChests, {
      useShortcutTee: usePirateShortcut,
      autoUnlockCrossHoleDoors: true,
    });
    // Honors: whoever won previous hole tees off first (player on Hole 1 or tie)
    vsTurn = index === 0 ? 'player' : vsLastHoleWinner;
    if (vsTurn === 'player') {
      physics.isHiddenOnTee = false;
      piratePhysics.isHiddenOnTee = true;
      vsPhase = 'playerAim';
      swipe.ballMode = armedBall || 'standard';
    } else if (isLocalVs()) {
      physics.isHiddenOnTee = true;
      piratePhysics.isHiddenOnTee = false;
      vsPhase = 'playerAim';
      swipe.ballMode = pirateArmedBall || 'standard';
    } else {
      physics.isHiddenOnTee = true;
      piratePhysics.isHiddenOnTee = false;
      vsPhase = 'pirateThink';
      piratePhaseTimer = 0.6;
      swipe.enabled = false;
    }
    syncVsDioramaToActiveTurn();
    if (mode === 'playing' && !isVsModalOpen && !isPaused && !isInstructionsOpen && !isUnlockModalOpen) {
      swipe.enabled = isHumanTurn();
      showTurnBanner(vsTurn, 'TEE OFF!');
    }
  } else {
    playerBeaconRing.visible = false;
    pirateBallMesh.visible = false;
    pirateBeaconRing.visible = false;
    pirateBlobShadow.visible = false;
    pirateTrailLine.visible = false;
  }

  resetCameraToHole(currentCourse, instantCam);

  // Overhead Arrival Chute Drop (Pirate Ship / Mountain Dungeon) OR Floor Hydraulic Elevator Rise (Grandfather Clock)!
  if (
    fromChute &&
    mode === 'playing' &&
    (currentCourse.pirateShip || currentCourse.grandfatherClock || currentCourse.mountainDungeon) &&
    index > 0 &&
    !currentCourse.weather?.lightningSpot
  ) {
    const activeActor = gameMode === 'vs' && vsTurn === 'pirate' ? 'pirate' : 'player';
    const usedShortcut =
      activeActor === 'pirate' ? Boolean(piratePhysics.useShortcutTee) : usePlayerShortcut;
    const arrCurve = currentDiorama.getArrivalChuteCurve?.({ viaShortcut: usedShortcut });
    if (arrCurve) {
      arrivalChuteAnim = {
        actor: activeActor,
        curve: arrCurve,
        elapsed: 0,
        duration: 0.85,
        viaShortcut: usedShortcut,
        rattled: false,
        bounced: false,
      };
      if (usedShortcut && activeActor === 'player') {
        showToast(
          currentCourse.grandfatherClock
            ? '★ Lifted onto Golden Overdrive Forward Tee!'
            : "★ Dropped onto Captain's Forward Shortcut Tee!",
          2200,
          'gold'
        );
      } else if (currentCourse.grandfatherClock?.floorLabel) {
        showToast(`🕰️ ${currentCourse.grandfatherClock.floorLabel}`, 1800, 'info');
      } else if (currentCourse.mountainDungeon?.depthLabel) {
        showToast(`🏔️ ${currentCourse.mountainDungeon.depthLabel}`, 1800, 'info');
      } else if (currentCourse.pirateShip?.deckLabel) {
        showToast(`⚓ ${currentCourse.pirateShip.deckLabel}`, 1800, 'info');
      }
    }
  }

  // Hole-specific camera pan-and-twist intro (e.g. Hole 13: overview -> twist to face east ramp)
  if (mode === 'playing' && currentCourse.cameraIntro) {
    resetCameraToHole(currentCourse, true);
    const intro = currentCourse.cameraIntro;
    holeIntroPan = {
      elapsed: 0,
      holdDuration: intro.holdDuration ?? 1.0,
      twistDuration: intro.twistDuration ?? 1.5,
      startYaw: currentCourse.camera.yaw,
      startPitch: currentCourse.camera.pitch,
      startDistance: currentCourse.camera.distance,
      startLook: new THREE.Vector3(
        currentCourse.camera.target[0],
        currentCourse.camera.target[1],
        currentCourse.camera.target[2]
      ),
      endYaw: intro.endYaw,
      endPitch: intro.endPitch ?? currentCourse.camera.pitch,
      endDistance: intro.endDistance ?? currentCourse.camera.distance,
      endLook: Array.isArray(intro.endLook)
        ? new THREE.Vector3(intro.endLook[0], intro.endLook[1], intro.endLook[2])
        : new THREE.Vector3(
            currentCourse.tee.x * 0.72 + currentCourse.cup.x * 0.28,
            Math.max(0, currentCourse.tee.y) + 0.1,
            currentCourse.tee.z * 0.72 + currentCourse.cup.z * 0.28
          ),
    };
  }

  // Hole 17 Cinematic Lightning Intro (solo mode only so VS duels stay snappy)
  if (gameMode === 'solo' && mode === 'playing' && currentCourse.weather?.lightningSpot) {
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
  updateKeyRingHud();
  updateSpecialHud();
  updateBottomHint();
  syncPanningHudState();

  if (mode === 'playing') {
    trackHoleStarted({
      holeId: currentCourse.id,
      holeName: currentCourse.name,
      par: currentCourse.par,
      gameMode,
      isReplay,
    });
  }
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

function openVsModeModal() {
  isVsModalOpen = true;
  hideTurnBanner();
  swipe.cancelAim();
  swipe.enabled = false;
  vsModeModal.classList.remove('hidden');
  updateTurnVignette();
  updateSpecialHud();
  updateBottomHint();
}

function closeVsModeModal() {
  if (!isVsModalOpen) return;
  isVsModalOpen = false;
  vsModeModal.classList.add('hidden');
  if (
    mode === 'playing' &&
    !isPaused &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    holesModal.classList.contains('hidden') &&
    isHumanTurn()
  ) {
    swipe.enabled = true;
  }
  updateTurnVignette();
  updateSpecialHud();
  updateBottomHint();
  showTurnBanner(vsTurn, 'TEE OFF!');
}

function startVsMode(holeIndex = 0, { showVsIntro = true, fromChute = false, opponent = vsOpponent } = {}) {
  const fromTitle = mode === 'title';
  gameMode = 'vs';
  vsOpponent = opponent === 'local' ? 'local' : 'ai';
  applyVsModeCopy();
  if (holeIndex === 0 && showVsIntro) {
    vsPlayerScores = new Array(COURSES.length).fill(null);
    vsPirateScores = new Array(COURSES.length).fill(null);
    vsLastHoleWinner = 'player';
    resetVoyageLoot();
    resetPirateVoyageLoot();
  }
  const safeHoleIndex = Math.max(0, Math.min(COURSES.length - 1, holeIndex));
  const targetVsCourse = COURSES[safeHoleIndex] || currentCourse;
  audio.unlock();
  audio.setMusicTheme(
    targetVsCourse?.theme === 'steampunk'
      ? 'steampunk'
      : targetVsCourse?.theme === 'mountain'
      ? 'mountain'
      : 'pirate',
    targetVsCourse?.grandfatherClock?.zone || targetVsCourse?.mountainDungeon?.zone || null
  );
  audio.setMusicDucked(false);
  audio.startMusic();
  titleScreen.classList.add('hidden');
  setOtherOptionsOpen(false);
  pauseModal.classList.add('hidden');
  holeCompleteScreen.classList.add('hidden');
  holesModal.classList.add('hidden');
  clockSchematicModal?.classList.add('hidden');
  roundCompleteScreen.classList.add('hidden');
  unlockModal.classList.add('hidden');
  parOrDieModal.classList.add('hidden');
  vsModeModal.classList.add('hidden');
  instructionsModal.classList.add('hidden');
  downloadModal.classList.add('hidden');
  isUnlockModalOpen = false;
  isParOrDieOpen = false;
  isVsModalOpen = false;
  isInstructionsOpen = false;
  isPaused = false;
  hud.classList.remove('hidden');
  btnRestart?.classList.remove('hidden');

  mode = 'playing';
  if (fromTitle) {
    trackGameStarted({
      gameMode: vsOpponent === 'local' ? 'vs_local' : 'vs',
      holeId: COURSES[safeHoleIndex].id,
      isContinue: false,
    });
  }
  loadHole(safeHoleIndex, false, { fromChute });
  swipe.enabled = isHumanTurn();

  if (showVsIntro) {
    openVsModeModal();
  }
}

function startPlaying(
  holeIndex = 0,
  { showParOrDie = false, allowLocked = false, isContinue = false, isReplay = false, fromChute = false } = {}
) {
  gameMode = 'solo';
  const safeHoleIndex = allowLocked
    ? Math.max(0, Math.min(COURSES.length - 1, holeIndex))
    : Math.max(0, Math.min(getMaxUnlockedHoleIdx(), holeIndex));
  const fromTitle = mode === 'title';
  const targetCourse = COURSES[safeHoleIndex] || currentCourse;
  audio.unlock();
  audio.setMusicTheme(
    targetCourse?.theme === 'steampunk'
      ? 'steampunk'
      : targetCourse?.theme === 'mountain'
      ? 'mountain'
      : 'pirate',
    targetCourse?.grandfatherClock?.zone || targetCourse?.mountainDungeon?.zone || null
  );
  audio.setMusicDucked(false);
  audio.startMusic();
  titleScreen.classList.add('hidden');
  setOtherOptionsOpen(false);
  pauseModal.classList.add('hidden');
  holeCompleteScreen.classList.add('hidden');
  holesModal.classList.add('hidden');
  clockSchematicModal?.classList.add('hidden');
  roundCompleteScreen.classList.add('hidden');
  unlockModal.classList.add('hidden');
  parOrDieModal.classList.add('hidden');
  vsModeModal.classList.add('hidden');
  instructionsModal.classList.add('hidden');
  downloadModal.classList.add('hidden');
  isUnlockModalOpen = false;
  isParOrDieOpen = false;
  isVsModalOpen = false;
  isInstructionsOpen = false;
  isPaused = false;
  hud.classList.remove('hidden');
  btnRestart?.classList.remove('hidden');

  mode = 'playing';
  swipe.enabled = true;
  if (fromTitle) {
    trackGameStarted({
      gameMode: 'solo',
      holeId: COURSES[safeHoleIndex].id,
      isContinue,
    });
  }
  loadHole(safeHoleIndex, false, { isReplay, fromChute });
  saveRoundProgress(safeHoleIndex);

  if (showParOrDie || fromTitle) {
    openParOrDieModal();
  } else if (!saveData.hasSeenInstructions) {
    openInstructionsModal();
  }
}

function openPauseModal() {
  if (mode !== 'playing' || isPaused || isParOrDieOpen || isVsModalOpen || isInstructionsOpen) return;
  isPaused = true;
  hideTurnBanner();
  swipe.cancelAim();
  swipe.enabled = false;
  audio.updateRolling(0, 'green');
  audio.setMusicDucked(true);
  pauseModal.classList.remove('hidden');
  updateTurnVignette();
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
    !isVsModalOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    lightningIntroTimer <= 0 &&
    holesModal.classList.contains('hidden') &&
    isHumanTurn()
  ) {
    swipe.enabled = true;
  }
  updateTurnVignette();
  updateSpecialHud();
  updateBottomHint();
}

function returnToMainMenu() {
  if (
    uncommittedHoleLoot.chestIndices.size > 0 ||
    Object.keys(uncommittedHoleLoot.prevBallStates).length > 0
  ) {
    revertCurrentHoleLoot();
  }
  if (gameMode === 'solo') {
    saveRoundProgress(currentHoleIdx);
  }
  gameMode = 'solo';
  vsOpponent = 'ai';
  hideTurnBanner();
  isPaused = false;
  isParOrDieOpen = false;
  isVsModalOpen = false;
  isInstructionsOpen = false;
  isUnlockModalOpen = false;
  pendingUnlockModal = null;
  deferHoleCompleteForUnlock = false;
  lightBallTimeRemaining = 0;
  lightBallFadeToastShown = false;
  pirateLightBallTimeRemaining = 0;
  pirateLightBallFadeToastShown = false;
  lightningRestartPending = false;
  lightningIntroTimer = 0;
  clearTimeout(lightningRestartTimer);
  clearTimeout(vsHoleCompleteTimeout);
  clearTimeout(holeCompleteTimer);
  clearTimeout(zoneOnlineToastTimer);
  sinkChuteAnim = null;
  arrivalChuteAnim = null;
  clockFinalePan = null;
  playerBeaconRing.visible = false;
  pirateBallMesh.visible = false;
  pirateBeaconRing.visible = false;
  pirateBlobShadow.visible = false;
  pirateTrailLine.visible = false;
  pirateAimGroup.visible = false;
  mode = 'title';
  swipe.cancelAim();
  swipe.enabled = false;
  audio.updateRolling(0, 'green');
  audio.setWeatherAmbience(0, 0);
  audio.stopMusic();
  pauseModal.classList.add('hidden');
  setOtherOptionsOpen(false);
  hud.classList.add('hidden');
  btnRestart?.classList.add('hidden');
  holeCompleteScreen.classList.add('hidden');
  holesModal.classList.add('hidden');
  clockSchematicModal?.classList.add('hidden');
  roundCompleteScreen.classList.add('hidden');
  unlockModal.classList.add('hidden');
  parOrDieModal.classList.add('hidden');
  vsModeModal.classList.add('hidden');
  instructionsModal.classList.add('hidden');
  downloadModal.classList.add('hidden');
  slowMoVignette.classList.add('hidden');
  turnVignette?.classList.add('hidden');
  titleScreen.classList.remove('hidden');
  updateTitleButtons();
  updateSpecialHud();
  updateBottomHint();
  syncPanningHudState();
}

function showHoleComplete() {
  mode = 'holeComplete';
  hideTurnBanner();
  updateTurnVignette();
  swipe.enabled = false;
  audio.setMusicDucked(true);
  updateSpecialHud();
  updateBottomHint();
  syncPanningHudState();
  const isLast = currentHoleIdx === COURSES.length - 1;

  if (gameMode === 'vs') {
    holeCompleteCard.classList.remove('is-over-par');
    completeSoloStats.classList.add('hidden');
    completeVsStats.classList.remove('hidden');

    const { playerTotal, pirateTotal } = computeVsTotals();
    completeVsYou.textContent = String(strokesThisHole);
    completeVsYouTot.textContent = `TOT ${playerTotal}`;
    completeVsPar.textContent = String(currentCourse.par);
    completeVsCap.textContent = `CAP ${currentCourse.par + 3}`;
    completeVsPirate.textContent = String(vsPirateStrokesThisHole);
    completeVsPirateTot.textContent = `TOT ${pirateTotal}`;

    completeKicker.textContent = isLocalVs()
      ? `HOLE ${currentCourse.id} · 2P LOCAL VS`
      : `HOLE ${currentCourse.id} · VS ${activeRealm.rivalName.toUpperCase()}`;
    if (strokesThisHole < vsPirateStrokesThisHole) {
      completeVerdict.textContent = isLocalVs() ? 'PLAYER 1 WON THE HOLE!' : 'YOU WON THE HOLE!';
    } else if (vsPirateStrokesThisHole < strokesThisHole) {
      completeVerdict.textContent = isLocalVs()
        ? 'PLAYER 2 WON THE HOLE!'
        : `${activeRealm.rivalShort} TOOK IT!`;
    } else {
      completeVerdict.textContent = 'HOLE TIED!';
    }

    const leadDiff = pirateTotal - playerTotal;
    if (leadDiff > 0) {
      completeSubcopy.textContent = isLocalVs()
        ? `Player 1 leads by ${leadDiff} stroke${leadDiff === 1 ? '' : 's'} (${playerTotal} vs ${pirateTotal}).`
        : `You lead the match by ${leadDiff} stroke${leadDiff === 1 ? '' : 's'} (${playerTotal} vs ${pirateTotal}).`;
    } else if (leadDiff < 0) {
      completeSubcopy.textContent = isLocalVs()
        ? `Player 2 leads by ${-leadDiff} stroke${-leadDiff === 1 ? '' : 's'} (${playerTotal} vs ${pirateTotal}).`
        : `${activeRealm.rivalName} leads by ${-leadDiff} stroke${-leadDiff === 1 ? '' : 's'} (${playerTotal} vs ${pirateTotal}).`;
    } else {
      completeSubcopy.textContent = `All square at ${playerTotal} strokes each!`;
    }
    completeSubcopy.classList.remove('hidden');

    btnNextHole.classList.remove('hidden');
    btnNextHole.textContent = isLast
      ? 'VIEW MATCH RESULT →'
      : currentCourse.grandfatherClock
      ? `LIFT TO LEVEL ${currentCourse.id + 1} →`
      : currentCourse.mountainDungeon
      ? `DESCEND TO CHAMBER ${currentCourse.id + 1} →`
      : currentCourse.pirateShip
      ? `DROP TO DECK ${currentCourse.id + 1} →`
      : 'NEXT HOLE →';
    btnReplayHole.classList.add('hidden');
    holeCompleteScreen.classList.remove('hidden');
    trackHoleCompleted({
      holeId: currentCourse.id,
      holeName: currentCourse.name,
      par: currentCourse.par,
      strokes: strokesThisHole,
      passed: true,
      gameMode: 'vs',
      vsResult:
        strokesThisHole < vsPirateStrokesThisHole
          ? 'win'
          : vsPirateStrokesThisHole < strokesThisHole
          ? 'loss'
          : 'tie',
      pirateStrokes: vsPirateStrokesThisHole,
    });
    return;
  }

  completeSoloStats.classList.remove('hidden');
  completeVsStats.classList.add('hidden');
  btnReplayHole.classList.remove('hidden');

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
    const lostCopy =
      lastLostLootItems.length > 0
        ? ` Your ${lastLostLootItems.map((k) => BALL_DISPLAY_NAMES[k] || k).join(' & ')} returned to its chest — win it again on replay!`
        : '';
    completeSubcopy.textContent = `You finished ${strokesThisHole - currentCourse.par} over par.${lostCopy} Make Par (${currentCourse.par}) or better to advance!`;
    completeSubcopy.classList.remove('hidden');
    btnNextHole.classList.add('hidden');
    btnReplayHole.textContent = 'REPLAY HOLE ↺';
    btnReplayHole.className = 'primary-btn par-or-die-btn';
  } else {
    completeKicker.textContent = `HOLE ${currentCourse.id} COMPLETE`;
    completeVerdict.textContent = verdictText(strokesThisHole, currentCourse.par);
    completeSubcopy.classList.add('hidden');
    btnNextHole.classList.remove('hidden');
    btnNextHole.textContent =
      isLast && allPlayed
        ? 'VIEW SCORECARD →'
        : isLast
        ? 'FINISH ROUND →'
        : currentCourse.grandfatherClock
        ? pendingPlayerShortcut
          ? `★ EXPRESS LIFT TO LEVEL ${currentCourse.id + 1} →`
          : `LIFT TO LEVEL ${currentCourse.id + 1} →`
        : currentCourse.mountainDungeon
        ? `DESCEND TO CHAMBER ${currentCourse.id + 1} →`
        : currentCourse.pirateShip
        ? pendingPlayerShortcut
          ? `★ SHORTCUT TO DECK ${currentCourse.id + 1} →`
          : `DROP TO DECK ${currentCourse.id + 1} →`
        : 'NEXT HOLE →';
    btnReplayHole.textContent = 'REPLAY';
    btnReplayHole.className = 'secondary-btn';
  }

  holeCompleteScreen.classList.remove('hidden');
  trackHoleCompleted({
    holeId: currentCourse.id,
    holeName: currentCourse.name,
    par: currentCourse.par,
    strokes: strokesThisHole,
    passed: !overPar,
    gameMode: 'solo',
  });
}

function showRoundComplete() {
  mode = 'roundComplete';
  hideTurnBanner();
  updateTurnVignette();
  swipe.enabled = false;
  holeCompleteScreen.classList.add('hidden');
  updateSpecialHud();
  updateBottomHint();
  syncPanningHudState();

  if (gameMode === 'vs') {
    const { playerTotal, pirateTotal } = computeVsTotals();
    const margin = pirateTotal - playerTotal;
    vsUnlockBanner.classList.add('hidden');
    roundKicker.textContent = isLocalVs()
      ? '18-HOLE 2P LOCAL DUEL'
      : `18-HOLE VS DUEL · ${activeRealm.rivalName.toUpperCase()}`;
    if (margin > 0) {
      roundTitle.textContent = isLocalVs() ? 'PLAYER 1 WINS!' : 'VICTORY!';
    } else if (margin < 0) {
      roundTitle.textContent = isLocalVs() ? 'PLAYER 2 WINS!' : 'DEFEATED!';
    } else {
      roundTitle.textContent = 'DEAD HEAT!';
    }
    roundStat1Label.textContent = isLocalVs() ? 'PLAYER 1' : 'YOU';
    roundStat2Label.textContent = isLocalVs() ? 'PLAYER 2' : activeRealm.rivalShort;
    roundStat3Label.textContent = 'MARGIN';
    roundStrokes.textContent = String(playerTotal);
    roundVsPar.textContent = String(pirateTotal);
    roundBest.textContent = margin === 0 ? 'TIE' : margin > 0 ? `-${margin}` : `+${-margin}`;

    roundBreakdown.innerHTML = COURSES.map((c, idx) => {
      const ps = vsPlayerScores[idx];
      const ai = vsPirateScores[idx];
      const txt =
        ps === null || ai === null
          ? '—'
          : isLocalVs()
          ? `P1 ${ps} · P2 ${ai}`
          : `You ${ps} · ${activeRealm.rivalShort} ${ai}`;
      return `<div class="rb-item"><div>Hole ${c.id}</div><strong>${txt}</strong></div>`;
    }).join('');

    roundCompleteScreen.classList.remove('hidden');
    trackRoundCompleted({
      gameMode: 'vs',
      totalStrokes: playerTotal,
      pirateTotal,
      result: margin > 0 ? 'win' : margin < 0 ? 'loss' : 'tie',
    });
    return;
  }

  roundKicker.textContent = '18-HOLE VOYAGE COMPLETE';
  roundStat1Label.textContent = 'STROKES';
  roundStat2Label.textContent = 'VS PAR';
  roundStat3Label.textContent = 'BEST';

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

  if (allScored) {
    saveData.vsUnlocked = true;
    if (saveData.bestRound === null || total < saveData.bestRound) {
      saveData.bestRound = total;
    }
    writeSave(saveData);
    updateBestBanner();
    updateTitleButtons();
  }

  vsUnlockBanner.classList.toggle('hidden', !isVsUnlocked());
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
  trackRoundCompleted({
    gameMode: 'solo',
    totalStrokes: total,
    vsPar: diff,
  });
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
    const uncollectedCrossKey =
      unlocked &&
      c.dungeonKeys &&
      c.dungeonKeys.find(
        (k) => DUNGEON_KEY_DEFS?.[k.id]?.crossHole !== false && !collectedDungeonKeys.has(k.id)
      );
    const keyMeta = uncollectedCrossKey ? DUNGEON_KEY_DEFS?.[uncollectedCrossKey.id] : null;
    const extraTag = !unlocked
      ? `<span class="ht-lock">🔒 LOCKED</span>`
      : `${
          keyMeta
            ? `<span class="ht-key">🗝️ ${keyMeta.shortName.toUpperCase()} KEY</span>`
            : ''
        }${hasUnopenedChest ? `<span class="ht-loot">★ TREASURE CHEST</span>` : ''}`;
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
    `<div class="hole-section-label">${activeRealm.front9Label}</div>` +
    COURSES.slice(0, 9).map((c, i) => renderTile(c, i)).join('') +
    `<div class="hole-section-label">${activeRealm.back9Label}</div>` +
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
  clockSchematicModal?.classList.add('hidden');
  holesModal.classList.remove('hidden');
}

// ============================================================
// BUTTON LISTENERS
// ============================================================
function setOtherOptionsOpen(open) {
  isOtherOptionsOpen = Boolean(open);
  if (otherOptionsDrawer) {
    otherOptionsDrawer.classList.toggle('is-open', isOtherOptionsOpen);
    otherOptionsDrawer.setAttribute('aria-hidden', isOtherOptionsOpen ? 'false' : 'true');
    otherOptionsDrawer.inert = !isOtherOptionsOpen;
  }
  btnOtherOptions?.setAttribute('aria-expanded', isOtherOptionsOpen ? 'true' : 'false');
}

setOtherOptionsOpen(false);

btnContinue.addEventListener('click', () => {
  const resumeIdx = saveData.inProgress?.currentHoleIdx ?? currentHoleIdx;
  startPlaying(resumeIdx, { isContinue: true });
});

btnPlay.addEventListener('click', () => {
  roundScores = new Array(COURSES.length).fill(null);
  resetVoyageLoot();
  clearRoundProgress();
  startPlaying(0);
});

btnOtherOptions?.addEventListener('click', () => {
  audio.unlock();
  audio.vibrate(6);
  setOtherOptionsOpen(!isOtherOptionsOpen);
});

btnNewRound?.addEventListener('click', () => {
  setOtherOptionsOpen(false);
  roundScores = new Array(COURSES.length).fill(null);
  resetVoyageLoot();
  clearRoundProgress();
  startPlaying(0);
});

document.getElementById('btn-title-holes').addEventListener('click', () => {
  setOtherOptionsOpen(false);
  audio.unlock();
  openHolesModal();
});

btnLocalVs?.addEventListener('click', () => {
  audio.unlock();
  startVsMode(0, { showVsIntro: true, opponent: 'local' });
});

btnVsMode?.addEventListener('click', () => {
  audio.unlock();
  if (!isVsUnlocked()) {
    audio.playBellWrong();
    showToast('Beat all 18 holes in Par or Die to unlock VS Mode!', 2200, 'danger');
    return;
  }
  setOtherOptionsOpen(false);
  startVsMode(0, { showVsIntro: true, opponent: 'ai' });
});

btnVsModeOk?.addEventListener('click', () => {
  audio.unlock();
  audio.vibrate(6);
  closeVsModeModal();
});

btnRoundVsMode?.addEventListener('click', () => {
  audio.unlock();
  startVsMode(0, { showVsIntro: true, opponent: 'ai' });
});

btnRoundMenu?.addEventListener('click', () => {
  returnToMainMenu();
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
  trackInstallPromptOpened({ platform });
}

function closeDownloadModal() {
  downloadModal.classList.add('hidden');
}

btnDownloadApp?.addEventListener('click', () => {
  setOtherOptionsOpen(false);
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
      trackAppInstalled({ platform: detectInstallPlatform() });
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

hudClockProgressEl?.addEventListener('click', () => {
  audio.vibrate(6);
  openClockSchematicModal();
});

btnCloseClockSchematic?.addEventListener('click', () => {
  audio.vibrate(6);
  closeClockSchematicModal();
});

clockSchematicModal?.addEventListener('click', (e) => {
  if (e.target === clockSchematicModal) {
    closeClockSchematicModal();
  }
});

document.getElementById('btn-close-holes').addEventListener('click', () => {
  holesModal.classList.add('hidden');
  clockSchematicModal?.classList.add('hidden');
  if (
    mode === 'playing' &&
    !isParOrDieOpen &&
    !isInstructionsOpen &&
    !isUnlockModalOpen &&
    lightningIntroTimer <= 0 &&
    isHumanTurn()
  ) {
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
  if (gameMode === 'vs') {
    if (currentHoleIdx < COURSES.length - 1) {
      startVsMode(currentHoleIdx + 1, { showVsIntro: false, fromChute: true });
    } else {
      consumeActiveSpecialBalls();
      consumePirateActiveSpecialBalls();
      showRoundComplete();
    }
    return;
  }
  if (strokesThisHole > currentCourse.par) return;
  if (currentHoleIdx < COURSES.length - 1) {
    startPlaying(currentHoleIdx + 1, { fromChute: true });
  } else {
    consumeActiveSpecialBalls();
    showRoundComplete();
  }
});

btnReplayHole.addEventListener('click', () => {
  startPlaying(currentHoleIdx, { isReplay: true });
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
  trackGameShared({
    holeId: currentCourse.id,
    strokes: strokesThisHole,
    platform,
  });
  const isMobile = platform === 'ios' || platform === 'android';
  if (!isMobile) return;

  if (navigator.share) {
    try {
      await navigator.share({
        url: GAME_SHARE_URL,
      });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }

  // Fallback to native SMS/Messages app on mobile if Web Share API is unavailable
  const body = encodeURIComponent(GAME_SHARE_URL);
  window.location.href = platform === 'ios' ? `sms:?&body=${body}` : `sms:?body=${body}`;
});

document.getElementById('btn-play-again').addEventListener('click', () => {
  if (gameMode === 'vs') {
    startVsMode(0, { showVsIntro: true });
    return;
  }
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
  if (getActiveHumanPhysics().state !== 'ready' || !isSpecialBallAvailable('curve')) return;
  armSpecialBall(getActiveArmedBall() === 'curve' ? null : 'curve');
});

btnBallCannon.addEventListener('click', () => {
  if (getActiveHumanPhysics().state !== 'ready' || !isSpecialBallAvailable('cannon')) return;
  armSpecialBall(getActiveArmedBall() === 'cannon' ? null : 'cannon');
});

btnBallMagic.addEventListener('click', () => {
  if (getActiveHumanPhysics().state !== 'ready' || !isSpecialBallAvailable('magic')) return;
  armSpecialBall(getActiveArmedBall() === 'magic' ? null : 'magic');
});

btnBallWing.addEventListener('click', () => {
  if (getActiveHumanPhysics().state !== 'ready' || !isSpecialBallAvailable('wing')) return;
  armSpecialBall(getActiveArmedBall() === 'wing' ? null : 'wing');
});

btnBallLight.addEventListener('click', () => {
  if (getActiveHumanPhysics().state !== 'ready' || !isSpecialBallAvailable('light')) return;
  armSpecialBall(getActiveArmedBall() === 'light' ? null : 'light');
});

btnRealmPirate?.addEventListener('click', () => selectRealm('pirate'));
btnRealmSteampunk?.addEventListener('click', () => selectRealm('steampunk'));
btnRealmMountain?.addEventListener('click', () => selectRealm('mountain'));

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

btnRestart?.addEventListener('pointerdown', (e) => e.stopPropagation());
btnRestart?.addEventListener('click', () => {
  if (mode !== 'playing') return;
  audio.vibrate(8);
  trackHoleRestarted({
    holeId: currentCourse.id,
    strokes: strokesThisHole,
    gameMode,
  });
  loadHole(currentHoleIdx, false, { isReplay: true });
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
  const activePhys = getActiveHumanPhysics();
  const res = activePhys.resetBallManually();
  if (res) {
    audio.playMechanismReset();
    particles.emitReset(res.fromPos);
    particles.emitReset(res.toPos);
    if (activePhys === piratePhysics) {
      pirateTrailPts.length = 0;
    } else {
      ballTrailPts.length = 0;
    }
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
  if (mode === 'title' && isOtherOptionsOpen && e.key === 'Escape') {
    e.preventDefault();
    setOtherOptionsOpen(false);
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
    if (isClockSchematicOpen()) {
      e.preventDefault();
      closeClockSchematicModal();
      return;
    }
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
applyRealmUI();
loadHole(hasSavedRound ? currentHoleIdx : 0, true);
initAnalytics({
  hasSavedRound,
  maxUnlockedHole: getMaxUnlockedHoleIdx() + 1,
});
updateBestBanner();
updateTitleButtons();

let prevTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const realDt = Math.min(0.05, (now - prevTime) / 1000);
  prevTime = now;
  const realTime = now / 1000;

  // 1. Physics & slow-mo update
  const activePlay =
    mode === 'playing' &&
    !isPaused &&
    !isParOrDieOpen &&
    !isVsModalOpen &&
    !isInstructionsOpen &&
    !lightningRestartPending;
  const timeScale = activePlay
    ? gameMode === 'vs'
      ? updateDualPhysics(physics, piratePhysics, realDt, onVsBallCollide, vsTurn)
      : physics.update(realDt)
    : 1.0;

  // 1b. VS Mode Pirate AI State Machine (AI opponent only: Think -> Aim Telegraph -> Strike)
  if (gameMode === 'vs' && vsOpponent === 'ai' && activePlay && vsTurn === 'pirate') {
    if (vsPhase === 'pirateThink') {
      piratePhaseTimer -= realDt;
      if (piratePhaseTimer <= 0) {
        piratePlan = planPirateShot(currentCourse, piratePhysics, physics, pirateSpecialBalls);
        vsPhase = 'pirateTelegraph';
        piratePhaseTimer = 0.68;
      }
    } else if (vsPhase === 'pirateTelegraph' && piratePlan) {
      piratePhaseTimer -= realDt;
      // Render aiming telegraph line pointing in Captain Blackputt's shot direction
      const telegraphLen = Math.max(1.1, Math.min(4.2, piratePlan.speed * 0.2));
      const ang = Math.atan2(piratePlan.dirX, piratePlan.dirZ);
      pirateAimGroup.visible = true;
      pirateAimGroup.position.set(
        piratePhysics.pos.x,
        piratePhysics.pos.y - BALL_RADIUS + 0.03,
        piratePhysics.pos.z
      );
      pirateAimGroup.rotation.y = ang;
      pirateAimLineMesh.scale.set(1, telegraphLen, 1);
      pirateAimLineMesh.position.z = telegraphLen * 0.5;
      pirateAimArrowMesh.position.z = telegraphLen + 0.16;
      pirateAimLineMat.color.set(piratePlan.isSabotage ? '#ef4444' : '#fbbf24');
      pirateAimLineMat.opacity = 0.58 + Math.sin(realTime * 18) * 0.25;

      if (piratePhaseTimer <= 0) {
        executePirateShot(piratePlan);
      }
    }
  } else {
    pirateAimGroup.visible = false;
  }

  // 2. Sync golf ball mesh, special ball skin/attachments, contact shadow & trail
  ballMesh.position.copy(physics.pos);
  ballMesh.quaternion.copy(physics.quat);
  ballMesh.visible =
    physics.state !== 'hazard' &&
    !lightningRestartPending &&
    !(gameMode === 'vs' && physics.isHiddenOnTee);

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
      : visualBallType === 'light'
      ? mats.lightBall
      : mats.ball;
  if (ballMesh.material !== targetMat) {
    ballMesh.material = targetMat;
  }

  // Course-wide invisible wall illumination whenever the active player has the Light Ball equipped (fades out after 60s and deactivates!)
  const isVsP2Turn = gameMode === 'vs' && vsTurn === 'pirate';
  const p2VisualBallType =
    piratePhysics.state === 'moving'
      ? piratePhysics.activeBallType
      : isLocalVs()
      ? pirateArmedBall || 'standard'
      : 'standard';
  const p2BallVisible =
    mode !== 'title' && !piratePhysics.isHiddenOnTee && piratePhysics.state !== 'hazard';

  const activeLightPhys = isVsP2Turn && isLocalVs() ? piratePhysics : physics;
  const activeLightBallVisible =
    isVsP2Turn ? (isLocalVs() ? p2BallVisible : false) : ballMesh.visible;
  const activeLightVisualType =
    isVsP2Turn ? (isLocalVs() ? p2VisualBallType : 'standard') : visualBallType;
  const isLightEquipped = activeLightVisualType === 'light';

  let lightStrength = 0;
  if (isLightEquipped) {
    const bag = isVsP2Turn ? pirateSpecialBalls : specialBalls;
    if (bag.light === 'active') {
      let timeRem = isVsP2Turn ? pirateLightBallTimeRemaining : lightBallTimeRemaining;
      if (
        mode === 'playing' &&
        !isPaused &&
        !isUnlockModalOpen &&
        !(gameMode === 'vs' && vsPhase === 'holeDone') &&
        timeRem > 0
      ) {
        timeRem = Math.max(0, timeRem - realDt);
        if (isVsP2Turn) pirateLightBallTimeRemaining = timeRem;
        else lightBallTimeRemaining = timeRem;

        if (timeRem === 0) {
          // Light Ball has faded — deactivate it completely from the scene!
          bag.light = 'used';
          if (isVsP2Turn) {
            if (pirateArmedBall === 'light') {
              pirateArmedBall = null;
              swipe.ballMode = 'standard';
            }
            if (piratePhysics.activeBallType === 'light') {
              piratePhysics.activeBallType = 'standard';
            }
            if (!pirateLightBallFadeToastShown) {
              pirateLightBallFadeToastShown = true;
              showToast('🔦 Player 2 Light Ball faded — remember where the walls are!', 2800, 'info');
            }
          } else {
            if (armedBall === 'light') {
              armedBall = null;
              swipe.ballMode = 'standard';
            }
            if (physics.activeBallType === 'light') {
              physics.activeBallType = 'standard';
            }
            if (!lightBallFadeToastShown) {
              lightBallFadeToastShown = true;
              showToast(
                isLocalVs()
                  ? '🔦 Player 1 Light Ball faded — remember where the walls are!'
                  : '🔦 Light Ball faded — remember where the walls are!',
                2800,
                'info'
              );
            }
          }
          updateSpecialHud();
          updateBottomHint();
        }
      }
      if (bag.light === 'active') {
        if (timeRem > 10) {
          lightStrength = 1.0;
        } else if (timeRem > 0) {
          const fade = timeRem / 10;
          const flicker = 0.78 + 0.22 * Math.sin(realTime * 18);
          lightStrength = fade * flicker;
        }
        const curArmedLight = (isVsP2Turn ? pirateArmedBall : armedBall) === 'light';
        if (curArmedLight && mode === 'playing') {
          invToggleSub.textContent = `${Math.ceil(timeRem)}s`;
        }
      }
    } else {
      lightStrength = 1.0;
    }
  }

  currentDiorama?.setLightBallActive(lightStrength);
  lightBallAuraGroup.visible = activeLightBallVisible && isLightEquipped && lightStrength > 0.02;
  if (lightBallAuraGroup.visible) {
    lightBallAuraGroup.position.copy(activeLightPhys.pos);
    const pulse = (0.92 + Math.sin(realTime * 5.2) * 0.1) * (0.4 + 0.6 * lightStrength);
    lightBallHalo.scale.setScalar(pulse);
    lightBallRing.rotation.z = realTime * 2.2;
    lightBallPointLight.intensity = (3.2 + Math.sin(realTime * 6.5) * 0.45) * lightStrength;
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

  // 2b. Sync Player 1 & Player 2 / Pirate Ball, Beacon Rings, Shadow & Trail (VS Mode)
  if (gameMode === 'vs' && mode !== 'title') {
    const p1Vis = ballMesh.visible && physics.state !== 'sunk';
    playerBeaconRing.visible = p1Vis;
    if (p1Vis) {
      playerBeaconRing.position.set(
        physics.pos.x,
        physics.pos.y - BALL_RADIUS + 0.02,
        physics.pos.z
      );
      const p1Pulse = 0.94 + Math.sin(realTime * 6.5) * 0.1;
      playerBeaconRing.scale.setScalar(vsTurn === 'player' ? p1Pulse * 1.22 : 0.85);
      playerBeaconMat.opacity = vsTurn === 'player' ? 0.92 : 0.3;
    }

    const pVis = !piratePhysics.isHiddenOnTee && piratePhysics.state !== 'hazard';
    pirateBallMesh.visible = pVis;
    if (pVis) {
      pirateBallMesh.position.copy(piratePhysics.pos);
      pirateBallMesh.quaternion.copy(piratePhysics.quat);
      const pType =
        piratePhysics.state === 'moving'
          ? piratePhysics.activeBallType
          : isLocalVs()
          ? pirateArmedBall || 'standard'
          : 'standard';
      const pMat =
        pType === 'curve'
          ? mats.curveBall
          : pType === 'cannon'
          ? mats.cannonBall
          : pType === 'magic'
          ? mats.magicBall
          : pType === 'wing'
          ? mats.wingBall
          : pType === 'light'
          ? mats.lightBall
          : mats.pirateBall;
      if (pirateBallMesh.material !== pMat) pirateBallMesh.material = pMat;

      pirateBeaconRing.visible = piratePhysics.state !== 'sunk';
      pirateBeaconRing.position.set(
        piratePhysics.pos.x,
        piratePhysics.pos.y - BALL_RADIUS + 0.02,
        piratePhysics.pos.z
      );
      const pulse = 0.94 + Math.sin(realTime * 6.5) * 0.1;
      pirateBeaconRing.scale.setScalar(vsTurn === 'pirate' ? pulse * 1.22 : 0.85);
      pirateBeaconMat.opacity = vsTurn === 'pirate' ? 0.92 : 0.3;

      const pg = queryGround(
        currentCourse,
        piratePhysics.pos.x,
        piratePhysics.pos.y - BALL_RADIUS,
        piratePhysics.pos.z,
        piratePhysics.openGates
      );
      if (pg && pg.surf.type !== 'water' && piratePhysics.state !== 'sunk') {
        const hAbove = Math.max(0, piratePhysics.pos.y - BALL_RADIUS - pg.y);
        pirateBlobShadow.visible = true;
        pirateBlobShadow.position.set(piratePhysics.pos.x, pg.y + 0.012, piratePhysics.pos.z);
        pirateBlobShadow.scale.setScalar(Math.max(0.45, 1 - hAbove * 0.25));
      } else {
        pirateBlobShadow.visible = false;
      }

      if (piratePhysics.state === 'moving') {
        pirateTrailPts.push(piratePhysics.pos.clone());
        if (pirateTrailPts.length > BALL_TRAIL_LEN) pirateTrailPts.shift();
      }
    } else {
      pirateBeaconRing.visible = false;
      pirateBlobShadow.visible = false;
    }

    if (pirateTrailPts.length >= 2) {
      pirateTrailLine.visible = true;
      for (let i = 0; i < BALL_TRAIL_LEN; i++) {
        const pt = pirateTrailPts[Math.min(i, pirateTrailPts.length - 1)];
        pirateTrailPos[i * 3] = pt.x;
        pirateTrailPos[i * 3 + 1] = pt.y;
        pirateTrailPos[i * 3 + 2] = pt.z;
      }
      pirateTrailGeo.attributes.position.needsUpdate = true;
    } else {
      pirateTrailLine.visible = false;
    }
  } else {
    playerBeaconRing.visible = false;
    pirateBallMesh.visible = false;
    pirateBeaconRing.visible = false;
    pirateBlobShadow.visible = false;
    pirateTrailLine.visible = false;
  }

  // 2c. Live 3D Cutaway Exit Chute Spiral, "Par or Die" Scupper Spit & Overhead Arrival Chute Drop
  let activeChuteFocusPos = null;
  if (sinkChuteAnim && sinkChuteAnim.curve) {
    sinkChuteAnim.elapsed += realDt;
    const u = Math.min(1, sinkChuteAnim.elapsed / sinkChuteAnim.duration);
    const eased = sinkChuteAnim.overPar ? u : u * u * (2.2 - 1.2 * u);
    const pt = sinkChuteAnim.curve.getPointAt(Math.min(1, Math.max(0, eased)));
    const targetMesh = sinkChuteAnim.actor === 'pirate' ? pirateBallMesh : ballMesh;
    targetMesh.visible = true;
    targetMesh.position.copy(pt);
    targetMesh.rotation.x += realDt * 16;
    targetMesh.rotation.z += realDt * 11;
    if (sinkChuteAnim.actor === 'pirate') {
      pirateBlobShadow.visible = false;
      pirateBeaconRing.visible = false;
    } else {
      blobShadow.visible = false;
    }

    if (sinkChuteAnim.overPar) {
      if (!sinkChuteAnim.splashed && u >= 0.44) {
        sinkChuteAnim.splashed = true;
        particles.emitPuzzleBurst(pt, '#ef4444');
        shakeIntensity = Math.max(shakeIntensity, 0.16);
      }
    } else {
      activeChuteFocusPos = pt;
      const rattleStep = u >= 0.72 ? 2 : u >= 0.42 ? 1 : u >= 0.12 ? 0 : -1;
      if (rattleStep > sinkChuteAnim.lastRattleStep) {
        sinkChuteAnim.lastRattleStep = rattleStep;
        if (currentCourse?.grandfatherClock) {
          audio.playHydraulicLift(rattleStep);
        } else {
          audio.playTubeRattle(rattleStep);
        }
        particles.emitPuzzleBurst(
          pt,
          sinkChuteAnim.viaShortcut
            ? '#fde047'
            : currentCourse?.grandfatherClock
            ? '#f59e0b'
            : '#38bdf8'
        );
      }
    }
    if (u >= 1) {
      targetMesh.visible = false;
      sinkChuteAnim = null;
    }
  } else if (arrivalChuteAnim && arrivalChuteAnim.curve) {
    if (mode === 'playing' && !isPaused && !isParOrDieOpen && !isVsModalOpen && !isInstructionsOpen) {
      arrivalChuteAnim.elapsed += realDt;
    }
    const u = Math.min(1, arrivalChuteAnim.elapsed / arrivalChuteAnim.duration);
    const pt = arrivalChuteAnim.curve.getPointAt(u);
    const targetMesh = arrivalChuteAnim.actor === 'pirate' ? pirateBallMesh : ballMesh;
    targetMesh.visible = true;
    targetMesh.position.copy(pt);
    targetMesh.rotation.x += realDt * 14;
    if (!arrivalChuteAnim.rattled && u >= 0.08) {
      arrivalChuteAnim.rattled = true;
      if (currentCourse?.grandfatherClock) {
        audio.playHydraulicLift(0);
      } else {
        audio.playTubeRattle(0);
      }
    }
    if (!arrivalChuteAnim.bounced && u >= 0.72) {
      arrivalChuteAnim.bounced = true;
      audio.playWallBounce(4.6, false);
      particles.emitPuzzleBurst(pt, arrivalChuteAnim.viaShortcut ? '#fde047' : '#e2e8f0');
    }
    if (u >= 1) {
      arrivalChuteAnim = null;
    }
  }

  // 3. Animate diorama (water, boost chevrons, windmill/gates/turnstile, falling wreckage, flag, sails), clouds & weather
  const activePhysForWind = gameMode === 'vs' && vsTurn === 'pirate' ? piratePhysics : physics;
  const liveWind = activePhysForWind?.windOverride || currentCourse?.weather?.wind || null;
  currentDiorama?.update(physics.courseTime, realTime, physics.pos, realDt, liveWind);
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

  // Sync lightning flash to sky dome, translucent sails/flags, lights, and screen overlay
  const flash = weatherSys.flashIntensity;
  skyDome.material.uniforms.uFlash.value = flash;
  CLOTH_SHADER_UNIFORMS.uClothFlash.value = flash;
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
  const activeAimPhys = getActiveHumanPhysics();
  swipe.update(
    realTime,
    activeAimPhys.pos,
    (gameMode === 'vs' ? activeAimPhys.state === 'ready' : physics.canAim(swipe.isAiming)) &&
      !lightningRestartPending &&
      lightningIntroTimer <= 0 &&
      isHumanTurn(),
    currentCourse.cup
  );

  // 4. Smooth Camera Controller (Title orbit, Lightning Intro Pan, Gameplay tracking, Slow-Mo cinematic zoom)
  const camFocusPhys = gameMode === 'vs' && vsTurn === 'pirate' ? piratePhysics : physics;
  if (mode === 'title') {
    camState.targetYaw = realTime * 0.22;
    camState.targetPitch = currentCourse?.pirateShip ? 0.24 : 0.62;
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
  } else if (clockFinalePan) {
    clockFinalePan.elapsed += realDt;
    const scale = portraitDistanceScale();
    const u = Math.min(1, clockFinalePan.elapsed / Math.max(0.01, clockFinalePan.duration));
    const s = u * u * (3 - 2 * u);
    camState.targetYaw = clockFinalePan.startYaw + (clockFinalePan.endYaw - clockFinalePan.startYaw) * s;
    camState.targetPitch = clockFinalePan.startPitch + (clockFinalePan.endPitch - clockFinalePan.startPitch) * s;
    camState.targetDistance =
      (clockFinalePan.startDistance + (clockFinalePan.endDistance - clockFinalePan.startDistance) * s) * scale;
    camState.targetLook.lerpVectors(clockFinalePan.startLook, clockFinalePan.endLook, s);

    if (clockFinalePan.elapsed >= 0.35 && !clockFinalePan.firedT2) {
      clockFinalePan.firedT2 = true;
      particles.emitPuzzleBurst(new THREE.Vector3(0, 2.2, 1.5), '#fbbf24');
    }
    if (clockFinalePan.elapsed >= 0.85 && !clockFinalePan.firedT3) {
      clockFinalePan.firedT3 = true;
      particles.emitPuzzleBurst(new THREE.Vector3(0, 4.0, -12.2), '#fde047');
      particles.emitConfetti(new THREE.Vector3(0, 4.2, -12.2), true);
    }
    if (clockFinalePan.elapsed >= 1.35 && !clockFinalePan.firedT4) {
      clockFinalePan.firedT4 = true;
      particles.emitPuzzleBurst(new THREE.Vector3(0, 8.6, -25.2), '#facc15');
      particles.emitConfetti(new THREE.Vector3(0, 8.8, -25.2), true);
      shakeIntensity = Math.max(shakeIntensity, 0.28);
    }
  } else if (holeIntroPan) {
    const canAdvancePan =
      mode === 'playing' &&
      !isPaused &&
      !isParOrDieOpen &&
      !isInstructionsOpen &&
      holesModal.classList.contains('hidden');
    if (canAdvancePan) {
      holeIntroPan.elapsed += realDt;
    }
    const scale = portraitDistanceScale();
    const { elapsed, holdDuration, twistDuration } = holeIntroPan;
    if (elapsed <= holdDuration) {
      camState.targetYaw = holeIntroPan.startYaw;
      camState.targetPitch = holeIntroPan.startPitch;
      camState.targetDistance = holeIntroPan.startDistance * scale;
      camState.targetLook.copy(holeIntroPan.startLook);
    } else {
      const t = Math.min(1, (elapsed - holdDuration) / Math.max(0.01, twistDuration));
      const s = t * t * (3 - 2 * t);
      camState.targetYaw = holeIntroPan.startYaw + (holeIntroPan.endYaw - holeIntroPan.startYaw) * s;
      camState.targetPitch = holeIntroPan.startPitch + (holeIntroPan.endPitch - holeIntroPan.startPitch) * s;
      camState.targetDistance =
        (holeIntroPan.startDistance + (holeIntroPan.endDistance - holeIntroPan.startDistance) * s) * scale;
      camState.targetLook.lerpVectors(holeIntroPan.startLook, holeIntroPan.endLook, s);
      if (t >= 1) {
        holeIntroPan = null;
      }
    }
  } else if (activeChuteFocusPos) {
    // Follow ball down into the ship chute OR up the Grandfather Clock hydraulic riser!
    const yLead = currentCourse?.grandfatherClock ? 0.1 : 0.65;
    camState.targetLook.lerp(
      new THREE.Vector3(activeChuteFocusPos.x, activeChuteFocusPos.y + yLead, activeChuteFocusPos.z),
      Math.min(1, realDt * 6.5)
    );
  } else if (camFocusPhys.isSlowMo) {
    // Dramatic low-angle zoom between ball and cup!
    camState.targetLook.set(
      (camFocusPhys.pos.x + currentCourse.cup.x) * 0.5,
      currentCourse.cup.y + 0.15,
      (camFocusPhys.pos.z + currentCourse.cup.z) * 0.5
    );
  } else if (camFocusPhys.state === 'moving' || camFocusPhys.state === 'thrown') {
    camState.targetLook.lerp(
      new THREE.Vector3(camFocusPhys.pos.x, Math.max(0, camFocusPhys.pos.y), camFocusPhys.pos.z),
      Math.min(1, realDt * 4.5)
    );
  } else if (camFocusPhys.state === 'ready') {
    // Frame ball + capped gentle lead toward the cup so sightline stays clear even on giant multi-level courses
    let ldx = (currentCourse.cup.x - camFocusPhys.pos.x) * 0.28;
    let ldz = (currentCourse.cup.z - camFocusPhys.pos.z) * 0.28;
    const leadLen = Math.hypot(ldx, ldz);
    const maxLead = 5.2;
    if (leadLen > maxLead) {
      const k = maxLead / leadLen;
      ldx *= k;
      ldz *= k;
    }
    camState.targetLook.lerp(
      new THREE.Vector3(
        camFocusPhys.pos.x + ldx,
        Math.max(0, camFocusPhys.pos.y) + 0.1,
        camFocusPhys.pos.z + ldz
      ),
      Math.min(1, realDt * 3.5)
    );
  }

  syncPanningHudState();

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
  if (currentCourse?.pirateShip && mode === 'playing') {
    const rollAngle = currentCourse.shipSwell
      ? evalShipSwell(currentCourse, camFocusPhys.courseTime).angleRad * 0.95
      : Math.sin(realTime * 0.72) * 0.0065;
    camera.up.set(Math.sin(rollAngle), Math.cos(rollAngle), 0);
  } else {
    camera.up.set(0, 1, 0);
  }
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
    teePos: physics.activeTee || currentCourse.tee,
    useShortcutTee: Boolean(physics.useShortcutTee),
    pirateShip: currentCourse.pirateShip || null,
    grandfatherClock: currentCourse.grandfatherClock || null,
    musicTheme: audio._musicTheme,
    clockZone: audio._clockZone,
    musicPlaying: Boolean(audio.music?.playing),
    openedChestsOnHole: Array.from(getOpenedChestsForHole(currentCourse.id)),
    uncommittedHoleChests: Array.from(uncommittedHoleLoot.chestIndices),
    cupPos: currentCourse.cup,
    shortcutCupPos: currentCourse.shortcutCup || null,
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
    gameMode,
    vsUnlocked: isVsUnlocked(),
    vs: {
      turn: vsTurn,
      phase: vsPhase,
      pirateStrokes: vsPirateStrokesThisHole,
      playerDone: vsPlayerDone,
      pirateDone: vsPirateDone,
      pirateBallState: piratePhysics.state,
      pirateBallPos: { x: piratePhysics.pos.x, y: piratePhysics.pos.y, z: piratePhysics.pos.z },
      pirateHiddenOnTee: piratePhysics.isHiddenOnTee,
      pirateSpecialBalls: { ...pirateSpecialBalls },
      totals: computeVsTotals(),
    },
  }),
  getAnalyticsStats: () => getAnalyticsSessionStats(),
  selectRealm: (id) => selectRealm(id),
  loadHole: (idx) => startPlaying(idx, { allowLocked: true }),
  startVsMode: (idx = 0, showVsIntro = false) => startVsMode(idx, { showVsIntro }),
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
    if (gameMode === 'vs') {
      vsPhase = 'shotInFlight';
      vsBallHitThisShot = false;
      swipe.enabled = false;
    }
    if (effType === 'curve' || effType === 'cannon' || effType === 'magic' || effType === 'wing') {
      specialBalls[effType] = 'active';
      isInventoryOpen = false;
    }
    strokesThisHole += 1;
    updateHud();
    updateSpecialHud();
  },
};
