import assert from "node:assert/strict";
import { test } from "node:test";
import { scoreLead } from "./audit-options.ts";
import { buildPayload, leadSchema } from "./lead.ts";

const base = {
  form: "audit",
  sourcePage: "/audit",
  companyName: "Test Co",
  website: "example.com",
  industry: "Software",
  companySize: "11 to 50 people",
  budget: "$5,000 or more",
  goal: "More leads",
  channels: ["LinkedIn"],
  challenge: "Not enough calls",
  timeline: "As soon as possible",
  name: "Sam",
  email: "sam@example.com",
  phone: "",
  consent: false,
};

test("scores sort into hot, warm and nurture, including the boundaries", () => {
  assert.deepEqual(scoreLead({ budget: "$5,000 or more", companySize: "51 to 200 people", timeline: "As soon as possible" }), { score: 100, tier: "hot" });
  assert.deepEqual(scoreLead({ budget: "$1,500 to $4,999", companySize: "2 to 10 people", timeline: "Within a month" }), { score: 70, tier: "hot" });
  assert.deepEqual(scoreLead({ budget: "$500 to $1,499", companySize: "Just me", timeline: "In 1 to 3 months" }), { score: 40, tier: "warm" });
  assert.deepEqual(scoreLead({ budget: "$1,500 to $4,999", companySize: "Just me", timeline: "Just exploring for now" }), { score: 40, tier: "warm" });
  assert.deepEqual(scoreLead({ budget: "Under $500", companySize: "Just me", timeline: "Just exploring for now" }), { score: 5, tier: "nurture" });
});

test("audit payload gets a full URL, score, tag and source page", () => {
  const p = buildPayload(leadSchema.parse(base));
  assert.equal((p.fields as { website: string }).website, "https://example.com");
  assert.equal(p.lead?.tier, "hot");
  assert.ok(p.tags.includes("lead:hot"));
  assert.equal(p.sourcePage, "/audit");
});

test("bad input is rejected", () => {
  for (const bad of [
    { email: "nope" },
    { website: "not a site" },
    { website: "javascript:alert(1)" },
    { budget: "a million" },
    { channels: [] },
    { phone: "<script>" },
    { name: "   " },
    { form: "other" },
  ]) assert.equal(leadSchema.safeParse({ ...base, ...bad }).success, false, JSON.stringify(bad));
});

test("newsletter and contact carry no score", () => {
  const p = buildPayload(leadSchema.parse({ form: "newsletter", sourcePage: "/", email: "a@example.com" }));
  assert.equal(p.lead, null);
  assert.deepEqual(p.tags, ["source:website", "form:newsletter"]);
});
