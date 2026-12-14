import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { interpolateRadius } from "../airway.geometry.mjs";
import { clampLook,dampLook } from "../airway.controls.mjs";

const source = await readFile(new URL("../airway.data.js", import.meta.url), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(source, sandbox, { filename: "airway.data.js" });
const dataset = sandbox.window.AIRWAY_DATA;
const branches = dataset?.branches ?? [];
const byId = new Map(branches.map(branch => [branch.id, branch]));

test("airway dataset has unique IDs and a single root", () => {
  assert.ok(branches.length > 0, "dataset must contain branches");
  assert.equal(byId.size, branches.length, "branch IDs must be unique");
  assert.equal(branches.filter(branch => branch.parent === null).length, 1, "graph must have one root");
});

test("every branch has valid centerline points and radii", () => {
  for (const branch of branches) {
    assert.ok(branch.id && branch.name, "branch must have an ID and display name");
    assert.ok(Array.isArray(branch.children), `${branch.id}: children must be an array`);
    assert.ok(Array.isArray(branch.points) && branch.points.length >= 2, `${branch.id}: at least two centerline points required`);
    for (const [index, point] of branch.points.entries()) {
      assert.equal(point.length, 4, `${branch.id} point ${index}: expected [x, y, z, radius]`);
      assert.ok(point.every(Number.isFinite), `${branch.id} point ${index}: coordinates/radius must be finite`);
      assert.ok(point[3] > 0, `${branch.id} point ${index}: radius must be positive`);
    }
  }
});

test("parent and child references are reciprocal and complete", () => {
  for (const branch of branches) {
    assert.equal(new Set(branch.children).size, branch.children.length, `${branch.id}: duplicate child reference`);
    if (branch.parent !== null) {
      const parent = byId.get(branch.parent);
      assert.ok(parent, `${branch.id}: parent ${branch.parent} does not exist`);
      assert.ok(parent.children.includes(branch.id), `${branch.id}: parent does not list this branch`);
    }
    for (const childId of branch.children) {
      const child = byId.get(childId);
      assert.ok(child, `${branch.id}: child ${childId} does not exist`);
      assert.equal(child.parent, branch.id, `${childId}: parent field does not point back to ${branch.id}`);
    }
  }
});

test("all branches are reachable from the root and graph is acyclic", () => {
  const root = branches.find(branch => branch.parent === null);
  const visiting = new Set();
  const visited = new Set();
  function visit(id) {
    assert.ok(!visiting.has(id), `cycle detected at ${id}`);
    if (visited.has(id)) return;
    visiting.add(id);
    for (const childId of byId.get(id).children) visit(childId);
    visiting.delete(id);
    visited.add(id);
  }
  visit(root.id);
  assert.equal(visited.size, branches.length, "every branch must be reachable from the root");
});

test("each child centerline begins at its parent's terminal junction", () => {
  for (const parent of branches) {
    const terminal = parent.points.at(-1);
    for (const childId of parent.children) {
      const child = byId.get(childId);
      const start = child.points[0];
      const gap = Math.hypot(start[0] - terminal[0], start[1] - terminal[1], start[2] - terminal[2]);
      assert.ok(gap <= 1e-9, `${parent.id} → ${child.id}: junction gap is ${gap.toFixed(6)}`);
    }
  }
});


test("radius interpolation follows cumulative centerline distance", () => {
  const profile = [
    [0, 0, 0, 1],
    [1, 0, 0, 3],
    [5, 0, 0, 7]
  ];
  assert.equal(interpolateRadius(profile, 0), 1);
  assert.equal(interpolateRadius(profile, 0.1), 2);
  assert.equal(interpolateRadius(profile, 0.5), 4.5);
  assert.equal(interpolateRadius(profile, 1), 7);
  assert.equal(interpolateRadius(profile, -1), 1);
  assert.equal(interpolateRadius(profile, 2), 7);
});


test("scope look offsets are clamped to bounded rotation limits", () => {
  const look = clampLook(100, -100);
  assert.ok(look.yaw < Math.PI && look.yaw > 0);
  assert.ok(look.pitch > -Math.PI / 2 && look.pitch < 0);
  assert.deepEqual(clampLook(0.2, -0.1), { yaw: 0.2, pitch: -0.1 });
  assert.throws(() => clampLook(Number.NaN, 0), /finite/);
});

test("scope look damping is smooth, monotonic, and stable at zero delta", () => {
  const current = { yaw: 0, pitch: 0 };
  const target = { yaw: 1, pitch: -0.5 };
  assert.deepEqual(dampLook(current, target, 0), current);
  const next = dampLook(current, target, 0.1);
  assert.ok(next.yaw > 0 && next.yaw < target.yaw);
  assert.ok(next.pitch < 0 && next.pitch > target.pitch);
  const later = dampLook(next, target, 0.1);
  assert.ok(later.yaw > next.yaw && later.yaw < target.yaw);
  assert.ok(later.pitch < next.pitch && later.pitch > target.pitch);
  assert.throws(() => dampLook(current, target, -0.1), /non-negative/);
});
