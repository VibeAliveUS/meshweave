import assert from "node:assert/strict";
import { test } from "node:test";
import { dishLockSlots, EMPTY_DISH_LOCKS, stepDishLocks } from "../src/dish-locks.ts";

test("first lock is a single active beam", () => {
  const s = stepDishLocks(EMPTY_DISH_LOCKS, 10, 1000);
  assert.deepEqual(dishLockSlots(s, 1000).map((x) => x.role), ["active"]);
  assert.equal(s.active, 10);
});

test("handover keeps the previous bird so two beams remain", () => {
  let s = stepDishLocks(EMPTY_DISH_LOCKS, 10, 1000);
  s = stepDishLocks(s, 20, 2000);
  const slots = dishLockSlots(s, 2000);
  assert.deepEqual(
    slots.map((x) => [x.role, x.index]),
    [
      ["active", 20],
      ["previous", 10],
    ],
  );
});

test("second handover shows three beams for half a second, then two", () => {
  let s = stepDishLocks(EMPTY_DISH_LOCKS, 10, 1000);
  s = stepDishLocks(s, 20, 2000);
  s = stepDishLocks(s, 30, 3000);
  assert.deepEqual(
    dishLockSlots(s, 3000).map((x) => [x.role, x.index]),
    [
      ["active", 30],
      ["previous", 20],
      ["fading", 10],
    ],
  );
  assert.deepEqual(
    dishLockSlots(s, 3499).map((x) => x.role),
    ["active", "previous", "fading"],
  );
  assert.deepEqual(
    dishLockSlots(s, 3500).map((x) => [x.role, x.index]),
    [
      ["active", 30],
      ["previous", 20],
    ],
  );
});
