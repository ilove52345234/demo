import test from "node:test"; import assert from "node:assert/strict"; import { readFile } from "node:fs/promises";
import { blocksOf, lockOf, render } from "../sim/talent-text.mjs";
const T = { // 一條專精：前 1 層湊 5 點，第 2 層是主力增傷，第 2 層另有前置
  a: { name: "爆擊", max: 5, row: 0, branch: 0, job: "x", texts: ["+1%", "+2%", "+3%", "+4%", "+5% 爆擊."] },
  m: { name: "主力", max: 1, row: 0, branch: 0, job: "x", learn: "main", texts: ["學習技能主力: 打人。"] },
  h: { name: "體力", max: 5, row: 0, branch: 0, job: "x", texts: ["+6 最大 HP.", "+12 最大 HP.", "+18 最大 HP."] },
  d: { name: "強打", max: 3, row: 1, branch: 0, job: "x", req: "m", mod: "main", texts: ["主力：+8% 傷害。", "主力：+16% 傷害。", "主力：+24% 傷害。"] },
  s: { name: "震盪", max: 3, row: 1, branch: 0, job: "x", texts: ["主力有 6% 機率暈眩。", "主力有 12% 機率暈眩。", "主力有 18% 機率暈眩。"] },
  z: { name: "別招", max: 5, row: 0, branch: 1, job: "x", mod: "other", texts: ["別招：+30% 傷害。"] },
};
const names = { main: "主力", other: "別招" }, place = id => ({ job: "甲", spec: T[id].branch ? "乙系" : "甲系", link: T[id].name });
const run = talents => blocksOf({ talents, main: "main", skills: ["main"], job: "x" }, { T, names, place, gains: { main: { a: [.01, .01], d: [.24, .24], s: [-.13, 3.6] } } });
test("一個專精一個區塊，同一節點只出現一次，寫實際點的級數與效果", () => {
  const [b, c] = run({ a: 4, m: 1, d: 2, z: 1 });
  assert.equal(b.points, 7); assert.equal(c.spec, "乙系"); assert.deepEqual(b.rows.map(r => r.id), ["m", "a", "d"]);
  const d = b.rows.find(r => r.id === "d"); assert.equal(d.effect, "主力：+16% 傷害"); assert.equal(d.count, "2／3"); assert.match(d.why, /單體 \+24%、群體 \+24%（點滿時）/);
});
test("湊點數的節點寫明為了哪一層的哪個天賦、要幾點", () => {
  const a = run({ a: 4, m: 1, d: 3 })[0].rows.find(r => r.id === "a"); assert.match(a.why, /第 2 層的強打/); assert.match(a.why, /5 點/);
});
test("拿掉也不影響解鎖的，寫成用完剩下的點數；生存天賦優先算剩下的", () => {
  const rows = run({ a: 4, m: 1, h: 3, d: 3 })[0].rows; assert.match(rows.find(r => r.id === "h").why, /血量.*剩下的點數/); assert.match(rows.find(r => r.id === "a").why, /強打/);
});
test("暈眩的實測是亂數，不當成增傷；沒帶的招要講明", () => {
  const [b, c] = run({ a: 4, m: 1, s: 3, z: 1 }); assert.doesNotMatch(b.rows.find(r => r.id === "s").why, /360|單體/); assert.match(c.rows[0].why, /沒帶別招/);
});
test("騎士與十字軍第一專精的解鎖點數例外", () => {
  assert.deepEqual([[1, "knight", 0], [4, "crusader", 0], [4, "knight", 1], [9, "bard", 0]].map(([row, job, branch]) => lockOf({ row, job, branch })), [2, 19, 20, 45]);
});
test("34 篇攻略的天賦章節：專精各一段、點數合計正確、順序合法、內容與程式產生的一致", async () => {
  const { guides, sectionOf } = await import("../sim/talent-guides.mjs");
  for (const g of guides()) {
    const { blocks, text } = sectionOf(g), page = await readFile(new URL(`../content/guides/${g.guide}.md`, import.meta.url), "utf8");
    assert.ok(page.includes(text), g.guide + " 與產生的內容不同"); assert.equal(new Set(blocks.map(b => b.spec + b.job)).size, blocks.length);
    const flat = blocks.flatMap(b => b.rows); assert.deepEqual(Object.fromEntries(flat.map(r => [r.id, r.n])), g.talents); assert.equal(flat.length, Object.keys(g.talents).length);
    assert.ok(blocks.every(b => b.legal), g.guide + " 由上往下點不合法");
  }
});
