import test from "node:test"; import assert from "node:assert/strict";
import { bestPerItem, standing } from "../lib/strength.js";
const g = (id, job, score, wins) => ({ id, job, skill1: { dps: score }, skill40: { dps: score }, world: { score, dps: 1 }, dungeon: { score, dps: 1 }, top: { n: 20, wins, deaths: 0, dps: 1 }, level: 3, raid: { n: 20, wins, deaths: 0, dps: 1 } });
const boss = g("a-boss", "a", 900, 1), solo = g("a-solo", "a", 500, 19), other = g("b-one", "b", 700, 10), list = [boss, solo, other];
test("每一項各取該職業最強的一篇，每職只占一個名次", () => {
  const best = bestPerItem(list);
  assert.deepEqual(best.world.map(e => e.id), ["a-boss", "b-one"]); assert.deepEqual(best.top.map(e => e.id), ["a-solo", "b-one"]);
});
test("攻略的名次：拿它代表自己的職業，和其他職業每一項的最強比", () => {
  assert.deepEqual(standing(list, boss), { skill1: 1, skill40: 1, world: 1, dungeon: 1, top: 2, raid: 2 });
  assert.deepEqual(standing(list, solo), { skill1: 2, skill40: 2, world: 2, dungeon: 2, top: 1, raid: 1 });
  assert.equal(standing(list, other).world, 2); assert.equal(standing(list, other).top, 2);
});
