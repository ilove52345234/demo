// 先全輸出：每條路線不放任何生存手段，用實測挑出輸出最高的卡片、素質、分支和四招
// node sim/forge.mjs [--ids a,b] [--workers 4]；結果寫 sim/results/forge-2.14.1.jsonl，已完成的路線會跳過
import { appendFileSync, existsSync, readFileSync } from "node:fs"; import { boot } from "./boot.mjs"; import { ROUTES } from "./routes.mjs"; import { labsOf } from "./write-guides.mjs";
const here = new URL("./", import.meta.url).pathname, arg = n => { const i = process.argv.indexOf(n); return i < 0 ? null : process.argv[i + 1]; }, ids = (arg("--ids") ?? "").split(",").filter(Boolean), out = here + "results/forge-2.14.1.jsonl", lines = f => existsSync(f) ? readFileSync(f, "utf8").split("\n").filter(Boolean).map(l => JSON.parse(l)) : [];
const done = new Set(lines(out).map(r => r.id)), partners = lines(here + "results/partners-45-2.14.1.jsonl").filter(p => p.rows), KEEP = 1.01, fill = id => [id, id, id, id], t0 = Date.now();
// 只列不限種族、屬性的輸出卡；盾牌沒有通用輸出卡，裝減傷卡等於零代價
const CARDS = { acc: [4021, 4077, 4331, 4297, 4190, 4084], armor: [4001, 4419], garment: [4006, 4129, 4525, 4303], head: [4330, 4148, 4109, 4524], shoes: [4100] };
const app = await boot(), todo = ROUTES.filter(r => (!ids.length || ids.includes(r.id)) && !done.has(r.id));
async function forge(r) {
  let s = await app.newPage(), used = 0; const labs = labsOf(r.job), rows = partners.find(p => p.id === r.job && p.main === r.main).rows.filter(x => !x.error), cache = new Map(), notes = [];
  const gain = Object.fromEntries(rows.map(x => [x.skill, Math.log(Math.max(.3, 1 + x.one)) + Math.log(Math.max(.3, 1 + x.many))])), order = Object.keys(gain).filter(k => gain[k] > .01 && k !== r.main).sort((a, b) => gain[b] - gain[a]);
  const test = async x => { const key = JSON.stringify([x.cards, x.want, x.spec, x.skills]); if (cache.has(key)) return cache.get(key); if (used++ >= 10) { await s.close(); s = await app.newPage(); used = 1; } const v = await s.page.evaluate(([x, l]) => SIM.lateValue(x, l), [x, labs]), n = v ? Math.sqrt(Math.max(1, v[0]) * Math.max(1, v[1])) : 0; cache.set(key, n); return n; };
  const [lead, second] = await s.page.evaluate(k => SIM.kitAttrs(k), r.kit), stat = w => ({ str: 1, agi: 1, vit: 1, int: 1, dex: 1, luk: 1, ...w });
  let x = { ...r, job: r.game ?? r.job, stand: 120, open: undefined, tough: 0, focus: 20, skills: [r.main], want: stat({ [lead]: 95, [second]: 75, luk: 45 }), cards: { acc: fill(4225), armor: fill(4008), garment: fill(4183), head: fill(4010), shoes: fill(300297), shield: [4066, 4128] } };
  let best = await test(x); if (!best) throw Error("全輸出底稿不合法");
  const tryOne = async (y, what) => { const v = await test(y); notes.push([what, +(v / best - 1).toFixed(3)]); if (v > best * KEEP) { best = v; x = y; } };
  for (const [slot, list] of Object.entries(CARDS)) for (const id of list) await tryOne({ ...x, cards: { ...x.cards, [slot]: fill(id) } }, slot + ":" + id);
  if (/arrow_vulcan|dissonance/.test(r.main)) await tryOne({ ...x, cards: { ...x.cards, shield: [4277, 4128] } }, "shield:4277");
  for (const w of [{ [lead]: 99, luk: 90, [second]: 45 }, { [lead]: 99, [second]: 90, luk: 20 }]) await tryOne({ ...x, want: stat(w) }, "want:" + JSON.stringify(w));
  // 四招逐一加入，每次都帶著已選的一起測；三個分支組合都比
  const sets = [];
  for (const spec of [r.spec, ...[[0, 1], [0, 2], [1, 2]].filter(a => [...r.spec].sort().join() !== a.join())]) {
    let y = { ...x, spec, skills: [r.main] }, v = await test(y); if (!v) continue; const steps = [];
    while (y.skills.length < 5) { let pick = null, top = 0, tried = 0; for (const k of order) { if (y.skills.includes(k)) continue; if (tried >= 5) break; const n = await test({ ...y, skills: [...y.skills, k] }); if (!n) continue; tried++; if (n > top) { top = n; pick = k; } } if (!pick) break; steps.push([pick, +(top / v - 1).toFixed(3)]); y = { ...y, skills: [...y.skills, pick] }; v = top; }
    sets.push({ spec, skills: y.skills, v: Math.round(v), steps }); }
  sets.sort((a, b) => b.skills.length - a.skills.length || b.v - a.v); await s.close();
  return { id: r.id, main: r.main, spec: sets[0].spec, skills: sets[0].skills, steps: sets[0].steps, v: sets[0].v, cards: x.cards, want: x.want, base: Math.round(best), sets, notes, tests: cache.size };
}
let n = 0; const total = todo.length;
await Promise.all(Array.from({ length: +(arg("--workers") ?? 4) }, async () => { while (todo.length) { const r = todo.shift(), t = Date.now(); let rec; try { rec = await forge(r); appendFileSync(out, JSON.stringify(rec) + "\n"); } catch (e) { rec = { id: r.id, error: String(e).slice(0, 300) }; } console.log(((Date.now() - t0) / 6e4).toFixed(1) + " 分", ++n, "/", total, ((Date.now() - t) / 1e3).toFixed(0) + "秒", rec.error ?? `${rec.id} ${rec.spec.join("")} ${rec.steps.map(s => s[0] + "+" + Math.round(s[1] * 100) + "%").join(" ")}｜頭${rec.cards.head[0]} 飾${rec.cards.acc[0]} 鎧${rec.cards.armor[0]} 披${rec.cards.garment[0]} 測${rec.tests}`, rec.error ? r.id : ""); } }));
await app.close();
