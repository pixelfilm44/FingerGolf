import * as THREE from 'three';

/**
 * Lightweight 3D Shaded Particle System
 * Grass sparks on strike, sand puffs, water splashes, bumper glow bursts,
 * curved-shot spin sparkles, and celebratory hole-in-one confetti!
 */

export class ParticleSystem {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
    this.particles = [];

    this.geos = {
      box: new THREE.BoxGeometry(0.11, 0.11, 0.11),
      confetti: new THREE.BoxGeometry(0.15, 0.025, 0.09),
      sphere: new THREE.IcosahedronGeometry(0.08, 0),
    };
  }

  spawnBurst(pos, { count = 12, colors = ['#ffffff'], speed = 4, up = 3, life = 0.65, shape = 'sphere', gravity = 12, scale = 1 }) {
    for (let i = 0; i < count; i++) {
      const col = colors[i % colors.length];
      const mat = new THREE.MeshStandardMaterial({
        color: col,
        roughness: 0.45,
        emissive: col,
        emissiveIntensity: 0.25,
        flatShading: true,
      });
      const mesh = new THREE.Mesh(this.geos[shape] || this.geos.sphere, mat);
      mesh.position.copy(pos);
      const a = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      const vel = new THREE.Vector3(
        Math.cos(a) * spd,
        (0.45 + Math.random() * 0.75) * up,
        Math.sin(a) * spd
      );
      const s = scale * (0.65 + Math.random() * 0.75);
      mesh.scale.setScalar(s);
      this.group.add(mesh);

      this.particles.push({
        mesh,
        vel,
        rotVel: new THREE.Vector3((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12),
        life,
        maxLife: life,
        gravity,
        baseScale: s,
      });
    }
  }

  emitStrike(pos, power01, hasSpin) {
    const colors = hasSpin
      ? ['#c77dff', '#ffd166', '#ffffff']
      : power01 > 0.65
      ? ['#ff7b54', '#ffd166', '#ffffff']
      : ['#8ce99a', '#d8f5a2', '#ffffff'];
    this.spawnBurst(pos, {
      count: Math.round(7 + power01 * 12),
      colors,
      speed: 2.2 + power01 * 4.5,
      up: 2.0 + power01 * 3.0,
      life: 0.48,
      shape: 'sphere',
      gravity: 11,
      scale: 0.75 + power01 * 0.5,
    });
  }

  emitSpinSparkle(pos, spinSign) {
    this.spawnBurst(pos, {
      count: 1,
      colors: [spinSign > 0 ? '#c77dff' : '#4cc9f0', '#ffe066'],
      speed: 0.8,
      up: 1.0,
      life: 0.38,
      shape: 'sphere',
      gravity: 1.5,
      scale: 0.65,
    });
  }

  emitBumper(pos) {
    this.spawnBurst(pos, {
      count: 14,
      colors: ['#ffd166', '#ff6f52', '#fff3bf'],
      speed: 4.8,
      up: 3.4,
      life: 0.55,
      shape: 'box',
      gravity: 12,
      scale: 0.9,
    });
  }

  emitSand(pos) {
    this.spawnBurst(pos, {
      count: 7,
      colors: ['#f0d399', '#e2bc78', '#fff0c8'],
      speed: 2.0,
      up: 2.4,
      life: 0.45,
      shape: 'sphere',
      gravity: 10,
      scale: 0.7,
    });
  }

  emitSplash(pos) {
    this.spawnBurst(pos, {
      count: 22,
      colors: ['#ffffff', '#90f1ef', '#48cae4'],
      speed: 3.8,
      up: 5.5,
      life: 0.78,
      shape: 'sphere',
      gravity: 14,
      scale: 1.1,
    });
  }

  emitReset(pos) {
    this.spawnBurst(pos, {
      count: 16,
      colors: ['#ffd166', '#4de0c8', '#ffffff'],
      speed: 3.4,
      up: 3.8,
      life: 0.6,
      shape: 'sphere',
      gravity: 9,
      scale: 0.9,
    });
  }

  emitConfetti(pos, isHoleInOne = false) {
    this.spawnBurst(pos, {
      count: isHoleInOne ? 65 : 36,
      colors: ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#c77dff', '#ffffff'],
      speed: isHoleInOne ? 6.2 : 4.5,
      up: isHoleInOne ? 8.8 : 6.8,
      life: 1.85,
      shape: 'confetti',
      gravity: 6.5,
      scale: isHoleInOne ? 1.35 : 1.05,
    });
  }

  emitTreasureOpen(pos, itemType = 'curve') {
    if (itemType === 'empty') {
      // Dusty cobweb puff for decoy empty chests!
      this.spawnBurst(pos, {
        count: 16,
        colors: ['#868e96', '#adb5bd', '#495057'],
        speed: 2.2,
        up: 2.8,
        life: 0.72,
        shape: 'sphere',
        gravity: 4.5,
        scale: 0.95,
      });
      return;
    }
    const themeCols =
      itemType === 'curve'
        ? ['#ffd859', '#c77dff', '#4cc9f0', '#fff3bf']
        : itemType === 'magic'
        ? ['#34d399', '#fde047', '#6ee7b7', '#ffffff']
        : ['#ffd859', '#ff6b35', '#ff922b', '#fff3bf'];
    this.spawnBurst(pos, {
      count: 34,
      colors: themeCols,
      speed: 4.8,
      up: 6.4,
      life: 1.05,
      shape: 'box',
      gravity: 11,
      scale: 1.05,
    });
  }

  emitMagicSparkle(pos) {
    this.spawnBurst(pos, {
      count: 2,
      colors: ['#34d399', '#fde047', '#ffffff'],
      speed: 1.0,
      up: 1.4,
      life: 0.48,
      shape: 'sphere',
      gravity: 1.2,
      scale: 0.65,
    });
  }

  emitGemCollect(pos, color = '#4cc9f0') {
    this.spawnBurst(pos, {
      count: 18,
      colors: [color, '#ffffff', '#fff3bf'],
      speed: 3.6,
      up: 4.4,
      life: 0.68,
      shape: 'box',
      gravity: 9.5,
      scale: 0.85,
    });
  }

  emitCupReveal(pos) {
    this.spawnBurst(pos, {
      count: 38,
      colors: ['#ffd166', '#34d399', '#4cc9f0', '#ffffff', '#c77dff'],
      speed: 4.8,
      up: 6.8,
      life: 1.15,
      shape: 'box',
      gravity: 9.0,
      scale: 1.05,
    });
  }

  emitWreckageCrash(pos) {
    // Splintered dark ship timber + eerie ghostly deck dust
    this.spawnBurst(pos, {
      count: 20,
      colors: ['#5c361d', '#3b2416', '#8c6239'],
      speed: 4.4,
      up: 4.8,
      life: 0.78,
      shape: 'box',
      gravity: 13,
      scale: 1.05,
    });
    this.spawnBurst(pos, {
      count: 10,
      colors: ['#5eead4', '#94a3b8', '#cbd5e1'],
      speed: 2.6,
      up: 2.4,
      life: 0.65,
      shape: 'sphere',
      gravity: 3.5,
      scale: 0.9,
    });
  }

  emitCannonSmoke(pos) {
    this.spawnBurst(pos, {
      count: 2,
      colors: ['#343a40', '#5c636a', '#ff7b29'],
      speed: 1.1,
      up: 1.6,
      life: 0.42,
      shape: 'sphere',
      gravity: 1.8,
      scale: 0.82,
    });
  }

  emitCannonSmash(pos) {
    // Fiery blast core + flying timber & iron debris
    this.spawnBurst(pos, {
      count: 24,
      colors: ['#ff5e3a', '#ff922b', '#ffd166', '#495057'],
      speed: 6.4,
      up: 5.8,
      life: 0.85,
      shape: 'box',
      gravity: 13,
      scale: 1.2,
    });
    this.spawnBurst(pos, {
      count: 14,
      colors: ['#704022', '#4d2c18', '#2f343a'],
      speed: 5.2,
      up: 6.6,
      life: 0.95,
      shape: 'confetti',
      gravity: 15,
      scale: 1.35,
    });
  }

  emitRainRipple(pos) {
    this.spawnBurst(pos, {
      count: 2,
      colors: ['#d0ebff', '#ffffff'],
      speed: 0.7,
      up: 1.15,
      life: 0.24,
      shape: 'sphere',
      gravity: 9.5,
      scale: 0.36,
    });
  }

  emitLightningStrike(pos, hitBall = false) {
    this.spawnBurst(pos, {
      count: hitBall ? 42 : 24,
      colors: ['#ffffff', '#74c0fc', '#a5f3fc', '#ffd43b'],
      speed: hitBall ? 7.2 : 5.4,
      up: hitBall ? 7.5 : 5.2,
      life: 0.85,
      shape: 'box',
      gravity: 12,
      scale: hitBall ? 1.15 : 0.9,
    });
    if (hitBall) {
      this.spawnBurst(pos, {
        count: 16,
        colors: ['#212529', '#495057', '#74c0fc'],
        speed: 3.4,
        up: 4.5,
        life: 0.95,
        shape: 'sphere',
        gravity: 3.5,
        scale: 1.15,
      });
    }
  }

  emitFireTrail(pos) {
    this.spawnBurst(pos, {
      count: 2,
      colors: ['#ff6b1a', '#ff922b', '#fff3bf'],
      speed: 1.1,
      up: 2.0,
      life: 0.38,
      shape: 'sphere',
      gravity: -2.0,
      scale: 0.72,
    });
  }

  emitElectricTrail(pos) {
    this.spawnBurst(pos, {
      count: 2,
      colors: ['#74c0fc', '#e7f5ff', '#fde047'],
      speed: 1.6,
      up: 1.8,
      life: 0.3,
      shape: 'box',
      gravity: 2.0,
      scale: 0.62,
    });
  }

  emitPuzzleBurst(pos, color = '#fde047') {
    this.spawnBurst(pos, {
      count: 22,
      colors: [color, '#ffffff', '#fde047'],
      speed: 4.2,
      up: 5.2,
      life: 0.78,
      shape: 'box',
      gravity: 9.5,
      scale: 0.95,
    });
  }

  emitWallShatter(pos) {
    this.spawnBurst(pos, {
      count: 28,
      colors: ['#78716c', '#57534e', '#fb923c', '#fde047'],
      speed: 6.2,
      up: 6.4,
      life: 0.95,
      shape: 'box',
      gravity: 14,
      scale: 1.2,
    });
  }

  emitBroadside(pos, cannonBoost = false) {
    this.spawnBurst(pos, {
      count: cannonBoost ? 28 : 18,
      colors: cannonBoost
        ? ['#ff6b2b', '#fbbf24', '#fef08a', '#ef4444']
        : ['#fbbf24', '#fef08a', '#ffffff', '#f97316'],
      speed: cannonBoost ? 6.8 : 4.6,
      up: cannonBoost ? 5.2 : 3.4,
      life: cannonBoost ? 0.85 : 0.6,
      shape: 'box',
      gravity: 12,
      scale: cannonBoost ? 1.15 : 0.9,
    });
  }

  emitLavaSplash(pos) {
    this.spawnBurst(pos, {
      count: 24,
      colors: ['#ff5500', '#ff922b', '#fef08a', '#292524'],
      speed: 4.2,
      up: 5.8,
      life: 0.85,
      shape: 'sphere',
      gravity: 13,
      scale: 1.15,
    });
  }

  emitFireballHit(pos) {
    this.spawnBurst(pos, {
      count: 28,
      colors: ['#ef4444', '#ff6b1a', '#fef08a', '#ffffff'],
      speed: 6.4,
      up: 5.6,
      life: 0.82,
      shape: 'box',
      gravity: 11,
      scale: 1.25,
    });
  }

  emitDoorReveal(pos, color = '#fde047') {
    this.spawnBurst(pos, {
      count: 24,
      colors: [color, '#a8a29e', '#57534e', '#ffffff'],
      speed: 4.5,
      up: 4.8,
      life: 0.85,
      shape: 'box',
      gravity: 12,
      scale: 1.05,
    });
  }

  emitKeyCollect(pos, color = '#38bdf8') {
    this.spawnBurst(pos, {
      count: 26,
      colors: [color, '#fde047', '#ffffff'],
      speed: 4.6,
      up: 5.8,
      life: 0.95,
      shape: 'box',
      gravity: 8.5,
      scale: 1.0,
    });
  }

  update(dt) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.group.remove(p.mesh);
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.vel.y -= p.gravity * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.rotVel.x * dt;
      p.mesh.rotation.y += p.rotVel.y * dt;
      p.mesh.rotation.z += p.rotVel.z * dt;

      const t = p.life / p.maxLife;
      p.mesh.scale.setScalar(p.baseScale * Math.min(1, t * 1.4));
    }
  }

  clear() {
    for (const p of this.particles) {
      this.group.remove(p.mesh);
      p.mesh.material.dispose();
    }
    this.particles.length = 0;
  }
}
