import test from "node:test"; import assert from "node:assert/strict"; import { finalJobs } from "../lib/content.js"; import { newMarks } from "../sim/swap-text.mjs"; import { better } from "../lib/strength.js"; import { readdirSync, readFileSync } from "node:fs";
const at = p => new URL("../content/" + p, import.meta.url), page = readFileSync(at("strength/ranking.md"), "utf8"), guides = readdirSync(at("guides")).filter(f => f.endsWith(".md")).map(f => f.slice(0, -3));
const parts = page.split("\n## ").filter(s => s.includes("| 名次 | 職業 |")), tables = parts.map(s => [...s.matchAll(/^\| (\d+|—) \| [^|]+ \| \[[^\]]+\]\(\.\.\/guides\/([^)]+)\.md\)/gm)].map(m => [m[2], m[1] === "—" ? null : +m[1]]));
test("六張排名表都列出全部攻略；沒測完的不寫名次，只出現在單人和遠征的最下方", () => {
  assert.equal(tables.length, 6);
  tables.forEach((t, k) => { assert.deepEqual(t.map(r => r[0]).sort(), [...guides].sort()); const ranked = t.filter(r => r[1]); if (k < 4) assert.equal(ranked.length, t.length);
    assert.deepEqual(t.slice(0, ranked.length), ranked); ranked.forEach(([, n], i) => assert.ok(n === i + 1 || i && n === ranked[i - 1][1])); });
});
test("攻略頁六項名次和排名頁一致，沒名次的寫—", () => {
  for (const g of guides) { const block = /<!-- strength:start[\s\S]*?strength:end -->/.exec(readFileSync(at(`guides/${g}.md`), "utf8"))[0], rows = block.split("\n").filter(l => /^\| (技能模擬|世界王|副本王|單人)/.test(l)); assert.deepEqual(rows.map(l => +(/第 (\d+) 名/.exec(l)?.[1] ?? 0) || null), tables.map(t => new Map(t).get(g)), g); }
});
test("職業選單的每個名稱，在每張排名表都找得到兩篇", () => {
  const names = finalJobs(JSON.parse(readFileSync(at("jobs.json"), "utf8"))).map(j => j.name); assert.equal(names.length, 17);
  for (const s of parts) for (const n of names) assert.equal(s.split("\n").filter(l => /^\| (\d+|—) \|/.test(l) && l.split("|")[2].trim() === n).length, 2, n);
});
const s = (wins, n, deaths, dps, exam) => ({ key: "k", wins, n, deaths, dps, ...exam ? { exam } : {} }), lv = (mode, pick, closest) => ({ modes: [mode], tried: [], pick, closest });
test("新成績：兩批合計；達標才給成績，沒達標列出目前最好的", () => {
  const got = { solo: { levels: [lv("top", null, s(30, 50, 3, 100, s(40, 50, 1, 300)))] }, raid: { levels: [lv("raid3", null, s(1, 50, 5, 1, s(1, 50, 5, 1))), lv("raid2", s(49, 50, 1, 100, s(47, 50, 2, 200)))] } }, m = newMarks(got);
  assert.equal(m.top, null); assert.deepEqual(m.wait.top, { wins: 70, n: 100, deaths: 2, dps: 200 });
  assert.equal(m.level, 2); assert.deepEqual(m.raid, { wins: 96, n: 100, deaths: 1.5, dps: 150 }); assert.equal(m.wait.raid, undefined);
  const none = newMarks({}); assert.deepEqual([none.top, none.raid, none.level, none.wait], [null, null, -1, { top: null, raid: null }]);
});
test("同職業比較跳過還沒測完的項目", () => {
  const g = (score, top) => ({ world: { score, dps: 1 }, dungeon: { score, dps: 1 }, top, raid: null, level: -1 }); assert.ok(better(g(900, null), g(800, s(100, 100, 0, 1))) < 0);
});
