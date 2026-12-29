// 替每個職業找配置：node sim/optimize.mjs [--jobs knight,monk] [--workers 2]；結果寫入 sim/builds/<職業>.json，已完成的職業會跳過
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
import { boot } from "./boot.mjs"; import { JOBS, gameJob } from "./jobs.mjs";
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i < 0 ? d : process.argv[i + 1]; }, dir = fileURLToPath(new URL("builds/", import.meta.url));
const work = fileURLToPath(new URL("work/", import.meta.url)); mkdirSync(dir, { recursive: true }); mkdirSync(work, { recursive: true });
const todo = arg("jobs", JOBS.join()).split(",").filter(j => !existsSync(dir + j + ".json")), app = await boot(), began = Date.now(), log = (...a) => console.log(((Date.now() - began) / 60000).toFixed(1) + " 分", ...a);
const tries = {};
async function one(box, id) {
  // 戰鬥會累積記憶體：每花掉 60 單位就換一個新頁面（木樁一步 .2、實戰一輪 9）；每個階段的結果都存檔，中斷後接續
  let used = 0; const run = async (cost, f, ...a) => { if (used + cost > 60) { await box.s.close(); box.s = await app.newPage(); used = 0; } used += cost; return box.s.page.evaluate(f, a); };
  const save = work + id + ".json", kept = existsSync(save) ? JSON.parse(readFileSync(save, "utf8")) : {}, once = async (key, make) => { if (!(key in kept)) { kept[key] = await make(); writeFileSync(save, JSON.stringify(kept)); } return kept[key]; };
  const trial = (b, seed) => run(9, ([b, seed]) => SIM.trial(b, seed), b, seed), [job, gender] = gameJob(id);
  // 一、每個傷害技能各用兩個起點短跑，留下最強的三個
  const top = await once("top", async () => { const mains = await run(0, ([j]) => SIM.mains(j), job), heat = [];
  for (const main of mains) for (const seed of [1, 2]) { const r = await run(5, ([j, g, m, seed]) => SIM.climb(SIM.random(j, g, m, seed), { alpha: .35, steps: 25, seed, picks: false }), job, gender, main, seed); if (r.score.fit) heat.push({ main, ...r }); }
  heat.sort((a, b) => b.score.fit - a.score.fit); const top = [...new Set(heat.map(h => h.main))].slice(0, 3).map(m => heat.find(h => h.main === m)); log(id, "海選", mains.length, "招 →", top.map(t => t.main + " " + (t.score.fit / 1e6).toFixed(1)).join("、")); return top; });
  // 二、木樁爬升：前三名重視均衡，第一名另跑一個重視生存的版本
  const pool = []; for (const [i, alpha] of [[0, .35], [1, .35], [2, .35], [0, .9]]) { if (!top[i]) continue; const r = await once(`climb${i}-${alpha}`, async () => { let r = { build: top[i].build }; for (let from = 0; from < 220; from += 55) r = await run(18, ([b, alpha, seed, from]) => SIM.climb(b, { alpha, steps: 220, seed, from, to: from + 55 }), r.build, alpha, 31 + i, from); return r; }); pool.push({ ...r, alpha }); } log(id, "木樁爬升完成");
  // 三、真實戰鬥：先選站位與版本，再微調 14 步
  let best = null; for (const p of pool) for (const stand of best ? [best.b.stand] : [70, 140, 240]) { const b = { ...p.build, stand }, t = await once(`pick-${p.alpha}-${b.main}-${stand}`, () => trial(b, 1009)); if (!best || t.sum > best.t.sum) best = { b, t, alpha: p.alpha }; }
  log(id, "實戰選出", best.b.main, "站位", best.b.stand, "alpha", best.alpha, best.t.sum.toFixed(2), JSON.stringify(best.t.by));
  let ref = await once("ref", () => trial(best.b, 2018)), score = best.t.sum + ref.sum;
  if (kept.tune) ({ best, score } = kept.tune); for (let i = kept.tune?.next ?? 0; i < 14; i++) { kept.tune = { best, score, next: i }; writeFileSync(save, JSON.stringify(kept)); const b = await run(0, ([b, s]) => SIM.mutate(b, s), best.b, 900001 + i), a = await trial(b, 1009); if (a.sum < best.t.sum - .15) continue; const c = await trial(b, 2018); if (a.sum + c.sum > score) { score = a.sum + c.sum; best = { ...best, b, t: a }; } }
  const legal = await run(0, ([b]) => SIM.isLegal(b), best.b); writeFileSync(dir + id + ".json", JSON.stringify({ id, legal, trial: +(score / 2).toFixed(3), candidates: top.map(t => t.main), ...best.b })); log(id, "完成", (score / 2).toFixed(2), "合法", legal, box.s.errors.length ? box.s.errors.slice(0, 2) : "");
}
await Promise.all(Array.from({ length: +arg("workers", 2) }, async () => { while (todo.length) { const id = todo.shift(), box = { s: await app.newPage() }; try { await one(box, id); } catch (e) { log(id, "失敗", String(e).slice(0, 400)); tries[id] = (tries[id] ?? 0) + 1; if (tries[id] < 3) todo.push(id); } finally { await box.s.close(); } } }));
await app.close();
