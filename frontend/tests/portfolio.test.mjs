import assert from "node:assert/strict";
import test from "node:test";
import { profile, research, advising, featured, stackGroups, certifications, activities } from "../src/portfolio.ts";

test("frozen portfolio role and project facts", () => {
  assert.equal(research.bullets.length, 3);
  assert.equal(advising.bullets.length, 2);
  assert.equal(research.dates, "Sept. 2026 – Present");
  assert.equal(advising.dates, "Oct. 2026 – Dec. 2026");
  assert.deepEqual(featured.map(p => p.id), ["terpcop", "interceptiq", "spaceboard", "sentinel"]);
  const json = JSON.stringify({ profile, research, advising, featured, stackGroups, certifications, activities });
  for (const fact of ["12+", "128-rule", "355-course", "HTTP 409", "HTTP 403", "21,000 synthetic packages", "0.321", "2.1x", "RecordRoom", "PresenceRoom", "200 engine histories", "0.949", "66%", "38.0", "12.9", "AI-102"]) assert.ok(json.includes(fact), fact);
  for (const outdated of ["FocusMate", "Indian Association of Memphis", "Governor's School", "99.9%", "DeepSpace Workers", "Founding Data Systems Engineer"]) assert.ok(!json.includes(outdated), outdated);
  assert.ok(featured[0].links.some(link => link.url.endsWith("commits?author=NRao0158")));
  assert.ok(featured[1].note.includes("not publicly deployed"));
  assert.equal(profile.email,"nrao1210@terpmail.umd.edu");
});

