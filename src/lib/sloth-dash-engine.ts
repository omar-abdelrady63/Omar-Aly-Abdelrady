export type GamePhase = "idle" | "playing" | "paused" | "gameover";

export type EntityKind = "signal" | "knight" | "asteroid";

export interface GameEntity {
  id: number;
  kind: EntityKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  rot: number;
  rotSpeed: number;
  phase: number;
  collected: boolean;
}

export interface ParticleSlot {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  tone: "thruster" | "cyan" | "gold" | "crimson";
}

export interface StarDot {
  x: number;
  y: number;
  depth: number;
  size: number;
  twinkleOffset: number;
}

export interface SlothDashInput {
  thrust: boolean;
  dive: boolean;
}

export interface SlothDashState {
  phase: GamePhase;
  worldW: number;
  worldH: number;
  elapsed: number;
  score: number;
  combo: number;
  comboTimer: number;
  shield: boolean;
  invulnTimer: number;
  shakeTimer: number;
  playerX: number;
  playerY: number;
  playerVy: number;
  playerPitch: number;
  thrusting: boolean;
  spawnTimer: number;
  nextEntityId: number;
  entities: GameEntity[];
  particles: ParticleSlot[];
  stars: StarDot[];
  thrusterAccum: number;
  signalsCollected: number;
}

export const WORLD_H = 440;
export const PLAYER_RADIUS = 19;
const PARTICLE_POOL_SIZE = 96;
const STAR_COUNT = 52;

const GRAVITY = 780;
const THRUST_ACCEL = 1620;
const DIVE_ACCEL = 900;
const MAX_VY = 420;
const BASE_SPEED = 245;
const MAX_BONUS_SPEED = 195;

function createSeededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createParticlePool(): ParticleSlot[] {
  const pool: ParticleSlot[] = new Array(PARTICLE_POOL_SIZE);
  for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
    pool[i] = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      size: 2,
      tone: "thruster",
    };
  }
  return pool;
}

function createStarfield(worldW: number, worldH: number): StarDot[] {
  const rand = createSeededRandom(6329);
  const stars: StarDot[] = new Array(STAR_COUNT);
  for (let i = 0; i < STAR_COUNT; i++) {
    stars[i] = {
      x: rand() * worldW,
      y: rand() * worldH,
      depth: 0.25 + rand() * 0.75,
      size: 0.9 + rand() * 1.8,
      twinkleOffset: rand() * Math.PI * 2,
    };
  }
  return stars;
}

export function createInitialGameState(
  worldW = 860,
  phase: GamePhase = "idle"
): SlothDashState {
  return {
    phase,
    worldW,
    worldH: WORLD_H,
    elapsed: 0,
    score: 0,
    combo: 1,
    comboTimer: 0,
    shield: false,
    invulnTimer: 0,
    shakeTimer: 0,
    playerX: Math.min(168, worldW * 0.24),
    playerY: WORLD_H * 0.48,
    playerVy: 0,
    playerPitch: 0,
    thrusting: false,
    spawnTimer: 0.45,
    nextEntityId: 1,
    entities: [],
    particles: createParticlePool(),
    stars: createStarfield(worldW, WORLD_H),
    thrusterAccum: 0,
    signalsCollected: 0,
  };
}

export function resizeGameWorld(state: SlothDashState, nextWorldW: number) {
  const clamped = Math.max(460, Math.round(nextWorldW));
  state.worldW = clamped;
  state.playerX = Math.min(168, clamped * 0.24);
}

export function emitParticle(
  state: SlothDashState,
  x: number,
  y: number,
  vx: number,
  vy: number,
  maxLife: number,
  size: number,
  tone: ParticleSlot["tone"]
) {
  for (let i = 0; i < state.particles.length; i++) {
    const slot = state.particles[i];
    if (!slot.active) {
      slot.active = true;
      slot.x = x;
      slot.y = y;
      slot.vx = vx;
      slot.vy = vy;
      slot.life = maxLife;
      slot.maxLife = maxLife;
      slot.size = size;
      slot.tone = tone;
      return;
    }
  }
}

export function emitBurst(
  state: SlothDashState,
  x: number,
  y: number,
  count: number,
  tone: ParticleSlot["tone"],
  speedMin = 60,
  speedMax = 190
) {
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const speed = speedMin + Math.random() * (speedMax - speedMin);
    emitParticle(
      state,
      x,
      y,
      Math.cos(angle) * speed,
      Math.sin(angle) * speed,
      0.34 + Math.random() * 0.24,
      2.2 + Math.random() * 2.4,
      tone
    );
  }
}

// محرك اللعبة كله هنا: الجاذبية والسرعة والكويكبات وحصان الشطرنج الذهبي
function spawnWave(state: SlothDashState, speed: number) {
  const spawnX = state.worldW + 44;
  const margin = 52;
  const safeSpan = state.worldH - margin * 2;
  const roll = Math.random();

  if (roll < 0.14 && !state.shield) {
    state.entities.push({
      id: state.nextEntityId++,
      kind: "knight",
      x: spawnX,
      y: margin + Math.random() * safeSpan,
      vx: -speed * 0.96,
      vy: 0,
      radius: 17,
      rot: 0,
      rotSpeed: 0,
      phase: Math.random() * Math.PI * 2,
      collected: false,
    });
    return;
  }

  if (roll < 0.46) {
    const baseY = margin + 24 + Math.random() * (safeSpan - 48);
    const count = Math.random() > 0.45 ? 3 : 2;
    for (let i = 0; i < count; i++) {
      state.entities.push({
        id: state.nextEntityId++,
        kind: "signal",
        x: spawnX + i * 44,
        y: Math.max(
          margin,
          Math.min(state.worldH - margin, baseY + Math.sin(i * 1.1) * 28)
        ),
        vx: -speed,
        vy: 0,
        radius: 13,
        rot: 0,
        rotSpeed: 2.2,
        phase: i * 0.7,
        collected: false,
      });
    }
    return;
  }

  const asteroidY = margin + Math.random() * safeSpan;
  const radius = 18 + Math.random() * 12;
  const driftVy = (Math.random() - 0.5) * 44;

  state.entities.push({
    id: state.nextEntityId++,
    kind: "asteroid",
    x: spawnX,
    y: asteroidY,
    vx: -speed * (1.02 + Math.random() * 0.16),
    vy: driftVy,
    radius,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 2.8,
    phase: Math.random() * Math.PI * 2,
    collected: false,
  });

  if (Math.random() < 0.55) {
    const offset = asteroidY > state.worldH * 0.5 ? -86 : 86;
    const sigY = Math.max(
      margin,
      Math.min(state.worldH - margin, asteroidY + offset)
    );
    state.entities.push({
      id: state.nextEntityId++,
      kind: "signal",
      x: spawnX + 18,
      y: sigY,
      vx: -speed,
      vy: 0,
      radius: 13,
      rot: 0,
      rotSpeed: 2.4,
      phase: Math.random() * Math.PI * 2,
      collected: false,
    });
  }
}

export function stepGame(
  state: SlothDashState,
  input: SlothDashInput,
  rawDt: number,
  reducedMotion = false
) {
  const dt = Math.min(0.05, Math.max(0.001, rawDt));

  if (state.phase === "idle") {
    state.elapsed += dt;
    state.playerY =
      state.worldH * 0.48 +
      (reducedMotion ? 0 : Math.sin(state.elapsed * 2.2) * 10);
    state.playerPitch = reducedMotion
      ? 0
      : Math.cos(state.elapsed * 2.2) * 0.06;
    return;
  }

  if (state.phase !== "playing") {
    return;
  }

  state.elapsed += dt;
  state.thrusting = input.thrust;

  const progress = Math.min(1, state.elapsed / 32);
  const currentSpeed = BASE_SPEED + progress * MAX_BONUS_SPEED;

  if (!reducedMotion) {
    for (let i = 0; i < state.stars.length; i++) {
      const s = state.stars[i];
      s.x -= currentSpeed * 0.28 * s.depth * dt;
      if (s.x < -4) {
        s.x = state.worldW + 4;
        s.y = (s.y + 73) % state.worldH;
      }
    }
  }

  let accelY = GRAVITY;
  if (input.thrust) {
    accelY -= THRUST_ACCEL;
  } else if (input.dive) {
    accelY += DIVE_ACCEL;
  }

  state.playerVy = Math.max(
    -MAX_VY,
    Math.min(MAX_VY, state.playerVy + accelY * dt)
  );
  state.playerY += state.playerVy * dt;

  const topBound = PLAYER_RADIUS + 14;
  const bottomBound = state.worldH - PLAYER_RADIUS - 14;
  if (state.playerY < topBound) {
    state.playerY = topBound;
    if (state.playerVy < 0) state.playerVy *= -0.35;
  } else if (state.playerY > bottomBound) {
    state.playerY = bottomBound;
    if (state.playerVy > 0) state.playerVy *= -0.35;
  }

  const targetPitch = Math.max(-0.42, Math.min(0.45, state.playerVy / 680));
  state.playerPitch += (targetPitch - state.playerPitch) * Math.min(1, dt * 12);

  if (input.thrust && !reducedMotion) {
    state.thrusterAccum += dt;
    while (state.thrusterAccum >= 0.028) {
      state.thrusterAccum -= 0.028;
      emitParticle(
        state,
        state.playerX - 18,
        state.playerY + 6 + (Math.random() - 0.5) * 6,
        -120 - Math.random() * 80,
        40 + (Math.random() - 0.5) * 55,
        0.26 + Math.random() * 0.14,
        2.2 + Math.random() * 1.8,
        "thruster"
      );
    }
  }

  if (state.combo > 1) {
    state.comboTimer -= dt;
    if (state.comboTimer <= 0) {
      state.combo = 1;
      state.comboTimer = 0;
    }
  }
  if (state.invulnTimer > 0) {
    state.invulnTimer = Math.max(0, state.invulnTimer - dt);
  }
  if (state.shakeTimer > 0) {
    state.shakeTimer = Math.max(0, state.shakeTimer - dt);
  }

  state.score += dt * 4;

  state.spawnTimer -= dt;
  if (state.spawnTimer <= 0) {
    spawnWave(state, currentSpeed);
    const minInterval = 0.62;
    const maxInterval = 1.18 - progress * 0.44;
    state.spawnTimer =
      minInterval + Math.random() * Math.max(0.15, maxInterval - minInterval);
  }

  // مسامحين في حدود التصادم بنسبة 20% عشان اللعبة تبقى ممتعة ومش مستفزة
  const hitRadius = PLAYER_RADIUS * 0.8;
  for (let i = state.entities.length - 1; i >= 0; i--) {
    const ent = state.entities[i];
    ent.x += ent.vx * dt;
    ent.y += ent.vy * dt;
    ent.rot += ent.rotSpeed * dt;

    if (ent.y < 36 || ent.y > state.worldH - 36) {
      ent.vy *= -1;
    }

    if (!ent.collected) {
      const dx = ent.x - state.playerX;
      const dy = ent.y - state.playerY;
      const sumR = hitRadius + ent.radius * (ent.kind === "asteroid" ? 0.84 : 1.05);

      if (dx * dx + dy * dy <= sumR * sumR) {
        if (ent.kind === "signal") {
          ent.collected = true;
          state.signalsCollected += 1;
          state.score += 10 * state.combo;
          state.combo = Math.min(5, state.combo + 1);
          state.comboTimer = 3.2;
          if (!reducedMotion) emitBurst(state, ent.x, ent.y, 10, "cyan", 55, 160);
        } else if (ent.kind === "knight") {
          ent.collected = true;
          state.score += 50;
          state.shield = true;
          state.combo = Math.min(5, state.combo + 1);
          state.comboTimer = 3.6;
          if (!reducedMotion) emitBurst(state, ent.x, ent.y, 14, "gold", 70, 200);
        } else if (ent.kind === "asteroid" && state.invulnTimer <= 0) {
          ent.collected = true;
          if (state.shield) {
            state.shield = false;
            state.invulnTimer = 1.1;
            state.shakeTimer = 0.25;
            if (!reducedMotion) emitBurst(state, state.playerX, state.playerY, 16, "crimson", 80, 220);
          } else {
            state.phase = "gameover";
            state.shakeTimer = 0.35;
            if (!reducedMotion) emitBurst(state, state.playerX, state.playerY, 20, "crimson", 90, 250);
          }
        }
      }
    }

    if (ent.collected || ent.x < -64) {
      state.entities.splice(i, 1);
    }
  }

  for (let i = 0; i < state.particles.length; i++) {
    const p = state.particles[i];
    if (!p.active) continue;
    p.life -= dt;
    if (p.life <= 0) {
      p.active = false;
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= Math.exp(-2.4 * dt);
    p.vy *= Math.exp(-2.4 * dt);
  }
}
