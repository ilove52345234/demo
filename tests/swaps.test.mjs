import test from "node:test"; import assert from "node:assert/strict";
import { bestPoint, fromKey, points, singles, pairs, extend, apply, count, choose, passed } from "../sim/swaps.mjs";
const holes = { weapon: 4, head_top: 4, head_mid: 4, armor: 4, garment: 4, shoes: 4, acc1: 2, acc2: 2 }, x = { id: "a", skills: ["s"], want: { vit: 1 }, cards: { acc: [9, 9, 9, 9], armor: [8, 8, 8, 8] } };
test("換一件：每個選項只動一個部位，復活卡分 1 張和 2 張", () => { const l = singles(holes); assert.ok(l.every(c => count(c).pieces === 1)); assert.deepEqual(l.filter(c => count(c).life).map(c => count(c).life), [1, 2]); });
test("換兩件：兩個不同部位，含復活卡 3、4 張，沒有重複", () => { const l = pairs(holes); assert.ok(l.every(c => count(c).pieces === 2)); assert.deepEqual([3, 4].map(n => l.some(c => count(c).life === n)), [true, true]); assert.equal(new Set(l.map(c => c.key)).size, l.length); });
test("換三件：從兩件再加一件", () => { const l = extend(pairs(holes).slice(0, 2), holes); assert.ok(l.length && l.every(c => count(c).pieces === 3)); });
test("套用後只有卡片不同，原配置不變", () => { const y = apply(x, singles(holes)[0], holes), before = JSON.stringify(x); assert.deepEqual({ ...y, cards: 0 }, { ...x, cards: 0 }); assert.deepEqual(y.cards.acc1, [4144, 9]); assert.equal(JSON.stringify(x), before); });
test("合格線 95%，每個場地都要過", () => { assert.equal(passed({ modes: { a: { n: 100, wins: 95 } } }), true); assert.equal(passed({ modes: { a: { n: 100, wins: 100 }, b: { n: 100, wins: 94 } } }), false); });
test("選實戰輸出最高；差 3% 以內選卡片換得少的", () => { const [one, two] = singles(holes), other = singles(holes)[4]; assert.equal(choose([{ c: one, dps: 98, loss: 0 }, { c: two, dps: 100, loss: 0 }])[0].c, one); assert.equal(choose([{ c: one, dps: 90, loss: 0 }, { c: other, dps: 100, loss: 0 }])[0].c, other); });
test("配點選項：VIT 四種；AGI 很低的再加兩種 AGI；已經比較高的不重複試", () => {
  assert.deepEqual(points({ vit: 2, agi: 95 }).map(p => p.want), [{ vit: 20 }, { vit: 40 }, { vit: 60 }, { vit: 80 }]);
  assert.deepEqual(points({ vit: 2, agi: 2 }).slice(4).map(p => p.want), [{ vit: 40, agi: 40 }, { vit: 60, agi: 40 }]); assert.deepEqual(points({ vit: 45, agi: 95 }).map(p => p.want.vit), [60, 80]);
});
test("由代號還原換卡組合", () => { for (const c of [...singles(holes), ...pairs(holes)]) assert.deepEqual(fromKey(c.key, holes).key, c.key); assert.equal(fromKey("", holes).key, ""); });
test("選配點：有合格的取輸出最高，都不合格取撐最久", () => {
  const c = singles(holes)[0], s = (point, wins, dps, progress, full = true) => ({ point, c, wins, dps, progress, full, loss: 0, modes: { top: { n: 50, wins } } });
  assert.equal(bestPoint([s("a", 50, 80, 1), s("b", 48, 100, .98), s("d", 30, 200, .8)]).point, "b"); assert.equal(bestPoint([s("a", 3, 80, .4), s("b", 1, 100, .6, false)]).point, "b");
});
test("加測開局天賦時，也試素質不變", () => { assert.deepEqual(points({ vit: 2, agi: 95 }, true)[0], { name: "素質不變", want: {} }); assert.equal(points({ vit: 2, agi: 95 }, true).length, 5); assert.equal(points({ vit: 2, agi: 95 }).length, 4); });
