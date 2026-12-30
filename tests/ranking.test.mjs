import test from "node:test"; import assert from "node:assert/strict"; import { finalJobs } from "../lib/content.js"; import { readdirSync, readFileSync } from "node:fs";
const at = p => new URL("../content/" + p, import.meta.url), page = readFileSync(at("strength/ranking.md"), "utf8"), guides = readdirSync(at("guides")).filter(f => f.endsWith(".md")).map(f => f.slice(0, -3));
const tables = page.split("\n## ").filter(s => s.includes("| 名次 | 職業 |")).map(s => [...s.matchAll(/^\| (\d+) \| [^|]+ \| \[[^\]]+\]\(\.\.\/guides\/([^)]+)\.md\)/gm)].map(m => [m[2], +m[1]]));
test("六張排名表都列出全部攻略，每篇一列，由強到弱", () => {
  assert.equal(tables.length, 6);
  for (const t of tables) { assert.deepEqual(t.map(r => r[0]).sort(), [...guides].sort()); t.forEach(([, n], i) => assert.ok(n === i + 1 || i && n === t[i - 1][1])); }
});
test("攻略頁六項名次和排名頁一致", () => {
  for (const g of guides) { const block = /<!-- strength:start[\s\S]*?strength:end -->/.exec(readFileSync(at(`guides/${g}.md`), "utf8"))[0]; assert.deepEqual([...block.matchAll(/\| \*\*第 (\d+) 名\*\* \|$/gm)].map(m => +m[1]), tables.map(t => new Map(t).get(g)), g); }
});
test("職業選單的每個名稱，在每張排名表都找得到兩篇", () => {
  const names = finalJobs(JSON.parse(readFileSync(at("jobs.json"), "utf8"))).map(j => j.name), parts = page.split("\n## ").filter(s => s.includes("| 名次 | 職業 |")); assert.equal(names.length, 17);
  for (const s of parts) for (const n of names) assert.equal(s.split("\n").filter(l => /^\| \d+ \|/.test(l) && l.split("|")[2].trim() === n).length, 2, n);
});
