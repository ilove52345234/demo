// 第一輪技能實測：node sim/skilltest.mjs [--jobs hunter,bard] [--only 技能,技能] [--workers 2]
// 每職業的每一招都用官方技能測試場量單體與群體各 3 次；結果逐招寫入 sim/results/skills-<版本>.jsonl，可接續
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
import { boot } from "./boot.mjs"; import { gameJob, JOBS } from "./jobs.mjs";
const arg = (k, d) => { const i = process.argv.indexOf("--" + k); return i < 0 ? d : process.argv[i + 1]; }, here = fileURLToPath(new URL("./", import.meta.url));
const repo = process.env.GAME_REPO ?? fileURLToPath(new URL("../../ro-survivors-github-page", import.meta.url)), version = JSON.parse(readFileSync(repo.replace(/\/?$/, "/") + "ro-survivors-frontend-2026-12-02/release.json", "utf8")).version;
mkdirSync(here + "results", { recursive: true }); const out = arg("out", here + `results/skills-${version}.jsonl`), only = arg("only", "")?.split(",").filter(Boolean);
const done = new Set(existsSync(out) ? readFileSync(out, "utf8").split("\n").filter(Boolean).map(JSON.parse).filter(r => !r.error).map(r => r.id + r.skill) : []);
const app = await boot(), began = Date.now(), first = await app.newPage(), jobs = arg("jobs", JOBS.join()).split(",");
const lists = await first.page.evaluate(l => l.map(([j, g]) => SIM.labSkills(j, g)), jobs.map(gameJob)); await first.close();
// 裝備不能升階，只比真的有 T4 來源的武器
const t4 = readFileSync(here + "../content/wiki/equip/weapon.md", "utf8").split("\n").filter(l => /\) T4/.test(l)).map(l => +/<a id="(\d+)"/.exec(l)?.[1]).filter(Boolean);
const queue = jobs.flatMap((id, i) => lists[i].filter(s => !done.has(id + s) && (!only.length || only.includes(s))).map(s => [id, s])), total = queue.length; console.log("待測", total, "招");
await Promise.all(Array.from({ length: +arg("workers", 2) }, async () => {
  let s = await app.newPage(), used = 0;
  while (queue.length) { const [id, skill] = queue.shift(), [job, gender] = gameJob(id); if (++used > 8) { await s.close(); s = await app.newPage(); used = 1; }
    let r; try { r = await s.page.evaluate(([a, t4]) => { SIM.t4 = t4; return SIM.lab(...a); }, [[job, gender, skill], t4]); } catch (e) { r = { skill, error: String(e).slice(0, 400) }; await s.close(); s = await app.newPage(); used = 0; }
    appendFileSync(out, JSON.stringify({ id, ...r }) + "\n"); console.log(((Date.now() - began) / 60000).toFixed(1), "分", total - queue.length, "/", total, id, skill, r.error ?? (r.zero ? "無傷害" : `單體 ${r.one} 群體 ${r.many} 武器 ${r.weapon} ${r.ms}ms`)); }
  await s.close();
})); await app.close();
