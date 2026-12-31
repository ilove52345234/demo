// 雙主力對照：鐵匠回力斧＋旋風斧同時專注，和單招比世界王
// node sim/duo.mjs <第幾份/共幾份> <輸出檔>；要比的配置與種子寫在 sim/duo-arms.json，每份各跑一部分場次
import { readFileSync, writeFileSync } from "node:fs"; import { boot } from "./boot.mjs";
const load = id => JSON.parse(readFileSync(new URL(`builds/guide-blacksmith-${id}.json`, import.meta.url), "utf8")), B = load("axe-boomerang"), T = load("axe-tornado"), BOOM = B.main, TORN = T.main;
const LINE_A = { "blacksmith.0.s1a1": 3, "blacksmith.0.s1a2": 2, "blacksmith.0.s1a3": 3, "blacksmith.0.s1af": 1 }, LINE_B = { "blacksmith.0.s1b1": 3, "blacksmith.0.s1b2": 3, "blacksmith.0.s1b3": 2, "blacksmith.0.s1bf": 1 };
const HEAD = { cd: 4010, pumpkin: 4109 }, STATS = { agi: T.stats, luk: B.stats }, FIFTH = ["crazy_uproar", "zeny_rain", "enlarge_weight"];
// 一組選擇 → 一套配置；split 是 9 件裝備中有幾件的技能詞條給旋風斧
export const make = o => {
  const b = structuredClone(B); b.trace = true;
  if (o.duo) { b.skills = [BOOM, TORN, "advanced_overthrust_max", "advanced_weapon_refine", o.fifth]; b.duo = { skill: TORN, picks: T.picks, even: o.pick === "even" }; } else if (o.fifth) b.skills = [...b.skills.filter(k => !FIFTH.includes(k)), o.fifth, ...o.fifth2 ? [o.fifth2] : []];
  if (o.like === "cd") b.picks = ["cd", 5, "speed", 4, "count", 3, "targets", 2].flatMap((k, i, l) => typeof k === "string" ? Array(l[i + 1]).fill(k) : []); // 回力斧優先選冷卻
  if (o.line) { for (const k of Object.keys(LINE_A)) delete b.talents[k]; Object.assign(b.talents, o.line === "b" ? LINE_B : LINE_A); }
  if (o.weapon) b.gear.find(g => g[0] === "weapon")[1] = o.weapon; if (o.stats) b.stats = { ...STATS[o.stats] };
  if (o.head) for (const g of b.gear) if (g[0].startsWith("head")) g[6] = g[6].map(() => HEAD[o.head]);
  if (o.split) b.gear.slice(-o.split).forEach(g => { g[5].find(a => a[0] === "skill")[2] = TORN; });
  if (o.ban) b.ban = Object.fromEntries(Object.entries(o.ban).map(([k, v]) => [k, [].concat(v)])); if (o.deity) b.deity = o.deity; if (o.auto) b.auto = true; if (o.stand) b.stand = o.stand;
  return b;
};
async function main() {
  const [part, out] = process.argv.slice(2), [at, of] = part.split("/").map(Number), { from, step, count, arms } = JSON.parse(readFileSync(new URL("duo-arms.json", import.meta.url), "utf8"));
  const app = await boot(), todo = arms.flatMap((a, k) => Array.from({ length: count }, (_, i) => ({ a, k, seed: from + i * step }))).filter((_, i) => i % of === at), rows = [], t0 = Date.now();
  const builds = arms.map(a => a.guide ? { ...load(a.guide), trace: true } : make(a.o));
  const first = await app.newPage(); for (const [k, b] of builds.entries()) if (!await first.page.evaluate(b => { const u = SIM.usable(b); return SIM.isLegal(b) && !u.missing && b.skills.every(k => u.pool.includes(k) || u.starts.includes(k)); }, b)) throw Error("不合法 " + arms[k].name); await first.close();
  await Promise.all([1, 2, 3].map(async () => { let s = await app.newPage(), n = 0; while (todo.length) { const { a, k, seed } = todo.shift(); if (++n > 15) { await s.close(); s = await app.newPage(); n = 1; } rows.push({ name: a.name, seed, ...await s.page.evaluate(([b, seed]) => SIM.play(b, { mode: "world", seed }), [builds[k], seed]) }); } await s.close(); }));
  await app.close(); writeFileSync(out, rows.map(r => JSON.stringify(r)).join("\n") + "\n"); console.log(rows.length, "場", ((Date.now() - t0) / 6e4).toFixed(1), "分");
}
if (process.argv[1]?.endsWith("duo.mjs")) await main();
