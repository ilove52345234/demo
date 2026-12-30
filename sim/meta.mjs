// 匯出每招的攻擊方式、射程、冷卻與天賦名稱：node sim/meta.mjs → sim/results/meta-<版本>.json
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"; import { fileURLToPath } from "node:url"; import { boot } from "./boot.mjs"; import { gameJob, JOBS } from "./jobs.mjs";
const repo = process.env.GAME_REPO ?? fileURLToPath(new URL("../../ro-survivors-github-page", import.meta.url)), version = JSON.parse(readFileSync(repo.replace(/\/?$/, "/") + "ro-survivors-frontend-2026-12-02/release.json", "utf8")).version, app = await boot();
try { const s = await app.newPage(), out = await s.page.evaluate(jobs => {
  const skills = {}, talents = {}, items = {};
  for (const [job, gender] of jobs) for (const id of SIM.labSkills(job, gender)) { if (skills[id]) continue; const d = G.we[id], w = d.create(), cfg = w.cfg ?? {}, num = v => { try { const x = typeof v === "function" ? v(8) : v; return typeof x === "number" ? x : undefined; } catch {} };
    skills[id] = { name: d.name, tags: w.tags, type: w.type, cd: w.cooldown?.(), cast: w.castTime, range: num(cfg.range), radius: num(cfg.radius), area: num(cfg.area), self: cfg.self ?? undefined, target: typeof cfg.target === "string" ? cfg.target : undefined }; }
  for (const t of Object.values(G.It)) { const at = n => { try { return String(t.desc(n)).replace(/<[^>]+>/g, ""); } catch { return ""; } }, text = at(t.maxRank); talents[t.id] = { name: t.name, max: t.maxRank, row: t.row, branch: t.branch, job: t.job, learn: t.learn, mod: t.mod?.skill, path: t.path, req: t.req, req2: t.req2, weapons: t.weapons, text, texts: Array.from({ length: t.maxRank }, (_, i) => at(i + 1)) }; }
  for (const d of Object.values(G.Ae)) if (d.slot === "weapon") items[d.id] = d.name ?? String(d.id);
  return { skills, talents, items }; }, JOBS.map(gameJob));
  mkdirSync(new URL("results", import.meta.url), { recursive: true }); writeFileSync(new URL(`results/meta-${version}.json`, import.meta.url), JSON.stringify(out)); console.log(Object.keys(out.skills).length, Object.keys(out.talents).length, JSON.stringify(out.skills.beast_strafing), JSON.stringify(out.talents["hunter.2.double_volley"]), out.items[1722]);
} finally { await app.close(); }
