import * as THREE from 'three';
import { COURSES, TOTAL_PAR } from './courses.js';
import {
  createMaterialLibrary,
  createSkyDome,
  createFloatingClouds,
  setupLighting,
} from './proceduralArt.js';
import { buildCourseDiorama } from './courseBuilder.js';
import { GolfPhysics, BALL_RADIUS, queryGround } from './physics.js';
import { SwipeController } from './swipeController.js';
import { ProceduralAudio } from './audio.js';
import { ParticleSystem } from './particles.js';

/**
 * Finger Golf — Main Application & 3D Game Loop
 */

const STORAGE_KEY = 'finger_golf_pirate_18_v1';

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return { bestRound: null, bestHoles: {} };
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
const hudHoleNum = document.getElementById('hud-hole-num');
const hudHoleName = document.getElementById('hud-hole-name');
const hudPar = document.getElementById('hud-par');
const hudTotal = document.getElementById('hud-total');
const hudStrokes = document.getElementById('hud-strokes');

const strikeCallout = document.getElementById('strike-callout');
const strikeLabel = document.getElementById('strike-label');
const strikeSub = document.getElementById('strike-sub');
const toastEl = document.getElementById('toast');
const powerMeter = document.getElementById('power-meter');
const powerTier = document.getElementById('power-tier');
const powerPct = document.getElementById('power-pct');
const powerFill = document.getElementById('power-fill');
const bottomHint = document.getElementById('bottom-hint');
const hintText = document.getElementById('hint-text');

const titleScreen = document.getElementById('title-screen');
const bestScoreBanner = document.getElementById('best-score-banner');
const holeCompleteScreen = document.getElementById('hole-complete');
const completeKicker = document.getElementById('complete-kicker');
const completeVerdict = document.getElementById('complete-verdict');
const completeStrokes = document.getElementById('complete-strokes');
const completePar = document.getElementById('complete-par');
const completeTotal = document.getElementById('complete-total');
const btnNextHole = document.getElementById('btn-next-hole');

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

const btnCamera = document.getElementById('btn-camera');
const iconSoundOn = document.getElementById('icon-sound-on');
const iconSoundOff = document.getElementById('icon-sound-off');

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
setupLighting(scene);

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

let calloutTimer = null;
let toastTimer = null;
let spinParticleAcc = 0;
let sandParticleAcc = 0;
let shakeIntensity = 0;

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
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), duration);
}

function showStrikeCallout(power01, speed, spinY) {
  let label = 'SOFT PUTT';
  if (power01 > 0.78) label = 'POWER SWING!';
  else if (power01 > 0.48) label = 'CRISP DRIVE';
  else if (power01 > 0.22) label = 'SMOOTH APPROACH';

  const mph = Math.max(3, Math.round(speed * 2.1));
  let sub = `${mph} MPH`;
  if (spinY > 0.35) sub += ' · ↻ SLICE SPIN';
  else if (spinY < -0.35) sub += ' · ↺ HOOK SPIN';

  strikeLabel.textContent = label;
  strikeSub.textContent = sub;
  strikeCallout.classList.remove('hidden');
  clearTimeout(calloutTimer);
  calloutTimer = setTimeout(() => strikeCallout.classList.add('hidden'), 1450);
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
  onHazard(kind, pos) {
    strokesThisHole += 1;
    updateHud();
    if (kind === 'water') {
      audio.playSplash();
      particles.emitSplash(pos);
      showToast('Walked the Plank! +1 Stroke');
    } else {
      audio.playSplash();
      showToast('Lost at Sea! +1 Stroke');
    }
  },
  onMechanismStuck(stuckPos, teePos) {
    audio.playMechanismReset();
    particles.emitReset(stuckPos);
    particles.emitReset(teePos);
    ballTrailPts.length = 0;
    swipe.cancelAim();
    showToast('Stuck in Mechanism! Reset to Start', 1900, 'info');
  },
  onRecovered() {
    ballTrailPts.length = 0;
  },
  onBallStopped() {
    ballTrailPts.length = 0;
  },
  onHoleSunk() {
    const isHoleInOne = strokesThisHole === 1;
    const underPar = strokesThisHole < currentCourse.par;
    audio.playHoleSunk(isHoleInOne, underPar);
    audio.setSlowMo(false);
    slowMoVignette.classList.add('hidden');
    particles.emitConfetti(
      new THREE.Vector3(currentCourse.cup.x, currentCourse.cup.y + 0.35, currentCourse.cup.z),
      isHoleInOne
    );

    // Record score & save personal bests
    roundScores[currentHoleIdx] = strokesThisHole;
    const prevBest = saveData.bestHoles[currentCourse.id];
    if (!prevBest || strokesThisHole < prevBest) {
      saveData.bestHoles[currentCourse.id] = strokesThisHole;
      writeSave(saveData);
    }
    updateHud();

    setTimeout(() => {
      if (mode !== 'playing') return;
      showHoleComplete();
    }, 950);
  },
});

const swipe = new SwipeController(canvas, camera, scene, {
  onSwingStart() {
    audio.unlock();
  },
  onPowerTick() {
    audio.vibrate(6);
  },
  onAimUpdate({ active, cancelled, power01, mph }) {
    if (!active) {
      powerMeter.classList.add('hidden');
      if (mode === 'playing') bottomHint.classList.remove('hidden');
      return;
    }
    bottomHint.classList.add('hidden');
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
    if (power01 > 0.8) {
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
  onStrike({ vx, vz, speed, power01, spinY, hopVy }) {
    if (mode !== 'playing') return;
    if (!physics.strike(vx, vz, spinY, hopVy, strokesThisHole + 1)) return;

    strokesThisHole += 1;
    swipe.showTutorialGhost = false;
    updateHud();

    const hasSpin = Math.abs(spinY) > 0.35;
    audio.playStrike(power01, hasSpin);
    particles.emitStrike(physics.pos, power01, hasSpin);
    showStrikeCallout(power01, speed, spinY);

    ballTrailPts.length = 0;
    ballTrailMat.color.set(hasSpin ? '#d094ff' : power01 > 0.65 ? '#ff9f68' : '#fff7d6');
    shakeIntensity = Math.min(0.16, power01 * 0.14);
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

function updateHud() {
  hudHoleNum.textContent = `${currentCourse.id}/${COURSES.length}`;
  hudHoleName.textContent = currentCourse.name;
  hudPar.textContent = currentCourse.par;
  hudStrokes.textContent = strokesThisHole;
  const { diff } = computeRunningVsPar();
  hudTotal.textContent = formatVsPar(diff);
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
  currentHoleIdx = index;
  currentCourse = COURSES[index];
  strokesThisHole = 0;
  swipe.cancelAim();

  // Swap 3D diorama
  if (currentDiorama) {
    scene.remove(currentDiorama.root);
  }
  particles.clear();
  currentDiorama = buildCourseDiorama(currentCourse, mats);
  scene.add(currentDiorama.root);

  physics.loadCourse(currentCourse);
  ballTrailPts.length = 0;
  resetCameraToHole(currentCourse, instantCam);

  swipe.showTutorialGhost = index === 0;
  hintText.textContent = currentCourse.hint;
  updateHud();
}

function startPlaying(holeIndex = 0) {
  audio.unlock();
  titleScreen.classList.add('hidden');
  holeCompleteScreen.classList.add('hidden');
  holesModal.classList.add('hidden');
  roundCompleteScreen.classList.add('hidden');
  hud.classList.remove('hidden');
  bottomHint.classList.remove('hidden');

  mode = 'playing';
  swipe.enabled = true;
  loadHole(holeIndex, false);
}

function showHoleComplete() {
  mode = 'holeComplete';
  swipe.enabled = false;
  const isLast = currentHoleIdx === COURSES.length - 1;
  const allPlayed = roundScores.every((s) => s !== null);

  completeKicker.textContent = `HOLE ${currentCourse.id} COMPLETE`;
  completeVerdict.textContent = verdictText(strokesThisHole, currentCourse.par);
  completeStrokes.textContent = strokesThisHole;
  completePar.textContent = currentCourse.par;
  const { diff } = computeRunningVsPar();
  completeTotal.textContent = formatVsPar(diff);
  btnNextHole.textContent = isLast && allPlayed ? 'VIEW SCORECARD →' : isLast ? 'FINISH ROUND →' : 'NEXT HOLE →';

  holeCompleteScreen.classList.remove('hidden');
}

function showRoundComplete() {
  mode = 'roundComplete';
  swipe.enabled = false;
  holeCompleteScreen.classList.add('hidden');

  const total = roundScores.reduce((a, b) => a + (b ?? 0), 0);
  const diff = total - TOTAL_PAR;
  const allPlayed = roundScores.every((s) => s !== null);

  if (allPlayed && (saveData.bestRound === null || total < saveData.bestRound)) {
    saveData.bestRound = total;
    writeSave(saveData);
    updateBestBanner();
  }

  roundTitle.textContent = diff <= -4 ? 'PIRATE KING!' : diff <= 0 ? 'CAPTAIN UNDER PAR!' : 'VOYAGE COMPLETE!';
  roundStrokes.textContent = total;
  roundVsPar.textContent = formatVsPar(diff);
  roundBest.textContent = saveData.bestRound ?? total;

  roundBreakdown.innerHTML = COURSES.map((c, idx) => {
    const s = roundScores[idx];
    const sTxt = s === null ? '—' : `${s} (Par ${c.par})`;
    return `<div class="rb-item"><div>Hole ${c.id}</div><strong>${sTxt}</strong></div>`;
  }).join('');

  roundCompleteScreen.classList.remove('hidden');
}

function openHolesModal() {
  scPar.textContent = TOTAL_PAR;
  const { diff } = computeRunningVsPar();
  scTotal.textContent = formatVsPar(diff);

  const renderTile = (c, idx) => {
    const curScore = roundScores[idx];
    const best = saveData.bestHoles[c.id];
    const scoreLine =
      curScore !== null
        ? `Scored <strong>${curScore}</strong>`
        : best
        ? `Best <strong>${best}</strong> · Par ${c.par}`
        : `Par <strong>${c.par}</strong>`;
    return `
      <button class="hole-tile ${idx === currentHoleIdx ? 'current' : ''}" data-hole="${idx}">
        <span class="ht-num">HOLE ${c.id}</span>
        <span class="ht-name">${c.name}</span>
        <span class="ht-score">${scoreLine}</span>
      </button>
    `;
  };

  holeGrid.innerHTML =
    `<div class="hole-section-label">FRONT 9 · BUCCANEER'S HARBOR</div>` +
    COURSES.slice(0, 9).map((c, i) => renderTile(c, i)).join('') +
    `<div class="hole-section-label">BACK 9 · SKULL REEF &amp; FORTRESS</div>` +
    COURSES.slice(9).map((c, i) => renderTile(c, i + 9)).join('');

  holeGrid.querySelectorAll('.hole-tile').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.hole);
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
document.getElementById('btn-play').addEventListener('click', () => {
  roundScores = new Array(COURSES.length).fill(null);
  startPlaying(0);
});

document.getElementById('btn-title-holes').addEventListener('click', () => {
  audio.unlock();
  openHolesModal();
});

document.getElementById('btn-holes').addEventListener('click', () => {
  openHolesModal();
});

document.getElementById('btn-close-holes').addEventListener('click', () => {
  holesModal.classList.add('hidden');
  if (mode === 'playing') swipe.enabled = true;
});

document.getElementById('btn-reset-round').addEventListener('click', () => {
  roundScores = new Array(COURSES.length).fill(null);
  startPlaying(0);
});

btnNextHole.addEventListener('click', () => {
  if (currentHoleIdx < COURSES.length - 1) {
    startPlaying(currentHoleIdx + 1);
  } else {
    showRoundComplete();
  }
});

document.getElementById('btn-replay-hole').addEventListener('click', () => {
  startPlaying(currentHoleIdx);
});

document.getElementById('btn-play-again').addEventListener('click', () => {
  roundScores = new Array(COURSES.length).fill(null);
  startPlaying(0);
});

document.getElementById('btn-restart').addEventListener('click', () => {
  if (mode !== 'playing') return;
  loadHole(currentHoleIdx, false);
  showToast('Hole Reset', 900);
});

document.getElementById('btn-recenter').addEventListener('click', () => {
  resetCameraToHole(currentCourse, false);
});

btnCamera.addEventListener('click', () => {
  swipe.lookMode = !swipe.lookMode;
  btnCamera.classList.toggle('active', swipe.lookMode);
  hintText.textContent = swipe.lookMode
    ? 'Look Mode: Drag to orbit camera • Tap Eye icon to return to Swing Mode'
    : currentCourse.hint;
});

document.getElementById('btn-sound').addEventListener('click', () => {
  audio.setMuted(!audio.muted);
  iconSoundOn.classList.toggle('hidden', audio.muted);
  iconSoundOff.classList.toggle('hidden', !audio.muted);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ============================================================
// MAIN RENDER & SIMULATION LOOP
// ============================================================
loadHole(0, true);
updateBestBanner();

let prevTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const realDt = Math.min(0.05, (now - prevTime) / 1000);
  prevTime = now;
  const realTime = now / 1000;

  // 1. Physics & slow-mo update
  const timeScale = mode === 'playing' ? physics.update(realDt) : 1.0;

  // 2. Sync golf ball mesh, contact shadow & trail
  ballMesh.position.copy(physics.pos);
  ballMesh.quaternion.copy(physics.quat);
  ballMesh.visible = physics.state !== 'hazard';

  const g = queryGround(currentCourse, physics.pos.x, physics.pos.y - BALL_RADIUS, physics.pos.z);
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
  audio.updateRolling(physics.rollSoundSpeed, physics.surfaceType);
  if (physics.state === 'moving') {
    ballTrailPts.push(physics.pos.clone());
    if (ballTrailPts.length > BALL_TRAIL_LEN) ballTrailPts.shift();

    if (Math.abs(physics.spinY) > 0.35) {
      spinParticleAcc += realDt * timeScale;
      if (spinParticleAcc > 0.035) {
        spinParticleAcc = 0;
        particles.emitSpinSparkle(physics.pos, Math.sign(physics.spinY));
      }
    }
    if (physics.grounded && physics.surfaceType === 'sand' && physics.rollSoundSpeed > 0.8) {
      sandParticleAcc += realDt * timeScale;
      if (sandParticleAcc > 0.06) {
        sandParticleAcc = 0;
        particles.emitSand(physics.pos);
      }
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

  // 3. Animate diorama (water, boost chevrons, windmill/gates/turnstile, flag) & clouds
  currentDiorama?.update(physics.courseTime, realTime, physics.pos);
  clouds.userData.update(realTime);
  particles.update(realDt * timeScale);
  swipe.update(realTime, physics.pos, physics.state === 'ready', currentCourse.cup);

  // 4. Smooth Camera Controller (Title orbit, Gameplay tracking, Slow-Mo cinematic zoom)
  if (mode === 'title') {
    camState.targetYaw = realTime * 0.22;
    camState.targetPitch = 0.62;
    camState.targetDistance = 14.5 * portraitDistanceScale();
    camState.targetLook.set(0, 0.2, 0);
  } else if (physics.isSlowMo) {
    // Dramatic low-angle zoom between ball and cup!
    camState.targetLook.set(
      (physics.pos.x + currentCourse.cup.x) * 0.5,
      currentCourse.cup.y + 0.15,
      (physics.pos.z + currentCourse.cup.z) * 0.5
    );
  } else if (physics.state === 'moving') {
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
    slowMo: physics.isSlowMo,
  }),
  loadHole: (idx) => startPlaying(idx),
  strikeDirect: (vx, vz, spinY = 0) => {
    if (mode !== 'playing') startPlaying(currentHoleIdx);
    if (!physics.strike(vx, vz, spinY, 0, strokesThisHole + 1)) return;
    strokesThisHole += 1;
    updateHud();
  },
};
