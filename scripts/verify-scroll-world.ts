import assert from "node:assert/strict";
import {
  CHAPTERS,
  computeChapterProgress,
  createSampledChapterState,
  sampleChapterStateInto,
  scrollWorldState,
} from "../src/lib/scroll-world";

const lastIdx = CHAPTERS.length - 1;
const anchors = scrollWorldState.chapterAnchors;

// Clamping below 0 and above 1
const under = computeChapterProgress(-0.5);
assert.equal(under.indexA, 0);
assert.equal(under.localT, 0);
assert.equal(under.nearestIndex, 0);

const over = computeChapterProgress(1.5);
assert.equal(over.indexB, lastIdx);
assert.equal(over.localT, 1);
assert.equal(over.nearestIndex, lastIdx);

// Monotonic progression across [0, 1]
let prevEffective = -1;
for (let i = 0; i <= 20; i++) {
  const p = i / 20;
  const res = computeChapterProgress(p);
  assert.ok(res.indexA >= 0 && res.indexA < lastIdx);
  assert.equal(res.indexB, res.indexA + 1);
  assert.ok(res.localT >= 0 && res.localT <= 1);
  assert.ok(res.nearestIndex >= 0 && res.nearestIndex <= lastIdx);
  const effective = res.indexA + res.localT;
  assert.ok(effective >= prevEffective - 1e-9);
  prevEffective = effective;
}

const out = createSampledChapterState();

// Hero at scrollProgress = 0
sampleChapterStateInto(0, false, out);
assert.equal(out.caveBlend, 0);
assert.equal(out.propMode, "none");

// Cave stations project-0 .. project-9
for (let station = 1; station <= 10; station++) {
  sampleChapterStateInto(anchors[station], false, out);
  assert.equal(out.caveBlend, 1, `Expected caveBlend 1 at chapter ${station}`);
  assert.ok(out.mascotScale <= 0.01, `Expected hidden mascot at chapter ${station}`);
}

// Cave exit transition between project-9 (10) and timeline-scu (11)
const exitMid = anchors[10] + (anchors[11] - anchors[10]) * 0.55;
sampleChapterStateInto(exitMid, false, out);
assert.ok(out.fogDensity > 0.1, `Expected exit fog spike > 0.1, got ${out.fogDensity}`);

sampleChapterStateInto(anchors[11], false, out);
assert.equal(out.caveBlend, 0);
assert.equal(out.propMode, "graduation");

// Desktop RTL mirroring on hero
const hero = CHAPTERS[0];
scrollWorldState.isRtl = true;
try {
  sampleChapterStateInto(0, false, out);
  assert.equal(out.mascotPos[0], -hero.mascotPos[0]);
  assert.equal(out.cameraTarget[0], -hero.cameraTarget[0]);
  assert.ok(out.cameraPos[0] === 0);
  assert.ok(Math.abs(out.backdropFocus[0] - (1 - hero.backdropFocus[0])) < 1e-9);
} finally {
  scrollWorldState.isRtl = false;
}

// Mobile overrides on hero
sampleChapterStateInto(0, true, out);
assert.equal(out.mascotScale, hero.mobile?.mascotScale);
assert.deepEqual(out.cameraPos, hero.mobile?.cameraPos);

console.log("All scroll-world assertions passed!");
