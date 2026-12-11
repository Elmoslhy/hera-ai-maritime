import { test } from "node:test";
import { strict as assert } from "node:assert";
import { employmentSchema, groupOf, jobGroups, jobs } from "./careers";

test("Open roles has three groups in the agreed order, with roles in the agreed order", () => {
  assert.deepEqual(jobGroups.map((g) => g.name), ["HERA AI: Software & Data", "Commercial", "Space Segment & Programmes"]);
  assert.deepEqual(jobGroups.map((g) => g.roles), [
    ["SKR-PLT-001", "SKR-PLT-002", "SKR-PLT-003", "SKR-PLT-004", "SKR-PLT-005"],
    ["SKR-COM-001"],
    ["SKR-SPC-001", "SKR-SPC-002", "SKR-SPC-003", "SKR-SPC-004", "SKR-PRG-001"],
  ]);
});

test("every role is open, sits in exactly one group and has its own page address", () => {
  assert.equal(jobs.length, 11);
  for (const job of jobs) {
    assert.equal(job.status, "open");
    assert.equal(jobGroups.filter((g) => g.roles.includes(job.id)).length, 1, job.id);
    assert.ok(groupOf(job));
    assert.equal(job.slug, job.id.toLowerCase());
  }
});

test("every role is on site in Luxembourg; only the DevOps role is a contract", () => {
  for (const job of jobs) {
    const line = `${job.location} · ${job.workArrangement} · ${job.employmentType}`;
    const expected = job.id === "SKR-PLT-005" ? "Luxembourg · On site · Contract" : "Luxembourg · On site · Full-time, permanent";
    assert.equal(line, expected, job.id);
    assert.ok(employmentSchema[job.employmentType], job.id);
  }
});

test("only the Chief Commercial Officer is marked priority and reports to the CEO", () => {
  assert.deepEqual(jobs.filter((j) => j.priority).map((j) => j.id), ["SKR-COM-001"]);
  assert.deepEqual(jobs.filter((j) => j.reportsTo === "Chief Executive Officer").map((j) => j.id), ["SKR-COM-001"]);
});
