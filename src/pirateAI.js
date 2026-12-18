import { resolveBallCollision, queryGround } from './physics.js';

/**
 * Captain Blackputt — AI Pirate Opponent for VS Mode
 * Uses lightweight deterministic physics rollouts to plan putts, bank shots,
 * puzzle triggers, special ball usage, and opportunistic broadside bumps.
 */

export const PIRATE_NAME = 'Capt. Blackputt';

const TAUNTS = {
  playerHitPirate: [
    'Avast! Ye bumped me ball!',
    'Watch the cannonfire, landlubber!',
    'Oi! Keep yer dimples to yerself!',
    'Trying to scuttle me shot, eh?!',
  ],
  pirateHitPlayer: [
    'Broadside! Har har har!',
    'Outta me way, scallywag!',
    "That'll teach ye to park there!",
    'Clear the deck, matey!',
  ],
  playerKnockedPirateOOB: [
    'Blimey! Back to the tee with me!',
    "Curse ye! Me ball's sleepin' with the fishes!",
    'Ye sent me overboard! Mark me words...',
  ],
  pirateKnockedPlayerOOB: [
    'Walk the plank, landlubber! Har har!',
    "Down to Davy Jones' locker with ye!",
    'Back to the start with ye, matey!',
  ],
  playerSunkPirate: [
    'Har har! Thanks for the assist, matey!',
    'Much obliged! Ye sunk me ball for me!',
    'Best caddy on the seven seas!',
  ],
  pirateSunkPlayer: [
    'Blast! I knocked ye right into the cup!',
    "Barnacles! Didn't mean to help ye!",
  ],
  pirateBirdie: [
    "Arrr! That's how a Captain putts!",
    'Dead-eye Blackputt strikes again!',
  ],
  pirateCap: [
    "Blasted winds! I'll take the +3 cap...",
    'Curse this hole! Onward to the next!',
  ],
  pirateSpecial: {
    curve: 'Capt. Blackputt loads a Curve Ball!',
    cannon: 'Capt. Blackputt loads a Cannon Ball!',
    magic: 'Capt. Blackputt invokes a Magic Ball!',
    wing: 'Capt. Blackputt spreads a Wing Ball!',
    light: 'Capt. Blackputt ignites a Light Ball!',
  },
};

const STEAMPUNK_TAUNTS = {
  playerHitPirate: [
    'By my brass gears! You bumped my ball!',
    'Mind the clockwork, amateur!',
    'Trying to jam my mechanism, eh?!',
  ],
  pirateHitPlayer: [
    'Full steam ahead! Out of my way!',
    'Precision brass deflection!',
    'Consider yourself steamrolled!',
  ],
  playerKnockedPirateOOB: [
    'Blast! Recalibrating back at the tee!',
    'My springs! You knocked me off the gantry!',
  ],
  pirateKnockedPlayerOOB: [
    'Down the aether canal with you!',
    'Back to the starting platform!',
  ],
  playerSunkPirate: [
    'Splendid assist! Right into the brass cup!',
    'Thank you kindly for the clockwork tap-in!',
  ],
  pirateSunkPlayer: [
    'Drats! A miscalculation in your favor!',
  ],
  pirateBirdie: [
    'Like clockwork! Baron Gearputt strikes!',
    'Pure Victorian engineering!',
  ],
  pirateCap: [
    'Confounded pistons! Taking the +3 cap...',
  ],
  pirateSpecial: {
    curve: 'Baron Gearputt loads a Curve Ball!',
    cannon: 'Baron Gearputt loads a Cannon Ball!',
    magic: 'Baron Gearputt invokes a Magic Ball!',
    wing: 'Baron Gearputt deploys a Wing Ball!',
    light: 'Baron Gearputt ignites a Light Ball!',
  },
};

const MOUNTAIN_TAUNTS = {
  playerHitPirate: [
    'By the molten core! Watch your swing!',
    'Trying to knock me into the lava?!',
    'Mind the magma, challenger!',
  ],
  pirateHitPlayer: [
    'Volcanic impact! Out of my way!',
    'Feel the heat of the Earth’s Core!',
    'Right toward the lava pit!',
  ],
  playerKnockedPirateOOB: [
    'Argh! Back to the cavern entrance!',
    'Scorched! Returning to the tee!',
  ],
  pirateKnockedPlayerOOB: [
    'Into the magma with you!',
    'Back to the starting ledge!',
  ],
  playerSunkPirate: [
    'Ha! Thanks for knocking me right in!',
    'Appreciated, delver!',
  ],
  pirateSunkPlayer: [
    'Curses! I knocked you into the cup!',
  ],
  pirateBirdie: [
    'Forged in fire! Lord Magmaputt strikes!',
    'Master of the deep dungeons!',
  ],
  pirateCap: [
    'Blasted fireballs! Taking the +3 cap...',
  ],
  pirateSpecial: {
    curve: 'Lord Magmaputt loads a Curve Ball!',
    cannon: 'Lord Magmaputt loads a Cannon Ball!',
    magic: 'Lord Magmaputt invokes a Magic Ball!',
    wing: 'Lord Magmaputt spreads a Wing Ball!',
    light: 'Lord Magmaputt ignites a Light Ball!',
  },
};

export function getPirateTaunt(event, extra = null, realmId = 'pirate') {
  const bank =
    realmId === 'steampunk'
      ? STEAMPUNK_TAUNTS
      : realmId === 'mountain'
      ? MOUNTAIN_TAUNTS
      : TAUNTS;
  if (event === 'pirateSpecial' && extra && bank.pirateSpecial[extra]) {
    return bank.pirateSpecial[extra];
  }
  const list = bank[event];
  if (!Array.isArray(list) || list.length === 0) return '';
  return list[Math.floor(Math.random() * list.length)];
}

/** Pick the Pirate's primary target (cup, uncollected gem, or unsolved puzzle node) */
function pickPrimaryTarget(course, piratePhysics) {
  const px = piratePhysics.pos.x;
  const pz = piratePhysics.pos.z;

  // 1. If cup is hidden behind gems, aim for nearest uncollected gem
  if (!piratePhysics.cupRevealed && course.gems && course.gems.length > 0) {
    let best = null;
    let bestD = Infinity;
    for (let i = 0; i < course.gems.length; i++) {
      if (piratePhysics.collectedGems.has(i)) continue;
      const g = course.gems[i];
      const d = Math.hypot(g.x - px, g.z - pz);
      if (d < bestD) {
        bestD = d;
        best = { x: g.x, z: g.z, kind: 'gem' };
      }
    }
    if (best) return best;
  }

  // 1b. If a closed lockedDoor exists whose key is on this hole and not yet owned, grab the key!
  if (course.puzzleGates && course.dungeonKeys && course.dungeonKeys.length > 0) {
    for (const g of course.puzzleGates) {
      if (g.kind !== 'lockedDoor' || piratePhysics.openGates.has(g.id)) continue;
      if (piratePhysics.ownedKeys?.has(g.requiredKey)) continue;
      const keyObj = course.dungeonKeys.find((k) => k.id === g.requiredKey);
      if (keyObj) {
        return { x: keyObj.x, z: keyObj.z, kind: 'puzzle' };
      }
    }
  }

  // 1c. If there is an uncompleted vertical loop blocking the way, drive straight through its entrance!
  if (course.loops && course.loops.length > 0) {
    for (let i = 0; i < course.loops.length; i++) {
      const lp = course.loops[i];
      if (!piratePhysics.completedLoops?.has(i) && pz > lp.zCenter - 0.15) {
        return { x: lp.entryX, z: lp.zCenter - 0.65, kind: 'loop' };
      }
    }
  }

  // 2. If cup is sealed, a dormant hydraulic lift needs power, or closed puzzle gates exist,
  //    target nearest relevant unactivated node (preferring nodes on the ball's current elevation tier!)
  const hasClosedGate =
    course.puzzleGates &&
    course.puzzleGates.some((g) => !piratePhysics.openGates.has(g.id));
  const hasDormantLift = (course.surfaces || []).some(
    (s) => s.hydraulicLift?.activateGateId && !piratePhysics.openGates.has(s.hydraulicLift.activateGateId)
  );
  if ((piratePhysics.cupSealed || hasClosedGate || hasDormantLift) && course.puzzleNodes && course.puzzleNodes.length > 0) {
    const curY = piratePhysics.pos.y - 0.19;
    const isSameTier = (n) => Math.abs((n.y ?? 0) - curY) < 0.85;

    // Check bells in order on the current tier first
    let nextBell = null;
    for (let i = 0; i < course.puzzleNodes.length; i++) {
      const n = course.puzzleNodes[i];
      if (n.kind === 'bell' && !piratePhysics.activatedNodes.has(i) && isSameTier(n)) {
        if (!nextBell || (n.order ?? 99) < (nextBell.order ?? 99)) {
          nextBell = { x: n.x, z: n.z, order: n.order ?? 99, kind: 'puzzle' };
        }
      }
    }
    if (nextBell) return nextBell;

    let bestTier = null;
    let bestTierD = Infinity;
    let bestAny = null;
    let bestAnyD = Infinity;
    for (let i = 0; i < course.puzzleNodes.length; i++) {
      const n = course.puzzleNodes[i];
      if (n.kind === 'crystalSwitch') continue;
      if (n.kind === 'clockWheel' || n.kind === 'helmWheel') {
        // Only target a clock wheel if at least one of its gates is currently closed
        const opensClosed = (n.toggleGateIds || []).some((gid) => !piratePhysics.openGates.has(gid));
        if (!opensClosed) continue;
      } else if (piratePhysics.activatedNodes.has(i)) {
        continue;
      }
      // Skip unlit braziers unless we have fire element, prefer already-lit fire source
      if (n.kind === 'brazier' && !n.lit && piratePhysics.ballElement !== 'fire') continue;
      if (n.kind === 'impactPad' && Array.isArray(n.aiAimPoints) && n.aiAimPoints.length > 0) {
        let bestRamp = null;
        let bestRampD = Infinity;
        for (const [ax, az] of n.aiAimPoints) {
          const rd = Math.hypot(ax - px, az - pz);
          if (rd < bestRampD) {
            bestRampD = rd;
            bestRamp = { x: ax, z: az - 2.2, kind: 'puzzle' };
          }
        }
        if (bestRamp) return bestRamp;
      }
      const d = Math.hypot(n.x - px, n.z - pz);
      if (isSameTier(n) && d < bestTierD) {
        bestTierD = d;
        bestTier = { x: n.x, z: n.z, kind: 'puzzle' };
      }
      if (d < bestAnyD) {
        bestAnyD = d;
        bestAny = { x: n.x, z: n.z, kind: 'puzzle' };
      }
    }
    if (bestTier) return bestTier;
    if (bestAny) return bestAny;
  }

  // 3. Default: the cup!
  return { x: course.cup.x, z: course.cup.z, kind: 'cup' };
}

/** Decide if Captain Blackputt should equip one of his available special balls for this shot */
export function choosePirateSpecialBall(course, piratePhysics, playerPhysics, pirateSpecialBalls, target) {
  const isAvail = (t) => pirateSpecialBalls[t] === 'ready' || pirateSpecialBalls[t] === 'active';
  const distToTarget = Math.hypot(target.x - piratePhysics.pos.x, target.z - piratePhysics.pos.z);

  // If already active this hole, prefer using it unless very close to cup
  for (const t of ['wing', 'magic', 'cannon', 'curve']) {
    if (pirateSpecialBalls[t] === 'active' && distToTarget > 2.2) {
      return t;
    }
  }

  // Don't waste a fresh special ball on a tap-in putt
  if (distToTarget < 3.2) return 'standard';

  // Wing Ball: if water lies along the straight line to target
  if (isAvail('wing')) {
    let waterSamples = 0;
    for (let s = 1; s <= 6; s++) {
      const u = s / 7;
      const sx = piratePhysics.pos.x + (target.x - piratePhysics.pos.x) * u;
      const sz = piratePhysics.pos.z + (target.z - piratePhysics.pos.z) * u;
      const g = queryGround(course, sx, piratePhysics.pos.y, sz, piratePhysics.openGates);
      if (!g || g.surf.type === 'water') waterSamples++;
    }
    if (waterSamples >= 2) return 'wing';
  }

  // Magic Ball: strong wind, rain, or lightning
  if (isAvail('magic')) {
    const windMph = course.weather?.wind?.mph || 0;
    const rain = course.weather?.rain || 0;
    if (windMph >= 9 || rain >= 0.4 || Boolean(course.weather?.lightningSpot)) {
      return 'magic';
    }
  }

  // Cannon Ball: if player is within broadside range OR course has sand/bumpers
  if (isAvail('cannon')) {
    const playerOnCourse =
      playerPhysics && !playerPhysics.isHiddenOnTee && playerPhysics.state === 'ready';
    const distToPlayer = playerOnCourse
      ? Math.hypot(playerPhysics.pos.x - piratePhysics.pos.x, playerPhysics.pos.z - piratePhysics.pos.z)
      : Infinity;
    const hasObstacles = (course.bumpers?.length || 0) > 0 || (course.movers?.length || 0) > 0;
    if (distToPlayer < 7.5 || hasObstacles) {
      return 'cannon';
    }
  }

  // Curve Ball: longer shots with walls
  if (isAvail('curve') && distToTarget > 6.5) {
    return 'curve';
  }

  return 'standard';
}

/** Run a fast headless rollout of a single candidate shot */
function simulateCandidate(
  piratePhysics,
  playerPhysics,
  vx,
  vz,
  spinY,
  ballType,
  target,
  startDist,
  playerStartDist
) {
  const simP = piratePhysics.cloneForSim();
  const trackPlayer =
    playerPhysics &&
    !playerPhysics.isHiddenOnTee &&
    (playerPhysics.state === 'ready' || playerPhysics.state === 'moving');
  const simU = trackPlayer ? playerPhysics.cloneForSim() : null;

  const initGems = simP.collectedGems.size;
  const initNodes = simP.activatedNodes.size;
  const initGates = simP.openGates.size;
  const initChests = simP.openedChests.size;
  const initCupRevealed = simP.cupRevealed;
  const initCupSealed = simP.cupSealed;

  let hitPlayer = false;
  simP.strike(vx, vz, spinY, 0, simP.currentStroke + 1, ballType);

  const dt = 1 / 75;
  const maxSteps = 185; // ~2.46s of simulated flight
  for (let i = 0; i < maxSteps; i++) {
    simP.courseTime += dt;
    if (simP.state === 'moving') {
      simP.step(dt);
    }
    if (simU) {
      simU.courseTime = simP.courseTime;
      if (simU.state === 'moving') {
        simU.step(dt);
      }
      if (
        (simP.state === 'moving' || simP.state === 'ready') &&
        (simU.state === 'moving' || simU.state === 'ready')
      ) {
        if (resolveBallCollision(simU, simP, null, 'pirate')) {
          hitPlayer = true;
        }
      }
    }
    const pDone = simP.state !== 'moving';
    const uDone = !simU || simU.state !== 'moving';
    if (pDone && uDone) break;
  }

  // Evaluate outcome
  if (simP.state === 'hazard') {
    return { score: -6000, hitPlayer: false, sunk: false };
  }

  if (simP.state === 'sunk') {
    // Huge win unless we accidentally sunk the player too (still great to sink!)
    let s = 12000;
    if (simU && simU.state === 'sunk') s -= 1500;
    return { score: s, hitPlayer, sunk: true };
  }

  const endDist = Math.hypot(target.x - simP.pos.x, target.z - simP.pos.z);
  let score = (startDist - endDist) * 115 - endDist * 45;

  // Reward puzzle progress, gems, chests
  if (simP.collectedGems.size > initGems) score += 1400;
  if (simP.activatedNodes.size > initNodes) score += 1200;
  if (simP.openGates.size > initGates) score += 1500;
  if (simP.cupRevealed && !initCupRevealed) score += 2000;
  if (!simP.cupSealed && initCupSealed) score += 2000;
  if (simP.openedChests.size > initChests) score += 420;

  // Small penalty for landing in sand
  if (simP.surfaceType === 'sand') score -= 180;

  // Evaluate broadside sabotage value!
  if (hitPlayer && simU) {
    if (simU.state === 'sunk') {
      // Oops! Don't intentionally knock the player into the cup!
      score -= 8000;
    } else if (simU.state === 'hazard') {
      // Knocked player into water/OOB — pirate loves this!
      score += 850;
    } else {
      const playerEndDist = Math.hypot(
        piratePhysics.course.cup.x - simU.pos.x,
        piratePhysics.course.cup.z - simU.pos.z
      );
      const pushedAway = playerEndDist - playerStartDist;
      if (pushedAway > 0.6) {
        score += Math.min(550, pushedAway * 130);
      } else if (pushedAway < -0.5) {
        // Don't knock player closer to the cup
        score -= 350;
      }
    }
  }

  return { score, hitPlayer, sunk: false };
}

/**
 * Plan Captain Blackputt's next shot.
 * Returns { vx, vz, spinY, hopVy, ballType, power01, isSabotage }
 */
export function planPirateShot(course, piratePhysics, playerPhysics, pirateSpecialBalls) {
  const target = pickPrimaryTarget(course, piratePhysics);
  const ballType = choosePirateSpecialBall(
    course,
    piratePhysics,
    playerPhysics,
    pirateSpecialBalls,
    target
  );

  const px = piratePhysics.pos.x;
  const pz = piratePhysics.pos.z;
  const dx = target.x - px;
  const dz = target.z - pz;
  const startDist = Math.hypot(dx, dz);
  const baseAngle = Math.atan2(dz, dx);

  const playerOnCourse =
    playerPhysics && !playerPhysics.isHiddenOnTee && playerPhysics.state === 'ready';
  const playerStartDist = playerOnCourse
    ? Math.hypot(course.cup.x - playerPhysics.pos.x, course.cup.z - playerPhysics.pos.z)
    : 0;

  // Build candidate (angle, speed, spinY) tuples
  const candidates = [];

  // Speeds scaled for distance (with min/max matching player swipe limits: 1.4 .. 21.5)
  const idealSpeed = Math.max(2.1, Math.min(18.5, startDist * 1.42 + 1.1));
  const powerSet =
    startDist < 2.2
      ? [idealSpeed * 0.72, idealSpeed * 0.95, idealSpeed * 1.2]
      : [
          Math.max(2.5, idealSpeed * 0.68),
          Math.min(20.5, idealSpeed * 1.0),
          Math.min(21.2, idealSpeed * 1.38),
        ];

  const angleOffsetsDeg = [0, -7, 7, -16, 16, -30, 30, -52, 52, -80, 80];
  for (const deg of angleOffsetsDeg) {
    const rad = baseAngle + (deg * Math.PI) / 180;
    const speeds = Math.abs(deg) <= 16 ? powerSet : [Math.min(19.5, Math.max(9.0, idealSpeed * 1.15))];
    for (const spd of speeds) {
      candidates.push({ angle: rad, speed: spd, spinY: 0 });
    }
  }

  // Curve ball candidates (try hook & slice bends)
  if (ballType === 'curve') {
    for (const spinSign of [-1, 1]) {
      for (const deg of [-22, 0, 22]) {
        const rad = baseAngle + (deg * Math.PI) / 180;
        candidates.push({
          angle: rad,
          speed: Math.min(19.0, Math.max(8.5, idealSpeed * 1.1)),
          spinY: spinSign * 5.8,
        });
      }
    }
  }

  // Opportunistic broadside candidates aimed straight at the player's ball!
  if (playerOnCourse) {
    const pdx = playerPhysics.pos.x - px;
    const pdz = playerPhysics.pos.z - pz;
    const pDist = Math.hypot(pdx, pdz);
    if (pDist > 0.35 && pDist < 10.5) {
      const pAng = Math.atan2(pdz, pdx);
      const smashSpd = Math.min(20.5, Math.max(8.5, pDist * 1.8 + 5.5));
      candidates.push({ angle: pAng, speed: smashSpd, spinY: 0 });
      candidates.push({ angle: pAng + 0.05, speed: smashSpd * 0.85, spinY: 0 });
      candidates.push({ angle: pAng - 0.05, speed: smashSpd * 0.85, spinY: 0 });
    }
  }

  // Evaluate all candidates
  let best = null;
  for (const c of candidates) {
    const vx = Math.cos(c.angle) * c.speed;
    const vz = Math.sin(c.angle) * c.speed;
    const res = simulateCandidate(
      piratePhysics,
      playerPhysics,
      vx,
      vz,
      c.spinY,
      ballType,
      target,
      startDist,
      playerStartDist
    );
    if (!best || res.score > best.score) {
      best = { ...c, ...res };
    }
  }

  // Fallback if somehow every shot went into hazard
  if (!best) {
    best = { angle: baseAngle, speed: Math.min(10, idealSpeed), spinY: 0, hitPlayer: false, sunk: false };
  }

  // Subtle human-like variance so Captain Blackputt is competitive & fun, not an unbeatable robot
  const angleJitter = best.sunk
    ? (Math.random() - 0.5) * 0.032 // ±0.9° on sinkable putts
    : (Math.random() - 0.5) * 0.055; // ±1.6° on longer shots
  const speedJitter = 1 + (Math.random() - 0.5) * 0.06;

  const finalAngle = best.angle + angleJitter;
  const finalSpeed = Math.max(1.5, Math.min(21.4, best.speed * speedJitter));
  const power01 = Math.max(0.05, Math.min(1, (finalSpeed - 1.35) / 20.2));
  const hopVy = power01 > 0.85 ? (power01 - 0.85) * 2.4 : 0;

  return {
    vx: Math.cos(finalAngle) * finalSpeed,
    vz: Math.sin(finalAngle) * finalSpeed,
    dirX: Math.cos(finalAngle),
    dirZ: Math.sin(finalAngle),
    speed: finalSpeed,
    spinY: best.spinY,
    hopVy,
    ballType,
    power01,
    isSabotage: Boolean(best.hitPlayer),
  };
}
