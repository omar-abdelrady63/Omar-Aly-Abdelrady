import assert from "node:assert/strict";
import { PRESET_CVS } from "../src/data/cvs";
import { evaluateCompatibility, type CompatibilityAnswers } from "../src/lib/compatibility";

// اختبار سريع نتأكد بيه إن مقياس التوافق بيحسب صح ومش بيهبد
for (const role of ["frontend", "backend", "fullstack"] as const) {
  for (const locale of ["en", "ar"] as const) {
    const doc = PRESET_CVS[role][locale];
    assert.ok(doc.summary.length > 40, `${role}.${locale} summary missing`);
    assert.ok(doc.skills.length >= 3, `${role}.${locale} skills missing`);
    assert.ok(doc.projects.length >= 4, `${role}.${locale} projects missing`);
    assert.ok(doc.education.length >= 1, `${role}.${locale} education missing`);
    assert.ok(doc.certifications.length === 4, `${role}.${locale} certifications missing`);
    assert.ok(doc.experience.length >= 1, `${role}.${locale} experience missing`);
  }
}

const fullstackAnswers: CompatibilityAnswers = {
  role: "fullstack",
  stack: ["react-nextjs", "typescript", "tailwind", "nodejs-express", "databases", "websockets"],
  complexity: "realtime",
  environment: "product-team",
  workMode: "remote",
  level: "junior",
  timeline: "immediate",
  companyName: "Acme Labs!",
};
const fullstackRes = evaluateCompatibility(fullstackAnswers, "en");
assert.ok(
  fullstackRes.overallScore >= 82,
  `Expected >=82 for strong full-stack match, got ${fullstackRes.overallScore}`
);
assert.equal(fullstackRes.verdictBand, "strong");
assert.equal(fullstackRes.matchedProjects.length, 4);
assert.ok(
  fullstackRes.matchedProjects.some((m) => m.project.id === "cychess"),
  "Expected cychess in top full-stack matches"
);
assert.equal(fullstackRes.tailoredCvEn.fileName, "Omar_Aly_CV_for_Acme_Labs");
assert.equal(fullstackRes.tailoredCvEn.projects.length, 4);

const backendAnswers: CompatibilityAnswers = {
  role: "backend",
  stack: ["nodejs-express", "databases", "php-laravel", "python-api", "docker"],
  complexity: "crud-saas",
  environment: "product-team",
  workMode: "remote",
  level: "junior",
  timeline: "1-3-months",
  companyName: "",
};
const backendRes = evaluateCompatibility(backendAnswers, "en");
const backendAxis = backendRes.axes.find((a) => a.key === "backend")!.score;
const frontendAxis = backendRes.axes.find((a) => a.key === "frontend")!.score;
assert.ok(
  backendAxis > frontendAxis,
  `Expected backendAxis (${backendAxis}) > frontendAxis (${frontendAxis})`
);
assert.ok(
  backendRes.matchedProjects.some((m) => m.project.id === "crud-nodejs-auth"),
  "Expected crud-nodejs-auth in top backend matches"
);

// لو طالبين سينيور وسفر بره، بنكون صرحاء ومنقعدش نأفور في النسبة
const stretchAnswers: CompatibilityAnswers = {
  role: "backend",
  stack: ["go-rust-java", "cloud-k8s", "mobile"],
  complexity: "enterprise-scale",
  environment: "enterprise",
  workMode: "onsite-abroad",
  level: "senior",
  timeline: "immediate",
  companyName: "Global Corp",
};
const stretchRes = evaluateCompatibility(stretchAnswers, "ar");
assert.ok(
  stretchRes.overallScore <= 65,
  `Expected <=65 for stretch senior/relocation/unaligned stack, got ${stretchRes.overallScore}`
);
assert.equal(stretchRes.verdictBand, "stretch");
assert.ok(stretchRes.gaps.length >= 2, "Expected explicit gap/ramp-up notes");
assert.equal(stretchRes.tailoredCvAr.locale, "ar");

console.log("All compatibility and CV assertions passed:", {
  fullstackScore: fullstackRes.overallScore,
  backendScore: backendRes.overallScore,
  stretchScore: stretchRes.overallScore,
});
