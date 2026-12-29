// 加 --cards 45 改測後期：主力升 45 張、其他四招 1 級，最接近一場遠征的後半段
// 搭檔實測：node sim/partners.mjs [--only knight:spear_boomerang] ；主力清單由 sim/mains.mjs 決定，結果寫入 sim/results/partners-<版本>.jsonl，可接續
import { appendFileSync, existsSync, readFileSync } from "node:fs"; import { fileURLToPath } from "node:url";
import { boot } from "./boot.mjs"; import { gameJob } from "./jobs.mjs"; import { MAINS } from "./mains.mjs";
const here = fileURLToPath(new URL("./", import.meta.url)), only = process.argv[process.argv.indexOf("--only") + 1], pick = process.argv.includes("--only") ? only.split(",") : null, cards = +(process.argv[process.argv.indexOf("--cards") + 1] || 15), late = process.argv.includes("--cards"), out = here + `results/partners${late ? "-" + cards : ""}-2.14.1.jsonl`;
const load = p => existsSync(p) ? readFileSync(p, "utf8").split("\n").filter(Boolean).map(JSON.parse) : [], labs = new Map(load(here + "results/skills-2.14.1.jsonl").map(r => [r.id + ":" + r.skill, r])), done = new Set(load(out).filter(r => !r.error).map(r => r.id + ":" + r.main));
const queue = MAINS.map(([job, main]) => job + ":" + main).filter(k => !done.has(k) && (!pick || pick.includes(k))), total = queue.length, app = await boot(), began = Date.now(); console.log("待測", total);
await Promise.all([0, 1, 2].map(async () => { while (queue.length) { const key = queue.shift(), [id, main] = key.split(":"), s = await app.newPage(); let r;
  try { r = await s.page.evaluate(a => SIM.partners(...a), [...gameJob(id), labs.get(key), late ? { cards, one: 150, many: 60 } : {}]); } catch (e) { r = { main, error: String(e).slice(0, 300) }; } await s.close();
  appendFileSync(out, JSON.stringify({ id, ...r }) + "\n"); console.log(((Date.now() - began) / 60000).toFixed(1), "分", key, r.error ?? r.ms + "ms", total - queue.length, "/", total); } }));
await app.close();
