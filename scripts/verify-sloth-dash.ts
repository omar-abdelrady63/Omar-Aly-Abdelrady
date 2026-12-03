import assert from "node:assert/strict";
import {
  createInitialGameState,
  PLAYER_RADIUS,
  stepGame,
} from "../src/lib/sloth-dash-engine";

// بنجرب فيزياء الكسلان في الفضاء عشان ميتكعبلش في أول كويكب
const state = createInitialGameState(860, "playing");
const startY = state.playerY;
stepGame(state, { thrust: true, dive: false }, 0.016, false);
assert.ok(state.playerVy < 0, "Expected thrust to reduce vy (move up)");
stepGame(state, { thrust: true, dive: false }, 0.016, false);
assert.ok(state.playerY < startY, "Expected player to move upward under thrust");

state.entities.push({
  id: 901,
  kind: "signal",
  x: state.playerX,
  y: state.playerY,
  vx: 0,
  vy: 0,
  radius: 13,
  rot: 0,
  rotSpeed: 0,
  phase: 0,
  collected: false,
});
const scoreBeforeSignal = state.score;
stepGame(state, { thrust: false, dive: false }, 0.016, false);
assert.equal(state.signalsCollected, 1);
assert.equal(state.combo, 2);
assert.ok(state.score >= scoreBeforeSignal + 10);

state.entities.push({
  id: 902,
  kind: "knight",
  x: state.playerX,
  y: state.playerY,
  vx: 0,
  vy: 0,
  radius: 17,
  rot: 0,
  rotSpeed: 0,
  phase: 0,
  collected: false,
});
stepGame(state, { thrust: false, dive: false }, 0.016, false);
assert.equal(state.shield, true);

state.entities.push({
  id: 903,
  kind: "asteroid",
  x: state.playerX,
  y: state.playerY,
  vx: 0,
  vy: 0,
  radius: PLAYER_RADIUS,
  rot: 0,
  rotSpeed: 0,
  phase: 0,
  collected: false,
});
stepGame(state, { thrust: false, dive: false }, 0.016, false);
assert.equal(state.shield, false);
assert.equal(state.phase, "playing");
assert.ok(state.invulnTimer > 0);

// هنا لو خبط من غير درع يبقى الله يرحمه وجيم أوفر على طول
state.invulnTimer = 0;
state.entities.push({
  id: 904,
  kind: "asteroid",
  x: state.playerX,
  y: state.playerY,
  vx: 0,
  vy: 0,
  radius: PLAYER_RADIUS,
  rot: 0,
  rotSpeed: 0,
  phase: 0,
  collected: false,
});
stepGame(state, { thrust: false, dive: false }, 0.016, false);
assert.equal(state.phase, "gameover");

console.log("All Zero-G Sloth Dash engine assertions passed!");
