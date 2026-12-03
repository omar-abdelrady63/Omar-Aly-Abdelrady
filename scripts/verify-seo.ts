import assert from "node:assert/strict";
import { projects } from "../src/data/projects";
import {
  buildHomeJsonLd,
  buildRootJsonLd,
  buildSubpageJsonLd,
  getSiteUrl,
  serializeJsonLd,
} from "../src/lib/seo";

// Site URL resolution order & normalization
assert.equal(
  getSiteUrl({
    NEXT_PUBLIC_SITE_URL: "https://omaraly.dev///",
    VERCEL_PROJECT_PRODUCTION_URL: "example.vercel.app",
    VERCEL_URL: "preview.vercel.app",
  }),
  "https://omaraly.dev"
);
assert.equal(
  getSiteUrl({
    VERCEL_PROJECT_PRODUCTION_URL: "portfolio.vercel.app/",
    VERCEL_URL: "preview.vercel.app",
  }),
  "https://portfolio.vercel.app"
);
assert.equal(
  getSiteUrl({ VERCEL_URL: "preview.vercel.app" }),
  "https://preview.vercel.app"
);
assert.equal(
  getSiteUrl({}),
  "https://omaralyabdelrady.vercel.app"
);

// Script-tag XSS escaping
const serialized = serializeJsonLd({ bio: "</script><script>alert(1)</script>" });
assert.ok(!serialized.includes("<"), "JSON-LD serialization must escape '<'");
assert.ok(serialized.includes("\\u003c"));

// Root JSON-LD graph
const rootLd = buildRootJsonLd();
assert.equal(rootLd["@graph"].length, 2);
const person = rootLd["@graph"].find((node) => node["@type"] === "Person");
assert.ok(person && "sameAs" in person && "knowsAbout" in person);
assert.ok((person.sameAs?.length ?? 0) >= 2);
assert.ok((person.knowsAbout?.length ?? 0) >= 10);

// Home ProfilePage JSON-LD lists every project with repository link
const homeLd = buildHomeJsonLd();
assert.equal(homeLd["@type"], "ProfilePage");
assert.equal(homeLd.hasPart.numberOfItems, projects.length);
assert.equal(homeLd.hasPart.itemListElement.length, projects.length);
for (const entry of homeLd.hasPart.itemListElement) {
  assert.ok(entry.item.codeRepository.startsWith("https://github.com/"));
}

// Subpage JSON-LD
const subLd = buildSubpageJsonLd({
  path: "/compatibility",
  name: "Compatibility Check",
  description: "Check fit",
  type: "WebApplication",
  applicationCategory: "BusinessApplication",
});
assert.equal(subLd["@type"], "WebApplication");
assert.ok(subLd.url.endsWith("/compatibility"));

console.log("All SEO assertions passed!");
